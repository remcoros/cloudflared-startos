import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.11.2:1',
  releaseNotes: {
    en_US:
      'Updated cloudflared to 2026.11.2. This fixes tunnel stream handling, reconnects tunnels when the Cloudflare account region changes, and updates dependencies. The Debian container base was also refreshed. Your existing Metrics address continues to serve Prometheus metrics. Tunnel diagnostics are now accessible only within the service. [Upstream changes](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    es_ES:
      'Se actualizó cloudflared a 2026.11.2. Se corrige el manejo de los flujos del túnel, se restablece la conexión de los túneles cuando cambia la región de la cuenta de Cloudflare y se actualizan las dependencias. También se actualizó la imagen base de Debian. La dirección de métricas existente sigue sirviendo las métricas de Prometheus. Los diagnósticos del túnel ahora solo están disponibles dentro del servicio. [Cambios de cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    de_DE:
      'cloudflared wurde auf 2026.11.2 aktualisiert. Das Update korrigiert die Verarbeitung von Tunnel-Datenströmen, stellt Tunnelverbindungen bei einem Regionswechsel des Cloudflare-Kontos wieder her und aktualisiert Abhängigkeiten. Auch das Debian-Basisimage wurde aktualisiert. Die bisherige Metrikadresse liefert weiterhin Prometheus-Metriken. Die Tunneldiagnose ist jetzt nur innerhalb des Dienstes erreichbar. [Änderungen in cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    pl_PL:
      'Zaktualizowano cloudflared do 2026.11.2. Poprawiono obsługę strumieni w tunelach, dodano ponowne łączenie tuneli po zmianie regionu konta Cloudflare i zaktualizowano zależności. Zaktualizowano także obraz bazowy Debiana. Dotychczasowy adres metryk nadal udostępnia metryki Prometheusa. Diagnostyka tunelu jest teraz dostępna tylko wewnątrz usługi. [Zmiany w cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    fr_FR:
      'cloudflared a été mis à jour vers la version 2026.11.2. Cette version corrige le traitement des flux du tunnel, rétablit les connexions des tunnels lorsque la région du compte Cloudflare change et met à jour les dépendances. L’image de base Debian a également été mise à jour. Votre adresse de métriques continue de fournir les métriques Prometheus. Les diagnostics du tunnel sont désormais accessibles uniquement depuis le service. [Modifications dans cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

export const CLOUDFLARED_VERSION = '2026.11.2'
