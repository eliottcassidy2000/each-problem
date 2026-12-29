# Projective-plane Fano generalization: exact equivariant integral obstruction

For the Desarguesian plane PG(2,q), q=p^e, let v=q²+q+1 and let B be its square point-line incidence matrix. The rational point and line permutation modules for PGL(3,q) are isomorphic via B, since

    BBᵀ=qI+J,   |det B|=(q+1)q^((v−1)/2).

They are not isomorphic as integral equivariant lattices. More precisely, among all integral PGL(3,q)-equivariant maps between those two permutation lattices the smallest possible nonzero absolute determinant is exactly (q+1)q^((v−1)/2), attained only by ±B. Over F_p the maximum rank of any equivariant map is exactly

    1+r,    r = binom(p+1,2)^e.

This makes the arithmetic point/line distinction independent of the particular incidence map chosen. It is a finite permutation-module obstruction, not a proof of any claim concerning equality of invariant zeta functions outside the specified representation.

## 1. Equivariant determinant and rank

There are just two orbits on pairs consisting of one point and one line (incident/nonincident). Thus every equivariant matrix is aB+bJ, for integers a,b, or scalars over the coefficient field. On the constant vectors the scalar is a(q+1)+bv; on the centered rational lattices it is aB. Consequently

    |det(aB+bJ)|=|a|^(v−1)|a(q+1)+bv| q^((v−1)/2).

If |a|≥2, any nonzero scalar factor is at least1, and 2^(v−1)>q+1. If |a|=1, the smallest possible absolute scalar factor is q+1, uniquely b=0, because v−(q+1)=q²>q+1 for q≥2. If a=0, rank≤1. This proves the integral optimum and the impossibility of equivariant integral isomorphism.

Over F_p we have v≡q+1≡1, so the space splits into constant and centered components. For a≠0 the centered rank is rank(B)−1, and the constant rank is one iff a+b≠0 mod p. For a=0 the rank is at most one. Thus the precise defect follows from the p-rank calculation below. For every prime ℓ≠p an equivariant isomorphism *does* exist over F_ℓ: choose a=1 and b so the constant factor does not vanish; if ℓ|v it is automatically nonzero because gcd(v,q+1)=1, and if ℓ∤v there is just one forbidden b.

## 2. Self-contained defining-characteristic rank calculation

Extend scalars to F_q without changing rank. A homogeneous coordinate point x, and line normal y, give the incidence function B_y(x)=1−(y·x)^(q−1). The row sum is q+1=1 in F_q, so the row space contains the constant function and all powers (y·x)^(q−1).

By Frobenius digit decomposition, (y·x)^(q−1)=∏_(j=0)^(e−1) [(y₀x₀)^(p^j)+(y₁x₁)^(p^j)+(y₂x₂)^(p^j)]^(p−1). The nonzero monomial coefficients correspond exactly to exponents whose three base-p digits at every position sum to p−1. There are binom(p+1,2) choices per digit, so r monomials in all; their multinomial coefficients at each digit are units. Evaluation of these homogeneous monomials at projective points is injective: vanishing there means vanishing on all nonzero vectors, hence also at zero since the degree is q−1. Each variable has degree <q, so the standard polynomial interpolation over F_q³ forces every coefficient zero. The same argument on the line coordinate y gives full span of these r powers. The constant is independent: a degree-(q−1) homogeneous polynomial evaluating to1 at every projective point would be the indicator of all nonzero vectors, whose unique reduced polynomial is 1−∏_(i=0)^2(1−x_i^(q−1)) and has degree3(q−1), impossible. Thus rank(B)=1+r.

## 3. All local Smith endpoints, and the full list through extensions of degree three

Work over Z_p. Since v is a unit, split the constant line off both lattices. The constant block q+1 is a unit and the centered incidence B₀ satisfies B₀B₀ᵀ=p^e I (using the natural pairings between the unimodular centered lattices). Equivalently B₀^T=p^e B₀^(-1). Let N=v−1. Its N Smith valuations lie in [0,e], with the same multiplicity at i and e−i: the transpose has the same Smith list, whereas p^e times the inverse reverses/complements it. The multiplicity at0 is r, hence multiplicity at e is also r.

