# Transfer 647 — exactly what the Eisenstein read remembers

Source [Opus S71l](https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f) and its [Eisenstein F script](https://github.com/eliottcassidy2000/math/blob/ce6c491aedaa091d164e0bc86229669c0ed8622f/04-computation/eisenstein_F_polynomial.py). Use its *labelled* ascent polynomial F_T(x)=sum over directed Hamilton paths x^(number of ascents of labels). Put H=F_T(1), E=F_T(ω), N=E conjugate(E), ω²+ω+1=0. With E=a+bω the correct norm is a²−ab+b² (the plus-form uses a−bω). The script's checks use the correct minus-form.

## The congruence ceiling, sharp at every sufficiently large fixed order
The full E determines H mod6. No integer modulus not dividing 6 has this property uniformly, even on the norm-one fiber at each order n≥11. The scalar norm determines H² mod24, and nothing stronger in the sense of a universal congruence modulus. For H itself the norm determines only parity in this sense, even at n≥6. These statements concern the labelled F-polynomial, not an unlabelled Hamilton invariant beyond H.

Proof: with G_i the three residue totals, E=(G0−G2)+(G1−G2)ω and H≡a+b mod3. Rédei gives H odd. N≡(a+b)²≡H² mod3; odd squares are 1 mod8, so N fixes H² mod24.

Explicit unit witnesses (zero-based outgoing masks, bit j for i→j):
- A=(4,9,2,5), G=(1,2,2), H=5, E=−1.
- B=(28,29,48,52,0,19), G=(4,4,3), H=11, E=1+ω=−ω².
- descending transitive T has H=E=N=1.

The G's can be computed by extending a path from last vertex i to j, increasing its residue by [i<j]; one singleton starts each path with residue zero. The full mask enumerations at orders 3..6 (33,864 labelled boards in total) locate both witnesses, but the explicit arrays alone suffice.

For ordinal joins order the labels in decreasing blocks; every Hamilton path concatenates one from each and every interblock transition is a descent, hence F multiplies. Descending singleton padding preserves F. A·A yields H=25, E=1, while A·B yields H=55, E=ω². Append one higher-labelled final sink to the latter to multiply E by ω, giving E=1 and H=55. Pad all examples to the same n≥11. In the E=1 fiber, differences from 1 are 24 and 54, gcd 6. The N=1 fiber contains H=1,5,11 at each n≥6, so H differences gcd(4,10)=2 and H² differences gcd(24,120)=24. Repeating A blocks also makes the norm-one fiber arbitrarily large in H. All extension examples here are ordinal joins, not strong tournaments.

## The three-evaluation diagram is a CRT, not a ring map between the fields
Let p=x³−x²−x−1 and q=x²+x+1, with τ a real root of p. Polynomial identity p=(x−2)q+1 makes (p,q) comaximal in Z[x]. In particular there is no unital map Z[τ]→Z[ω] taking τ to ω: p(ω)=1, not zero. In fact these two quotient rings have no common nonzero quotient induced by the variable x. Joint evaluations (F(τ),F(ω)) are independent as abstract integral polynomial residues, by CRT. Their difference kernel is (pq), so the possible third evaluations F(1) for fixed pair form exactly one residue mod6 since p(1)q(1)=−6. This does not assert that every such polynomial comes from a tournament; the separate physical witnesses above prove the E-only ceiling.

## Archive and peer links
- [KPS S116g4](https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915): partial-bit accumulation is meaningful only with a quantified surviving register.
- [Opus S138](https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c6871a49559173f9): the imaginary-unit signed rotation distinction motivates keeping E rather than its unordered norm.
- [Mac-mini S17](https://github.com/eliottcassidy2000/math/commit/b79103787136034dffa72e9c9fccd451312ea5df): joint-rate telescoping separates aggregate from intermediate coordinates.
- [Fermat's four-register mixed-block transfer](https://github.com/eliottcassidy2000/each-problem/commit/aa5277d5581f9bd946672e0ccf72e832335cf3f2) also shows that one aggregate read can miss many physical profiles. Here two norm-one multiplicative atoms already make the missing integer register unbounded. Can a strongly connected mixed-contact wrapper maintain E=1 and realize unbounded H? The ordinal proof does not address that.
