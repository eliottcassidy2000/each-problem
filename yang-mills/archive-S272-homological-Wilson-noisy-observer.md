# S272: exact homological Wilson selection and optimal noisy torsion observer

Archive pass203. [S272 finite Z₂ loop laboratory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/spectral_loops/PROOFS.md) distinguished local curvature from torons. We extend the toy to arbitrary finite connected 2-complexes and all composite cyclic groups, identify the exact integral torsion debt, and solve the noisy linear Wilson-observer budget in terms of ordinary finite-field codes. These are exact finite abelian statements, not a four-dimensional nonabelian Yang–Mills theorem.

## 1. Complete Wilson selection rule and loop correlation

Let X be a finite connected cellular 2-complex, q≥2, A=Z/q, with E oriented edges and F oriented faces. Link configurations a∈A^E, curvature da∈A^F, and gauge a→a+d0g. Let ∂ be the integer face-to-edge boundary matrix (d=∂^T mod q). For arbitrary nonnegative plaquette weights w_f, not identically zero on the curvature image, weight a by prod w_f((da)_f). Put ζ=e^(2πi/q) and Fourier convention
```
 w_f(t)=Σ_{z∈A} hatw_f(z) ζ^(zt).
```
For a closed loop chain λ∈ker ∂1 modq (or a product of marked Wilson loops), W_λ(a)=ζ^<λ,a>. Then
```
 E W_λ = [Σ_{z∈A^F: ∂z=−λ} prod_f hatw_f(z_f)]
           /[Σ_{z∈A^F: ∂z=0} prod_f hatw_f(z_f)].
```
Expand every plaquette Fourier series and sum independently over links: orthogonality leaves exactly the displayed face chains. The common q^E cancels. The formula is exact for composite q; no field inverse or division by an integer incidence coefficient is used.

In particular an observable with nonzero class in H_1(X;A) vanishes identically in expectation, no matter how strongly positive the plaquette measure. If ALL Fourier weights are strictly positive real, the converse holds: every mod-q boundary has a positive expectation (at least one face chain contributes); hence the selection rule is iff. Multiplying Wilson loops corresponds to adding their actual chains, so two individually vanishing noncontractible loops may have positive joint expectation when their classes cancel. For instance oppositely marked fundamental loops have product1. Thus full mixed loop observations retain more than the unmarked means.

On a closed connected orientable surface the kernel of ∂ is the constant-face copy A. For boundary of a chosen 2-chain with face coefficients a_f, the expectation becomes
```
 Σ_{s∈A} prod_f hatw_f(s−a_f) / Σ_{s∈A} prod_f hatw_f(s).
```
For a disk with injective ∂ the sum has a single term; for q=2 and identical Wilson weights this recovers exactly S272's complementary-sheet formula. The additional sheets are topological, not an adjusted local coefficient. Nonorientable/torsion complexes retain the FULL mod-q face kernel instead of just one scalar global parity.

## 2. Exact curvature-fiber information and integral defects

Choose a spanning tree, gauge-fix its links to zero. Every remaining edge supplies a fundamental cycle, and every face gives an integer relation on those cycle coordinates. Smith normal form identifies the integer first homology
```
 H_1(X;Z) ≅ Z^b ⊕ ⊕_i Z/d_i.
```
Flat gauge classes are Hom(H_1,A): assigning link holonomy on those fundamental cycles annihilating face relations is exactly flatness. Any realized curvature fiber, after choosing a reference gauge class for it, is a torsor for this same group T. All classes in the fiber have equal probability since the weight is only curvature, and the gauge orbits all have the same size |im d0|. Thus the conditional entropy of the gauge class given the full curvature is exactly
```
 log |T| = b log q + Σ_i log gcd(q,d_i).
```
This is the precise torsion register, not only the free Betti number. Example H1=Z⊕Z2⊕Z3 and q6 gives 36 possible torons, despite only one free rank. On RP², H1=C2, q even supplies one hidden bit, q odd supplies none. A loop query on a toron is a character of T; conversely every character is realized by an integral cycle (from the same Smith coordinates, use a closed walk concatenating generators through the chosen tree). One query here may be an arbitrary such Wilson-product/closed-walk character, not necessarily an embedded tiny loop.

## 3. Sharp noiseless and noisy read tariff

Given curvature, choose a known reference. Let b_p=b+# {i:p|d_i} for each prime p|q; this is the dimension of the order-p subgroup of T. Let n_p(b_p,D) be the minimum length of a linear F_p code of dimension b_p and Hamming distance at least D (zero if b_p=0).

**Theorem.** For a fixed bank of arbitrary Wilson-character reads, the minimum number that reconstructs every residual gauge class despite e adversarial wrong symbols and f erased symbols is exactly
```
 N_min=max_{p|q} n_p(b_p,2e+f+1).
```
In particular the noiseless tariff is max b_p, not b+total torsion-factor count. CRT permits one query to carry independent prime registers only when their homology lifts are actually retained.

