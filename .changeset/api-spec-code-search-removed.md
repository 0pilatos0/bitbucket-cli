---
'@pilatos/bitbucket-cli': patch
---

Refresh the bundled Bitbucket Cloud API spec, which drops the deprecated code search endpoints. `bb search code` now calls the workspace code search endpoint directly, so it keeps working for as long as Bitbucket still serves it.
