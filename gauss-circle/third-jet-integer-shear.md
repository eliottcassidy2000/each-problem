# A third jet removes the harmonic loss in local small-cap transversality

The [centered top-jet estimate](https://github.com/eliottcassidy2000/each-problem/commit/718a378efd1409f33d3c1c5cdae450512b10caa3), building on [Ramanujan's fixed-gap counting](https://app.slack.com/archives/C0CR5PHT4LR/p1798684012596359), gave B≪M+J² log(2J) for the near pairs in [Wang v2, Lemma 2.2](https://arxiv.org/html/2611.41762v2). Keeping the next coordinate removes the logarithm:
    
    B ≪ M+J².

The order J² cannot be lowered in a uniform pair count under just these hypotheses, even if all the lower Taylor coordinates are kept. This is a result about concentration of coefficient vectors, not a lower bound for the exponential sum.

## Integer shear on each winding strip

As before, f is real C^(d+1), d≥4, the interval has length M≥2, λ≍|f^(d+1)| throughout, J=floor(λ^(-1/(d+1)))≥2 and A_i=f^(i)/i!. The last real coordinate confines a close pair to h=|n′−n|≪J. Fix a positive h and define g(x)=A_(d−1)(x+h)−A_(d−1)(x). Its derivative has one sign and |g′|≍λh. With δ=J^(-(d−1)), the (d−1)-coordinate test restricts x to strips |g(x)−k|≤δ with k integer. At most O(1+λhM) such strips are occupied; they are intervals, each of length O(δ/(λh)).

Write b(x)=A_(d−2)(x+h)−A_(d−2)(x). On the k-strip use

    v(x)=b(x)−(d−1)kx.

At integer x this shear does not change the distance of b(x) to an integer. It gives |v′|≤(d−1)δ and |v″|≍λh with fixed sign. Hence the range of v on this strip is O(δ²/(λh))=O(J^(3−d)/h)=O(1). It intersects at most O(1) integer windows of radius ε₀=J^(-(d−2)). By the second derivative, the inverse image of one such window consists of at most two intervals of length O(sqrt(ε₀/(λh))). For the length bound, the midpoint Jensen gap on any such interval is at least a constant times λh times the square of its length, but its three values are all within ε₀ of the same integer.

It follows that the count for gap h is at most

    O((1+λhM)(1+J^(3/2)/sqrt(h))).

Summing over h≪J gives O(J²+λMJ³)=O(J²+M J^(2−d)), with the latter term absorbed by the diagonal bound O(M). Substitution into the previous short-window estimate simply replaces B₀ by M+J².

## Why J² survives even with all jets

Take λ=J^(-(d+1)) and f(x)=λ(x−x₀)^(d+1)/(d+1)! on an interval containing [x₀,x₀+2J]. For x in [x₀,x₀+cJ] with a small fixed c>0, every coefficient A_i(x), 1≤i≤d, has magnitude at most J^(-i)/2. The corresponding Θ(J) integer starts and all their ordered pairs therefore pass all coordinate tests. The optional (d+1)-st Taylor coefficient is constant and does not remove any of them. A stronger bound must exclude this flat lower-jet configuration or use cancellation of its weights rather than raw occupancy.
