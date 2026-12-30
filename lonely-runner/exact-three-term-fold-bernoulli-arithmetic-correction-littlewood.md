# Exact three-term fold safety volume on a primitive one-dimensional arithmetic orbit (S583)

Source [S583](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57101-L57112) distinguishes literal 3-term folds a,b,a+b from anonymous four-term additive energy. We derive both the torus penalty and the exact arithmetic correction along the actual one-dimensional orbit.

Let positive integers a,b be reduced to coprime p=a/g,q=b/g, g=gcd(a,b). A common dilation does not change uniform time measure. For 0≤theta≤1/3 put L=1−3theta and B_2(x)={x}²−{x}+1/6 (periodic second Bernoulli polynomial). The exact measure E_{p,q}(theta) of t∈R/Z with all three ||pt||,||qt||,||(p+q)t||≥theta is

    E=(1−3theta)^2
      + B_2(theta(q−p))/(pq)
      − B_2(theta(p+2q))/(q(p+q))
      − B_2(theta(2p+q))/(p(p+q)).

This holds for all positive coprime p,q, including p=q=1 if one treats the repeated coordinate as the same constraint.

Proof. On the two-torus of (x,y)=(pt,qt), the safe region {x,y,x+y mod1 at distance≥theta from 0} is the union of the triangle T consisting of x≥theta,y≥theta,x+y≤1−theta and its reflection under (x,y)→(1−x,1−y). These triangles each have legs L, total area L². This is also the exact two-independent-coordinate model. It differs from all-three-independent safety (1−2theta)^3 by −theta²(3−8theta), a strict penalty for 0<theta≤1/3.

The actual Haar line selects Fourier modes (alpha,beta)=(qk,−pk), because the integral of exp(2pi i(alpha p+beta q)t) is zero except alpha p+beta q=0. For k≠0, write D0=theta(q−p), D1=D0+qL, D2=D0−pL. Direct integration over T shifted to its origin gives
    c_k = 1/(2pi i k)^2 [
           (e(−kD1)−e(−kD0))/(pq)
           +(e(−kD2)−e(−kD1))/(p(p+q)) ],
where e(z)=exp(2pi i z). The reflected triangle contributes conjugate coefficients. To justify restriction to the line, convolve the bounded region indicator by a product Fejér kernel; away from the polygon boundary this converges to the indicator, and the line crosses the finitely many vertical, horizontal and negative-slope sides only finitely often. Dominated convergence applies, and the surviving Fourier sum is absolutely convergent by the displayed O(k^(−2)) coefficients. Integrating the periodic B_2 twice by parts gives sum_{k≠0} e(kz)/(2pi i k)^2=−B_2(z)/2, including the integer endpoints by continuity. Sum the two triangles and use B_2(−z)=B_2(z), D1=q−theta(p+2q), D2=−p+theta(2p+q), yielding the formula.

**Uniform finite arithmetic correction.** Because B_2 ranges from −1/12 to1/6, and the two negative coefficient weights sum to 1/(pq), the absolute correction to L² is at most 1/(4pq). Hence for positive theta≤1/3, the true arithmetic fold has strictly less safe measure than three independent coordinates whenever
    pq > 1/[4 theta²(3−8theta)].
For n=14, theta=1/14, this threshold equals 343/17≈20.1765. All possible non-penalized arithmetic folds therefore have pq≤20. With distinct coprime p<q, exact evaluation of the finite list leaves exactly four exceptions where arithmetic safe measure is *larger* than the three-independent safety:
    (1,2): 29/42,
    (1,3): 55/84,
    (1,4): 89/140,
    (2,3): 68/105.
No equality occurs; independent value is (6/7)^3=216/343. (The actual values are fractions of time, not necessarily maximin.) The corresponding exception list is exhaustive regardless of raw speed size, since common dilation disappears. At n=6 there are no distinct-primitive exceptions. Thus the fold penalty is robust in large reduced ratios but not universal on all literal three-term rows. A proof treating every a+b=c as an identical negative density correction misses these named resonances.

The standard ordered four-term energy is unchanged by translating a finite speed set (since a+b=c+d is translation invariant), whereas the ordered three-term relation is not. This explains precisely why it cannot encode the above fold penalty without extra marked lower-rank data. The theorem does not establish a full LRC bound on circuit-free or fold-rich rows; it supplies an exact local quantitative factor with an explicit arithmetic correction.

Connections: [S583 fold versus energy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57101-L57112), [S581 endpoint CRT](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d84658ec34d7f2a4d95a718002ae6f18bd5dca1), [S580 finite affine templates at critical density](https://github.com/eliottcassidy2000/proven-conjectures/commit/3ca7d543933decf27a5798eec24a0c16eb4323cb). This exact Bernoulli term records the real one-dimensional multiplication orbit, rather than assuming torus independence from large integer heights. It is a finite analogue of retaining actual 3-adic and physical phase in the Collatz clock.
