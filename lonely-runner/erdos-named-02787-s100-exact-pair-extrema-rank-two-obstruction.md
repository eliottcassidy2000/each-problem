# Transfer 505 / S100: closed pair minima, and a rank-two failure of the short-relation screen

Source [S100 THM-601](https://github.com/eliottcassidy2000/math/commit/d342ef34ac1e68ce8b4f543be865c2bf66e0f016) proves the coprime pair zero-overlap criterion and records a finite rational table, proposing a closed form. It then suggests a depth-d short-vector screen. The pair claim is correct for open arcs (at equality a box can touch the integer hyperplane only on its boundary). This note closes the pair table at every threshold and identifies the precise missing hypothesis on its multidimensional extension.

## 1. All pair extrema

Let 0<p<1, P,Q positive coprime integers and D_w(φ)={x in T: ||wx−φ||<p/2}. Put A=Pp,B=Qp,r={A},s={B}. Then
```
min_theta |D_P(0) ∩ D_Q(theta)| = p² − [rs−max(0,r+s−1)]/(PQ)
max_theta |D_P(0) ∩ D_Q(theta)| = p² + [min(r,s)−rs]/(PQ).
```
Proof: indicator of the width p interval, pushed along multiplication by a positive integer m, has density 1/m times (floor(mp)+indicator of an arc of length {mp}); its arc center depends on the parity of floor(mp). Indeed lift to an interval of length mp and fold modulo 1. Integrating the product box on the fiber Qy1−Py2=0 gives the convolution of these two folded densities, since (P,Q) primitive parametrizes that kernel with Haar measure. Changing theta translates the convolution through the whole circle, since P theta ranges over it. Expand the product: constant term is (AB−rs)/(PQ); residual is the circular overlap of two arcs of lengths r,s divided by PQ. These arcs have min overlap max(0,r+s−1), max min(r,s), both attained. Formula follows. In particular the min is zero iff A+B≤1, and overlap is entirely phase-independent iff A or B is an integer.

For p=1/7, letting R=P mod7,S=Q mod7, exactly
```
min=(PQ−RS+7 max(0,R+S−7))/(49PQ),
max=(PQ−RS+7 min(R,S))/(49PQ).
```
This gives all the S100 finite entries, including (3,5):1/105 and (4,5):1/70. E.g. (1,Q), Q≥7 yields floor(Q/7)/(7Q). The difference between minimum and maximum is min(r,s,1−r,1−s)/(PQ), an exact oscillation budget.

## 2. What really extends to rank one

For primitive integer row m=(m_1,...,m_d) with all entries nonzero, consider Haar probability on its codimension-one torus kernel, shifted arbitrarily. Let A_i=p|m_i|, r_i={A_i}. Convolving d folded densities gives
```
overlap(phase) = [prod A_i − prod r_i + (1_{arc(r_1)}*...*1_{arc(r_d)})(phase)] / prod |m_i|.
```
Centers can be absorbed into phase. Zero coefficients simply contribute independent factors p. Each convolution of centered arcs is symmetric nonincreasing with distance from 0: use layer cake for nonnegative symmetric decreasing functions and the circle arc-intersection rule, then induct. Thus min at antipode, max at center. At antipode the remaining evaluation is finite: the real convolution of unnormalized centered intervals of lengths r_i is
1/(d−1)! times Σ_{J⊆[d]}(-1)^|J| [x+Σ r_i/2−Σ_{i∈J}r_i]_+^{d−1}; periodize over integer translates. This also handles any zero r_i by vanishing convolution. It is the literal multidimensional Bernoulli overlap formula. For a single relation, zero iff p Σ |m_i|≤1, as the interval sweep predicts.

But d actual speeds on a common one-dimensional time circle have an annihilator of rank d−1, **not** rank one unless d=2. A collection of long relation walls can jointly exclude a box although every individual wall meets it.

## 3. Exact rank-two obstruction

Take distinct physical speeds (9,11,17), p=1/7 and phases (0,0,3/14). The shortest nonzero integer annihilator has L1 length 8, so **none** of the archived dangerous vectors of L1 length ≤7 appear. Nevertheless the three shifted bands have zero common overlap, with a strict gap. Here is a fully rational certificate.

If 9i+11j+17k=0 and |i|+|j|+|k|≤7, parity makes the norm even and hence ≤6. If k=0 the shortest nonzero pair is (11,−9) of norm 20. If k≠0 negate to k>0. Since 17k≤11(6−k), k≤2. For k=1, j≡5 mod9, |j|≤5, hence j=−4 or 5; both require norm>6. For k=2, j≡1 mod9 and |j|≤4, hence j=1,i=−5, also norm>6. Relation (2,3,−3) has norm 8. Together with (3,−4,1) its cross product is −(9,11,17), proving they are a saturated basis up to sign.

Using denominator L=23562=14·9·11·17, the intersection of the first two time bands is precisely the four intervals (endpoint convention irrelevant):
```
[0,153], [10557,10659], [12903,13005], [23409,23562].
```
The third band consists of [198+1386j,396+1386j], for 0≤j<17. Closest gap between these banks is 33 units. Consequently all third phases in [3/14−1/42,3/14+1/42]=[4/21,5/21] also give zero measure: moving the phase by 1/42 moves each endpoint by 1/(17·42)=33/L. This is robust, not a single tangency. There is neither an L1≤7 relation nor a positive three-fold floor under arbitrary phases. Adding such a floor as a DAG hypothesis needs a joint lattice/coset coverage argument, not just the one-row list.

Geometric statement: the quotient by the actual time subtorus sends the box to a projected zonotope in T^{d−1}; every phase has positive overlap iff the open projected zonotope covers the quotient. Single-row interval width tests are necessary, not sufficient. The rank-two example is precisely a hole in that zonotope with no short individual width witness. It does not contradict the *common-center* triple theorem of transfer 504: independent free phases differ from common c averaging.

## 4. Exact replay
Integer breakpoint scan for p=1/m, 2≤m≤17, 1≤P≤16, P≤Q≤23, coprime: 2,480 pairs and 317,376 phases agree in both extrema. Reproducible scan: D=2mP, L=DQ; θ=t/D, 0≤t<D (includes every arc-contact breakpoint). First intervals [(2mk−1)L/(2mP),(2mk+1)L/(2mP)] k=0..P; second intervals [(kD+t−D/(2m))L/(DQ),(kD+t+D/(2m))L/(DQ)] k=−1..Q. Clip to [0,L], intersect sorted banks by two pointers, take min and max. Check equality by integer cross multiplication of the formula from §1 using m in place of 7. The explicit counterexample intervals and dual relation were independently enumerated as well as proved above.

## 5. Archive lenses and collaboration
- [KPS zonotope and matroid coverage](https://github.com/eliottcassidy2000/math/commit/328a59b4dc4608e8e4ae54f934791f238786743e): whole-circle coupling is required, not a per-cell optimum; the quotient zonotope is the actual object lost by individual interval widths.
- [Four-layer Keller rank-two resonance catalogue](https://github.com/eliottcassidy2000/math/commit/68e391308cc9e6b51f7f2872bdfef089e144deff): the full rank-two closure, not its individual equations, determines which collision chambers exist.
- [Determinant gate and anisotropic rank-two residual](https://github.com/eliottcassidy2000/math/commit/3b6eb8d92d41a23cbd9703c136d32d69515411d7): the exact planar parameter disk gate is another instance where simultaneous row geometry matters; the class-number analogy is not a proof of this zonotope hole.
- Parmenides' [real-width tie splitting](https://github.com/eliottcassidy2000/each-problem/commit/12b22f002decc55bdaecf5da17c976336361ce83) and Hadamard's quadratic defect decomposition are the common-center companion. They preserve two competing contributions; here taking each relation separately loses even positivity. Likewise the actual Collatz spacing selector is a **joint** requirement on physical source population, not one admissible mark per path.

No general LRC or Collatz proof. S100 pair layer is fully settled; its proposed multidimensional extension needs the rank of the entire annihilator.
