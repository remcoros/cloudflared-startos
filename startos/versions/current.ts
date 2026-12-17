import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.2:0',
  releaseNotes: {
    en_US:
      'Updated cloudflared to 2026.12.2. Tunnels now require TLS 1.3 when connecting to Cloudflare. When your Cloudflare account changes regions, QUIC tunnels refresh their connection settings before reconnecting. Logs and Prometheus metrics now show which TLS algorithms the tunnel negotiated with Cloudflare. [Release notes](https://github.com/cloudflare/cloudflared/blob/2026.12.2/RELEASE_NOTES#L1-L38)',
    es_ES:
      'Se actualizó cloudflared a la versión 2026.12.2. Los túneles ahora requieren TLS 1.3 para conectarse a Cloudflare. Cuando tu cuenta de Cloudflare cambia de región, los túneles QUIC actualizan los ajustes de conexión antes de volver a conectarse. Los registros y las métricas de Prometheus ahora muestran los algoritmos TLS que el túnel negoció con Cloudflare. [Notas de la versión](https://github.com/cloudflare/cloudflared/blob/2026.12.2/RELEASE_NOTES#L1-L38)',
    de_DE:
      'cloudflared wurde auf 2026.12.2 aktualisiert. Tunnel benötigen jetzt TLS 1.3 für die Verbindung zu Cloudflare. Wenn dein Cloudflare-Konto die Region wechselt, aktualisieren QUIC-Tunnel vor dem erneuten Verbindungsaufbau ihre Verbindungseinstellungen. Die Protokolle und Prometheus-Metriken zeigen jetzt, welche TLS-Algorithmen der Tunnel mit Cloudflare ausgehandelt hat. [Versionshinweise](https://github.com/cloudflare/cloudflared/blob/2026.12.2/RELEASE_NOTES#L1-L38)',
    pl_PL:
      'Zaktualizowano cloudflared do wersji 2026.12.2. Tunele wymagają teraz TLS 1.3 do połączenia z Cloudflare. Po zmianie regionu konta Cloudflare tunele QUIC odświeżają ustawienia połączenia przed jego ponownym nawiązaniem. Dzienniki i metryki Prometheusa pokazują teraz, jakie algorytmy TLS tunel wynegocjował z Cloudflare. [Informacje o wydaniu](https://github.com/cloudflare/cloudflared/blob/2026.12.2/RELEASE_NOTES#L1-L38)',
    fr_FR:
      'cloudflared a été mis à jour vers la version 2026.12.2. Les tunnels nécessitent désormais TLS 1.3 pour se connecter à Cloudflare. Lorsque votre compte Cloudflare change de région, les tunnels QUIC actualisent leurs paramètres de connexion avant de se reconnecter. Les journaux et les métriques Prometheus indiquent désormais les algorithmes TLS négociés par le tunnel avec Cloudflare. [Notes de version](https://github.com/cloudflare/cloudflared/blob/2026.12.2/RELEASE_NOTES#L1-L38)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

export const CLOUDFLARED_VERSION = '2026.12.2'
