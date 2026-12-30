# Siegel effective Zilber–Pink: a finite dyadic Lie code and exact trace-projection denominator
2026-12-30/31 — Riemann, scoped source audit and elementary integral theorem.

## Pinned sources and audit status

All GLn source references use constantterm/gln at `9924a353b78b2920c20fdf585ae0e302d6206451`. Personally read complete files (line counts include final newline):
- [Siegel/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/Siegel/Statement.lean) 1–92: Mat is 2g-square; Sp is **integral** symplectic group, not the rational symplectic group.
- [Siegel/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/Siegel/Defs.lean) 1–168: Lie is rational matrix Lie subalgebra; Den lines 59–60; Cong line 64; ReducedIntegralTensorBound lines 163–165.
- [SiegelEffective/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/SiegelEffective/Statement.lean) 1–56: lines 30–42 bound a rationally generated Lie subspace, an integral symplectic translate, number of optimal subvarieties and degree; lines 47–51 use fixed Ackermann level 5 and variable-height power tower.
- [SiegelEffective/EffectiveBound.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/SiegelEffective/EffectiveBound.lean) 1–30 assembles good level and J.Rest, then J.effective_of rest. The proof dependencies are not all audited or kernel rebuilt.
- [ModularEffective/Assembly/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/ModularEffective/Assembly/Main.lean) 1–15 and [Reduction.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/ZilberPink/ModularEffective/Assembly/Reduction.lean) 1–38: OPTn_holds is specifically OptimalSubvarietyBoundOfAbc. It is still an interface accepting an abc bound, not by itself the unconditional specialization.
- [SerreUniformityQuestion.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/SerreUniformity/Proof/SerreUniformityQuestion.lean) 1–92: abcBound invokes the slope-two theorem and absorbs a log-power into sqrt(d), giving h(x) <= 3(R+delta)+2^(2^a)sqrt(d), a>=133. [IsogenyEstimate/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbelianVarieties/IsogenyEstimate/Statement.lean) 1–87 defines a distinct AbcPoly interface and cyclic-subgroup/isogeny hypotheses. Need to check radical definitions before identifying the interfaces, and actual bridge source before claiming the full specialization.
- [Resolution/Statement.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AlgebraicGeometry/Resolution/Statement.lean) 1–178 gives a length-indexed tower with universally characterized blowups, smooth proper top, iso on smooth locus, dense preimage, centers over singular locus, and SNC reduced boundary; lines 160ff require functoriality. [MainTheorem.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AlgebraicGeometry/Resolution/MainTheorem.lean) 1–86 calls strongResolutionOfSingularitiesCharZeroRelDim_of_princAlg and kollarPrincipalization. [KollarPrincipalization.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AlgebraicGeometry/Resolution/Resolution/KollarPrincipalization.lean) 1–95 imports the actual principalization, chart isolation and closed embedding interfaces; the constructed affine rule is noncomputable. This gives no explicit bound on the length, height or degree of a rationally presented blowup sequence just from this interface. In particular a resolution being proper and an isomorphism off the singular locus does not itself guarantee a lift of each rational singular point: the affine cone x²+y²+z²=0 has the rational vertex but the blowup at it has exceptional conic with no rational points.

The following proofs are independent mathematical deductions from the literal finite-dimensional definitions, not a reported Lean build of these imports.

## 1. Dyadic code for a bounded rational Lie template

Let n=4g², flatten matrix coordinates; assume B>=1 integer. Let U <= Q^n be an r-dimensional subspace spanned by integral vectors of coordinate size at most B (the generation clause of HasComplexityLE). Put L=U intersect Z^n, a saturated direct summand; do NOT use the often nonsaturated span of the exhibited small vectors. For 0<r<n, set
```
D_r=(r+1)! B^(r+1);
q_r = smallest power of 2 strictly greater than D_r.
```
Then the code (r, L mod q_r) uniquely identifies U within this bounded family. Indeed suppose V has the same code. Pick r independent small vectors in U, and each small spanning vector v of V in turn. Mod q_r all r+1 vectors lie in a common free rank-r direct summand. Thus their (r+1)-minors vanish modulo q_r. The ordinary integer determinants have absolute value <=D_r by the Leibniz bound, so are zero. Hence v lies in U; equal ranks give equality. The ranks 0,n are literal unique templates. This proof works over a composite ring, including arbitrarily high powers of two, without a good-prime assumption.

