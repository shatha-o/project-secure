# DREAD Risk Assessment Report

## Application Name: Secure Web Application
## Course: Secure Software Development

---

## Risk Matrix

| Threat | Damage (D) | Reproducibility (R) | Exploitability (E) | Affected Users (A) | Discoverability (D) | Total (Max 50) | Risk Level |
|--------|-----------|--------------------|--------------------|-------------------|---------------------|----------------|------------|
| SQL/NoSQL Injection | 8 | 7 | 8 | 9 | 8 | **40** | 🔴 High |
| Session Hijacking | 7 | 7 | 6 | 8 | 7 | **35** | 🔴 High |
| XSS Attack | 6 | 5 | 5 | 7 | 6 | **29** | 🟡 Medium |
| Brute Force | 4 | 3 | 2 | 4 | 3 | **16** | 🟢 Low |
| Information Disclosure | 7 | 6 | 5 | 8 | 7 | **33** | 🔴 High |

---

## Scoring Guide
> D = Damage Potential
> R = Reproducibility
> E = Exploitability
> A = Affected Users
> D = Discoverability
> *Each category scored 1 (lowest) to 10 (highest)*

---

## Mitigation Summary

| Threat | Mitigation Applied |
|--------|--------------------|
| NoSQL Injection | Input validation using validator.js |
| Session Hijacking | JWT with expiry + secure token handling |
| XSS | Helmet CSP headers + input sanitization |
| Brute Force | Rate limiting on auth routes |
| Information Disclosure | AES encryption + generic error messages |

---

## Risk Handling Strategy

- 🔴 **High Risks**: Fixed before release
- 🟡 **Medium Risks**: Monitored and patched
- 🟢 **Low Risks**: Accepted and monitored