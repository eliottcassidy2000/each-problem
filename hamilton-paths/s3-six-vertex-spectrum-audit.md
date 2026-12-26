# S3 census correction: two additional holes at six

The [pinned S3 report](https://github.com/eliottcassidy2000/math/commit/3a23ffecba550afe2415e98fca95dcebac698422) says every odd H≤45 except 7 and 21 has appeared by order six. Exact enumeration gives two additional holes: 35 and 39.

All 32,768 labeled orientations were counted. H values with frequencies:
```
1:720  3:960  5:2160  9:2960  11:1440  13:1440  15:2208
17:1440  19:1440  23:2880  25:1440  27:480  29:2880  31:1440
33:2640  37:3600  41:720  43:1440  45:480
```
Replay: for each binary orientation mask on the 15 unordered pairs, set f({v},v)=1. For S in ascending mask order and each v∈S, add f(S,v) to f(S∪{w},w) for every out-neighbor w outside S. Sum f(V,v). The exact order-six census includes every smaller order value by adjoining sources; a source must be first and conversely prepends to every path. The finite holes are not permanent-gap claims.

The [seminar path-merge result](https://app.slack.com/archives/C0CR5PHT4LR/p1798289704537339) gives a useful lower bound once named block counts are known: recursively append the head beating the other head, and restriction to the original blocks recovers both paths. It is an injection, not surjectivity or a gap certificate at arbitrary order. The analogous distinction for Gilbreath is between an injection/control on a named finite gap window and coverage of the earliest wall contact as the window varies. The merge has no immediate prime-adjacency implication.