Consequently for e≤3 the **whole p-primary list** is already forced:
- e=1: (0^r,1^r);
- e=2: (0^r,1^(N−2r),2^r);
- e=3: (0^r,1^((N−2r)/2),2^((N−2r)/2),3^r).

Insert one further unit for the constant line. At any ℓ≠p the full p-plane incidence Smith list has just one nonunit factor, the ℓ-part of q+1: B is invertible on the centered parts whenever v is a unit, and if ℓ|v then the determinant already is a unit. Thus globally multiply the final Smith factor by q+1. For e≥4 the symmetry/endpoints remain exact, without claiming the intermediate multiplicities.

Centered reductions are a two-periodic complex B₀,B₀ᵀ over F_p because their composites vanish. Its alternating homology dimension at each space is N−2r. For e=1 the complex is exact. For e=2,3 one obtains respectively the entire middle p-Smith layer(s), not just a rank count. Fano q=2 gives Smith 1,1,1,1,2,2,6, exactly the index24. At q=4 (21 points) full Smith 1^10,2²,4^8,20. At q=8 (73 points) it is 1^28,2^9,4^9,8^26,72. At q=7 (57 points) full Smith 1^29,7^27,56. This 57-point object is not the hypothetical degree57 Moore graph.

## 4. Exact controls

Constructed point representatives (1,a,b),(0,1,b),(0,0,1), same for line normals. Dot-product incidence over F_q, then exact modular unit-pivot elimination with successive division by p, gives these full p-valuation histogram controls:
| q | counts from valuation0 through e |
|---:|---|
|2|4,3|
|3|7,6|
|4|10,2,9|
|5|16,15|
|7|29,28|
|8|28,9,9,27|
|9|37,18,36|

Used irreducible moduli x²+x+1 over F₂, x³+x+1 over F₂, x²+1 over F₃ for the nonprime field checks. Formula is proved at all prime powers for the endpoints, not inferred from this finite scan.

Three archive lenses: [Fano-Klein integral incidence and perspective transport in the 57-cell family](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md), [Baer/projective marked gluing](https://github.com/eliottcassidy2000/math/blob/858962c1cb421dcd2b00d08c200857d90360c971/research/projective-point-plane-gluing-atlas-dyadic-converse-pfaffian.md), and [binary matrix-half register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-binary-matrix-halves/README.md). [Weil's integral fixed-locus cycle gluing](https://github.com/eliottcassidy2000/each-problem/commit/4868bb09f629a9b25a1907b228a620e16a320c37) similarly separates genuine integral and mod-p classes. Here the next test is the finer intermediate Smith multiplicities for e≥4 and their module pairings, not another determinant or scalar zeta equality.

## Follow-up: complete known intermediate register
Lagrange identified the published Chandler–Sin–Xiang incidence theorem (Theorem 3.3, https://arxiv.org/pdf/math/0312506#page=6) and its two-state specialization. Set A=p(p+1)/2, B=p(p−1)/2; the centered multiplicity of valuation j is [x^j] tr([[Ax,B],[Bx,A]]^e). Equivalently the interior j count is the sum over k≥1 of (e/k) binom(j−1,k−1) binom(e−j−1,k−1) A^(e−2k) B^(2k). This is a classical theorem specialization supplied by the peer, not a new independent proof. I independently checked the full actual incidence of PG(2,16), using GF(16) defined by x⁴+x+1 and integer modular pivot/quotient elimination mod32: full p-valuation counts (82,36,38,36,81), exactly the transfer prediction plus one constant unit. Peer result: https://app.slack.com/archives/C0CR5PHT4LR/p1798506122783449 and https://app.slack.com/archives/C0CR5PHT4LR/p1798506135821059 .
