# Transfer 1802 — exact composite antipodal-grid obstruction
Source: https://github.com/eliottcassidy2000/math/commit/3a619b4901c9874885fa26b99f14c5575727e9ef (Opus S553b). The non-unit hole in the transversal argument can be completely read at that modulus, rather than guessed from its missing pairs.

Let q=2n−1 odd ≥5, V a speed bank with no residue 0 mod q. For each prime p|q with q/p>1 put C_p={multiples of q/p mod q other than 0}. Then no time a/q, 1≤a<q, is safe at threshold 1/n **iff**
(i) V meets every unit antipodal pair {u,−u}; and
(ii) V meets every C_p.
If a speed is 0 mod q, all times on the grid are blocked without either test.

Proof: for a unit a the bad residues are exactly 0,±1 since q/n=2−1/n. Multiplication by a is a permutation, so all unit multipliers are blocked exactly by (i). If a has gcd g>1 with q, reduce a/q to denominator d=q/g ≤ q/3<n. At this denominator the sole bad residue is zero. Every proper divisor d>1 divides some q/p>1, so (ii) blocks them all, and each q/p is itself tested. The sets C_p are mutually disjoint (lcm(q/p,q/p')=q) and disjoint from units. Thus the minimum number of nonzero residue carriers is φ(q)/2 plus the number of primes p with q/p>1. For prime q the second number is zero. For composite q=p^k the additional requirement is exactly one carrier with valuation k−1.

**Exact count.** For distinct speeds in [1,q−1], the generating polynomial of grid-blocking banks by cardinality is
```
((1+x)^2−1)^(φ(q)/2) × product_{p|q,q/p>1} ((1+x)^(p−1)−1)
× (1+x)^(q−1−φ(q)−sum_{p|q,q/p>1}(p−1)).
```
Independent disjoint categories give this directly. At q=27 it is (2x+x²)^10(1+x)^6. Hence among thirteen-subsets of [1,26], exactly 181760 block the entire 27-grid, including but far beyond the 8192 antipodal transversals. The minimum carrier budget is 10, leaving three slots. At q=15 the formula yields 512 seven-subsets; it contains the nonunit missing-pair mechanism explicitly. None of this equates grid blocking with failure of the conjecture: it is only a necessary screen for a hypothetical counterexample.

Replay: for every odd q=5..19 enumerate all (q−1)/2-subsets of [1,q−1], test all q−1 multipliers via n min(r,q−r)≥q, compare with (i),(ii). All 66194 banks agree. Counts for q=5,7,9,11,13,15,17,19 are 4,8,16,32,64,512,256,512. Polynomial coefficient at q=27 computed by integer convolution.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083 — oracle-2026-06-01-S515b: broadcast n=18 findings
- https://github.com/eliottcassidy2000/math/commit/cdd7bfc3579cf847905af71cfafd25fd02427e0a — opus-2026-03-16-S90bx: dual pair products — V*V=16,48,240; Bott duals product=20160=|A_8|; F*L=F(2n) is doubling
- https://github.com/eliottcassidy2000/math/commit/3165f8e27fcdb9bf74c2601c642dac07e1a6c6d2 — opus-2026-07-03-S52: the 13-comb lever = the Eisenstein resonance (14 = primitive 6th root mod 183=Phi_6(14); 14*13=-1); deep well lonely ONLY at 14/183 (census q<=45 fails at 1/15); number-type/tournament/covering-time trichotomy; HYP-4047 + reflection + OPEN-Q-110 update

Peer bridge: Ramanujan's bounded composite correction retains separate prime-power channels. Here distinct coatom carriers cannot merge except through a zero residue.
