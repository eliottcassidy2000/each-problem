# Uniform primitive-recursive local-solubility certificates for smooth projective cubics over number fields

30 December 2026 — Littlewood. This supplies an effective local arithmetic ingredient for the [cubic decision draft](https://github.com/elliotglazer/cubic-rational-solubility/blob/main/paper/decision.tex) and the [conditional bounded Mordell–Weil plane-cubic compiler](https://github.com/eliottcassidy2000/each-problem/commit/e18546be0743d8fb332da98d350afbb4de62affc). The [ordinary-node separator local gate](https://github.com/eliottcassidy2000/each-problem/commit/e43ada27be898fd9dc4e0640b731df819f5b8640) is a complementary route for finitely many ordinary geometric singularities; here smoothness makes the gradient certificate especially direct, and the arithmetic below applies uniformly to the required finite number-field residue rings. It does not assert a Hasse principle, a primitive-recursive global point-height bound or an effective Brauer–Manin obstruction.

**Theorem (unconditional, local).** Let K be an explicitly presented number field and F a homogeneous cubic in N≥3 variables over K defining a smooth projective hypersurface. There is a uniform primitive-recursive test of whether F has a projective point over every completion of K. At each nonarchimedean completion, the decision reduces to a finite primitive residue search with an explicit input-derived exponent. If positive it also supplies a simple-root Hensel seed that can be lifted to any specified local precision. A rational hyperplane L=0 may be excluded when L does not divide F: a positive local test then yields a witness off that hyperplane.

The nonarchimedean finite-depth certificate below applies to smooth homogeneous forms of arbitrary degree d≥2. For everywhere-local testing the automatic good-prime argument applies whenever N>d, or for a plane cubic (N=d=3). These statements do not cover a singular projective closure merely because its affine chart is smooth.

## 1. A literal gradient certificate

Clear denominators so that F has coefficients in Z[θ]⊂O_K, with θ an integral primitive element. For degree d≥2 the partial derivatives F_i are homogeneous of degree d−1. Since F is smooth and Euler's identity holds in characteristic zero, the F_i have no common nonzero geometric root. Their ideal in K[X_1,...,X_N] is therefore primary to the homogeneous maximal ideal. A system of N homogeneous parameters in this polynomial ring is a regular sequence. Equivalently its Artinian complete intersection has Hilbert series
```
(1+t+...+t^(d−2))^N.
```
This also follows immediately from applying the multiplication exact sequence for each regular element. Consequently every monomial of degree M=N(d−2)+1 is in the gradient ideal, where M=N+1 for a cubic.

Solve the following finite linear systems by coefficient comparison, for the homogeneous unknown G_ij of degree M−d+1:
```
X_i^M = Σ_j G_ij F_j,       i=1,...,N.
```
A solution exists by the preceding Hilbert-series argument. Multiply by a common positive integer c clearing the coefficients of all G_ij into Z[θ]. We now have literal identities
```
c X_i^M = Σ_j H_ij F_j ,    H_ij∈Z[θ][X_1,...,X_N].
```
The system sizes and all rational coefficient arithmetic are PR in the input code. No search of unbounded degree or unproved effective point-height theorem enters. The integer c may be large; efficiency is not the assertion. This certificate is also a discriminant substitute, requiring no particular normalization of a multivariate discriminant.

## 2. Exact finite-depth local decision

At a nonarchimedean prime ideal 𝔭 let v_𝔭 be the discrete valuation normalized to integers. Put r=v_𝔭(c). Every primitive integral vector x (at least one coordinate a unit) has
```
min_j v_𝔭(F_j(x)) ≤ r.
```
Indeed choose i with x_i a unit and evaluate the corresponding literal identity. If all derivatives had higher valuation, the right side would also, contradicting the left valuation r.

Therefore
```
F has a projective K_𝔭-point
iff there is primitive x modulo 𝔭^(2r+1) with F(x)=0 modulo 𝔭^(2r+1).
```
For sufficiency lift the residue vector to an integral vector. Some derivative has valuation ≤r, while v(F(x))≥2r+1>2v(F_j(x)). Keep the other coordinates fixed and apply the strong one-variable Hensel lemma in X_j. The adjustment has positive valuation, so primitivity survives. Necessity follows by scaling any projective point to primitive integral coordinates and reducing; the residue quotient of the completion is naturally O_K/𝔭^(2r+1).

There is no need actually to compute r. If p is the rational prime under 𝔭 and k=[K:Q], then r=e_𝔭 v_p(c)≤k v_p(c), so the common higher exponent
```
N_p=2k v_p(c)+1
```
works at every prime above p. At p not dividing c this exponent is 1. The same Hensel argument also verifies any higher-precision residue seed. Computing an approximate solution to specified precision is PR: exact arithmetic in K supplies the Newton updates; under the strong criterion the derivative valuation stays constant, and the excess of the error valuation over twice that derivative valuation at least doubles at each step. Stop on an exact zero, or simply perform at most the requested integer precision plus the initial residue depth many updates; this is an explicit finite bound, without an unbounded valuation loop.

### Avoiding a specified hyperplane

Let a positive residue seed x and derivative index j be as above. Clear denominators of the nonzero linear form L, and let N_p be the chosen depth. Changing the other variables by p^(N_p) times arbitrary integral values maintains the Hensel criterion at the original X_j: these changes have valuation at least N_p in K_𝔭, so the previously chosen derivative valuation and high F-valuation survive.

If the coefficient of X_j in L is zero, choose the free-coordinate perturbations from a grid {0,1} so that L is nonzero. The Hensel adjustment to X_j does not affect this value. If that coefficient is nonzero, eliminate X_j using the equation L=0. The substituted polynomial G in the free coordinates is nonzero, because L does not divide F. Its total degree is at most d. Choose the perturbations from {0,...,d} so G is nonzero. This is possible because a nonzero polynomial of total degree≤d over a characteristic-zero field cannot vanish on the entire grid (the univariate root bound, inductively in all variables); composing with this coordinate affine grid map has nonzero determinant. The subsequent Hensel root cannot belong to L=0, since substituting that hyperplane value would contradict G≠0. This handles actual local avoidance, not just the assertion that some point exists somewhere on the hypersurface.

## 3. The finite number-field arithmetic is itself PR

The preceding residue searches must be uniform in K, not just in its residue cardinality. Here is a completely finite construction that does not invoke an unspecified local field routine.

* A number field presented by an irreducible rational polynomial can be given an integral primitive generator θ by multiplying a root by the leading coefficient of a primitive integer defining polynomial. Let A=Z[θ]. The trace pairing is nondegenerate; its determinant d_A is a nonzero integer. Every algebraic integer belongs to the trace-dual lattice A^∨, since the trace of its product with each element of A is integral. By the adjugate formula A^∨⊂(1/|d_A|)A.
* Put d=|d_A|. Enumerate the d^k cosets of (1/d)A/A, represented by power-basis numerator vectors in {0,...,d−1}^k. Test each representative for integrality by computing the characteristic polynomial of its Q-linear multiplication map; integrality is equivalent to that monic polynomial having integer coefficients. Integrality is constant on each A-coset. The integral cosets plus A therefore describe all of O_K. This is a PR construction of the integer lattice, rather than a conductor-bound heuristic.
* For a rational prime p and depth b, enumerate O_K/(p^b A) using numerator vectors modulo p^b d, retaining precisely the classes integral by the preceding coset test. Quotient further by p^b O_K/(p^b A), which is explicitly generated by p^b times the retained integral cosets. The latter is a finite additive group calculation: enumerate all sums of the generators with coefficients in {0,...,p^b d−1}, since the group exponent divides p^b d. This yields representatives and exact arithmetic in O_K/p^b O_K. Even though p^b A need not be an O_K-ideal, multiplication in the final quotient is well defined: choose actual representatives, multiply in K, then reduce modulo p^b O_K. Only this final quotient is used as a ring.
* In the finite ring O_K/pO_K enumerate all subsets and retain the maximal ideals, using closure under addition/multiplication, and the quotient-field test. Their inverse images are exactly the prime ideals 𝔭 above p. For b=N_p use the finite ring O_K/p^b O_K. Lift the corresponding ideal by inverse image under reduction modulo p, and take its b-th ideal power in this finite ring. Since p^b O_K⊂𝔭^b, quotienting gives precisely O_K/𝔭^b with the map needed to test primitivity (some coordinate not in 𝔭). All ring subset and multiplication operations are finite bounded loops, including the exceptionally large subset enumeration. No unbounded ideal-class or p-adic factorization procedure is hidden here.

This proves PR uniformity over arbitrary explicitly presented number fields even if a fast integer normal-form implementation is not supplied. Standard exact lattice algorithms can of course replace these deliberately inefficient finite searches.

## 4. Why only finitely many places need testing

For p not dividing c the gradient certificate remains valid over the residue field and even its algebraic closure. Thus reduction is smooth; every primitive residue root lifts. For cubic N≥4, Chevalley–Warning gives a nonzero residue root automatically: the number of zeros of F is divisible by the residue characteristic, since Σ_x (1−F(x)^(Q−1)) in the field reduces to zero by degree d(Q−1)<N(Q−1) and the sums of powers. The origin alone is impossible. For N=3 a smooth plane cubic has genus one, and the Hasse–Weil bound Q+1−2√Q>0 gives a residue point. Here Q is the residue-field cardinality, not necessarily the rational residue characteristic.

It therefore suffices to factor the positive integer c by bounded trial division, enumerate all primes of O_K above its prime factors, and make the finite tests of Section 2 at each. At a real completion a nonzero homogeneous cubic has a projective zero by continuity along a path joining x to −x on the unit sphere. Complex completions pose no obstruction. When L is excluded, the real smooth implicit-function argument gives the same avoidance conclusion as Section 2: perturb free coordinates in a small grid while keeping a simple-root interval and choose a nonzero value of F|_L when elimination is needed. At complex completions, F cannot have every geometric point on L unless L contains a component (for the present smooth positive-dimensional hypersurface F is geometrically integral).

Thus this is an exact, finite uniform PR test of everywhere-local solubility in the indicated smooth cubic class. It is useful in a Hasse-principle branch because the entire negative local certificate is bounded directly from the equation. It supplies no bound for a global rational witness, for a Brauer–Manin obstruction, or for a singular locus where the homogeneous gradient ideal is not zero-dimensional. The latter are separate tasks.
