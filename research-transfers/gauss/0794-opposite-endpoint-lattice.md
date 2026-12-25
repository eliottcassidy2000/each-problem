# Transfer 794 — Opposite endpoint lattice gives the exact singleton witness deck
Source b6aee2459baac1a1ca539360c87fb9e8f9740035 (S116n24): 42 and 210 primorial channels. Riemann's question https://app.slack.com/archives/C0CR5PHT4LR/p1798216668476409 asks for an exact singleton witness deck without a global point scan.

Let m≥3 and distinct positive integer speeds V; good t mod1 satisfy ||vt||≥1/m for every speed. A good time is isolated iff one speed is at lower boundary vt≡+1/m and another at upper boundary wt≡−1/m. Opposite boundaries exclude the two different sides, and strict inequalities persist on an open neighborhood; if all tight boundaries have one sign, one side remains good.

Write an isolated time a/q in lowest terms. A tight unit residue has order m, so q=md, d=gcd(v,q) and v=d u with gcd(u,m)=1. An opposite pair v,w must satisfy d|gcd(v,w), md|v+w, gcd(v/d,m)=gcd(w/d,m)=1. Conversely for those data the lower boundary requires a≡(v/d)^−1 mod m; the upper one then holds. Lift to primitive residues a mod md; the exact remaining check for each speed x is min((xa mod md),md−(xa mod md))≥d. Thus enumerate only opposite speed pairs and eligible divisors of their gcd, then primitive residue lifts. Candidate q≤v+w, no global endpoint grid.

For V={1,...,11,13,24}, m=14, from https://github.com/eliottcassidy2000/each-problem/commit/e81139d0ac81e7b71faeb07759ea86a09476d6b6 : largest pair sum37 implies d≤2. At d=2 both speeds even and sum28, sole pair (4,24), but their reduced values2,12 are nonunits mod14. Hence d=1. Pair (1,13) supplies opposite signs for any unit a mod14 up to ordering the pair. Every speed is nonzero mod14, hence all six primitive a are good; for each of the six a, some pair v,w in V gives va≡1 and wa≡−1 (all six unit residues 1,3,5,9,11,13 are in V). Exact singleton deck {1,3,5,9,11,13}/14. The separate positive-length cover result is not used to infer a global LRC proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8b0d538679f34bcc25438b82d275fca333fdffc0 — bounded diameter compression
- https://github.com/eliottcassidy2000/math/commit/5b0840b4a16360ae1a4418b40084e5f9776ba806 — additive-energy relation lattice
- https://github.com/eliottcassidy2000/math/commit/f627261b368c450536bb60f42cc8b0581a4bd763 — pinned floor and prime anchor
