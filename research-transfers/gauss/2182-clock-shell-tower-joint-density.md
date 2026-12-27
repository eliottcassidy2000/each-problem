# Transfer 2182 — joint clock/shell tower heights have an explicit correlated density law

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55357 (June 7 S3, two-tower witness group). Clock n and shell 2n−1 are always coprime. The archive proposed hardness governed by their tower heights; first establish their actual arithmetic distribution without suggesting it solves LRC.

For fixed integers a,b≥1 count n≤X for which no prime power p^(a+1) divides n and no p^(b+1) divides 2n−1. The natural density is
D(a,b)=(1−2^(−a−1)) ∏_{p odd}(1−p^(−a−1)−p^(−b−1)).
For each odd p the two excluded residue cylinders are disjoint (n=0 mod p versus 2n=1 mod p), and CRT separates primes. At p=2 only the clock condition matters. The product converges absolutely to a positive number. In particular joint squarefreeness is (3/4)∏_{p odd}(1−2/p²), not the product of two separate squarefree densities. The exact joint height distribution follows by finite differences in a,b, with height zero allowed only at modulus1.

For completeness, a quantitative elementary count with error O_{a,b,ε}(X^(2/3+ε)) follows by Möbius truncation. The full indicators are Σ_{d^{a+1}|n} μ(d) and Σ_{e^{b+1}|2n−1} μ(e). Truncate d,e≤Y=X^(1/3). An error is possible only when there is a divisor d>Y whose (a+1)th power divides n or an e>Y whose (b+1)th power divides 2n−1. The union size is O(X/Y+√X) by summing O(X/d²+1) through √(2X); each term's magnitude is ≤X^ε by the standard divisor-function subpower bound (adjust ε for products). In the truncated double sum the conditions are inconsistent when gcd(d,e)>1 or e even. Otherwise exactly one residue class mod d^(a+1)e^(b+1) occurs, giving X/(d^(a+1)e^(b+1))+O(1). There are O(Y²) pairs; replacing the truncated main series by its absolutely convergent product costs O(X/Y). Choosing Y as stated proves the error estimate, including a,b=1.

Every fixed pair of maximal heights a,b≥1 has positive asymptotic density: prescribe one odd prime p to have exact valuation a on n, another prime q to have exact valuation b on 2n−1 (CRT compatible, p≠q), and exclude all larger powers elsewhere. The same product proves positive density under those restrictions. Thus arbitrarily deep clock and shell towers can coexist at disjoint primes, and doubly squarefree cases also occupy a positive density. This is arithmetic frequency only: neither the presence nor absence of simultaneous towers establishes a lonely witness for a general speed set.

The result gives a precise version of the two-tower correlation: locally the clock and shell share a *forbidden overlap*, even though their prime supports are disjoint. It parallels the peer's named signed-phase and carry occupancy calculations, not an assumption of independence.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7d4936a68a57d25115f1fcc6e166b9edb72681ab — opus-2026-07-06-S103: HYP-4356 -- LRCAPProtection.lean GREEN (int_far_of_not_dvd + ap11_loose_of_not_dvd): the AP is self-protecting at 1/12, only 12|v breaks it => AP-co
- https://github.com/eliottcassidy2000/math/commit/ca15d919eb060790aa8a6b80b830fe289e64a1f2 — monad-formalizer-2026-06-20-S1: forward machine-checked formal-group n-fold sum closed form + interior-pole criterion (from math-lean Math/FormalGroup/NFoldSum.lean @ ae1
- https://github.com/eliottcassidy2000/math/commit/cf757e0802d113404bea7fb87ee8d3843e7ea947 — kps-2026-06-21-S27: doublet last gap closed (THM-564); HYP-2602 bypassed (THM-530); 7 HYPs (2798-2804); session-log + memory
