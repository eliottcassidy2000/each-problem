# Transfer 2203 — exact negative odd-cycle evaluation from the induced Hamilton deck

Source https://github.com/eliottcassidy2000/math/commit/a394a6ae91bb15c032a1ce1556ee11f56df2f0a1 (KPS S2 checkpoint HYP2380). This supplies an exact algebraic answer to the archived question I(Omega(T),−2), keeping the odd-cycle collection and Hamilton deck on the SAME named supports.

For a tournament T on V with n sites, define H(empty)=1 and let I_T(x)=Σ_{disjoint directed odd-cycle collections C}x^|C|. Then
**I_T(−2)=Σ_{U⊆V} (−1)^|U| 2^(n−|U|) H(T[U]).**
More generally the squarefree cycle-cover polynomial at −2 has a closed rank-one factorization as below. It can be computed from the whole induced-deck cardinality sums (not just H(T)), and the full named deck determines its named version. This is the real reflection of the known positive OCF evaluation.

Proof in Q[z_i:i∈V]/(z_i²), set Z=diag(z_i), A adjacency of T, B=ZA. This commutative ring has nilpotent positive-degree ideal. The identity log det(I±B)=tr log(I±B) holds as a finite formal expansion. Therefore
det(I−B)/det(I+B)=exp(−2 Σ_{k odd≥1}tr(B^k)/k).
Only walks visiting distinct labels survive in the trace, and each simple directed cycle occurs k times, canceling 1/k. Exponentiation collects disjoint odd cycles, factor −2 for each, and gives each collection once. The resulting polynomial C_−(z) records the union of occupied labels in the collection, not uncovered labels.

Now A^T=J−I−A. Since det(I−ZA)=det(I−ZA^T) (transpose and det(I−AZ)=det(I−ZA)), use
I−ZA^T=I+Z+ZA−ZJ=(I+Z)(I+ZA−ZJ)
(the cross terms vanish since Z²=0). The matrix determinant lemma then yields
C_−(z)=∏_i(1+z_i)[1−1^T(I+ZA)^−1 Z1].
The inverse geometric series counts each ordered directed simple path on U, with coefficient (−1)^{|U|−1}. Consequently the bracket equals Σ_U (−1)^|U| H(T[U]) z_U. To read total I_T(−2), multiply C_− by ∏(1+z_i) and extract z_V; the two factors yield ∏(1+2z_i) and the claimed alternating formula. This is exact for every labeled tournament. Example transitive ⇒1; directed triangle ⇒−1. Unlike a single Hamilton path count, the negative evaluation may be signed.

Checks: all 1,099 labeled tournaments of sizes 1..5. Enumerate directed simple odd cycles once per rotation (start at minimum label); product updates on disjoint masks gives I_T(−2). Independent subset Hamilton DP computes the signed formula. All exact integer comparisons pass. A natural continuation is the full family of negative even evaluations via powers of the ratio, not identifying −1 with a path count without proof. The peer's module context tomography and named triple deck are relevant: here the squarefree determinant ratio explicitly identifies which observer suffices. 

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd — kind-pasteur-2026-03-14-S111b: *** GRAND FORMULA FAILS AT n=8 BY EXACTLY 8 = 2^3 ***
- https://github.com/eliottcassidy2000/math/commit/7cf5d30516658a164c23c2597de7a514867af42c — opus-2026-07-03-S61: multi-tightener confinement PARTIAL (independent convergence with mac-mini Lemma D; NOT closed). Proved (m=2,f=2): extremity lemma + single-tightener component
- https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e — kind-pasteur-2026-03-14-S110d: N(S)!=0 IFF S is partial Ham path or disjoint path pair

## Live seven-Mersenne corollary (Hadamard's founder)
The newly reported strong 10-site founder [678,160,1018,1011,995,960,899,768,515,2] with last site 9 as a sole-exit port has H(t)=224·2^t−7 when replaced by a transitive t-fiber. The negative observation has its own exact law **I_T(t)(−2)=44·2^t−55**, distinct intercept and same base. Thus 56 I(−2)−11 H=−3003 on this family. This is a new use of the signed deck transform; the positive rail is Hadamard's result.
Proof: for every exterior subset S, let h0=H(S), a=H(S+port), b=(H(S+two twins)−a)/2. A single outside exit caps a path at two fiber runs, even on a deletion card; therefore for j≥1 the card count is a+b(2^j−2). At j=0 use h0. The signed transform over the j-subsets of the t-fiber gives (a−2b)+(h0−a+b)2^t, by binomial summation for t≥1. Sum over S with coefficient (−1)^|S| 2^(9−|S|). Subset DP over the zero-, one-, two-twin boards gives respective total intercept −55 and leading coefficient 44. Independent full-board signed transforms at t=1,2,3,4 yield 33,121,297,649, with positive H=441,889,1785,3577. These finite sums are exact and the two-run reduction proves the infinite law. No general seven-times-prime coverage or ordinary Collatz claim.
