# Security Policy

This policy covers the Cloudflare Tunnel package for StartOS, including its code,
any patches it carries, and how it configures and runs `cloudflared`.
For vulnerabilities in `cloudflared` itself, follow
[Cloudflare’s security policy](https://github.com/cloudflare/cloudflared/security/policy).

## Reporting a vulnerability

Use either of these private channels to reach the maintainer, including for
packages installed from Start9-Community or when you are unsure whether the
package caused the problem.

- [Private GitHub form in `remcoros/cloudflared-startos`](https://github.com/remcoros/cloudflared-startos/security/advisories/new)
- [Email remcoros@proton.me](mailto:remcoros@proton.me)

For sensitive information sent by email, consider encrypting your report with the
[OpenPGP public key](https://mail-api.proton.me/pks/lookup?op=get&search=remcoros@proton.me).
Verify its fingerprint before encrypting.

`9281 B7A6 163B 4FA1 BADA 01BE 9C08 566E B462 AC5F`

Please keep the details out of public issues, pull requests, and discussions.
Remove tunnel credentials, API tokens, and private keys from any logs or examples.

### What to include

- The exact package version shown in StartOS.
- What an attacker could do and what access they would need.
- Steps to reproduce the problem, ideally from a fresh install.
- Whether you would like credit in the release notes and which name to use.
