# Primitive-recursive split-prime and marked-line compiler for the first surface descent rung

This is an effective refinement of **part of** §2, Proposition `cubic-point-torsor-lift` in [Glazer/Astra, pinned manuscript 0b14f7cb](https://github.com/elliotglazer/astra-6-3-math/blob/0b14f7cbf6266145f800932de93160943de5de23/cubic-surfaces/manuscript/cubic-surfaces.tex). That proposition chooses two large split primes, two prescribed residual line types, and a rational line matching local neighborhoods while avoiding a finite exceptional geometric set at every other prime. We eliminate the unbounded prime/row approximation searches in that segment. **Input includes explicit local line-neighborhood boxes and good-model data**; deriving uniformly bounded such boxes directly from arbitrary positive torsor decisions, and quantifying the later cyclic-cover and zero-cycle steps, are separate tasks. This is not an independent proof of the global existence theorem.

## 1. An elementary primitive-recursive supply of completely split primes

Given a finite Galois extension M/Q represented by an integral primitive element with monic irreducible polynomial P of degree d≥1, and any finite forbidden-prime set S, enlarge S by all prime divisors of disc(P), and by any desired finite small-prime bank. If M=Q use P=X−1. Otherwise the integer c=P(0) is nonzero. Set R equal to the product of the primes in this enlarged S (empty product 1).

For integer k, P(cRk)/c is an integer congruent to 1 modulo every prime in S: subtract P(0) and each nonconstant term is divisible by cR. The polynomial k↦P(cRk)/c is nonconstant of degree d. Each of the three values −1,0,1 has at most d rational preimages; therefore some k∈{1,...,3d+1} has absolute value of that integer >1. Take any prime divisor p of its absolute value, found by bounded trial division. It lies outside S and P has the root cRk mod p. At p∤disc(P), factorization modulo p gives a residue degree-one prime of M. Because M/Q is Galois and p is unramified, every prime above it has residue degree one, so p splits completely.

This is a primitive-recursive construction of a completely split prime outside an arbitrary finite exclusion list; no effective Chebotarev theorem is needed for the *identity* Frobenius class. Its size is explicitly bounded by max_{1≤k≤3d+1}|P(cRk)/c|. To obtain t distinct new split primes, repeat t bounded iterations, adding each to S. This is not a construction of primes in **arbitrary** nonidentity conjugacy classes; the later twists can require general effective Chebotarev.

Example: P=X⁴−X²+1 for Q(ζ₁₂), forbid 2,3,5, R=30, c=1,k=1. P(30)=809101 is prime (trial division), outside S, and splits completely in this cyclotomic field; 809101≡1 mod12.

## 2. Explicit large-residue line type bound

At a good prime p split in the field defining the six-point blowup of the smooth cubic surface, all 27 lines are rational and the surface has A=p²+7p+1 rational points (the split blowup point count). Let B be a finite exceptional geometric point set of size b, with its good reduction data. We want transverse rational lines meeting the surface in either type 1+2 or type 3, avoiding B. It suffices to use p≥100(b+1). This replaces the unspecified asymptotic constant in the §2 incidence count with a concrete bound.

The total number of projective lines in P³(F_p) is T=(p²+1)(p²+p+1). Exclude nontransverse lines and lines meeting B. A noncontained nontransverse line meets a repeated root of a binary cubic, which is rational (a repeated root with field degree≥2 would consume at least degree four). Through a rational point of X there are p+1 tangent lines. All contained lines are included in the tangent count, since in the split case they have rational points. At a given geometric point there are at most p²+p+1 rational lines through it (if it is nonrational, at most one, because two distinct rational lines have a rational intersection). Thus the number of excluded lines is at most
E=A(p+1)+b(p²+p+1).

Write I=A(p²+p+1) for total point-line incidences and J=A(A−1) for ordered distinct rational point pair incidences. Noncontained excluded lines have at most 3 rational points and 6 ordered distinct point pairs; there are at most 27 contained lines, each with p+1 points and p(p+1) ordered pairs. Thus among allowed lines
I_good≥I−3E−27(p+1),  J_good≥J−6E−27p(p+1).

If N₁,N₂,N₃ count allowed lines of splitting types (1,1,1), (1,2), and (3), respectively, then
I_good=3N₁+N₂, J_good=6N₁, N₁+N₂+N₃≥T−E.
It follows that
```
N₂ ≥ I−3E−27(p+1)−J/2,
N₃ ≥ T−E−I+(J−6E−27p(p+1))/3.
```
For p≥100(b+1), elementary estimates give E≤2p³, p⁴≤I≤1.1p⁴, p⁴≤J≤1.2p⁴, T≥p⁴. Consequently N₂≥0.4p⁴−6p³−27(p+1)>0 and N₃≥(1/3−0.1)p⁴−6p³−9p(p+1)>0. Both sought types exist. Bounded enumeration of all rational lines and roots/factorization of their binary cubic restriction now gives the prescribed residues of the two local lines. Avoiding B is checked over the finite field of definition of its reduction.

Apply Section 1 to the normal compositum of the line field and blowup field, with all model exceptions and primes below 100(b+1) forbidden, and repeat once to obtain two distinct primes. At these primes the induced cubic field has the two required cycle types. This supplies the PR split-prime incidence stage from explicit good-model inputs.

## 3. Primitive-recursive two-row CRT avoidance compiler

We now formalize the row-selection step for rational lines, independently of the surface. Suppose B⊂P³ is a finite Galois-stable geometric point set over Q. Given homogeneous coordinates in number fields, choose a rational coordinate change with a y-coordinate nonzero at every point of B: the product of their defining nonzero linear forms, or its field norm, is a nonzero polynomial in the row coefficients. A finite grid gives a row avoiding all zeros, and bounded linear algebra completes coordinates x=(x₁,x₂), y=(y₁,y₂). In particular the line y=0 misses B. Clear denominators and invert finitely many primes so the chosen coordinate transformations, primitive coordinate representatives and the nonzero chosen y-coordinate all retain these properties modulo every remaining prime. The added finite support is extracted by norms and determinants. Enlarge S to include primes ≤b as well.

Assume at a finite set of places we are given explicit open boxes for the line graph x=A y, A a 2×2 rational matrix: at a finite prime p the entries satisfy congruence balls a_ij+p^e Z_p (centers rational, e an integer); at the real place a product of nonempty rational intervals (choose a box inside the required open). A finite product of such independent boxes suffices. We also allow a stated nonzero polynomial H in the four entries whose vanishing must be avoided. Given these explicit certificates, we construct A PR with:
1. all local conditions satisfied;
2. H(A)≠0;
3. at every prime outside S, the reduction of its graph line misses B.

Take an auxiliary prime ℓ outside all specified or bad places, using Section 1 or an ordinary Euclidean prime outside the finite list. The graph should reduce to y=0 there. To do this, write each row A_i=N_i/(D_i ℓ^{m_i}), where D_i is a positive integer supported in the prescribed finite-prime list, chosen with large enough valuations to clear all prescribed p-adic centers and congruence exponents. Require ℓ^{m_i}A_i to have prescribed rows of an invertible 2×2 matrix modulo ℓ. Equivalently impose the two integer congruences on N_i modulo ℓ with D_i multiplied in.

For a fixed exponent m_i, each p-adic box becomes an integer residue class on each numerator coordinate modulo an explicitly known power of p (multiplying by D_iℓ^{m_i}). Combine by CRT with the ℓ-conditions. The common numerator modulus W_i is independent of m_i (the required residues can change with m_i). The allowed real values therefore lie on translated grids of mesh W_i/(D_iℓ^{m_i}). Choose a PR exponent bound making this mesh smaller than λ/(d+2), where λ is the minimum real interval length and d is the degree of the polynomial to be avoided at this row. For example m_i=1+ceil(W_i(d+2)/λ) is ample, since ℓ≥2. A rational interval then contains at least d+1 permitted mesh points per coordinate; bounded grid nonvanishing finds a row avoiding any nonzero polynomial of degree ≤d. All arithmetic to choose the mesh points is exact rational floor/ceiling and CRT; no indefinite approximation.

For row 1, avoid the product over B of the nonzero linear functions x₁(P)−A₁ y(P), taking norms or a Galois-stable product, and one nonzero coefficient of H regarded as polynomial in row 2. This product is not identically zero since the selected y-coordinate is nonzero. The first row is now fixed with every residual x₁(P)−A₁ y(P) nonzero in characteristic zero.

Compute the finite set of primes outside S∪{ℓ} dividing the norms of the nonzero residual numerators. At any other outside prime the first graph equation already excludes every B point. At a recorded prime p, select the second row modulo p avoiding all equations x₂(P)=A₂y(P) for the reductions of B. Each such equation excludes at most p of the p² residue rows because some y-coordinate is nonzero; p>b ensures a permitted row. This is a bounded finite test. Include these new congruences in the CRT for row 2. The new modulus is still explicit and independent of m₂. Use its real mesh and finite grid to choose row 2 outside H(A₁,·)=0. (The exceptional prime list may have huge primes, but its factorization and every residue search are primitive recursive in the explicit residual numerator norms.) At ℓ, the equations after row scaling reduce to an invertible matrix times y, so the graph line reduces to y=0 and avoids B there. At every other outside prime avoidance holds by row 1 or the selected second-row residue. This gives all three requested properties.

All steps depend on the bounded presentation of B, the explicit local boxes and H. The algorithm is constructive in fixed-degree number-field arithmetic. In the intended application the two further split primes' residual line types are included as local boxes, and H imposes nonempty generic/transversality conditions on the line chart. Modulo the split-prime boxes, the cubic residual polynomial has a 3-cycle and a transposition, implying irreducibility and S₃ Galois closure. When the transposition prime splits in M, the discriminant quadratic field is not contained in M; since any nontrivial normal intersection of an S₃ splitting field with a Galois field contains that quadratic field, the label field's Galois closure is disjoint from M.

## 4. What this does and does not close

This independently eliminates:
* the need for an effective Chebotarev bound at the two completely split primes in the first label construction;
* the unspecified large finite-field incidence threshold for their required line types;
* the indefinite height search in the two-row approximation and universal outside-S avoidance step.

The remaining preconditions, namely explicit local line boxes from locally soluble type-identity torsors, an explicit model for all exceptional geometric points/uniform residue exceptions, and the later cyclic-cover arithmetic, require other quantitative work. In particular this lemma supplies no nontrivial degree-prime-to-three zero-cycle by itself: the labelled point at this stage has degree three, and later argument steps are essential. Nor does it establish the proposed new Brauer–Manin sufficiency theorem.

The [primitive-recursive BM arithmetic test](https://github.com/eliottcassidy2000/each-problem/commit/58147c189a1821e72aded97f71b1da2dc1ddc99a) gives a separate decision-level interface. The [affine-patch relocation](https://github.com/eliottcassidy2000/each-problem/commit/eb975a38bed511c209ce6d491e06d8406b547f1d) and [degree-four descent](https://github.com/eliottcassidy2000/each-problem/commit/f5abaded4b6e22d46a189abcd6448d125141527d) give witness-level interfaces. This note is a small but independently effective rung on the path from the finite torsor test to actual witnesses.

Archive lenses: [named CRT wall capacity](https://github.com/eliottcassidy2000/each-problem/commit/5bc0ba8333a82b8732226f40d2f28f69e8a2159e), [marked phase grid](https://github.com/eliottcassidy2000/each-problem/commit/3d69cb533799d9ba7caf8ec40d413a5263a38b47), and [bounded divisor/score reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/6eececcc01428841165721bc6f10adf1bf6a8619). The construction uses CRT with actual named excluded points, not only their total count: the first row generates a finite arithmetic debt list that the second row discharges.
