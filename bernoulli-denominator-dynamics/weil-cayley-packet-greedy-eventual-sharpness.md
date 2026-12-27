# Fixed-length Cayley products: the greedy maximum is eventually unique

Question: extend the published three-factor cutoff in [three Cayley packets](https://github.com/eliottcassidy2000/each-problem/commit/4b2243c2d6111814bc837e0d98c4ea6353665558) to k factors. For each fixed k>=1, prove the sharp maximum z=(c+1)^(2^(k-1))-1 and uniqueness for all sufficiently large **c**. The all-c, growing-k claim is not established.

Consider positive integers a_1<=...<=a_k with prod(1+1/a_i)=(c+1)/c. Define un-reduced residual fraction (Q_j+D_j)/Q_j after j factors, Q_0=c,D_0=1. For j<k, D_j>=1, since residual product>1. For next a:
 Q'=Q(a+1), D'=D a-Q.
The final factor must be a_k=Q_{k-1}/D_{k-1}. If r factors remain, the sorted next a satisfies 1+D/Q <= (1+1/a)^r <= 1+(2^r-1)/a, hence a<=(2^r-1)Q/D. Since D/Q<=1 throughout, Q'<=2^r Q^2/D. Iterating, Q_j=O_k(c^(2^j)); from any intermediate state, if r>=2 the final a_k<=C_r Q^(2^(r-1))/D^(2^(r-2)), where C_r depends only on r: use the D divisor on first squaring, then D>=1 on all later squarings and a_k<=last Q. If r=1 use a_k=Q/D. This also proves finiteness of the exact solution set for fixed c,k.

Take any sequence c->infinity and any solutions for which a_k/c^(2^(k-1)) stays bounded below by a positive constant. The intermediate bound and Q_j=O_k(c^(2^j)) force each D_j (j=0..k-1) bounded, including D_{k-1} by the final exact equation. Pass to a subsequence with all D_j constant positive integers. Since Q_j->infinity (Q_j>=c), the recurrence gives
 Q_{j+1}/Q_j^2 -> 1/D_j,
 a_k / c^(2^(k-1)) -> [prod_{j=0}^{k-2} D_j^{-2^(k-2-j)}] / D_{k-1}.
If all D_j=1, the unique greedy path chooses a_j=Q_{j-1}+1 for j<k and a_k=Q_{k-1}; Q_j+1=(Q_{j-1}+1)^2. Its last denominator is exactly (c+1)^(2^(k-1))-1, and the choices are increasing. If a solution is not greedy then at least one D_j>=2, so every nonzero normalized subsequential limit for nongreedy solutions is <=1/2. In particular the limsup of nongreedy largest-factor ratios is at most 1/2 (zero subsequences cause no issue), while the greedy ratio tends to 1. If infinitely many c admitted a nongreedy maximizer, such a sequence would contradict this strict gap. Therefore for fixed k the greedy is eventually unique. This proof does not provide an explicit uniform threshold in k.

The retained mark is the *unreduced numerator difference* D, not merely the real residual ratio. It has an integer minimum 1, and a single excursion to D>=2 loses a fixed leading coefficient. This is the multiplicative analogue of a tagged carry budget, distinct from ordinary Egyptian underapproximation; it uses no assumption about greedy optimality for arbitrary rational targets.
