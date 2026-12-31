# Transfer 1420 — exact self-converse mean and signed Hamilton rib asymmetry

Actual [S237 rib crossover code/output](https://github.com/eliottcassidy2000/math/commit/8f7ba85026cf070f030880d6ddbc3fbf0b4655a4) reports negative global up-minus-down counts at n=5,6,7,8, although its concluding prose says upward. Its explanation confuses the random mean n!/2^(n−1) with an extremum and Paley tournaments with general regular maximizers. Here we prove a different, genuinely all-order signed-average result, including the parity scale. A signed mean of jumps need not determine the majority of their signs.

Let alpha pair m=floor(n/2) vertex pairs, with one fixed site if epsilon=n−2m=1. Draw a uniform alpha-compatible tournament, assigning one independent fair orientation to each unordered-pair orbit, with alpha an anti-automorphism. Let mu=n!/2^(n−1), X=H/mu, d=(binom(n,2)−m)/2 two-element arc orbits. Draw e uniformly among their 2d physical arcs. We prove exact finite formulas and

E X = 1+(1+epsilon)/n+O(n^-2),
E[X(T^e)−X(T)] = −(16+8epsilon)/n³+O(n^-4).

Both asymptotics also hold for the actual uniform self-converse isomorphism class and a uniformly chosen incident black edge (SC→NS), respectively, with mean root X taken class-uniformly. In the second assertion select a black edge uniformly across the entire SC incidence bank; roots are size-biased by black degree. The distinction is exponentially negligible in these asymptotics. All charts here include all alpha-compatible orientations, not regularity conditioning.

## Exact positive forest bank

For the uniform cube the Walsh expansion of X has only even-path forests: disjoint components of positive even length, their coefficient in absolute value being 2^c/(n)_j for c components and j edges, with sign determined by the local directed paths. This is the literal path-block expansion proved in [the even-block correction and uniform moment tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). When restricted to the anti-involution chart a monomial survives expectation iff it contains no alpha-fixed arc and contains both or neither of each paired exterior orbit. Its surviving signed contribution is always POSITIVE: a paired component has an even edge count and its anti-reflected partner has the same directed-path product; a single invariant path is reversed by alpha and its opposite arc signs cancel in the reversed path product.

The surviving components are of exactly two kinds:
- a pair of distinct even paths of length 2a>=2 interchanged by alpha; they use 2a+1 vertex-pair labels, hence 4a edges in total;
- if epsilon=1, at most one invariant even path of length 2b>=2 with the fixed vertex at its center, using b vertex-pair labels. Otherwise b=0, and b=0 means absence.

Let A be the sum of positive a over the p paired-component orbits, b the central half-length, L=2A+p+b and j=4A+2b. Count surviving forests weighted by 2^c. A selected set of 2a+1 pair labels has 2^(2a−1)(2a+1)! paired-path choices (choose one endpoint of each pair, order a path, divide by 2 for path reversal and 2 for exchanging mirror components), weighted by 4. For the central path on b>0 pair labels there are 2^(b−1)b! choices weighted by 2; absence contributes 1. Multinomial allocation of pair labels and division by p! for ordering the paired components gives weighted count
2^L (m)_L binom(A−1,p−1)/p!.
The factor binom(A−1,p−1) counts positive ordered compositions, and is interpreted as 1 at A=p=0. No other zero-index cases occur.

Define q_j as the sum over these A,p,b with L<=m and j=4A+2b of
2^L (m)_L binom(A−1,p−1) / [p! (n)_j].
Require b=0 when epsilon=0, and allow b>=0 when epsilon=1. Thus q_0=1 and all q_j>=0. Exact formulas:
E X=sum_j q_j,
E[X(T^e)−X(T)]=−sum_j j q_j/d
whenever d>0. Indeed an averaged exterior flip multiplies each surviving j-edge character by 1−j/d. The signed physical average is strictly negative whenever a nonempty admissible forest exists (even n>=6, odd n>=3); it is not an assertion about all individual edges.

## Uniform tail and first coefficients

Since 2^L(m)_L<= (n)_L and L<=n/2, the remaining falling factorial obeys (n−L)_(j−L)>=(n/(2e_const))^(j−L). Also j−L=2A+b−p>=A+b. With binom(A−1,p−1)<=2^A and p! denominator, summing over A+b>=2 is O(n^-2), even with an extra factor j (bounded by 4(A+b)); this follows by geometric summation including all admissible p. For A+b=1, the paired wedge contribution q_4=8(m)_3/(n)_4=1/n+O(n^-2), and the odd centered wedge q_2=2m/(n)_2=1/n. Remaining contributions at degree 4 (odd central b=2) are already O(n^-2). Hence sum_{j>=1}q_j=(1+epsilon)/n+O(n^-2) and sum j q_j=(4+2epsilon)/n+O(n^-2). Use d=n²/4+O(n).

## Why rare exceptional chart classes cannot dominate the mean

A bound on the worst H/mu alone does not suffice. Here all fixed moments of X are bounded uniformly on the alpha-chart, also after any one named arc reversal. For l random ordered paths, their normalized joint orientation probability is zero for contradictory orbit constraints; otherwise each duplicated orbit costs one factor 2. Expose paths successively. The previously used orbits correspond to a bank of at most 2(l−1)n undirected physical edges. The reused-edge count has bounded exponential moments because a prescribed set of a edges occurs in a path with probability <=2^a/(n)_a by contraction, zero if it cannot be contained in a path. Within a single new path, a duplicate exterior orbit requires both of its distinct physical edges. For r such orbits the factorial-moment bound is <=binom(M/2 rounded up,r)2^(2r)/(n)_(2r), uniformly dominated by C^r/r! using (n)_(2r)>=(n/e_const)^(2r). Thus also this self-repeat count has bounded exponential moments at every fixed parameter. Cauchy-Schwarz on the two reuse counts and iteration over l bounds E X^l. Reversing one fixed arc changes consistency conditions but not the independent-bit cost, so the same bound holds for all X(T^e).

By the [generic SC cube and halo proof](https://github.com/eliottcassidy2000/each-problem/commit/acb0dadf31a47307db7111cda9d09a1692f6b6bd), the uniform alpha bank has exponentially rare exceptions, even after centralizer stabilizer weighting; the probability sum over nonidentity fixing permutations with square roots remains exponentially small by the same support-size exterior rank estimate. Applying Cauchy-Schwarz with the bounded moments just proved charges the exceptional X and X(T^e) sums exponentially little (including stabilizer weighting). Ordinary SC classes correspond exactly to centralizer orbits. For every good class, its d distinct black neighbors are precisely the physical exterior flips paired by alpha; all weights agree under converse so each class incidence has two equivalent physical flips. Exceptional class incidences are <=M and contribute exponentially little on the normal mean scale. Therefore the class and physical chart mean assertions agree up to polynomial times exponentially small errors, well below n^-4.

## Independent direct check

For each ordered permutation through n9 compute the orbit constraints of its consecutive directed arcs. If a path has r duplicated exterior orbits, its normalized joint probability is 2^r when consistent, zero otherwise. A single flip affects this mean only on the two edges of a duplicated orbit; a consistent path then loses its weight twice per duplicate, while exactly one contradictory orbit can be repaired by either physical flip. Summing over permutations gives the following exact scaled sums (divide each by n! for mean root X and mean sum of all exterior flip differences):
n=3: 8,−8;
4: 24,0;
5: 152,−160;
6: 816,−768;
7: 6240,−6912;
8: 44928,−36864;
9: 435840,−439296.
All 409,110 permutations agree with the positive forest formula. This tests physical charts, not small-order simple quotient degeneracies.

Three archive lenses: [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [order-two orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [three-shore run profile and random-shore moment transfer](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5) likewise marks which Walsh supports survive physical constraints. Here the special parity of the single fixed site creates an exact extra term. The sign count crossover, maximal tournament heights, and Chan–Pak remain separate.
