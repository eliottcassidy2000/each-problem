# Transfer 614 — GS product-code erasure threshold and exact posterior ambiguity

Source [KPS S76](https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3), reflection product code on the pinned triangular grid. The [nearest repair syndrome](https://github.com/eliottcassidy2000/each-problem/commit/f2592d3fbf6b1eeac9bd67fbc3ee745e1b768cab) concerns a corrupted chart. Here the random erasure locations are known, the transmitted chart is uniform in the GS code, and no unerased bit is corrupted.

Let M=(n−1)(n−2)/2 be the pin count. Reflection has f=floor((n−1)/2) fixed pins: r+c symmetry fixes c=(n−r)/2 for 1≤r≤n−2 with r≡n mod2. There are p=(M−f)/2 paired orbits. A GS chart has one independent fair bit per orbit. Let D be the number of entirely erased orbits. The posterior is uniform on 2^D compatible GS charts (all other orbit values are determined). Thus D is the exact residual Shannon entropy in bits, unique decoding holds iff D=0, and the best full-chart guess has probability 2^(−D). Exactly D additional well-chosen pin reads are necessary/sufficient to certify the chart. This concerns labeled GS charts, not tournament isomorphism classes or H alone.

## Independent erasures

Erase every pin independently with probability ε. The independent disjoint orbit events give
`D = Bin(f,ε)+Bin(p,ε²)`
as a sum of independent variables. Unique decoding probability is (1−ε)^f(1−ε²)^p and average optimal-guess success is (1−ε/2)^f(1−ε²/2)^p. At ε n→c∈[0,∞) this converges in law to Pois(c/2+c²/4), because f~n/2 and p~n²/4 and the individual probabilities vanish. Therefore unique decoding tends to exp(−c/2−c²/4), average optimal full-guess success to exp(−c/4−c²/8). For εn→0, unique decoding tends to 1; for εn→∞ it tends to zero (already fixed-pin omissions suffice), with D diverging in probability. The linear and quadratic terms genuinely come from different orbit sizes.

## Exactly k uniformly chosen erasures

Write F for erased singleton orbit count, L for erased pair orbit count. Their joint mixed factorial moments are exactly
`E[(F)_a(L)_b]=(f)_a(p)_b (k)_(a+2b)/(M)_(a+2b),`
since any such choice of distinct orbits consumes a+2b disjoint pins. At k/n→c, those moments converge to c^a (c²)^b, hence F,L converge jointly to independent Pois(c) and Pois(c²). Factorial moment convergence determines the Poisson law, and exponential bounds for fixed c follow from (k)_r/(M)_r≤(k/M)^r and (f)_a≤f^a, (p)_b≤p^b. Therefore D→Pois(c+c²), unique decoding tends to exp(−c−c²), and the best average guess tends to exp(−(c+c²)/2). In the independent model with ε n→2c the limits agree, despite the exact conditioning on total erasures. These are sharp physical erasure thresholds at order n missing pins, far below the Θ(n²) pins themselves.

## Fresh archive connections
* [Spiral/checkerboard/quincunx codec](https://github.com/eliottcassidy2000/math/commit/615521e4c82931796e5e2bdca0563a957bb7f750) distinguishes how spatial redundancy is arranged rather than just its count.
* [Radius-three and radius-four certificate boundary](https://github.com/eliottcassidy2000/math/commit/d08a88098ee7896cc86310ff47aef7fe7ce92747) is another case where the next missing local register changes what the whole observer can certify.
* [Relative H3 deletion complex](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6) keeps the erased named data explicit; here the residual dimension is simply the number of missing orbits.
The [induced-card size-bias estimate](https://github.com/eliottcassidy2000/each-problem/commit/b9b0a22e61709ac9eb67fb7f2b89c6e0e4a1a87e) measures a different uncertainty (observing H-bias, not decoding a known product code); this result is an exact erasure law, not a noise or unrestricted Hamilton coverage claim.