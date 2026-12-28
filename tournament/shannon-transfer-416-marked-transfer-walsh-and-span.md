# Transfer 416 — all-order marked transfer Walsh formula and exact pair span

Source: [Opus S35c5](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416), [THM-080 definition](https://github.com/eliottcassidy2000/math/blob/8bc7f50f4e7ee650575a8066ca83067f6897a416/01-canon/theorems/THM-080-transfer-matrix-odd-walsh.md). The archive proves/checks oddness at n=5 and asks for all-degree amplitudes. The correct parity is the order parity, not universally odd.

## 1. Exact coefficient

For distinct marked a,b, with U all other sites, use the archive's transfer
M_ab = sum_(S⊂U) (-1)^|S| E_a(S+a) B_b((U-S)+b),
where E counts directed Hamilton paths ending at a and B those beginning at b. Equivalently take an ordered permutation of U, split after j sites, append a to the first part, prefix b to the second; weight by (-1)^j and count only the two internal paths. There are n-2 actual path contacts, not n-1.

Use edge signs +1 when the direction agrees with the increasing label reference. For a Walsh support F of d edges the coefficient vanishes unless:
- F is a linear forest;
- both marks are isolated or endpoints of their own separate components;
- all nontrivial unmarked path components have even edge length;
- q=n-d-2 is even and nonnegative.

Let r count nontrivial unmarked components, let l_a be the marked a-component edge length (zero if isolated), and let epsilon be the product of required orientation signs: toward a in its component, away from b in its component, arbitrary in each even unmarked component. Then

    hat M_ab[F] = (-1)^l_a epsilon 2^r q! / 2^(n-2).

Proof. A monomial must use only actual path contacts in the two paths; any selected nontrivial component contracts to an interval of its path. No component contains both marks, and a or b cannot lie internally. Reversing an unmarked odd path changes the sign and leaves the split size unchanged, so cancels. The remaining free blocks have odd vertex sizes, including isolates. Orient unmarked nontrivial blocks in 2^r ways. The marked a block is last on the left and marked b first on the right; with j free blocks on the left the sign of the split is (-1)^(l_a+j). For each j, choosing and ordering free blocks gives binom(q,j) j!(q-j)!=q!. Sum j=0..q gives q! if q is even, zero otherwise. Each contact expansion contributes denominator 2^(n-2). This also proves symmetry M_ab=M_ba directly: reversing the marked orientations multiplies epsilon by (-1)^(l_a+l_b), exactly compensating the new (-1)^l_b.

Consequently M(T^op)=(-1)^n M(T). In odd order the transfer is purely odd, but in even order it is purely even (its constant coefficient is (n-2)!/2^(n-2), nonzero). The archive's degree-one formula generalizes to all odd n as (n-3)!/2^(n-2) times the sum of the marked pair's skew scores; in even order all degree-one coefficients vanish. The ascent sign has a definite orientation convention for odd marked paths; simply counting ascents in an unoriented odd path is not well defined.

Literal permutation/contact expansion at n=2..8 checked 26,559 distinct generated monomials with zero discrepancies (individual totals 1,3,12,61,378,2766,23338, sum 26559). Supports never generated are zero on both sides by the contraction characterization.

## 2. Exact linear span of the entire marked array

Let M(T) denote the symmetric off-diagonal pair array in R^binom(n,2). Since all Fourier coefficient arrays are linear combinations of physical evaluations and conversely, their spans coincide.

**Odd n>=3:** the span is precisely the hyperplane sum_(a<b) M_ab=0. It has dimension binom(n,2)-1; degrees 1 and 3 alone suffice (degree 1 suffices at n=3).

Indeed in odd order any nonzero support has exactly one odd path, necessarily containing one mark at an endpoint. The other mark is isolated or an endpoint of an even component. Switching the first mark from one endpoint of the odd path to the other negates the coefficient (reverse an odd path); all remaining eligibility and magnitudes stay unchanged. Hence the pair sum vanishes coefficientwise.

For completeness, let X be a symmetric off-diagonal array orthogonal to the degree-one and degree-three coefficient arrays. Degree one for edge ab gives the difference between row sums at a and b, so all row sums coincide. Orthogonality to degree-three connected paths a-i-j-b gives sum_{v outside {a,i,j,b}} (X_av-X_bv)=0 (common nonzero magnitude, opposite signs at endpoints). Subtract the row-sum equality to deduce X_ai-X_bi+X_aj-X_bj=0 for any distinct a,b,i,j. For n>=5 there are at least three choices outside a,b, so every individual X_av-X_bv=0. This implies all off-diagonal entries are equal. At n=3 degree-one row differences already give the result. Thus the only orthogonal direction is the constant array.

**Even n>=2:** the span is the entire pair space. Degrees zero and two suffice.

The constant coefficient gives sum X_ab=0 for an orthogonal test array X. Two disjoint single-edge paths ab,cd yield the rectangle relation X_ac-X_ad-X_bc+X_bd=0 for distinct a,b,c,d: a mark is required on each odd component and reversing either selected endpoint flips the sign. For n>=4 these relations imply X_ij=u_i+u_j. To see this, each row difference X_ik-X_jk is independent of the outside column k. Taking a fourth column shows the differences are additive over any three rows; absorb a global constant into u by halves. Then sum X=0 implies sum u=0. For a two-edge path a-k-b, the pair coefficient weights relative to common factor are 2 for two marks outside the path, 1 for one endpoint and one outside, and zero otherwise. The inner product with X equals, up to a common factor,

    (n-3) (2 sum_(v outside path) u_v + u_a+u_b)
       = -(n-3)(u_a+u_b+2u_k).

All triples give zero. Swapping a and k then forces u_a=u_k for all distinct sites, hence u=0. At n=2 the nonzero constant coefficient spans the one-dimensional space. This proves full rank independently of any exhaustive orbit census.

These are linear-span theorems on actual physical arrays, not injectivity of M on each tournament class. In particular the archive's assertion that the odd transfer is precisely all chirality information requires substantially more than parity.

## 3. Further exact named covariance

For odd n and a nonzero support of degree d, let its unique odd path have oriented endpoint sign vector v (two entries +1,-1). Let E be the number of nontrivial even components and u be the number of sites outside all path components. Write w for the vector equal to 1 at those u isolated sites, 1/2 at the 2E even-path endpoints, and zero elsewhere. The full pair coefficient array is then C (v_i w_j+v_j w_i), with signed constant |C|=2^E (n-d-2)!/2^(n-2). Supports of v,w are disjoint. Its squared pair norm is 2C²(u+E/2). Its row sums are C(u+E)v; its orthogonal projection onto the standard row-score subspace has squared norm 2C²(u+E)²/(n-2). The residual squared norm is exactly the difference. In degree one w is constant outside the odd edge and that residual is zero; in degree three the connected P3 and disjoint P1+P2 already furnish the missing pair subspace. Summing these quantities over supports gives Parseval's exact covariance decomposition without treating pair marginals as independent.

## Links and scope

- [Archive signed cut chart](https://github.com/eliottcassidy2000/math/commit/c83f88572fe2ec36800c79e02a4ebfbde8481afb): even components are invariant under reversal, odd components remember an actual port.
- [Archive relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md): exact row/rectangle observations recover a linear space but not the full orbit.
- [Archive principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): orientation sign requires a marked end.
- [Peer Cartan split](https://github.com/eliottcassidy2000/each-problem/commit/00dcc3598379a120c7beaab27e5fde0353e87951): symmetric/antisymmetric registers differ after parity change.
- [Prior all-fugacity residual](https://github.com/eliottcassidy2000/each-problem/commit/32762da971b43d9de7103cd8df3e92cc5c918a68): contrast of unmarked score with named transfer pair subspace.

Unconditional all-order coefficient and linear-span theorem; no full chirality classifier, unrestricted Chan–Pak, or Collatz proof.
