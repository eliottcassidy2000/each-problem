# Free-cut pressure: two boundary heights, one scalar root, and a drift transition

Continue the [ordinal compiler](https://github.com/eliottcassidy2000/each-problem/commit/63d88d944c1c9cca36fd4cfa58fd75a767e5cdf3), [pressure existence theorem](https://github.com/eliottcassidy2000/each-problem/commit/229d42e160909de4e4ae1e971bb422d56dc1f573) and [zero-tilt calculation](https://github.com/eliottcassidy2000/each-problem/commit/1733af27907251593cd6aa2f28ff8d05abe31538). The expansion below prices the whole positive tilt in the [Rényi identity](https://github.com/eliottcassidy2000/each-problem/commit/e265089778ea4855926505b88756d46f6c099eea). It gives the optimal equal-prior testing exponent when the interpolating law at an interior minimizing parameter has positive drift. The generic model is not an assertion about a fixed physical orbit.

Let α=log₂3. Letters have law P_p(a=k)=(1−p)p^(k−1), k≥1. Write S_i=Σ_{j≤i}(a_j−α) starting at zero. A cut i is free when all heights up to i−1 are below all heights from i onward. Let F_n count them, Z_n=E_p(1+u)^F_n, u>0, ψ=lim log(Z_n)/n. The limit exists by submultiplicativity since a free cut remains free upon restriction.

**Result.** There is a computable-by-truncation rate R_p(x) below, for 0<x<1. If u R_p(1−)≤1 then ψ=0. Otherwise

    ψ=−log x*,      u x* R_p(x*)=1,      0<x*<1,

with a unique root. Throughout the positive-pressure region ψ is jointly real analytic in (p,u). At fixed p the small-u behavior depends on the drift v=1/(1−p)−α:

* v>0: ψ is positive for every u>0; ψ=Θ(u) as u↓0.
* v=0: ψ is positive for every u>0 but ψ=exp(−Θ(1/u)) as u↓0.
* v<0: a threshold u_c=1/R_p(1−) lies strictly between zero and infinity. Pressure is zero through u_c and starts linearly from the right.

## 1. Mark cuts, not components

Expand (1+u)^F by choosing any subset of the free cuts. Delete the selected letters; the remaining gaps are arbitrary words, possibly empty. For a gap w of length d let

    V(w)=−min_{0≤i≤d} S_i,       U(w)=max_{0≤i≤d} S_i−S_d.

Both are zero for the empty word. For a marked letter between gaps w and w′ the exact crossing probability is

    k(w,w′)=p^floor(α+U(w)+V(w′)).

Indeed the entire left gap must precede the entire right gap in height. Requiring this at every marked letter orders all gaps transitively; there are no conditions on unmarked cuts. Conditional on the gaps these inequalities concern distinct independent letters. In contrast, replacing each gap by independent copies of its two heights need not work: a one-letter gap gives equal U,V.

Use the finite measure on all gap words

    ν_x(w)=x^d P_p(w) p^(U(w)+V(w)),     M(x)=Σ_w ν_x(w),

and residual edge K(w,w′)=k(w,w′) p^(−U(w)−V(w′)). Thus a=p^α ≤ K ≤ b=p^(α−1). For j≥1 define H_j as the integral over j independent ν_x variables of the product of K on the j−1 consecutive edges. Set

    R_p(x)=lim H_j^(1/j).

Concatenating two chains gives a H_i H_j ≤ H_{i+j} ≤ b H_i H_j. Thus the limit exists and

    (a H_j)^(1/j) ≤ R_p(x) ≤ (b H_j)^(1/j),    a M(x) ≤ R_p(x) ≤ b M(x).

In particular the log bracket costs at most log(1/p)/j. At fixed j truncate gap lengths at D: the remaining integral is at most j b^(j−1) x^(D+1)/(1−x)^j. At each retained length cap each letter at ⌈αD⌉+1, aggregating the geometric tail; no negative partial sum in either direction can cross such a letter. All floors and extrema reduce to comparisons of powers of two and three. The bracket implies continuity in x and the positive sums give monotonicity.

In Σ_n Z_n x^n, q≥1 marked cuts contribute (ux)^q times the chain on q+1 gaps, except that the first gap lacks p^V and the last lacks p^U. For fixed x<1 the two end masses are finite and positive. Integrating them against their adjacent edges between a and b shows that for q≥2 this chain is within fixed positive factors of H_{q−1}. The term with no marks is 1/(1−x). The radius of convergence is therefore exactly the one in the result, including when R_p(1−) is infinite.

Check at p=1/2, u=1: Z₁,…,Z₅ are 3/2, 2, 87/32, 115/32, 2455/512 by direct positive-word enumeration with all letters capped at n+1 (a negative sum of length ≤n has total excess Σ(a_i−1)<n).

## 2. A scalar renewal equation and analyticity

Subtract the constant a from each edge, and let J_j be the same integral using K−a. Set

    B(x,t)=Σ_{j≥1} J_j t^(j−1).

Splitting at the constant edges, as a formal positive series,

    Σ_{j≥1} H_j t^(j−1) = B(x,t)/(1−a t B(x,t)).

At t=1/R_p(x), B is convergent with room to spare because K−a≤(1−p)K. The left series diverges there by the two-sided H_j bounds. Thus a t B=1 exactly there, with strictly positive t derivative. Equivalently at positive pressure solve a u x B(x,ux)=1 at the first positive root. The slack (1−p) is useful for numerical truncation.

Here are details of the analyticity claim. For x₀<1 and t₀=1/R_{p₀}(x₀), slightly increase both x₀,t₀ so that the increased t times the increased R, multiplied by 1−p₀/2, is still below one. For complex p sufficiently close to p₀ use a local logarithm. The magnitude of K−a is bounded by (1−p₀/2)K_{p₀} uniformly since the residual exponent lies in [α−1,α]. The gap weights aggregated by (d,U,V) are analytic with variation factor at most exp(O(|p−p₀|)(d+1)) against the real weights. To see this reveal from each end until the running **letter sum** reaches ⌈αd⌉ or the word ends. After crossing it no subsequent sum from that end can give a negative walk height. At a crossing reveal just the tail event if no further precision on that letter is needed. Formally intersect the two one-ended records: exact letters on each scan before crossing sum to at most ⌈αd⌉, the one or two threshold inequalities on crossing letters use bounds ≤⌈αd⌉, and uninspected letters integrate out. Thus each nonempty intersection has probability a monomial in p and 1−p of degree O(d+1). The tilt p^(U+V) obeys the same bound. These variations are absorbed by the increased x and t. Normal convergence follows. The x derivative of a u x B(x,ux) at the real root is positive, so the implicit function theorem applies.

## 3. The three drifts

Let q_d be the probability the first d partial sums are all nonnegative. Then

    q_d² ≤ E p^(U+V) ≤ p^(−2α) q_{⌊d/2⌋+1}².

For the lower bound use positive association of the forward and reverse survival events, both increasing in independent letters (condition successively, using nonnegative one-variable covariance). For the upper bound take only the first and last ⌊d/2⌋ steps in the corresponding minima; the halves are independent. Prepending one fresh step gives q_{k+1}=E p^floor(α+V_k) ≥ p^α E p^V_k.

Positive drift gives inf q_d>0 by an initial positive buffer followed by the exponential lower-deviation bound. Negative drift gives exponential decay by testing just the final sum. Thus M(x) has order 1/(1−x) or extends beyond 1 respectively. In the negative case the same chain and analytic arguments work slightly beyond 1, by the exponential length tail, giving a finite, strictly positive right slope at u_c.

At zero drift, the expected number of strict upper records by time d is Σ_{i=1}^d q_i, by reversing the i letters and using irrational α to exclude ties. At any step the mean increase of the maximum conditional on a record and the past is between p/(1−p) and 1/(1−p): the integer threshold is crossed by a geometric overshoot plus a fractional part in (0,1]. Hence Σ q_i is comparable with the expected running maximum, which is Θ(√d) by the ordinary central limit theorem for a lower bound and the L² maximal inequality for an upper bound. Monotonicity gives q_d=O(1/√d); subtract the partial sum at d from that at a sufficiently large fixed multiple of d to get the matching lower bound. Therefore M(x)=Θ(log(1/(1−x))). Inserting the corresponding estimates into u x R_p(x)=1 proves all three assertions.

## 4. Testing consequence

For distinct parameters p,q and 0<s<1 put r=p^s q^(1−s), C=(1−p)^s(1−q)^(1−s)/(1−r). By the [exact chamber affinity formula](https://github.com/eliottcassidy2000/each-problem/commit/e265089778ea4855926505b88756d46f6c099eea), the limiting normalized log affinity is

    L(s)=log C + ψ evaluated at (r,u=C^(−1)−1).

It is strictly negative: the order includes every adjacent comparison, revealing independent bits 1[a_i≥2] of biases p versus q. Coarsening to these bits bounds the affinity above by the corresponding Bernoulli affinity to the nth power. The endpoints have L=0 and convexity and the geometric KL endpoint bounds ensure an interior minimizer s*.

If r(s*) has positive drift (in particular if p,q≥1−1/α and distinct), then L is differentiable there, so the optimal equal-prior error exponent is exactly −L(s*). Indeed tilt the two finite chamber probabilities P,Q by normalizing P^s* Q^(1−s*). Under that law the log likelihood ratio divided by n converges in probability to zero, by exponential Markov at s*±ε and L′(s*)=0. On |log(P/Q)|≤δn, min(P,Q)≥exp(−δn) P^s* Q^(1−s*). This gives the converse to the affinity upper bound on error after letting δ↓0. The proof also works at any differentiable interior minimum. It does not assume differentiability across a negative-drift transition.
