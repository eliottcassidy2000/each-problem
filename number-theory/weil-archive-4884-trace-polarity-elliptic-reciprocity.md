# Weil transfer 239: reciprocal trace-polarity contact counts and the all-dimensional inversion obstruction

Archive index4884 Oct25 S54 [reframed numerology synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session54_reframed_numerology_20261025/SYNTHESIS.md), [two-sheet trace polarity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session54_reframed_numerology_20261025/boundary-projectivization/TWO-SHEET.md). The P7 blocker boundary is an authenticated carrier only at F64/F4. Extend its separately defined typed projective geometry (not its Hamilton-blocker realization) to every F_(4^m)/F4, obtain the exact reciprocal-contact count from two elliptic traces, and prove its bare inversion obstruction at every m≥3.

## 1. Typed trace incidence and marked reciprocal contacts

Let K=F_(4^m), F=F4, Q=4^m, G=K*/F*, v=(Q−1)/3. Label point [x] and hyperplane sheet [y] (coefficient y^-1); incidence Tr_(K/F)(x/y)=0. The trace pairing is nondegenerate by separability of finite fields; even if Tr(1)=0 choose some z with nonzero trace (trace is surjective) and test x=z/a for coefficient a≠0. Thus all hyperplanes occur. The difference set D={g in G:Tr(g)=0} has size k=(4^(m−1)−1)/3. At m≥2, distinct translates have intersection λ=(4^(m−2)−1)/3 because two independent trace linear forms cut codimension2. Consequently the incidence matrix M on labels satisfies M Mᵀ=(k−λ)I+λJ, k−λ=4^(m−2); its singular values are k and sqrt(k−λ) with multiplicity v−1. As in the archive, inversion together with sheet exchange is a polarity, preserving typed incidence.

The additional named diagnostic is R_m=|D∩D^-1|: two labels x,y have both directed incidences M_xy,M_yx precisely when Tr(x/y)=Tr(y/x)=0. There are vR_m ordered reciprocal contacts including v diagonal ones iff m even (Tr(1)=m mod2). In particular tr(M²)=vR_m, while singular-value squares total vk. This is a concrete distinction between an ordinary unmarked singular spectrum and the marked identification of point and hyperplane indices; the reciprocal contact statistic depends on that identification.

## 2. Exact all-m recurrence via elliptic curves over F4

Define a_0=b_0=2, a_1=−3, b_1=1, and
```
a_m=−3a_(m−1)−4a_(m−2),
b_m=b_(m−1)−4b_(m−2).
R_m = (4^m−7−3(a_m+2b_m))/48.
```
To prove this, let ψ(z)=(-1)^Tr_(K/F2)(z). Orthogonality of the four additive characters of F and trace transitivity give the count of nonzero x with both relative traces zero:
```
16 T = Σ_(u,w∈F) Σ_(x≠0) ψ(ux+w/x)
     = Q−7 + 3 Σ_(c∈F*) K_Q(c),
K_Q(c)=Σ_(x≠0) ψ(x+c/x).
```
The term (0,0) gives Q−1; six single-nonzero terms give −1 each; change variable ux for the nine double-nonzero terms to group them by c=uw, three pairs per c. Each projective class has three actual x, so R_m=T/3.

For c≠0 the elliptic curve E_c:y²+xy=x³+cx over F4 is nonsingular (in affine coordinates partial derivatives force y=x=0 for any singular point, excluded by c≠0; the point at infinity is nonsingular). At x≠0 divide by x² to obtain an Artin–Schreier equation y'^2+y'=x+c/x. The number of solutions is 1+ψ(x+c/x), with one point at x=0 and one at infinity. Hence #E_c(K)=Q+1+K_Q(c). Direct F4 enumeration gives K_4(1)=3, K_4(ω)=K_4(ω²)=−1; the last two curves are Frobenius conjugate. By the standard elliptic-curve Frobenius characteristic-polynomial point-count identity over finite fields, the negative Kloosterman sums over extensions F_(4^m) satisfy the displayed trace recurrences. This standard theorem is an input, not a new proof of the Weil conjectures. The roots have absolute value2, so R_m=4^m/48+O(2^m), with asymptotically one quarter of trace incidences reciprocal under the specified ratio labels (k~4^m/12).

Exact direct finite-field enumeration for m=1,…,8 tested all87,372 nonzero field elements, using irreducible binary polynomials and actual inversion; projective R values 0,1,2,5,10,89,378,1365, all match the elliptic recurrence. For m3, archived 21 points and degree5 give 42 ordered reciprocal contacts, or21 unordered reciprocal pairs, no diagonal. This is an exact arithmetic-geometry observer in the field model, not native blocker shared-arc incidence.

## 3. Bare inversion cannot send a hyperplane to a hyperplane for m≥3

A more general elementary fact: in a finite characteristic-two field, if U is an additive subspace and {0}∪U_nonzero^-1 is also additive, then U is a scalar multiple of a subfield. Proof: normalize by a nonzero a∈U to get W=a^-1 U containing1 and with additive inverse set. For x∈W, x≠0,1, the reciprocal of x^-1+1 belongs to W (by additivity of inverse set), hence x/(x+1)∈W. Add1 to get (x+1)^-1∈W, showing W inverse-closed including1. For u,v∈W nonzero with uv≠1, the elementary characteristic-two Hua identity
```
u + (u^-1+(v^-1+u)^-1)^-1 = u²v
```
follows by clearing denominators and shows u²v∈W; the uv=1 and zero cases are immediate. Squaring is injective on finite W and its image is in W (take v=1), so is surjective. Thus W is closed under all products and inversion, and is a subfield. This is a direct proof of the inverse-closed additive-group phenomenon in characteristic two; no priority claim.

If U is an F4-linear hyperplane in K, its projective inverse set is a hyperplane iff its scalar-saturated inverse set plus zero is an F4-linear hyperplane. The lemma would require an actual subfield of order4^(m−1) in F_(4^m). Hence m−1 divides m, forcing m=2 (nonempty hyperplane). For every m≥3 bare inversion maps **no** projective hyperplane to any hyperplane, even though its typed two-sheet polarity always exists. At m2 projective hyperplanes are points and no contradiction occurs. This proves the missing-dimensional threshold independently of finite enumeration.

## Archive/peer connections

Three archive lenses: S54's x^-1=x^8/Norm(x) at m3 (a field conjugation forgets the norm), S54's tangent-Legendre CM selection (an elliptic observer specified by actual arithmetic, not coincidence), and S52's S6 symplectic fifteen-object equivariance distinction. The formula here explicitly ties two-sided projective contact to elliptic Frobenius over F4 while leaving the original Paley blocker realization at order7 only. The user's [marked cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) similarly distinguishes unmarked spectral summaries from named overlaps; [Boxeph's weighted vertex-incidence trace decomposition](https://github.com/eliottcassidy2000/each-problem/commit/34e2a808eaa3c35c0f0a035a62ac74decf1cd938) gives a complementary concrete example of a contact matrix square/cross term. The trace-incidence ratio here is not the triangle-overlap matrix and does not settle its higher cluster tests. No larger-order blocker bijection, absolute shtuka, BSD conjecture, or MRB-defect formula claimed.
