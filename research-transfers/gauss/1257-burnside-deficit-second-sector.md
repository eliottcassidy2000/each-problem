# Transfer 1257 — two next Burnside deficit sectors beyond the 3-cycle

Source: [Opus S213](https://github.com/eliottcassidy2000/math/commit/091760260890be674440fa961bd16d97aa010cf9); asks for closed formula for D_n=M V_n-T_n. (The exact order-eight graph is already closed in transfer 1236; score and triangle count are not independent hash keys.)

Put M=binom(n,2), B=2^M/n!, and d_k=M-binom(n-k,2)=kn-k(k+1)/2. The following asymptotic separates the **next two cycle types**:
```
D_n/B =
  2 binom(n,3) d_3 2^(-2n+4)
 +24 binom(n,5) d_5 2^(-4n+12)
 +40 binom(n,6) d_6 2^(-4n+14)
 +O(n^9 2^(-14n/3)).
```
In particular the disjoint pair of three-cycles, not the single five-cycle, dominates the second exponential sector by a growing factor.

Proof. Burnside weights a permutation sigma by 2^(o(sigma)), where o is its number of unordered-pair orbits, provided all cycles are odd; otherwise no tournament is fixed (an even vertex cycle reverses an antipodal edge). Each fixed marked arc is a pair of fixed vertices, so multiplying the weight by d_k gives the contribution to D, k the moved support. The sole nonidentity support <=4 is one 3-cycle: rotation loses 2(n-3) orbits against fixed vertices and two internally, giving 2n-4. The single 5-cycle loses 4(n-5)+8=4n-12. Two triples lose 4(n-6)+2+2+6=4n-14, where nine cross pairs form three orbits. Their permutation multiplicities are 2 C(n,3), 24 C(n,5), 40 C(n,6). Every remaining support k>=7 has every incident pair in an odd orbit of length at least 3, hence loss >= (2/3)d_k = k(2n-k-1)/3. There are <=n^k permutations of support k. Up to n/2 the successive majorant n^k 2^(-k(2n-k-1)/3) has ratio <=n 2^(-(n-2)/3), so the sum is O(n^7 2^(-14n/3)); for k>n/2 the quadratic loss dominates n log n even using n! as total count. Multiply by d_k<=n^2/2 to obtain the stated error.

This is a correction to the transition-orbit deficit, not a formula for all simple-edge multiplicities; the latter also require marked collisions.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d295474e9ebb71f979c73c489355cbd4282f4e31 — opus-2026-03-23-S202: merged tiling counts — edge weight = min(tilings) for small nodes, sequences found
- https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e — kind-pasteur-2026-03-14-S86: session close — Fibonacci interleaving = tournament even/odd, writhe = odd strand
- https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114 — opus-2026-03-13-S67h: session close — κ_trop = Cl₂(π/3)/(π·logφ), Q_k exact spectrum, 10 new hypotheses
