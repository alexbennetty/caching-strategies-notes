# Cache Stampede
Many requests hit DB when cache expires.
Fix: locks, staggered TTL, early refresh.
