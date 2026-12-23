---
'myst-cli': patch
---

Wait and retry when DOI lookups are rate limited or fail temporarily, and send one DOI request at a time to stay within the Crossref limit. If a lookup still fails, the error now gives the reason instead of saying that the DOI could not be found.
