# Three-view color blindness can corrupt every state; four-view stability

24 December 2026. [Plasma's limiting distinct-offset color experiment, pinned L1459–1618](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/polynomial_samples.tex#L1459-L1618) has a mixing vector M on the r-color simplex with full polynomial support. This means no nonzero polynomial on that simplex vanishes almost surely. Conditional on M, the colors are independent with law M. The result below is about the limiting experiment, not an actual Collatz trajectory or finite-time basin membership.

[Lagrange's general binary word-count and rigidity result](https://github.com/eliottcassidy2000/math/commit/2d06b2cb225d0fb7b81462c347c9538fa230b982) proves minimum rank floor(bk/2)+1, odd-degree Gaussian uniqueness, and even b>=4 minimum-rank rigidity; [the three-view commutator result](https://github.com/eliottcassidy2000/each-problem/commit/2d1e5722454a38e7913e170e2a9d142c4529a2ee) establishes binary three-view nonproduct alternatives. The following is a different assertion, allowing all r>=2 and k>=2, with **every** state corrupted simultaneously and an explicit stability guarantee at the next view.

## Theorem 1: all-state three-view obstruction

Let H=binom(k+r-1,r-1), the number of count vectors for length-k r-color words. There exists a finite latent model with at most binom(H+2,3) states that has the identical joint distribution of three disjoint k-word views, in which:
- all three conditional word laws are the same at a given state;
- every conditional law is strictly positive and exchangeable;
- no conditional law is a product law. In fact there is a single delta>0 for which every conditional law has total variation distance at least delta from every iid color law.

Proof. Represent an exchangeable word distribution by its histogram probability vector q in the (H-1)-simplex D. The product image V has coordinates q_a=multinomial(k;a) m^a. These homogeneous Bernstein polynomials are linearly independent as functions on the color simplex: a homogeneous degree-k polynomial vanishing on sum m_i=1 vanishes by homogeneity on the positive orthant, so all coefficients vanish. Thus the affine hull of V is the full affine space of D, even if restricted to strictly positive m.

Let L(q) list all monomials of degree <=3 in H-1 affine coordinates (including the constant). Its ambient affine dimension is binom(H+2,3)-1, by polynomial independence on D. Let z=E L(V(M)). We prove z is interior relative to that affine hull of the compact convex moment body C=conv L(D).

If z were a boundary point there would be a nonzero polynomial P of degree <=3 on D with P>=0 and E P(V(M))=0. Full polynomial support implies P(V(m))=0 for all m (P∘V is a polynomial, zero almost surely). At any two distinct strictly interior product points, the univariate restriction of P to their line has two distinct interior zeros of even multiplicity, since P>=0 on D. It has degree <=3, so is identically zero along that segment. The zero set of P in int D is consequently convex (the same argument works for ANY two interior zero points). It contains the convex hull of strictly interior V, which has nonempty interior by affine independence. Hence P is identically zero, contradiction.

For k>=2,r>=2 the product image is a closed proper algebraic subset of D with empty interior: for example the independence polynomial equating the probability of two first positions both color 1 to the square of the first-position marginal is not identically zero on D. Thus B=int D minus V is dense in D. Conv L(B) is dense in C and contains its relative interior: choose a small full-dimensional simplex surrounding z inside C, approximate its vertices by convex combinations of points in L(B), and take approximations so close that z still lies strictly inside the simplex. Applying Carathéodory gives a representation of z by at most binom(H+2,3) points of L(B), each of positive mass after dropping zero weights. Each point of B has strictly positive distance from compact V; finitely many points have a strictly positive minimum distance. Exchangeability means the same histogram distribution specifies the probabilities of every word via its count. All three-word probabilities are degree-three monomials in q, so matching L gives the identical observed law. QED.

This sharpens a one-bad-state existence result: a three-view experiment cannot even certify that *one* of the states is a product law if the state count is unbounded. It does not contradict minimum-rank odd-degree Gaussian uniqueness. The bound is a constructive finite-dimensional existence bound, not a minimal state count. When k=1 all laws are already product. Four identical conditional views exclude any such alternative, by Lagrange's squared minor test.

## Theorem 2: robust four-view test with total-variation error

Suppose a rival model has four conditionally independent identical word laws q (not assumed exchangeable), and its four-word joint distribution is within total variation epsilon of the true product-mixture experiment. Write p_i for the i-th marginal of q, V for the iid product set, and d(q,V) for distance in total variation. Then:
```
(E d(q,V)^2)^(1/2) <= [k*r^k + (k-1)*r] sqrt(epsilon).
Pr(d(q,V)>=delta) <= [k*r^k+(k-1)*r]^2 epsilon/delta^2.
```
For any word w and index i, set A=q(w), B=p_i(w_i), C=q_{-i}(w_{-i}). The quantity (A-BC)^2 expands as A^2-2ABC+B^2C^2. Each product is an event read on at most four distinct conditionally independent views, because A,B,C are probabilities of corresponding one-word predicates. Thus its expectation differs from the true one by at most epsilon per monomial; the total coefficient norm is four. The true discrepancy vanishes statewise, so E(A-BC)^2<=4epsilon. By the L2 triangle inequality over r^k words, the L2 norm of TV(q,p_i⊗q_{-i}) is at most r^k sqrt(epsilon).

Peeling off coordinates successively, using that marginalization contracts TV and tensoring with a fixed marginal preserves it, bounds the L2 distance from q to ⊗p_i by k*r^k sqrt(epsilon). Likewise the two-view read (p_i(c)-p_1(c))^2 has expectation <=4epsilon, since its true value is zero. Therefore the L2 norm of TV(p_i,p_1) is <=r sqrt(epsilon), and telescoping the product measures adds at most (k-1)r sqrt(epsilon). This gives the promised bound using p_1^⊗k as a candidate product. Markov's inequality gives the probability bound.

In particular, three views permit every state to be at positive distance from V with *zero* observational discrepancy, whereas four symmetric views have a quantitative inverse modulus independent of number of latent states. With unrelated conditional word laws the four-view identity cannot be read by the same argument; Lagrange's rank-minimal result is then the relevant condition.

## Structural crosswalks

- The [score-parity threshold](https://github.com/eliottcassidy2000/each-problem/commit/0a026dcff16a9c249b10d6d905f5d60cc6208be5) is a different finite blindness threshold: low-order moments need not reveal the binary relation. Here the threshold comes from the double-root condition on nonnegative cubic polynomials, not a parity code.
- The [S20bb tournament score-fibre arc fan variance](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7) similarly uses squares to recover a hidden structural discrepancy, but cannot conclude distributional equality merely from a scalar cycle count.
- The [Lucas digit contraction](https://github.com/eliottcassidy2000/each-problem/commit/604b65439a5ed250924aeb3f0abab19fac7e14cb) and Cauchy's weighted local fibre work replace global counts by independent local registers. Here polynomial moment compression preserves precisely the finite experiment while silently allowing correlation inside every conditional word. The two types of factorization are not interchangeable.
