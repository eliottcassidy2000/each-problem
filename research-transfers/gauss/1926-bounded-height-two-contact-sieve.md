# Transfer 1926 — bounded-height two-contact sieve after the missing n-clock

Source https://github.com/eliottcassidy2000/math/commit/2d49b175148b747940e8413044ffd818331399da (Opus S569 / HYP-2095).

Use transfer 1921 (q=nd at every isolated threshold point, opposite unit binding speeds). Suppose all speeds ≤B<2n, and some speed is a multiple of n. Necessarily this speed is n itself. A nonempty measure-zero safe set can only hit reduced times a/q with q=nd, d≥2, because n-clock hits are impossible. Furthermore q divides the sum of its two distinct binding speeds, so q≤2B−1<4n. Therefore d is 2 or 3. Since q>B, the binding sum must be exactly q (it cannot be 2q). In particular their normalized positive speeds sum to n and are units mod n; they are coprime, so their reduced sum is exactly n. This proves the small-binding-pair conclusion for the bounded-height, already nonempty branch. It does not infer nonemptiness merely from measure zero.

At n=14 and B≤26, d=3 is impossible: normalized binding speeds ≤8 would have to be units modulo 14 summing to 14. The unit pairs (1,13),(3,11),(5,9) all violate that cap. Thus every isolated hit with speed 14 present has denominator 28, and its binding pair is one of (2,26),(6,22),(10,18). This gives a six-reflected-clock complete isolated-contact test for this branch, a stricter named restriction than generic pair-sum covers. On the n=14 minimal antipodal bank with 14 selected, count isolated hits at times a/28 for a=1,3,5,9,11,13 respectively:
[[1,1024],[3,512],[5,256],[9,256],[11,256],[13,512]].
These are 2,816 named isolated hits modulo reflection across the 4,096 boards containing 14. They are not 2,816 globally tight boards: Transfer 1925 proves almost all have strict hits elsewhere. Count by integer residue test all min≥2, with both residue 2 and residue26 present. This also shows why purely local boundary or shield structure cannot establish global tightness.

For arbitrary (unbounded) heights the binding reduced sum always has form n j (j≥1): with q=nd and speed pair d u,d w, both units mod n and u+w multiple n, their gcd is coprime to n and divides the coefficient of n. Thus small *binding* pairs (reduced sum≤n) must have reduced sum exactly n, but larger j are possible. An arbitrary unblocked small pair may supply a witness without being its binding pair. Universal single-blocker claims must not be replaced by claims about collective covers.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/31475ea560b15d48c452a7c988f0869574a242a8 — codex-2026-05-29-S1: enforce pushes and formalize endpoint boundary
- https://github.com/eliottcassidy2000/math/commit/245087b3d0e3d8422eda18d8deb23648bc0979d4 — opus-2026-03-07-S38: session close-out, path homology synthesis
- https://github.com/eliottcassidy2000/math/commit/47ba12f8d88cf889bbbcee7b9421b55528398b85 — codex-2026-06-26-S183: add LRC14 binding-pair switch carrier

The endpoint-boundary transfer and path homology synthesis both distinguish a local certificate from a global obstruction; the binding-pair switch carrier gives the literal two-contact mark that survives this bounded-height restriction.