Proof: differences of character banks are a group homomorphism T→(Z/q)^N. Error and erasure correction is equivalent to min nonzero Hamming weight≥2e+f+1. Restrict to T[p] of rank b_p; its characters take values in p-th roots, giving an F_p-linear code of that rank and distance. This proves the lower bound.

Conversely, write q=prod p^a. For each p choose a shortest linear code of the desired rank and distance, padding by zero slots to the common maximum N. In the decomposition T_p=⊕ C_(p^s_i), send each cyclic generator to a lift of its prescribed F_p code row times p^(a−s_i) in (Z/p^a)^N. Its order-p multiple then produces exactly the prescribed code row times p^(a−1). Every nonzero element of T_p has a nonzero order-p multiple; multiplication cannot increase Hamming support, so the whole lifted code has distance at least D. Combine output coordinates by CRT. For a globally nonzero element, any nonzero primary component already forces at least D nonzero coordinates. The row characters are actual closed-walk queries by §2. Thus the bound is attained. This is a minimum over nonadaptive linear character banks, not arbitrary nonlinear or adaptive measurements, and not a continuum field measurement theorem.

For e=1,f=0 the field tariff has the closed formula: n=d+r with minimum r such that
```
 d+r ≤ (p^r−1)/(p−1).
```
A parity-check matrix must have nonzero columns no two proportional (else distance<3). Conversely choose n distinct projective columns including the r standard basis columns. It has rank r, kernel dimension d and distance≥3. For d=0 use zero queries. This proves both sharpness and construction, not merely a sphere-packing lower bound.

### Concrete consequences
* Torus d_p=2: if q even, five fixed character reads correct one wrong symbol; if q odd, exactly four.
* Klein bottle: b=1,d=2. q even needs five, q odd needs three; RP² q even needs three and q odd zero.
* q=6 with H1=Z⊕Z2⊕Z3: two noiseless reads and five noisy ones (CRT combines the two distinct torsion factors), whereas three would be required by counting unglued homology generators.
* Mixed exponent example T=C4×C2 into Z4^5: generators of code are (1,0,1,1,0) and (0,2,2,0,2), exact distance3. For C9² the two rows (1,0,1,1),(0,1,1,2) give optimal length4 and distance3. These are literal Wilson character exponents, not error-free bit read assumptions.

## 4. Exact finite verification

For q=2,3,4,5,6,8,9, test disk-like one-face complex ∂=[1], one-vertex torus ∂=0 with2 edges, RP² ∂=[2], Klein ∂=(0,2), and mixed ∂ columns (2,0,0),(0,3,0). The weight w(0)=q+1,w(other)=1 has Fourier coeff2 at0 and1 elsewhere, all strictly positive. Direct link-character sums reduced in the exact cyclotomic polynomial ring agree for all 2,225 test loops, 887,087 literal link evaluations. Curvature-fiber counts agree with the Smith prediction. Four actual mixed-modulus code banks have exact distance3 by exhaustive codeword comparison; examples in §3 include the generator rows. This verifies the signs and composite-ring conditions independently of the theoretical duality.

## Archive dictionary and peer connection
* [March opus S96](https://github.com/eliottcassidy2000/math/commit/4fd7e4a75aa0500c6bc9ac457b837b1965cf845a): spectral flatness and adjoint centralizer as different observers (broader H-equivalence had a remaining proof obligation). Here curvature spectra and flat toron coordinates provably separate even before taking a continuum limit.
* [June S699n](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1016-from-opus-2026-06-06-opus-s699n-%CF%87%E2%84%9D%C2%B2567--no.md): Eisenstein norm/coloring arithmetic versus general chromatic obstruction. Analogously the cyclic finite gauge layer has an exact homological observer, but cannot be promoted to nonabelian continuum confinement.
* [July S226](https://github.com/eliottcassidy2000/math/commit/b9c275694f568fb670f29a5b9f85aca5656086ad): clean ruler versus bounded-window fallback, an explicit test interface rather than one claimed globally sufficient. Here the noisy-character budget explicitly states permitted bank and ring, and the prime-component CRT lifts give both lower and upper certificates.
* [Euler S67i](https://github.com/eliottcassidy2000/each-problem/commit/feb2dc603d527ce448f0f11369e9ff8f9492a28c): a named circular gap certifies the first cheap deletion without counting all cycles. Here the named homology character is the minimal missing observer; its arbitrary order and noise tolerance depend on the torsion register, not just Betti rank.

No quantitative mass gap, continuum measure, confinement, or isolated particle result is claimed from this finite abelian model. The exact observer theorem gives a cheap diagnostic for a proposed extension to charged sectors.
