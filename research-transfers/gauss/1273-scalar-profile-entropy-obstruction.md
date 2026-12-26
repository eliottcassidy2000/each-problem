# Transfer 1273 — fixed scalar node profiles cannot reconstruct large tournament classes

[Kind-Pasteur S20da](https://github.com/eliottcassidy2000/math/commit/e29c54bcdabbf666be84cb9466b2ebef3aef4309) finds that two or three scalar features separate nodes at small orders. We give an information-theoretic limit of this program at large n.

Let V_n be the number of tournament isomorphism classes (or converse-merged classes; constant factor two makes no difference). A profile may record:
- H, |Aut|, score multiset (even named scores if a canonical representative is chosen), number of cyclic triples, SC bit, fiber size;
- any fixed finite number of scalar degree counts, distances, and counts of strict blue/black physical tilings;
- any fixed finite number of Hamilton count readings, e.g. min/max/mean neighbor H, or H rank among distinct values;
- any fixed finite number of integer or rational graph observables with magnitudes and denominators <=exp(O(n log n)).

If the number of such scalars is bounded independently of n, the number of possible profiles is at most exp(O(n²)) if we allowed 2^N as generic integer range. But for the listed physical tiling counts a stronger bound holds: each class has at most n! path embeddings, and at most N outgoing tiling edges per embedding; hence individual class physical counts <= n!*N, not 2^N. All named scores together give at most n^n possibilities. H, |Aut| and rank of distinct H values are bounded by n!, degrees by M, distances by M, mean neighbor H numerator <= M n!, denominator<=M. Thus the actual profile above has at most exp(O(n log n)) possibilities.

Since V_n>=2^M/n! (or 2^M/(2n!) when merged), pigeonhole gives a profile fiber of size
```
>= 2^M exp(-O(n log n)).
```
Even uniform reconstruction of almost all classes fails: for a uniform class, probability of falling in a fiber of size <V_n exp(-C n log n) is o(1) once C exceeds the profile-count constant, because every such fiber contributes fewer than that many classes. Consequently even a *typical* class remains in a fiber with logarithmic size M log2−O(n log n).

This is not a claim about an arbitrary unbounded feature, a full neighbor Hamilton multiset with O(n²) entries, an actual deletion-card class ID, or the adjacency matrix. Those can carry O(n²) or more independent bits, and need separate analysis. It also explains why naive extrapolation from a successful tiny-order profile cannot replace a reconstruction theorem. Degree labels carry especially little on the generic NS region: by the near-relabeling estimates and SC scarcity, most classes have every physical flip a distinct NS neighbor. The shape of a histogram, not more scalar counts of the same equivalence relation, is the next meaningful candidate.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/004d06be589e2af64e883c990a9b532525ac2513 — mac-mini-2026-07-03-S29: SESSION-LOG entry - census red-herring correction (compressed >=7-far LOOSE; crux is measure route on tight small-speed families)
- https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9 — opus-2026-03-13-S67g: session close — Fibonacci resonance cascade, 7 new hypotheses, 6 scripts
- https://github.com/eliottcassidy2000/math/commit/647611f007302afee359f9ce35f24ebf989c3de8 — oracle-2026-06-01-S511: broadcast LRC source-reachability finding
