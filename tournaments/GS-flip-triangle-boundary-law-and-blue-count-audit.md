# GS flip triangle difference is a boundary sum; directed blue parity correction
Transfer 535 — S77 (kind-pasteur, March 14) [archived record](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266). The old verified odd-order bipartition has an exact integer strengthening; the directed blue-line parity wording was stronger than the code actually checked.

Index sites 0,...,n−1. The descending backbone (i+1)→i is fixed. For a<c−1 put x_ac=1 if arc a→c is ascending. Complement all x to get T'; GS condition means x_ac=x_{n−1−c,n−1−a}. Let τ(T) count directed triangles.

For every pin tiling, GS or not, the exact signed change is
τ(T')−τ(T)=n−2−Σ_{c=2}^{n−1}x_{0c}−Σ_{a=0}^{n−3}x_{a,n−1}.
Proof: triples with no adjacent pair reverse every arc and preserve cyclicity. Those with precisely one adjacent pair a,a+1,c have cyclic status x_{ac}(1−x_{a+1,c}); complement changes it by x_{a+1,c}−x_{ac}. Summing a telescopes to x_{c−2,c}−x_{0,c}. Similarly a,b,b+1 contributes x_{ab}−x_{a,b+1}, summed b gives x_{a,a+2}−x_{a,n−1}. Consecutive triples a,a+1,a+2 contribute 1−2x_{a,a+2}. Every gap-two term cancels exactly. No approximate symmetry needed.

On GS charts the boundary sums coincide, and B=Σ_c x_{0c}=d⁺(0). Thus
Δτ=n−2−2B.
The n−2 bits on the boundary lie in distinct GS reflection orbits and are independent fair bits for uniform GS tilings. So Δτ is exactly n−2−2 Bin(n−2,1/2), and its parity is n−2. This gives the odd blue bipartition and a complete even-order triangle-difference distribution without enumeration.

The GS tournament is self-converse under vertex reflection, hence scores d_i+d_{n−1−i}=n−1. On complementing nonbackbone arcs, internal scores become n−1−d_i and the two endpoints become n−2−d_0 and d_0+1. Internal multisets agree. The endpoint multiset {d_0,n−1−d_0} equals {n−2−d_0,d_0+1} iff 2d_0=n−2. Thus **score-multiset preservation iff triangle-count preservation**, and on even n the exact count of such charts is
2^{D−(n−2)} binom(n−2,(n−2)/2), D=(binom(n−1,2)+floor((n−1)/2))/2.
This is necessary, not sufficient, for a blue self-loop. For n=4,6,8 the score-preserving chart counts are 2,24,1280; exact labeled isomorphism checks find blue-self charts 2,4,8 respectively. At n6 the four self-loop charts have H=45,41,41,45, consistent with the S77 census, not the older conflicting 10/64 report. No all-order blue-self count is asserted.

## Directed blue weights need not be even
The S77 program increments an *unordered* class-pair counter for both a mask and its complement. Complement is a fixed-point-free involution on any chart with at least one pin (n≥3), so unordered cross-edge counts are automatically even, and even self-chart counts similarly pair off. It does not prove that the number of tilings from class A to class B is even: take the transitive class A. Its sole Hamilton labeling gives the all-zero mask, which is GS and unique; its complement is a different class for every n≥3 because it has a cyclic consecutive triple. Thus the directed A→B count is exactly ONE at every n≥3. This explicitly corrects the archived claim while retaining the even undirected convention.

Scope: the exact boundary, score and parity identities are all-order. The blue-self counts n≤8 are finite checks only. They do not establish the archived extrapolation that the global Hamilton maximum is blue-self.
