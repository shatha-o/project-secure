# STRIDE Threat Modeling Report

## Application Name: Secure Web Application
## Course: Secure Software Development

---

## Threat Identification

| Threat Category | Description | Potential Impact | Mitigation Strategies |
|-----------------|-------------|------------------|-----------------------|
| Spoofing | Attacker impersonates a legitimate user | Unauthorized access to user data | JWT with signature + bcrypt password hashing |
| Tampering | Modifying data in transit or in database | Data corruption or theft | HTTPS + input validation + AES encryption |
| Repudiation | User denies performing an action | No accountability | Server-side logging + audit trails |
| Information Disclosure | Sensitive data exposed in errors or responses | Privacy breach | Generic error messages + AES encryption |
| Denial of Service | Flooding the server with requests | App becomes unavailable | Rate limiting + CAPTCHA |
| Elevation of Privilege | Normal user accesses admin routes | Unauthorized admin actions | Role-based access control (Admin/User) |

---

## STRIDE Categories

| Threat Type | Example in Our App | Mitigation |
|-------------|-------------------|------------|
| Spoofing | Login without valid credentials | bcrypt + JWT authentication |
| Tampering | Changing data via API requests | Input validation + HTTPS |
| Repudiation | No logs for user actions | Enable logging and audit trails |
| Information Disclosure | Exposing email in error messages | AES encryption + generic errors |
| Denial of Service | Spamming register or login endpoint | Rate limiting |
| Elevation of Privilege | User accessing /admin routes | verifyAdmin middleware |

---

## Notes
- All STRIDE threats have corresponding DREAD scores in DREAD_Risk_Assessment.md