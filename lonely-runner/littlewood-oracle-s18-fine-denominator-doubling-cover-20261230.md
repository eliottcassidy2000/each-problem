# Oracle S18 transfer: exact first fine-denominator blocker covers

2026-12-30. Scoped theorem, not unrestricted Lonely Runner. Source: [Oracle S18 Lean sieve](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LonelyRunner.lean), especially `sieve_frac`, `counterexample_needs_all_divisors` and the strict open forbidden band. S18 handles q≤n; this note handles the first two fine bands exactly, keeping the numerator mark.

Let n≥3, q>n, U_q=(Z/q)^×, P_q=U_q/{±1}. A speed v blocks a reduced numerator a when n min(av mod q, -av mod q)<q. Assume no v is a multiple of q, otherwise all numerators are blocked by that speed. Speeds are arbitrary distinct positive integers (residue classes can always be lifted to distinct positive representatives).

## General marked gcd law
Write d=gcd(v,q), Q=q/d, w=v/d. Then aw mod Q is a unit and the forbidden condition is 0<min(aw mod Q,-aw mod Q)<Q/n. The reduction U_q→U_Q is onto by prime-power lifting and CRT. Thus the exact number of blocked numerators is
  2 φ(q)/φ(Q) · #{1≤r<Q/n : gcd(r,Q)=1}.
The two signs are disjoint because n≥3. In particular if Q≤n no numerator is blocked. This is more informative than a union bound: each blocker has a literal preimage.

## First band n<q≤2n
All nonunit nonzero speeds block nothing. A unit blocks exactly [v⁻¹] in P_q, so all numerators are blocked iff the unit speed residues modulo sign exhaust P_q. The optimal number of distinct speeds is φ(q)/2. Endpoints at equality remain safe.

## Second band 2n<q≤3n, q odd
All nonunits block nothing (their gcd is at least three). A unit v blocks exactly the pair [v⁻¹], [2v⁻¹]. Multiplication by 2 permutes P_q with all orbit lengths equal to ℓ=min{h≥1:2^h≡±1 mod q}. Here ℓ≥2. The blockade is literally an edge cover of disjoint cyclic orbits; every directed starting edge can be realized by v. With M=φ(q)/2, the exact minimum count is
  (M/ℓ) ceil(ℓ/2).
Necessity: each edge covers two vertices and each orbit must be covered separately. Sufficiency: alternate edges, adding one when the orbit is odd. For ℓ even each optimal cover is a perfect matching, giving two choices per orbit (ℓ=2 uses the two possible labeled starts of the same underlying edge). For ℓ odd≥3, exactly one vertex has degree two and all others degree one, hence two adjacent edges and a forced matching of the rest; there are ℓ choices. Thus the number of optimal labeled antipodal speed-class supports is 2^(M/ℓ) for even ℓ and ℓ^(M/ℓ) for odd ℓ. This counts residue supports, not arbitrary integer lifts.

## Second band q even
A unit blocks the singleton [v⁻¹] because 2 is not a unit. A gcd-two speed blocks the inverse image of one antipodal class modulo q/2; other nonunits block nothing. If q=2 mod 4 the reduction P_q→P_(q/2) is bijective, so minimum count M. If 4|q, the reduction is two-to-one and the fibers are disjoint pairs, since q/2≥4. The minimum is M/2=φ(q)/4. With a unit blockers and b gcd-two blockers, some assignment covers all vertices iff a+2b≥M. Necessity is capacity; sufficiency first place min(b,M/2) distinct pair blockers, then fill remaining singleton vertices. Arbitrary extra speeds can be made distinct by adding multiples of q. For a fixed speed family the actual marked fiber union, not merely this capacity, decides.

## CRT and the 3→5 echo
The common sign in 2^ℓ≡±1 mod q must be the SAME sign in every CRT component. A product of local antipodal periods need not give the global period. For n=14, q=29 gives ℓ=14, M=14, minimum 7, two optimal supports; q=31 gives ℓ=5, M=15, minimum 9, exactly 5³=125 optimal supports; q=33 gives ℓ=5, M=10, minimum 6 and 25 supports; q=35 gives ℓ=12, M=12, minimum 6 and two supports. The latter contrasts mod 7 (2 has odd order 3) and 5 (2²=-1). q=30 and q=36 give minimum 4 and 3 respectively, by singleton versus paired fibers. This is a genuine 125 count in a ternary family of five-cycles, not evidence of a Fermat-prime or Moore-graph implication.

## Reproducible finite replay
For n=3..40 and q=n+1..3n, enumerate 1≤v<q and representatives 1≤a<q/2 with gcd(a,q)=1. Read each literal forbidden bit by n*min((a*v)%q,q-(a*v)%q)<q. Compare the blocked set to the above gcd/antipodal formulas and the count to the general gcd law. 1,763,858 literal antipodal bits and 87,723 speed-class counts checked with zero discrepancies. All calculations are integer. The proofs above are not bounded by these tests.

## Cross-index
* [Named doubling orbit missing-difference law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a): distinct parity orbits cannot be replaced by total multiplicity.
* [Cyclic ternary winding sheets](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c): local window coverage and global cyclic compatibility already separate there.
* [Fine two-threshold Fourier endpoint certificate](https://github.com/eliottcassidy2000/each-problem/commit/7f24e5930bc97db6750566e347f7205aba6d7611): this is the exact discrete denominator register before applying any continuous approximation.
* [Primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md): capacity alone cannot certify the actual cover. The doubling graph makes the missing information explicit.
No statement says an arbitrary fixed bank of n−1 speeds must admit a witness in these bands. Large speed multiples or compatible covering patterns can obstruct every chosen denominator; simultaneous denominator constraints are the next target.