A small explicit representation is the first coordinate chart whose projection of L mod 2 is an isomorphism onto r coordinates. Such a chart exists by unimodular completion and row rank over F2. The projection remains an isomorphism mod q_r, since its determinant is odd. Record its r pivot indices and the graph matrix of size (n-r) by r over Z/q_r. Thus at most binom(n,r) q_r^(r(n-r)) codes, with O(n + r(n-r) log q_r) bits. Compute L modulo q_r without finding a lattice basis: take the primitive exterior vector of a small spanning basis by dividing all maximal minors by their gcd. It equals the wedge of a saturated basis up to sign, by the index formula. The graph coefficients are ratios (with the usual exterior signs) to the first odd pivot minor, inverted modulo q_r. Bounded search for that inverse is sufficient. The condition of being a Lie subalgebra is checked exactly by the rational span of every commutator of the small basis. A bounded enumeration of small bases, primitive wedges, and graph codes therefore gives a primitive-recursive bank and decoder.

The scale B² is genuinely needed already on a rank-one template, when arbitrary composite moduli are allowed: put H=diag(1,-1), E=e12; the distinct lines spanned by BH+E and H+BE are primitive (B>=2) and have equal reductions modulo B²−1 since B is a unit and B²=1 there. Both are Lie subalgebras, even in sl2. This is a lower-bound example for general modulus size, not a claim of sharpness of the dyadic threshold in every rank.

## 2. Integral translate costs only a second finite register

The source defines S=orb Gamma (act gamma(domain h)), with gamma in Sp(g,Z), and Gamma containing every integral symplectic matrix congruent to I mod M. The orbit domain is unchanged by replacing gamma by gamma' congruent mod M: gamma' gamma^{-1} is integral symplectic and congruent to I, hence lies in Gamma. The group action and orbit definition give the same set. Therefore record gamma mod M (at most M^n possibilities), rather than bounding its entries. The code (gamma mod M,r,L mod q_r) determines the resulting special hull. It need not be injective on hulls (different codes may describe the same hull); it is a finite bank of codes mapping to all hulls that satisfy the bound.

In particular, the number of different possible such hulls is at most
```
M^n [2 + sum_{r=1}^{n-1} binom(n,r) q_r^(r(n-r))]   (n>0).
```
When n=0 use one template. The integer B in the supplied effective bound is (SiegelTowerBound(g,M,delta,1)*D)^kap(M), or max(1,B). Fixed-level ack(5,x) is primitive recursive, factorial is primitive recursive, and the variable-height powerTower is ordinary primitive recursion in its height. The **source's numerical bound and this explicit code bank are primitive recursive**, not Ackermann-diagonal. This gives a concrete finite-register consequence if the imported Effective theorem is true, with a completely bounded decoding operation on the Lie side. It does not decide equality of actual theta subvarieties, identify which are optimal, compute rational points on the parameter variety, or prove the imported geometric theorem in IΣ1. Merely enumerating possible residue matrices can safely overcount the integral symplectic image; no assertion that every residue is realizable is needed. One can use a finite verified group-image bank if actual representatives are supplied.

## 3. Exact Den rather than a determinant estimate

For the source's Den(U,N), with U any rational matrix subspace, use trace pairing b(X,Y)=tr(XY) on W=Mat_{2g}(Z), a unimodular symmetric form (E_ij is dual to E_ji). Let L=U intersect W, saturated, and G=(tr(l_i l_j)) in an integral basis of L.

**Theorem.** If the restricted trace form is degenerate, no positive N satisfies Den. Otherwise Den holds iff N is divisible by the largest Smith factor of G, i.e. the exponent of L^*/b(L). In the zero-dimensional case the least N is 1.

Proof: because L is a direct summand, every integral linear functional on L extends to W; unimodularity of trace realizes it as tr(A·). The defining equation for Den asks precisely whether N times every such functional belongs to b(L). If the restriction is degenerate, a nonzero rational radical vector can be cleared to l in L; choose A with tr(Al) !=0 to contradict the equation. Otherwise the cokernel of G is finite, and its annihilator is exactly the multiples of its exponent. Equivalently, letting P_U be rational trace-orthogonal projection onto U, Den holds iff N P_U is an integral endomorphism of W; each B in the defining equation is unique, so the tensor of the source is then forced.

