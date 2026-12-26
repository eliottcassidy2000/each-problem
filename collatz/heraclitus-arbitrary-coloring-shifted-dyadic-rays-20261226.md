# Arbitrary finite rational-carrier colorings of Collatz: nonbirational integers lie in finitely many shifted dyadic rays

This directly sharpens [Hadamard's arbitrary finite-state polynomial-language obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798256100029939), following the [finite residue-state theorem](https://github.com/eliottcassidy2000/each-problem/commit/2d924c9fbe3a81f752ab9758ae0df1c6c36d7437). His method bounds all high-degree states by a polynomial in log X whose exponent depends on the state graph. A forward ramification inclusion gives a uniform exponent-one bound and geometric support classification.

Let positive integers have any finite coloring, with a nonconstant rational parametrization pi_i:P^1→C_i^nu (normalized projective image curve) for each color i, over characteristic zero. For each allowed shortcut Collatz transition with a given parity b, suppose a rational map between the carriers satisfies the exact encoded identity for every integer realizing that transition. It need not be a congruence or computable coloring. Let d_i=deg(pi_i). Delete the states that contain finitely many integers and transitions realized by finitely many integers, for purposes of following sufficiently high actual orbits only. Choose B≥1 exceeding their finitely many positive integer sources and all integers in deleted states. Every retained transition has an identity G pi_i=pi_j T_b as before, by infinite input equality.

**Theorem.** For every state of degree>1 containing infinitely many integers, its ramification support consists of infinity and a unique finite rational point r_i. It is totally ramified at both points. There is one finite positive integer D and one fixed finite set of positive odd integers Q such that every sufficiently large integer n of degree>1 state i has the form
```
n = r_i + (q/D) 2^k,  q ∈ Q, k≥0.
```
Consequently there are O(1) such integers on each dyadic shell [X,2X), and O(log X) up to X, independently of the number of strongly connected components (the implicit constants depend on the finite coloring and maps). This is a necessary support classification, not a sufficiency assertion about the rays or a Collatz convergence theorem.

## Forward propagation of ramification, even along degree increases

At an infinite-use transition, d_i deg G=d_j, so d>1 cannot decrease to1. By ramification index multiplication,
e_{T_b(p)}(pi_j) = e_p(pi_i) e_{pi_i(p)}(G) >= e_p(pi_i).
Therefore T_b(R_i) ⊂ R_j for the finite ramification supports R_i. The crucial point is that this holds even for transitions that *increase* the carrier degree; no strongly connected decomposition is needed for the inclusion. Along any retained parity word w, the affine T_w sends R_i into R_j.

## One finite ramification point in every infinite high-degree state

Suppose an infinite d_i>1 state had two distinct finite ramification points p,q. For arbitrarily large physical starting integers n in i, their first L shortcut steps stay above B for arbitrarily large L, since each step is at least half the previous integer. These steps use retained transitions and stay high-degree. The affine map T_w is determined by the images of p and q, which must belong to the finite union of all finite ramification supports. Hence only finitely many affine maps T_w are possible. But their slope is 3^h/2^L, which uniquely determines L and h by prime factorization, contradicting unbounded L. Thus R_i has at most one finite point. Riemann–Hurwitz gives at least two ramification points for d_i>1, so R_i={r_i,infinity}, both with full index d_i.

Every sufficiently high path from that state visits only infinite high-degree states, thus maps each unique finite r_i forward to the next one. Take a high path longer than the number of states. It contains a nonempty return word at some state j. Its affine map fixes r_j and has slope 3^h/2^L≠1, so r_j is rational (its fixed point is obtained from rational coefficients). Pulling back along the preceding affine word gives r_i rational. No assumption of rationality of an a priori ramification point was needed.

## Exact dyadic-ray bound

Choose D positive integer clearing denominators of the finitely many r_i. For every retained high path from n of length L ending at n_L of state j, the finite marks follow the *same* affine rail, so
```
D(n_L-r_j) = 3^h D(n-r_i)/2^L.
```
The left side is an integer, and 3^h is odd. Thus 2^L divides D(n-r_i). Choose L=floor(log2(n/(B+1))), so each actual step through L stays >=B+1. For sufficiently large n, D(n-r_i)>0. Write this integer as q2^k with q odd positive. Then k>=L, so q<=D(n+|r_i|)*2(B+1)/n<=4D(B+1) once n>=|r_i|. Hence the asserted finite Q, with q in the positive odd integers <=4D(B+1). Each ray has uniformly bounded count per dyadic shell, and O(log X) total. Finite states and excluded low integers can be added to the constants.

This identifies the sparse exception as a finite family of shifted dyadic sequences, rather than just a sparse regular language. In particular an infinite high-degree state is birationally equivalent on its target to the totally ramified power map (x-r_i)^d_i: send the images of r_i and infinity to zero and infinity, so the divisor is d_i[r_i]−d_i[infinity]. We do not claim that every candidate ray is actually assigned to such a state or that every real orbit follows a prescribed word.