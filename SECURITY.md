# Security Policy

This policy covers the Cloudflare Tunnel package for StartOS, including its code,
any patches it carries, and how it configures and runs `cloudflared`.
For vulnerabilities in `cloudflared` itself, follow
[Cloudflare’s security policy](https://github.com/cloudflare/cloudflared/security/policy).

## Reporting a vulnerability

Send all package reports through the
[private GitHub form in `remcoros/cloudflared-startos`](https://github.com/remcoros/cloudflared-startos/security/advisories/new).
Use the maintainer’s form even if you installed the package from Start9-Community
or are unsure whether the package caused the problem.

Please keep the details out of public issues, pull requests, and discussions.
Remove tunnel credentials, API tokens, and private keys from any logs or examples.

### What to include

- The exact package version shown in StartOS.
- What an attacker could do and what access they would need.
- Steps to reproduce the problem, ideally from a fresh install.
- Whether you would like credit in the release notes and which name to use.
