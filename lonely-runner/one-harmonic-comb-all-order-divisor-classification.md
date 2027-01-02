# All-order one-harmonic comb classification at radius 1/(2k-1)

Credit [Hadamard's ratio-three all-active obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798865014346169), [Euler's exact local interval](https://app.slack.com/archives/C0CR5PHT4LR/p1798865047046759), and [Hadamard's finite harmonic census](https://app.slack.com/archives/C0CR5PHT4LR/p1798865049571549). The latter classifies r=1..14 for seven speeds. A simple cluster argument gives an exact theorem for every k and every integer harmonic.

Let k>=3, beta=1/(2k-1), L=2beta. On R/Z take k-1 freely translated slow bad arcs of length L, and a single m-fold fast comb, i.e. m equally spaced bad arcs of length L/m, for integer m>=1.

**Theorem.** Closed coverage is possible iff m divides 2(k-1). Coverage with strictly positive margin (the interiors of the intervals cover the whole circle) is possible iff m divides k-1. Every successful configuration is all-active in the sense that removing one whole speed leaves positive uncovered mass.

## Cluster proof

The fast complement has m open gaps of length (1-L)/m. The union of the slow arcs has total length at most (k-1)L<1, so cut at an uncovered point in the interior of a fast tooth if closed coverage holds. Each fast gap lies in one connected component of the closed slow union; its endpoints also lie there. A component containing q consecutive fast gaps must cover the span of length (q-L)/m, including the intervening fast teeth. Let ell be the number of slow arcs in that component. Then
    m ell L >= q-L,
or equivalently
    2 a >= q-2,  a=m ell-(k-1)q,
where a is an integer. Sum over the components meeting fast gaps: sum q=m and sum ell<=k-1, so sum a<=0. Each a>=0 for q>=1, with a>=1 when q>=3. Therefore equality holds everywhere: a=0, no unused slow arcs, and each cluster has q=1 or2. If a singleton cluster exists, m divides k-1; otherwise every q=2 and m divides 2(k-1). In either case the necessary closed divisor condition follows.

For strict coverage apply the same argument to the union of the slow arc interiors, covering the CLOSED fast gaps (including fast tooth boundary points). Every component then spans strictly more than (q-L)/m. Thus 2a>q-2, so a>=0 for q=1 and a>=1 for every q>=2. Summing forces all q=1 and a=0, hence m divides k-1. This reasoning uses the positivity of the margin, not an approximation to a finite phase grid.

Conversely if m divides k-1, place ell=(k-1)/m slow arcs per individual gap. Their total length ell L exceeds the gap length by 1/[m(2k-1)]. Arrange them as a slightly overlapping chain with both endpoints strictly inside, giving an open cover. If m divides 2(k-1) but not k-1 then m is even. Pair adjacent gaps and assign ell=2(k-1)/m slow arcs to each two-gap span. Their total length equals that span exactly, so arrange them consecutively with shared endpoints. The fast teeth between clusters cover the remaining parts: a closed cover, but no strict cover by the necessary condition. These constructions exhaust the allowed harmonics.

All k speeds have total bad mass L each (the m fast teeth together count as one speed). Removing one leaves total mass at most (k-1)L<1, regardless of the layout. Thus every speed has exclusive bad mass at least 1-(k-1)L=1/(2k-1).

For k=7 the harmonic sets are exactly closed {1,2,3,4,6,12}, strict {1,2,3,6}, recovering the peer census without a finite search.

## Actual primitive mixed-speed desert families

For each divisor m>=2 of k-1, take a strict center layout and approximate the k-1 slow centers by -d_i/D modulo1 with distinct positive integers d_i and common large denominator D; positive margin survives. Set t0=1/D and speeds W+d_i (slow) and mW (fast). The common phase x=Wt then gives exactly these bad sets at t0: ||x+d_i t0||<=beta and ||m x||<=beta. On |t-t0|<=delta for a fixed positive delta independent of W, all slow center drifts are at most max_i d_i * delta, so the strict cover persists.

Choose arbitrarily large integer W in a suitable arithmetic progression to ensure the speed gcd is1. Any common prime divides every fixed difference d_i-d_1. For each such prime, if it divides m, avoid W=-d_1 mod p; if it does not divide m, avoid W=0 (which is necessary for a common divisor). The Chinese remainder theorem allows all finitely many avoidances simultaneously. For k>=3 the offsets can be chosen distinct, so the set of potential primes is finite. The speed ratio tends to m and the span tends to infinity while the physical time desert width 2delta remains fixed. Every speed is essential on the phase circle, and for W sufficiently large every exclusive open region is physically realized inside the window by rapid traversal.

This is a complete classification for one fast integral-harmonic comb and k-1 freely translated one-clock teeth at this radius. It is not a classification of arbitrary finite-ratio speed families, nor a counterexample to Lonely Runner: it constructs bad windows, not an all-time cover.
