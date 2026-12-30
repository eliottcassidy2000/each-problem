# Oracle S22: exact maximum marked clearance and its optimizer deck

Source [Oracle S22](https://github.com/eliottcassidy2000/math/commit/fd78c1730f0c2eb65b4f43d97ec98f05a71bb60e), which observed a 1/176 margin at sampled time-gap midpoints of the n=16 skip-14 ladder. That midpoint margin understates the exact optimum.

## Theorem
For n≥6, m=n−2, and any integer d≥2, consider the n−1 distinct speeds
    {1} ∪ {dj: 1≤j≤m+1, j≠m}.
The maximum stationary circular clearance is exactly 1/m. Its complete time deck modulo one is
    {(k+a/m)/d : 1≤a<m, gcd(a,m)=1,
                       d/m≤k+a/m≤d−d/m}.
In particular for n=16 the exact maximum margin over threshold 1/16 is 1/14−1/16=1/112, not the selected midpoint's 1/176. The theorem works at every integer scale, not just powers of two.

Proof: write θ=dt mod1. The m points 0,θ,...,(m−1)θ have some cyclic gap at most 1/m. Its endpoints differ by jθ for 1≤j<m; the circular distance of that jθ from zero is at most 1/m. Thus the local block's clearance cannot exceed 1/m. Equality forces all m cyclic gaps to equal 1/m, including the absence of collisions, since any shorter gap yields strictly smaller clearance. The m points must therefore be the uniform m-gon containing zero, with θ=a/m a unit numerator. Conversely at that phase all j=1,...,m−1 are nonzero residues and j=m+1 repeats residue 1 (times a), so both marked brackets have gap exactly 1/m. The separate speed1 imposes precisely 1/m≤t≤1−1/m. In the scaled coordinate the corresponding interval has length d(1−2/m)≥1, ensuring some lift of every unit phase. This proves the complete deck and optimality.

## Exact count and marks
Write d=mh+r, 0≤r<m, and let F_m(r)=#{a∈{1,...,m−1}:gcd(a,m)=1,a<r}. Exactly d−2h−1[a<r]−1[a>m−r] integer lifts of phase a/m lie in the anchor interval. Reflection yields
    #maximizers = φ(m)(d−2h)−2F_m(r).
All these points retain the same marked optimum, even as the time gaps shrink. At base phase a/m the two bracketing block owners are j≡a⁻¹ and j≡−a⁻¹ mod m in 1,...,m−1, with an additional coincident owner m+1 when the relevant residue is j=1. The anchor may tie a bracket at t=1/m or 1−1/m, but never improve it.
For m=14 this gives 10,20,42,82 maximizing times at d=2,4,8,16 respectively (using residues 1,3,5,9,11,13). The local uniform m-gon has one repeated moving position, which is not captured by an unmarked tournament score histogram. These exact optimal times are not necessarily the midpoints of longest safe time intervals.

Cross-index: the [skip-14 time-gap and endpoint depth law](https://github.com/eliottcassidy2000/each-problem/commit/8214866650c062c88bb77f80941e9d1ade02069d) concerns length at threshold 1/n, not maximum clearance; [fine denominator orbit cover](https://github.com/eliottcassidy2000/each-problem/commit/ebb97903e335816dbebcd3d907fec036f6f0b1d1) retains the literal antipodal labels; [cycle-support winding chart](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) preserves circular order and sheet marks. This is a solved infinite subfamily, not general Lonely Runner.
