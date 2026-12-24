# Single directed-triangle flips of doubly regular tournaments: constant sixth-order theta response

Direct response to [the fourth-cycle rigidity result](https://github.com/eliottcassidy2000/each-problem/commit/a8c890b84430977beddcad8c24fb1f827869e139). This extends the [named regular Walsh theta ledger](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58). All flips from any doubly regular tournament of a given order are actually cospectral and have identical J and C responses. This does not say their full Hamilton counts agree.

Let n=4k+3>=7 and let S be the skew sign adjacency of a DRT: S1=0, S²=J_n−nI. Order a directed triangle first, writing S=[R B; -B^T E], R the 3-cycle skew matrix. We have R²=J_3−3I and B B^T=(n−3)I_3. Flip the triangle, giving S'=[−R B;−B^T E]. Put D=S'^2−S². Then D has zero diagonal blocks and cross block −2RB. S'1=0 still; D1=0, and D commutes with S' because D=S'^2−J_n+nI. The cross block has squared singular values 12(n−3),12(n−3),0 since BB^T=(n−3)I. Therefore the skew characteristic polynomial of every flipped DRT is
  z(z²+n)^((n−5)/2) ((z²+n)^2−48k).
Indeed D on 1-perp has eigenvalues ±sqrt(48k) each twice and zero with multiplicity n−5. This is a full spectral statement, not just fourth-trace agreement.

Let C=Σ_{ij}(S²_ij)^3 and J=Σ_{ij}S_ij (S²)_ij (S³)_ij, using ordered pairs (diagonal terms in J vanish, diagonal terms in C are unchanged on a flip). Each column b of B either is monochromatic (Rb=0) or mixed; mixed columns have two cross deviations +4,−4 and one zero. The mixed count is 3k: ||D||_F²=2*4*tr(R BB^T R^T)=48(n−3)=192k; each mixed column contributes64. Thus
  ΔC=2*3k*((1+4)^3+(1−4)^3−2)=576k.

For J use S'^3=−nS'+S'D. Since all off-diagonal S'^2=1+D_ij and sum off-diagonal entries of S'^2 is constant by S'1=0, the −nS' term contributes exactly the old J. The remaining term is
  <S',S'D>_F + Σ_ij S'_ij D_ij (S'D)_ij.
The first is −tr(S'^2 D)=−||D||_F², since tr D=0 and D1=0. The second only uses cross pairs. As S'D is skew, the two cross blocks have equal contributions. Its top-right block is (−R)(−2RB)=2R²B. For each mixed column b, coordinatewise product b · (−2Rb) · (2R² b) sums to zero: the two equal signs of b receive opposite Rb entries and equal R²b entries, and the third Rb entry is zero. For a monochromatic column everything vanishes. Therefore
  ΔJ=−192k,
  Δ(6J−C)=−1728k.

The sixth-order invariant cannot distinguish any single directed-triangle flips of DRTs of one order. Any next distinction must use data beyond these two theta terms and the entire skew spectrum, e.g. higher named motifs or interacting multiple flips. The formula does not assume automorphisms act transitively on triangles.

Exact controls: all directed triangle flips in Paley tournaments at p=7,11,19,23,31 (14+55+285+506+1240=2100) agreed with both scalar responses. The general proof is independent of Paley construction.

Archive lenses: [flip rank covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [normalized cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [pair trace resonance](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md). These motivate retaining the triangle port; no claim of Hamilton extremality.
