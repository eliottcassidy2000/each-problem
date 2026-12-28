# Transfer 830 — the trisection map's full integral normalization and a single-square trace detector

Historical source: [kind-pasteur 2026-07-20 S128c99, THM-1335](https://github.com/eliottcassidy2000/math/commit/2dccc2d101844b69bb92f89a791bba4dd9031a9b), read theorem and exact trace-fit and trisection scripts. The source explicitly leaves trace propagation and the exact regular register unresolved; the previous [Transfer 797](https://github.com/eliottcassidy2000/each-problem/commit/6864e997d3d6efde1ceba8a498d707e63be12fd9) already settles the monomial pole staircase and third centroid failure, so those are not new claims. Here we obtain the whole finite normal carrier, an integral basis, its omitted divisor, and a criterion applicable to arbitrary linear combinations, not just single monomials. All results concern the literal archived polynomial map and its function-field trace, not a general assertion about Keller maps.

Set u=1+xy, A=C[x,y,z] and R=C[a,b,g] with coordinates pulled back by the specified F:

a=u³z+y²u(4+3xy), b=y+3xu²z+3xy²(4+3xy), g=2x−3x²y−x³z.

Write L=27a²g²−18abg+16a+b³g−b², P=4−3bg. The archived x-cubic is Lx³+Px−2g=0. A direct symbolic expansion checks det JF=−2 and both master identities; the following arithmetic uses only this displayed map.

## 1. Three-generator basis for the normalization

Define s=xz+3y and r=x²z+3xy. Then the full integral closure of R in C(x,y,z) is

B=C[y,z,s,r,g]=R[y,r]=R·1 ⊕ R·y ⊕ R·r.

In particular this is finite free of rank 3, not the one-generator cubic carrier with an apparent leading-coefficient pole. Its trace Gram determinant in the displayed basis is −9L.

Proof. Let v=x/u. The two source relations become

y=b−3av, D=1/u=1−bv+3av², 2av³−bv²+2v−g=0.

The cubic is irreducible over C(a,b,g), since as a primitive polynomial in C[a,b,g,v] it is linear with unit leading coefficient in g. The source variables recover rationally by x=v/D, y=b−3av, z=aD³−y²D²−3y²D. Thus the extension has degree 3. The source polynomial r=2−g/x reduces in the v-cubic to

r=bg+(b−3ag)v−2av².

The determinant of the columns 1,y,r relative to 1,v,v² is 6a². Explicit exact multiplication gives

y² = b²/2 + (9ag+b)y/2 − 9ar/2,
yr = (6ag+b²g−4b)/2 + (9ag²−bg+4)y/2 − (9ag−2b)r/2,
r² = g(36ag+3b²g−26b)/6 + g(27ag²−9bg+8)y/6 − (9ag²−4bg−4)r/2.

These polynomial structure constants prove that the free rank-three module is a subalgebra and all its elements are integral over R. Conversely, literal expansion of a,b in the source yields

b=−8y+3s+6yr−3y²g,
a=z+3ys−5y²+3y²r−gy³.

Thus R[y,r]=C[y,z,s,r,g]. Newton traces in v give the symmetric Gram matrix

    [3,          3b/2,              (3bg+8)/2]
    [3b/2,       9(b²−8a)/4,       (9b²g−36ag+4b)/4]
    [(3bg+8)/2,  (9b²g−36ag+4b)/4, (9b²g²+32)/4].

Its determinant is −9L (also follows by multiplying the monic v-discriminant −L/(4a⁴) by (6a²)²). The polynomial L is irreducible: as a quadratic in a its discriminant is 4(4−3bg)³, nonsquare over C(b,g), and its coefficients are primitive. This squarefree discriminant already implies maximality over every discrete valuation of R: the index of a larger integral lattice would contribute a square factor. To avoid any global reflexivity assumption, the next section proves full equality directly inside the normal source ring.

## 2. Exact escape normal form and omitted divisor

In the rational coordinate t=1/x we have

z=−3yt+2t²−gt³, s=t(2−gt), r=2−gt.

Consequently B is contained in C[y,g,t]. The map t=0 on B has image C[y,g] and kernel I=(z,s,r−2): these generate the kernel because the remaining generators y,g are algebraically independent. Moreover

xz=s−3y, xs=r, x(r−2)=−g.

Thus xI⊂B. Since A=B[x], descending elimination of the largest x-power writes every h∈A UNIQUELY in the form

h = h₀ + Σ_{i=1}^m c_i(y,g)x^i,    h₀∈B, c_i∈C[y,g].

For existence, split each leading coefficient of x^i into its residue c_i modulo I and an I-part and lower the I-part by one degree using xI⊂B. For uniqueness, substitute t=1/x: h₀ has no negative t-powers and the remaining distinct negative powers have coefficients in the genuine polynomial ring C[y,g]. Hence A∩C[y,g,t]=B, and the normal form declares exactly the escaping order, not an upper bound. If an element of the fraction field is integral over R, it is integral over A, which is normal, and hence is in A. It is also integral over the t-adic valuation ring (R is contained in that ring), so its Laurent expression cannot have a negative t-power. Therefore it lies in B. This finishes the proof of the full integral closure.

The source Spec A is exactly the open complement in Spec B of the plane V(I)≅A²_{y,g}. On each of the three opens z≠0, s≠0 or r−2≠0, one of the displayed xI relations recovers x as an element of the localization, giving inverse isomorphisms. Nothing over V(I) occurs in the source since xs=r would read 0=2. Near V(I), r is invertible and t=s/r is a regular coordinate; B[1/r]=C[y,g,t,1/(2−gt)]. Thus the normalization is smooth (this chart covers the omitted plane, and the other charts are open subsets of the smooth source). The omitted plane maps to L via

a=y²(1−gy), b=y(4−3gy), g=g.

It is generically one-to-one there since b−9ag=P y. The Jacobian of the chart (t,y,g)→(x,y,z) is t, so the Jacobian of its finite map to (a,b,g) is −2t. In this explicit finite model the omitted plane is the simple ramification divisor. This is a geometric refinement of the source's scalar discriminant; no target coordinate is silently inverted on the omitted plane.

## 3. A single squared trace detects integral regularity, sharply

Let T be the (unnormalized) cubic field trace. For arbitrary polynomial h (not just monomials):

T(h²)∈R  if and only if  h∈B.

More precisely, if its escape normal form has m≥1 and c_m≠0 then T(h²) has a pole of exact order m at L. Its leading residue in the function field of L is

(L^m T(h²))|_L = 2(−P)^m c_m(y₀,g)²,     y₀=(b−9ag)/P.

Proof: the archived cubic near a generic point of L has a finite branch and two escaping branches x_±=±sqrt(−P/L)−g/P+O(sqrt(L)), both with y→y₀ and the same g. This follows directly by Newton expansion of Lx³+Px−2g and the finite-model chart above. The finite branch is regular in the polynomial source coordinates. By the exact normal form, h has leading term c_m(y₀,g)x^m on the two escaping branches. Their squared leading terms add without cancellation; independent generic (y₀,g) ensures the leading coefficient is nonzero. Hence the residue formula and exact pole. If h∈B, all powers are integral and their trace lies in R since R is integrally closed. No assertion that T(h) itself suffices: x has identically zero trace but T(x²)=−2P/L. The test also explains why previous polynomial coordinate traces were insufficient to propagate centroidity.

For example x³z+3x²y=2x−g has escape degree 1 despite its two separately more singular monomials; its squared trace has simple pole with residue −8P. The cancellation xz+3y=s is genuinely integral, and multiplying once by x gives integral r, but multiplying twice gives 2x−g, which is not integral.

## 4. Cross-archive lenses

* [Pointed normalization as structural inverse](https://github.com/eliottcassidy2000/abstract-structures/commit/cfe07f047f419d1fac87fd81daeca5b4011f2f14) preserves a marked chart; here the exact inverse needs the named local contact z,s or r−2 rather than a scalar discriminant.
* [729 De Moivre quintic Smith layer](https://github.com/eliottcassidy2000/numerology/commit/8dcab9d97a6db244be813832efc4295165b19518) separates a generator's order from an integral basis by a discriminant-square tariff; the basis 1,y,r removes the apparent a⁴ denominator without a residual square factor.
* [Nested-window conductor translation](https://github.com/eliottcassidy2000/translations/commit/eb189fd510c64fa5ddd8d43370f629b15e72bd91) illustrates an actual named guard being stronger than a count: our three local denominators are literally sufficient to recover x and precisely fail on a plane.
* Peer [Fano sheets and Dickson discriminant](https://github.com/eliottcassidy2000/each-problem/commit/e91627fb03a19c72eca7161dfa6153e4cf87db5f) keeps reflection-sheet data behind a discriminant. The cubic v discriminant only gives the branch locus; the new integral basis identifies the actual missing plane and the escape order, analogous to retaining the physical sheet.

## 5. Replay and next direction

Symbolic rational polynomial reductions modulo the v-cubic gave the three multiplication identities, six independent Gram entries and determinant. Direct polynomial substitution confirms the two a,b identities, both master cubics and three contact identities. The old trace fit T(z) matches exactly; T²(z) and T³(z) reproduce Transfer 797, including the specialization L*T³(z)→98280 at b=0,g=1,a→−16/27. No new claim for the already solved third-iterate pole.

Next: apply the explicit normalization to the composed finite covers and ask for their omitted divisor lattice. One normalization step is solved, not a uniform statement on all Keller maps or a general conjecture solution.
