# S267 transfer 479: algebraic source-cone certificates and a delayed branch obstruction

Historical input: [all-row rational cone](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session267_gaussian_planar_20261111/planar/EXTENSION.md). For the actual normalized planar discrepancy tail, the rigid-debt requirement is w(t^r x^j)=2j−r≤5. Its rational carrier has an exact reduced-numerator/denominator criterion. Here we give a finite *algebraic simple-branch* certificate, and show why replacing the rational denominator condition by a monic algebraic coefficient condition fails. Neither establishes that the actual Keller source tail has this certificate.

Work over a characteristic-zero field K. Let F(t,x,Y)∈K[t,x,Y] be monic and square-free as a polynomial in Y over K(t,x). Let R∈K[x][[t]] be a specified formal branch of F=0. Fix an integer B (the intended source B=5). Construct

G(t,u,S)=t^D F(t,u/t²,t^(−B) S),

where D clears all negative powers of t, choosing the smallest such integer so G is not divisible by t. Thus G∈K[t,u,S].

## 1. Finite sufficient test for a marked algebraic branch

Suppose:

1. G(0,0,s0)=0 and G_S(0,0,s0)≠0 for some s0∈K.
2. Compute the unique formal solution S(t,u)∈K[[t,u]] with constant s0. All its finitely many coefficients [t^a u^b]S with a+2b<B vanish.
3. Let d=ord_t disc_Y F(t,x,Y), regarded in K(x)[[t]], and choose integer N≥d/2. The coefficients through t^N of t^(−B)S(t,t²x) agree with those of the SPECIFIED branch R.

Then every coefficient monomial of R has w≤B. This is a finite test: formal implicit-function recursion uses only nonzero constant G_S as the linear pivot, and steps 2 and 3 require only coefficients with a+2b≤B+N (plus the finite negative-degree check). For B<0 the negative-degree check is empty; choose N large enough that B+N≥0 or use the trivial zero prefix.

**Proof.** The formal implicit function theorem constructs S by total-degree recursion in the complete local ring K[[t,u]], uniquely with the marked constant s0. Reverse substitution yields T=t^(−B)S(t,t²x). Every term t^a u^b contributes t^(a+2b−B)x^b, and there are finitely many terms at each t-degree. Step 2 makes T a polynomial-row t-adic series. The defining equation G=0 then gives F(t,x,T)=0, since powers of t are cancellable in the domain. Every monomial has weight 2b−(a+2b−B)=B−a≤B.

It remains to ensure that T is the actual designated branch, since merely finding some root would not suffice. Use the t-adic valuation on K(x)((t)), extended to an algebraic closure. All roots of monic F have nonnegative valuation: a root with negative valuation would make the leading monomial strictly dominate every lower one, impossible. Square-freeness makes the discriminant nonzero. Its valuation d is twice the sum of v_t(r_i−r_j) over unordered pairs of roots; all summands are nonnegative. In particular any two distinct roots have difference valuation ≤d/2. Agreement of T and R through t^N forces difference valuation ≥N+1>d/2, so they are the same root. This proves the all-row cone criterion for this marked simple branch.

If a desired bounded-weight branch itself transforms to a simple root at (0,0), the procedure recovers it; however a multiple transformed root may also obey the cone. Simple-root failure therefore does NOT in itself prove a rigid debt.

## 2. A sharp warning: monic coefficient support is insufficient

For m≥2 define the explicit branch

R_m(t,x)=t^5 (1+t^(2m−2)x^m)^(1/2)

using the binomial series. Each t-row is indeed a polynomial in x and the first row is t^5. It satisfies the monic square-free equation

Y²−t^10−t^(2m+8)x^m=0.

Every coefficient monomial of this relation has nonpositive weight (the two constant terms have weights −10 and −8); in particular the usual naive monic-coefficient cone is satisfied even with B=0. But the kth nonzero term of R_m has exponents r=5+(2m−2)k, j=mk, weight 2k−5. Thus its weights are unbounded, and for the actual B=5 debt bound the first violating row is r=12m−7 (k=6). It can be delayed past ANY fixed finite row prefix by choosing m large. This is a literal algebraic formal series counterexample, not an example asserted to arise from a Keller source.

The substitution X=u/t² exposes the branch singularity. With B=5, the transformed primitive equation is S²−t²⁰−t¹⁸u^m=0, whose root derivative at the origin vanishes; a monic input relation need not retain its integrality pivot after the weighted blowup. That is exactly what the simple-branch test checks. Neither generic algebraic dependence nor rationality assumed from a finite row fit closes the planar source problem.

## 3. Positive nonlinear sector

For illustration, F=Y−t^5−t²xY² has a unique t-adic root R with zero constant term, by contraction. At B=5, x=u/t², Y=t^(−5)S: the primitive transformed relation is t^5 S−t^15−uS²=0, which has a multiple transformed root at (0,0); this example may not be certified by the simple-branch test. Instead a clear *simple* nonlinear carrier is F=Y²−Y+t⁵(1+t²x). Its branch R with R(0,x)=0 is t-adically unique. At B=0 the transform G=S²−S+t⁵(1+u) has simple root s0=0. The certificate gives w≤0 for every row. For B=5 this is stronger than needed. The actual source closure task could therefore be met by an algebraic carrier plus a verified regular branch, not necessarily a rational expression.

## Links and boundary

- [Gaussian charge null packets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session267_gaussian_planar_20261111/gaussian/GAUSSIAN-NULL-PACKETS.md): uniformity requires a retained family condition, not separate fibre moments.
- [Recursive boundary substitution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session267_gaussian_planar_20261111/topology/boundary_recursion_bridge.md): named branch recognition is a separate obligation from formal quotient recurrence.
- [Degree and algebraic state](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session267_gaussian_planar_20261111/degree/ALGEBRAIC-STATE.md): degree/discriminant contact determines a genuinely finite recognition horizon.
- Peer [full conditional phase reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/0ae9538f94433d23ec96be4bd7c08daab35e4b89): higher information can recover a named object after scalar aggregation; here finite jet agreement becomes sufficient only with a proved discriminant-bound branch register.

This is an elementary local algebra transfer, independent of the inherited Gaussian conjecture status. JC(2) remains open. The actual source still needs a complete defining relation, verified branch mark and affine-chart entry.
