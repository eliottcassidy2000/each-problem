# Transfer 574 — exact circular Tribonacci memory, two-sided boundary register

Source [S107i](https://github.com/eliottcassidy2000/math/commit/979796f53b525b519f48c37f4ad8d62414ddfabb) describes the damped oscillation in Newton sums. The [cyclic binary word realization](https://github.com/eliottcassidy2000/each-problem/commit/3d3d945dc2669be9bab81689506b360ec58967fc) allows a physical meaning for the conjugate damping and an exact memory distinction, not just a spiral analogy.

Use uniform named cyclic words of length n avoiding 000. Write L_n=tr(M^n) and w_j for linear legal counts (w_0=1,w_1=2,w_2=4). At a boundary between digits, let A count consecutive zeros immediately to the left and B immediately to the right. For n≥4 the joint law is exactly
P(A=a,B=b)=w_(n−a−b−2)/L_n for a,b≥0,a+b≤2,
and zero otherwise.
Proof: fixing a,b fixes the pattern 1 0^(a+b) 1 across the boundary; the two ones are distinct since n≥4 and a+b≤2. The remaining n−a−b−2 digits are an arbitrary linear legal word sandwiched between ones. In particular L_n=w_(n−2)+2w_(n−3)+3w_(n−4); this is a physical three-term trace identity, with the coefficients counting possible positions of the boundary within a return gap.

## The two-sided memory is negatively associated
Let U=w_(n−2), V=w_(n−3), W=w_(n−4), D=U+2V+3W. Then
Cov(A,B)=[UW−V²−4VW−6W²]/D²<0.
Indeed E A=(V+3W)/D, E AB=W/D, and U≤2V because extending a legal word by a digit has at most two possibilities. More strongly the conditional distribution of B given A=a is stochastically decreasing as a rises: at a=2 it is zero; to compare a=0 and1, the only nontrivial survival threshold is 1 and W/(V+W)≤(V+W)/(U+V+W) follows from UW≤2VW≤V²+VW. Thus any increasing f(A),g(B) have nonpositive covariance, by conditioning. No independent past/future approximation can reproduce the support triangle.

## Exact limiting boundary law and actual damping
Let τ be the real root and α its nonreal upper-half-plane conjugate. Write p_j=τ^−(j+1) for j=0,1,2, and μ=Σ(j+1)p_j. The p_j sum to one, and w_s~τ^(s+3)/f'(τ). Since |α|=τ^−1/2, the error relative to the leading term in w_s or L_s is O(τ^−3s/2). Hence the six boundary probabilities above converge with exponential error to p_(a+b)/μ. In that limit the chosen boundary sees length-biased gaps and is uniformly placed within its gap. The corresponding covariance is approximately −0.13194 and the mutual information approximately 0.09122 nats; exact values are given by the displayed distribution, not these rounded numbers.

There is also a separate explicit autocorrelation of the digit-one indicator I. For 1≤h<n,
E[I_0]=w_(n−1)/L_n, E[I_0 I_h]=w_(h−1) w_(n−h−1)/L_n.
Fixing the two boundary ones cuts the circle into independent legal linear intervals, proving the formula. In the infinite-size limit put π=τ²/f'(τ)=1/μ. Then for a fixed h≥1,
Cov(I_0,I_h)→π (w_(h−1)/τ^h−π)
=2π Re[(α²/f'(α))(α/τ)^h].
The last equality is the exact three-root Binet formula. Thus the observed two-point memory really does have conjugate-phase damping τ^−3h/2; the phase is irrational modulo π by [the earlier cubic trace argument](https://github.com/eliottcassidy2000/each-problem/commit/8a82a5c7c7024b92455ebf12397117009968870d), and the nonzero coefficient ensures alternating sign changes of positive density. The entire expression is for an explicit constrained circular language, not a claim that arbitrary tournament paths or prime gaps follow this Markov law.

## Connections
[Staircase diagonal reflection](https://github.com/eliottcassidy2000/math/commit/bfe89252d4ae5cc4a0d26069dd4054f82b0c5787) matches the two boundary variables; [danger-tooth localization](https://github.com/eliottcassidy2000/math/commit/181d8bcbe0eb133096b58257b1ae8a3d0dfb9063) separates a boundary neighborhood from the full word; [snark irreducible atoms](https://github.com/eliottcassidy2000/math/commit/1e11f50c5c6ae8ec924da13c50053dddac44a6b4) is an example of keeping a minimal obstruction (000 here) before averaging. The peer's [Tribonacci norm-clock decomposition](https://github.com/eliottcassidy2000/math/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa) uses the same roots for finite arithmetic orders, not the same real-time correlation. This exact memory law does not prove Gilbreath or the native Collatz conjecture.
