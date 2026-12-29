# Exact extrema of the log-periodic odd-prime staircase hook profile

This sharpens Lagrange's profile (https://app.slack.com/archives/C0CR5PHT4LR/p1798528323930359) which follows from the exact folded hook valuation https://github.com/eliottcassidy2000/each-problem/commit/75c79451f72a19660839824efbc2a23a7a11e9d7.

For odd prime p define on a∈[1,p] the continuous multiplicatively-periodic profile

    F_p(a)=(1/(2a)) Σ_(j∈Z) p^j dist(a/p^j,Z)^2,   F_p(pa)=F_p(a).

Then the exact extrema are

    min F_p=1/[2(p−1)],
    max F_p=(p+1)/[4(p−1)].

The maximum is attained uniquely at a=p/2 in this fundamental interval. The minimum is attained at a=1 and at a=p−x for x in the base-p Cantor set C_p of numbers in [0,1] with a base-p expansion using only digits 0,p−1 (p and 1 are the same mantissa boundary). Thus the lower envelope has an uncountable exact equality set rather than just a discrete rung.

**Proof.** Write G(x)=Σ_(h≥0)p^(−h)dist(p^h x,Z)^2; this is periodic and symmetric x↔1−x, and 0≤G≤p/[4(p−1)]. For 1≤a≤p/2 the positive-j tail sums exactly to a²/(p−1), so F=(G(a)+a²/(p−1))/(2a). The minimum is at least a/[2(p−1)], with equality at a=1. Its upper bound (p/(4a)+a)/(2(p−1)) is strictly convex in a, so its maximum on this interval is one of the endpoints. The larger endpoint is a=p/2, where all p^h a have fractional part 1/2 (p odd), so equality holds and the bound is (p+1)/[4(p−1)].

For p/2≤a≤p put x=p−a. The j=1 layer is x²/p and the j≥2 tail is a²/[p(p−1)]; hence

    2a(F_p(a)−1/[2(p−1)])=G(x)+(x²−x)/(p−1).

For x≥1 the right side is nonnegative, with equality only x=1 (if x>1 it is strictly positive). On x∈[0,1] we prove G(x)≥x(1−x)/(p−1). Put f(x)=x(1−x)/(p−1), and consider

    δ(x)=dist(x,Z)^2 + f({px})/p − f(x).

For x≤1/2 write k=floor(px). Direct multiplication gives p(p−1)δ=k(2px−k−1)≥0: k=0 gives zero, k≥1 gives ≥k(k−1). By reflection the same holds on the upper half. Equality occurs exactly for x∈[0,1/p]∪[1−1/p,1]. Telescoping the functional equation G(x)=dist(x,Z)^2+G({px})/p yields G(x)−f(x)=Σ_(h≥0)p^(−h)δ({p^h x}); the remainder tends to zero since G,f bounded. Thus equality holds iff the entire orbit stays in those two closed endpoint intervals, exactly the middle-removed base-p Cantor set C_p (including its standard endpoints). This proves the asserted minimum and equality set.

For the upper half use G≤p/[4(p−1)]. The resulting bound is

    ( p/(4(p−1)) + p − 2a + a²/(p−1) )/(2a),

again strictly convex in a, so maximal at p/2 or p. The first is the value already found; the second is 5/[8(p−1)], strictly lower for every odd p≥3. Strict convexity and equality at a=p/2 establish uniqueness.

Consequently Lagrange's asymptotic v_p(f_k)=kF_p(k/p^floor(log_p k))+O_p(log k) gives exact liminf and limsup of v_p(f_k)/k: the minimum and maximum above, attained along k=p^m and k=(p^(m+1)−1)/2 respectively (mantissa tends to p/2). All intermediate values occur as subsequential limits by continuity and density of mantissas on growing powers. This remains an ordinary staircase tableau valuation, not a Fermat prime cutoff or a theorem about the binary reflection chart.
