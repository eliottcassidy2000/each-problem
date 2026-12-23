# S5945 — complete polarized prime-to-p Tate thickness fibers, and when one more digit suffices

Source [polarized integral boundary test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/absolute_shtuka_integral_research_20261209/README.md). It exhibits split Tate curves q=p and q'=p^(p²) having matching polarized prime-to-p realizations despite thickness ratio p². We classify the entire ambiguity for arbitrary split Tate parameters q∈Q_p^× with v_p(q)>0, and give a necessary and sufficient additional marked read. The proof uses the standard Tate extension and elementary Kummer groups (as in the source), not a new global arithmetic inequality.

Related [S5940 torsion overlap](https://github.com/eliottcassidy2000/each-problem/commit/79b2c916cd79c8b6c914a08bce58c9e787888831), [S5942 polarized sign seam](https://github.com/eliottcassidy2000/each-problem/commit/4b3026bad9ab3283767bc86575f9abfbe707c883), [S5939 retained wild digit](https://github.com/eliottcassidy2000/each-problem/commit/e2f02dcd4d6f0040b38c000f5d6a8b309b4e52b6), and [S5944 chamber cutoff](https://github.com/eliottcassidy2000/each-problem/commit/2217e10b99c38e45c9d7238fdb6c1496890260c3). Peer [Weil's multiplicative ghost replacement](https://github.com/eliottcassidy2000/each-problem/commit/1e55b48631c919bbef4c6c8d95593a4fff0938f9) similarly retains the primitive layer rather than dividing away a wild digit.

## 1. Exact polarized isomorphism criterion at any coefficient prime

Fix an odd p and represent a split Tate parameter as q=p^n ζ u where n>0, ζ∈μ_(p−1), u∈1+pZ_p. For coefficient prime ℓ, the canonical integral Tate module is an extension of Z_ℓ by Z_ℓ(1), with extension class the compatible Kummer class κ_ℓ(q). The cyclotomic line is intrinsic to the representation: on the rational representation any map from Q_ℓ(1) to the trivial quotient is zero since the cyclotomic character is nontrivial, and the integral line is its saturation. Thus any integral Galois-module isomorphism preserves this line and in compatible Tate bases is upper triangular with diagonal a,d∈Z_ℓ^×.

Changing the extension frame in the upper right adds a coboundary. The exact isomorphism condition is therefore
```
a κ_ℓ(q) = d κ_ℓ(q').
```
If the Weil pairings are to agree in the fixed Tate twist, the matrix must have determinant ad=1 (rank-two alternating form). Hence **polarized isomorphism iff κ_ℓ(q')=a² κ_ℓ(q) for some a∈Z_ℓ^×**. Conversely equality of the cohomology classes allows precisely the necessary coboundary adjustment with that diagonal. For unpolarized isomorphism replace the square unit by an arbitrary unit. These statements concern marked Galois lattices, not arbitrary conjugacy of individual Frobenius polynomials.

## 2. Simultaneous prime-to-p fibers classified exactly

For every ℓ≠p, the ℓ-adic Kummer completion of Q_p^× is
```
Z_ℓ · valuation ⊕ μ_(p−1)[ℓ^∞].
```
Indeed the principal units 1+pZ_p are uniquely ℓ-divisible, and the finite root-of-unity group contributes exactly its ℓ-primary part. Thus the extension class records n in Z_ℓ and ζ's ℓ-primary coordinate, and nothing about u.

Suppose q'=p^(n') ζ' u' is a split Tate parameter. Integral unpolarized prime-to-p equivalence at every ℓ≠p implies v_ℓ(n')=v_ℓ(n) for every such prime, so n'/n=p^j for an integer j (possibly negative provided n' integral). The ratio unit is forced to be p^j at each ℓ. As p=1 mod(p−1), its action on the finite residue torsion group is identity. Thus ζ'=ζ. Conversely these two conditions guarantee each local integral equivalence.

In the polarized case p^j must be a square in Z_ℓ^× for all ℓ≠p, so j is even. To show the necessity without any prime-distribution conjecture, take a positive odd integer A≡1 mod4 with (A/p)=−1 by CRT. Quadratic reciprocity gives Jacobi (p/A)=−1, so at least one odd prime divisor ℓ of A has (p/ℓ)=−1. Then odd j cannot be a square unit there. Conversely p^(2k) is a square unit at all such ℓ.

We have proved the complete classification:
```
all ℓ≠p unpolarized integral isomorphisms:
  n'/n=p^j, ζ'=ζ, arbitrary u,u';
all ℓ≠p polarized integral isometries:
  n'/n=p^(2k), ζ'=ζ, arbitrary u,u'.
```
For pure parameters p^n and p^(p^(2k)n), k≥0, the original Tate power isogeny divided by p^k gives one common rational quasi-isogeny preserving the pairings; the larger arbitrary-principal-unit fiber only asserts separate Galois lattice equivalences, not the existence of a shared algebraic isogeny. This distinction is essential.

The prime-to-p polarization therefore recovers the p-free valuation part and the parity of its missing p-adic depth, but still allows unbounded positive thickness along p² steps. For odd p, v_p(Δ_min)=n and conductor exponent1; all these local model heights are genuinely distinct when n differs. This is stronger than a single hostile pair, and isolates the exact information lost.

## 3. The marked p-adic read repairs the complete thickness ambiguity

The p-adic Kummer completion is Z_p (valuation) ⊕ (1+pZ_p), the latter identified with Z_p by log(u)/p; the prime-to-p residue root ζ disappears. Let w=log(u)/p∈Z_p. Then (n,w) is the p-adic marked Kummer coordinate of q. Any polarized equivalence at ℓ=p again forces scaling both coordinates by a²∈Z_p^×. If all prime-to-p polarized isometries hold in addition, the previous ratio n'/n=p^(2k) must have p-adic valuation zero, forcing k=0, n'=n. The ratio then equals1, so the principal-unit log is also recovered, w'=w; ζ already agrees. Thus **all polarized integral Galois lattices over the fixed local field, across every coefficient prime, determine q exactly**. The analogous unpolarized all-prime statement follows in the same way. This is an injectivity statement for this Tate sector, not all elliptic curves or models.

For finite p-adic precision r, the marked valuation n mod p^r suffices to distinguish every remaining prime-to-p thickness candidate as soon as its first nonzero digit is visible:
```
if v_p(n)<r, equality n'≡n mod p^r and n'/n=p^(2k) force n'=n;
if v_p(n)≥r, all upward p^(2k)n remain indistinguishable by this read.
```
Proof: k≠0 gives v_p(n'−n)=min(v_p(n),v_p(n')); if the observed digit is nonzero, congruence fails. Thus a uniform fixed-depth read is impossible without a thickness bound, while an adaptive read terminates at depth 1+v_p(n). This statement uses the invariant valuation coordinate, not just the unmarked mod-p^r representation.

## 4. Actual rational torsion: the two-coordinate trap

For a split Tate q, the rational points are Q_p^×/q^Z. A class of order dividing p^r has representative z with z^(p^r)=q^a, a modulo p^r. There is no nontrivial μ_(p^r) in Q_p because p is odd. Existence is exactly
```
p^r | a n and p^r | a w  (as p-adic integers).
```
The prime-to-p residue imposes no constraint since raising to p^r is bijective there. Consequently
```
|E_q(Q_p)[p^r]| = p^min(r, v_p(n), v_p(w)),
```
with v_p(0)=∞. The group is cyclic via sending the class to a modulo p^r. The two n,w divisibilities are a literal local overlap in the Kummer frame.

For q=p^n, w=0, so this single **unmarked** rational torsion invariant measures depth min(r,v_p n), and succeeds as soon as r is strictly larger than the missing depth. But arbitrary units can hide it forever: q=p^n(1+p) has w a p-unit, so it has no rational p-primary torsion at any depth regardless of n. Taking n and p^(2k)n with that same principal unit gives the whole polarized prime-to-p fiber and identical trivial rational p-primary torsion, while the thickness grows unboundedly. Thus adding just the torsion size (or first p-torsion yes/no) is not a valid replacement for the actual marked p-adic extension. Retain the valuation read even where the torsion detector vanishes.

Exact finite replay: p∈{3,5,7,11,13}, r=1,...,4; n∈{1,p,p²,p³,2p,3p²}, w∈{0,1,p,p²,p³,2p}. Count residues a mod p^r obeying both divisibilities; all 720 cases agree with the displayed formula. These two-coordinate residue checks are separate from the all-order Kummer argument.

## Scope

This gives the precise finite local observable an integral comparison must preserve at a multiplicative reduction prime, including the complete polarized blind fiber and adaptive repair. It does not give a global semistable height theorem; the archimedean scale controlling the recovered integer n is still an additional required bound. It also does not claim that the deobfuscated absolute definition has solved this compatibility problem.
