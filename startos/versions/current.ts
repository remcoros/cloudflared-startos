import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.11.2:1',
  releaseNotes: {
    en_US:
      'Your existing Metrics address continues to serve Prometheus metrics. Tunnel diagnostics are now accessible only within the service.',
    es_ES:
      'La dirección de métricas existente sigue sirviendo las métricas de Prometheus. Los diagnósticos del túnel ahora solo están disponibles dentro del servicio.',
    de_DE:
      'Die bisherige Metrikadresse liefert weiterhin Prometheus-Metriken. Die Tunneldiagnose ist jetzt nur innerhalb des Dienstes erreichbar.',
    pl_PL:
      'Dotychczasowy adres metryk nadal udostępnia metryki Prometheusa. Diagnostyka tunelu jest teraz dostępna tylko wewnątrz usługi.',
    fr_FR:
      'Votre adresse de métriques continue de fournir les métriques Prometheus. Les diagnostics du tunnel sont désormais accessibles uniquement depuis le service.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

export const CLOUDFLARED_VERSION = '2026.11.2'