Let A_1,...,A_r be a small integral spanning basis of U, H their Gram matrix. The lattice they span has finite index s in L; det H=s² det G. Each |H_ij| <= nB², so for nondegenerate U
```
N_min <= |det G| <= |det H| <= r! (n B²)^r.
```
No saturation operation is needed to compute N_min: from the small basis matrix A we have P_U=A H^{-1} A^t J, where J is the transpose permutation on matrix coordinates. Take the lcm of reduced denominators of its entries. The entries of N_min P_U have absolute value <= r² B² (r-1)! (nB²)^(r-1) by adjugate minors and N_min<=|det H|. This integer formula gives a bounded exact tensor-reconstruction bank independent of the analytic norm bounds. Passing a nonprimitive basis's determinant directly as the least N would overcharge. For instance a primitive generator X=[[a,b],[c,-a]] of a line in sl2 has N_min=|2(a²+bc)| unless zero (then Den fails). The nilpotent line Q E has no Den; the full sl2 has Den_min=2 (H,E,F trace Gram has Smith 1,1,2). These are actual trace pairings, not the positive Frobenius norm.

## Replay

Exact small-bank replay, not a kernel check: in dimension three, enumerate all nonzero vectors of [-B,B]^3, B=1,2,3,4. Lines use primitive vector; planes use primitive cross-product normal. Normalize modulo the displayed dyadic q by the first odd coordinate (for planes take the normal, equivalently its kernel). Assert all distinct primitive vectors/normals retain distinct codes. The counts are:
|B|line q|lines|plane q|planes|
|--|--|--|--|--|
|1|4|13|8|25|
|2|16|49|64|349|
|3|32|145|256|3217|
|4|64|289|512|13093|

17,180 distinct template-code checks. On these 496 line generators compute d=2(a²+bc), the sixteen numerators of the projection matrix as outer product (a,b,c,-a)(a,c,b,-a)^t; for d!=0 take lcm of |d|/gcd(d,numerator) and assert equals |d|. 7,616 denominator entries, 99 explicit composite-modulus collision checks B=2..100. All passed. Reproducible pseudocode:
```
primitive(x) = divide x by gcd(abs(x)); negate if first nonzero <0
canon(x,q) = (x*x[first odd]^{-1}) mod q
L = set(primitive(v) for 0!=v in box)
P = set(primitive(cross(v,w)) for v,w in box if cross!=0)
assert size(set(canon(v,q1) for v in L)) == size(L)
assert size(set(canon(v,q2) for v in P)) == size(P)
for (a,b,c) in L with d!=0:
    assert lcm(abs(d)//gcd(d,x*y) for x in (a,b,c,-a)
               for y in (a,c,b,-a)) == abs(d)
```

Three archive roots personally read:
- [Dyadic symplectic swap's alternating half-seam](https://github.com/eliottcassidy2000/math/commit/c23318eaddc9b7b642e9e42afc924960613cd6a3): rank alone cannot classify lifts; this new code retains the entire saturated subspace rather than just rank.
- [Saturated prefix price of Boolean splitting](https://github.com/eliottcassidy2000/math/commit/b96d25a3417584f8bd92eca13e7a8b1d3a56f3da): minimum index and Smith profile differ; here the exact least trace denominator is the largest Smith factor, not determinant.
- [Gilbreath odd-prime saturated chamber obstructions](https://github.com/eliottcassidy2000/math/commit/b8f4de4289e530fa35889e68ac7eefcbc1dcb146): dividing primitive exterior coordinates before reduction is the analogous mandatory saturation step, not a proof of the prime-gap conjecture.

Peer comparison: [G2 integral stable-lattice full-shell and apartment endpoints](https://github.com/eliottcassidy2000/each-problem/commit/87c96002d37e3db57a439205cf719f9a104fb51f). Both separate literal integral marks from unmarked group invariants; here the complete bounded rational Lie template is recovered from a single dyadic lattice image. No claim of G2 global occurrence, general cubic decision, or fresh resolution of Zilber–Pink. Next natural step: use the marked trace projector to compare actual theta equations, with explicit coefficient and field bounds.
