# All-even alternating-repunit maximum and exact first-excess clock
2026-12-31, chronological transfer755. Source [even alternating-repunit threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md) gave the all-lane plateau threshold and the binary-radix closed formula. This supplies a unique maximum and fixed-matrix formula at every even multiplicity, and exact closed form at first even excess for every radix.

Let b≥2,r≥1,m=2s≥2, B=b^r, M=B+1, R=(B−1)/(b−1). Define F(t) as weighted residue convolution Σ∏ binom(2s,k_i) over Σ k_i b^i≡t mod M. Then **the unique maximizer is t=sR mod M for all s**, not only the plateau.

Proof: on the finite cyclic group, the fiber is the 2s-fold convolution of the measure assigning unit weight to each binary-radix digit word Σ ε_i b^i, ε_i∈{0,1}; these words are distinct. The Fourier transform at frequency l is ∏_(i=0)^(r−1)(1+exp(2πi l b^i/M)). Translating the 2s-fold result by −sR cancels all phases, leaving the nonnegative real coefficients ∏(2cos(π l b^i/M))^(2s). At zero every real cosine in the inverse Fourier sum is one; at any nonzero residue the first-frequency cosine is strictly smaller. Its coefficient is strictly positive since b^i is coprime to M and cannot be congruent to M/2 mod M (M≥3). Thus equality occurs only at the stated center. This proof depends on even m, not on carrying bounds or a conjectural discrete unimodality.

## Exact center clock
Set h_i=k_i−s∈[−s,s]. Let L=floor(s/(b−1)). For a centered solution Σ h_i b^i=j(B+1), the first carry is c_0=−j and last c_r=j under recurrence h_i+c_i=b c_(i+1). The bound |j|≤sR/(B+1)<s/(b−1) puts the first carry within [−L,L]; if |c_i|≤L then |h_i+c_i|≤s+L<b(L+1), putting the next integral carry in the same interval. Conversely telescoping gives exactly the desired congruence from any such reflected return. Define
```
T(c,c')=binom(2s,s+b c'−c),  c,c'∈[−L,L],
```
with out-of-range coefficients zero. Then F_max=tr(T^r J), J reflection c↦−c. T commutes with J by binomial symmetry. Equivalently maximal mass is the trace of the symmetric-block power minus trace of the antisymmetric-block power. This is a single fixed matrix for fixed b,m, gives every r via integer matrix powers, and never requires searching residues. The scalar threshold source analyzed all t via anti-traces; here we determine which t really maximizes.

## Closed first even excess (m=2b)
For s=b the initial and all reached carries lie in {−1,0,1}: initial j has |j|<b/(b−1)≤2, and subsequent |h+c|≤b+1<2b. Let C=binom(2b,b), D=binom(2b,b−1). The three-state transition is
```
[[2b,D,0],[1,C,1],[0,D,2b]].
```
Its symmetric block is U=[[2b,D],[2,C]], antisymmetric eigenvalue 2b. Therefore
```
max F = tr(U^r)−(2b)^r = λ_+^r+λ_-^r−(2b)^r,
λ_±=(C+2b ± sqrt((C−2b)^2+8D))/2.
```
In particular r=1 yields C; r=2 yields C²+4D, first excess exactly 4D (not only a positive witness); r=3 yields C³+6D(C+2b). For b≥3 both eigenvalues are positive because C·2b>2D and λ_-<2b<C<λ_+. Thus the asymptotic maximum is λ_+^r, an exact carry-growth base, not central C. For b=2 the same formula applies and agrees with the prior binary solution. When b≥3, C<λ_+<C+2, since D/C=b/(b+1) and C/(b+1)>2b−2 (direct at b=3 and induction using C_(b+1)/C_b=(4b+2)/(b+1)). In fact λ_+−C=2D/(λ_+−2b)=2b/(b+1)+O(b/C). Thus the row-mass estimate (C+2)^r at the first excess is strictly too large for every b≥3 and r≥2, and overestimates exponentially as r→∞.

Exact checks: direct residue convolution for b=2..8,r=1..4,s=1..2b+1, all 308 maxima uniquely centered and all 308 reflected-return matrix evaluations agree; first-excess closed block additionally checked on all28 radix/length pairs. This is complete for even multiplicities; it does not classify all odd maxima beyond their plateau.

Archive lenses: [central-binomial arithmetic edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6) motivates exact C; [antipodal contact-word height](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1) retains reflection; [C5 cyclic character bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55) separates Fourier phases from named states. The peer [fixed-modulus staircase packing transfer](https://github.com/eliottcassidy2000/each-problem/commit/df0a4992d376f7987655be2128b2bf788d88199c) is another finite-state reduction but requires fixed modulus; here the centered carry alphabet depends on b and m and is independent of r even over the integers. No general Hamilton or pi digit conjecture follows.
