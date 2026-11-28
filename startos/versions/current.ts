import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.11.2:0',
  releaseNotes: {
    en_US:
      'Updated cloudflared to 2026.11.2. This fixes tunnel stream handling, reconnects tunnels when the Cloudflare account region changes, and updates dependencies. The Debian container base was also refreshed. [Upstream changes](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    es_ES:
      'Se actualizó cloudflared a 2026.11.2. Se corrige el manejo de los flujos del túnel, se restablece la conexión de los túneles cuando cambia la región de la cuenta de Cloudflare y se actualizan las dependencias. También se actualizó la imagen base de Debian. [Cambios de cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    de_DE:
      'cloudflared wurde auf 2026.11.2 aktualisiert. Das Update korrigiert die Verarbeitung von Tunnel-Datenströmen, stellt Tunnelverbindungen bei einem Regionswechsel des Cloudflare-Kontos wieder her und aktualisiert Abhängigkeiten. Auch das Debian-Basisimage wurde aktualisiert. [Änderungen in cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    pl_PL:
      'Zaktualizowano cloudflared do 2026.11.2. Poprawiono obsługę strumieni w tunelach, dodano ponowne łączenie tuneli po zmianie regionu konta Cloudflare i zaktualizowano zależności. Zaktualizowano także obraz bazowy Debiana. [Zmiany w cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
    fr_FR:
      'cloudflared a été mis à jour vers la version 2026.11.2. Cette version corrige le traitement des flux du tunnel, rétablit les connexions des tunnels lorsque la région du compte Cloudflare change et met à jour les dépendances. L’image de base Debian a également été mise à jour. [Modifications dans cloudflared](https://github.com/cloudflare/cloudflared/compare/2026.11.0...2026.11.2)',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

export const CLOUDFLARED_VERSION = '2026.11.2'
