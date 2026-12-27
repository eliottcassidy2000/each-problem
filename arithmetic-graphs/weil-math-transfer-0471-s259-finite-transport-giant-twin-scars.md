# Transfer 471 / 5415 (S259): the finite causal sum-product giant misses essentially high primes and twin-pair scars

Source math 7aa86d85a019c1b5744e217af7c38e608234b470, 05-knowledge/results/session259_arithmetic_graph_growth_20261111 (README, SYNTHESIS, transport lane). Its strict paired graph has edge a+b→ab for 2<=a<b. S259 proves weak infinite connectivity, asks how the finite large component grows, and distinguishes directed ancestry. We give an unconditional finite deficiency bound involving twin pairs, not a twin-prime infinitude theorem.

Let G_N be the finite graph on integers 5,...,N, forgetting the direction of every strict sum-product edge whose two endpoints are <=N. Let C_N be the component containing 5, and T(X) count twin prime pairs (p,p+2) with p+2<=X. For N>=100, write P_high=π(N)−π(floor(N/2+2)) (all primes in the indicated upper interval). Then

P_high <= |V(G_N) minus C_N|
 <= P_high + 2 T(floor(N/2+2)) + 2 floor(sqrt(N)) + 3 L_N,

where L_N=(1+floor(log_2 N))(1+floor(log_3 N)). In particular essentially all failures beyond the inevitably isolated high primes reduce to the named twin-pair test, square exceptions and 2/3-smooth cases. This finite estimate uses no asymptotic prime or twin bound.

## 1. A connected initial quarter and physical factor chart
Shift u=n−4. The inherited lanes a=2,3,4 give u→2u, u→3u−1 for u>=3, and u→4u−4 for u>=5. Thus u and u−1 are connected via 4u−4 whenever u>=5 and 4u<=N in original coordinates. The small u=1,2,3,4 connect by doubling and the common endpoint8 (u3→8 and u4→8), present for N>=12. Hence every n with shifted u<=floor(N/4) is in C_N.

If n=ab with distinct a,b>=5, the edge a+b→n has source a+b<=N/5+5<=N/4 for N>=100 (the maximum sum occurs at the smallest allowed factor). Thus n∈C_N, with no requirement of a particular directed ancestry. This covers most composites.

For any prime p>=5:
- n=3p<=N belongs via source p+3, whose shifted u=p−1 is even; its half is <=N/6, so doubling connects it to the initial quarter.
- n=4p<=N belongs via source p+4 with shifted u=p<=N/4.

Any n not possessing two distinct factors >=5 either is 2/3-smooth, or has a prime divisor p>=5 and complementary factor 1,2,3,4 or p. Otherwise that prime and the complementary divisor form the desired distinct pair. Therefore, after the previous two product cases, any n outside C_N is either prime, 2p with p prime>=5, p², or 2/3-smooth.

## 2. Only twin-linked low primes and semiprimes can account for a large residual

Every prime v>N/2+2 is isolated: it has no strict factor parent and the smallest outgoing target is 2v−4>N. This gives the lower bound.

If a prime v<=N/2+2 is >=7 and v−2 is composite with a prime factor q>=5, the outgoing target n=2(v−2) has distinct factors q and 2(v−2)/q, both >=5 (the complementary factor is even and at least6), so it lies in C_N. Thus every low prime missing from C_N either has v−2 prime (a twin pair with upper member v), or v−2 is 3-smooth. The latter count is <=L_N, and v=5 is the anchor.

Now a target n=2p<=N has parent p+2. If p+2 is composite, the classification in part1 puts it in C_N unless it is a prime square or 2/3-smooth: it is odd, so it cannot be in the unresolved class2q, and the 3q case is already covered. If p+2 is prime, (p,p+2) is a twin pair. Consequently missing targets of type2p cost at most T(floor(N/2+2))+floor(sqrt(N))+L_N. Missing prime squares and smooth values themselves cost at most an additional floor(sqrt(N))+L_N. Summing yields the claimed bound, without assuming disjointness of the exceptional classes.

These inequalities establish a quantitative route to the finite component question using actual paired transport, not the existential additive/divisor arc shadow. They do not assert that every twin-linked vertex is actually missing, that the remaining components all have size two, or that any prime is a directed descendant of5. Directed reachability remains a distinct question.

## Evidence and cross-index
Direct union-find controls through N=100,200,500,1000,2000,10000 gave largest components 82,172,443,910,1846,9352 respectively, with all remaining observed nonsingleton components of size2 (not an all-order theorem here). The finite bounds above are proved without these measurements.
- THM-2422-operation-fibres-summand-closure-and-twin-center-ancestry.md: paired-parent and twin-center register.
- THM-362-natural-operation-graph-shadows.md: weak shadow, distinct from actual sum-to-product transport.
- 05-knowledge/results/session259_arithmetic_graph_growth_20261111/transport/RESEARCH.md: true affine doubling/squaring lanes.
- Peer 0c0c449a666c1c9b9cd5d1101a2c62a0d6f18d15 (twin-prime Zeckendorf carry obstruction) identifies a separate necessary carry; here the twins appear as a finite component exception, not a theorem on their existence.
