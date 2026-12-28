# One joint promotion decodes the entire exponent assignment

Extend the guarded observer in [Session 84](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session84_guarded_unification_20261028/README.md). Use the archive's nonsquarefree FUS defect δ=τ(n)−2^{ω(n)}−ω(n)−1 (for nonsquarefree composite n), so on a known support size r, δ determines τ. Assume rad(n) and τ(n)=T are known and write n=∏_{i=0}^{r-1}p_i^{a_i}, all a_i≥1 and b_i=a_i+1. Then ∏b_i=T; each b_i≤T.

A single joint promotion with explicitly prescribed exponents determines the entire ordered tuple. Choose B=T²+1 and L_i=r+i, and query δ(n∏p_i^{B^{L_i}}). The result determines
W=∏(b_i+B^{L_i}).
Regard it as the evaluation at B of P(z)=∏(b_i+z^{L_i}). Every coefficient is nonnegative and ≤2^r T≤T² since b_i≥2. Therefore the base-B digits are precisely the coefficients, with no carries. Let S=∑L_i. The coefficient of z^{S-L_i} is exactly b_i: omitting one distinct large exponent produces that degree; omitting at least two costs at least 2r+1>max L_i. Thus every b_i is decoded from the one observation, even when the scalar current observations merge many exponent assignments.

All queried sources are nonsquarefree, so there is no squarefree-convention ambiguity. The joint promotion can be composed from primitive prime steps but is counted here as ONE terminal observation, not one primitive operation. The literal source size can be enormous; the exponents have bit length O(r log T) while expanding the actual integer is not efficient. This is a statement about exact unbounded scalar reads, not bit compression.

For comparison, a read after one unit promotion at p_i reveals b_i from τ'=T(1+1/b_i). Hence r−1 such single-prime queries suffice when the original T is known. This is universally sharp: take T as a product of r distinct prime integers and consider its permutations as the r values b_i. Any adaptive transcript touching at most r−2 primes leaves two distinct factors interchangeable, and hence the full n ambiguous. Multiple consecutive queries on a previously touched prime cannot remove that ambiguity. This lower bound concerns one-prime operations, while the one-read construction uses a different language.

The squarefree initial source, if known, is already uniquely determined. The theorem is purely arithmetic and does not imply a finite state count, an efficient factoring algorithm, or resolution of any open conjecture.
