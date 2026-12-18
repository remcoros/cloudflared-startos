import { store } from './fileModels/store.yaml'
import { sdk } from './sdk'
import { i18n } from './i18n'
import { metricsPort } from './interfaces'

const diagnosticsPort = 20242
const metricsProxyConfPath = '/etc/nginx/cloudflared-metrics.conf'
const metricsProxyConf = `user www-data;
error_log stderr;

events {}

http {
    access_log off;

    server {
        listen ${metricsPort};

        location = /metrics {
            # Location matching normalizes the URI. Require the original path.
            if ($request_uri !~ "^/metrics([?]|$)") {
                return 404;
            }

            limit_except GET {
                deny all;
            }

            proxy_pass http://127.0.0.1:${diagnosticsPort}/metrics;
        }

        location / {
            return 404;
        }
    }
}
`

export const main = sdk.setupMain(async ({ effects }) => {
  console.info('Starting cloudflared...')

  const tunnelId = await store
    .read((conf) => conf.tunnel?.id ?? null)
    .const(effects)

  if (!tunnelId) {
    throw new Error(i18n('No Cloudflare tunnel is configured.'))
  }

  const daemons = sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: sdk.SubContainer.of(
      effects,
      {
        imageId: 'main',
      },
      sdk.Mounts.of()
        .mountVolume({
          volume: sdk.volumes.main,
          subpath: null,
          mountpoint: '/root/data',
          readonly: false,
        })
        .mountVolume({
          volume: sdk.volumes.main,
          subpath: '.cloudflared',
          mountpoint: '/root/.cloudflared',
          readonly: true,
        }),
      'main',
    ),
    exec: {
      command: [
        '/usr/local/bin/cloudflared',
        '--no-autoupdate',
        '--management-diagnostics=false',
        '--metrics',
        `127.0.0.1:${diagnosticsPort}`,
        'tunnel',
        '--credentials-file',
        `/root/.cloudflared/${tunnelId}.json`,
        'run',
        tunnelId,
      ],
      env: {},
    },
    ready: {
      display: i18n('Cloudflare tunnel'),
      fn: () =>
        sdk.healthCheck.checkWebUrl(
          effects,
          `http://127.0.0.1:${diagnosticsPort}/metrics`,
          {
            successMessage: i18n('Cloudflare tunnel is running'),
            errorMessage: i18n('Cloudflare tunnel is not running'),
          },
        ),
    },
    requires: [],
  })

  const metricsProxy = sdk.SubContainer.of(
    effects,
    { imageId: 'main' },
    sdk.Mounts.of(),
    'metrics-proxy',
  )
  await metricsProxy.writeFile(metricsProxyConfPath, metricsProxyConf)

  return daemons.addDaemon('metrics-proxy', {
    subcontainer: metricsProxy,
    exec: {
      command: [
        '/usr/sbin/nginx',
        '-c',
        metricsProxyConfPath,
        '-g',
        'daemon off;',
      ],
    },
    ready: {
      display: i18n('Metrics'),
      fn: async () => {
        const reachable = await fetch(
          `http://127.0.0.1:${metricsPort}/metrics`,
          {
            method: 'HEAD',
            signal: AbortSignal.timeout(1000),
          },
        ).then(
          (response) => response.ok,
          () => false,
        )
        return {
          result: reachable ? 'success' : 'failure',
          message: reachable
            ? i18n('Prometheus metrics are available')
            : i18n('Prometheus metrics are unavailable'),
        }
      },
    },
    requires: ['primary'],
  })
})
