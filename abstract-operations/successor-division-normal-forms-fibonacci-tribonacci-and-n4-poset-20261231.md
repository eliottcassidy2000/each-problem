# Successor–division monoid: exact normal forms, d-bonacci growth, and the four-vertex shadow

Historical source [June 14 S3](https://github.com/eliottcassidy2000/math/blob/a10010e631ecb4a7dff4a55017b56b5562a26882/07-reflections/the-triangular-number-is-the-n4-metagraph-kps.md) observed that T(x)=x(x+1)/2 uses successor and halving, and the order-four tournament height strata match a two-element Boolean subset lattice with leg-swap. The literal operation algebra is noncommutative, however, and its higher levels have a different exact growth law. The following resolves that distinction for every integral radix d>=2.

## 1. Confluent affine normal forms

Work with maps on Q, or on R, and write words in chronological application order. Let a(x)=x+1, b_d(x)=x/d. The relation
a^d b_d = b_d a
holds as maps, since (x+d)/d=x/d+1. Orient it from left to right. Each rewrite decreases word length by d−1, so every rewrite sequence terminates. Irreducible words necessarily have the form
a^{r0} b_d a^{r1} b_d ... a^{r_(s−1)} b_d a^q,
where s>=0, q>=0, and each 0<=r_i<d. Their maps are exactly
x ↦ (x+m)/d^s, m=q d^s+Σ_(i=0)^(s−1) r_i d^i.
The slope determines s and the intercept determines the nonnegative integer m; its Euclidean quotient and base-d remainder uniquely determine q and the r_i. Consequently no two irreducible words represent the same map. This proves confluence (all rewrite paths have the same normal form) and also that the normal form is the unique shortest word for its map, not just one convenient representation. Every s,m>=0 occurs.

The first relation between distinct words of bounded length is at length d+1 (a^d b_d and b_d a); all words of length at most d are already irreducible, with distinct maps. In particular at d=2 the subset labels {a},{b},{a,b} are not a compositional group: chronological ab=(x+1)/2 differs from ba=x/2+1, while both apply each generator once.

## 2. Growth series and radix-two to radix-three transition

Each block a^r b_d contributes length r+1 with 0<=r<d, and the unconstrained final run a^q contributes 1/(1−z). Therefore the ordinary generating function of the number L_d(N) of distinct maps of **minimum** word length N is exactly
Σ_(N>=0)L_d(N) z^N =
1/[(1−z)(1−z−z²−...−z^d)].
The radius count B_d(N) of maps with a representative of length <=N has generating function
Σ B_d(N) z^N=1/[(1−z)^2(1−z−...−z^d)].

The denominator's degree-d factor gives the d-step Fibonacci recurrence; its unique positive characteristic root λ_d is in (1,2), with λ_d^d=1+λ_d+...+λ_d^(d−1). It is simple, and no other root matches its modulus: equality in the triangle inequality of 1=z+...+z^d at the least modulus requires all terms to align, and powers 1,2 force z positive real. Hence counts grow Θ_d(λ_d^N). The roots increase with d and tend to 2, since adding a positive term decreases the positive root of Σ z^j=1 and the limiting infinite sum at z=1/2 is one. This is a precise radix-two to radix-three Fibonacci/Tribonacci transition from normalization, not a numerical extrapolation about Moore graphs or Platonic solids.

For d=2, writing F_0=0,F_1=1,
L_2(N)=F_(N+3)−1, B_2(N)=F_(N+5)−N−4.
First exact length layers: 1,2,4,7,12,20,33,54,88. For d=3: 1,2,4,8,15,28,52,96,177. Thus the actual two-generator maps do not have the shell counts 2^N of a free binary tree or the face counts of a Boolean subset lattice.

## 3. Refined exact letter counts

For fixed r occurrences of a and s of b_d (before reduction), the attainable affine numerator m is exactly a sum of r coin values 1,d,...,d^s. Necessity: each application of a contributes the current power of d after multiplying the final affine numerator by d^s. Sufficiency: choose how many a's are applied in each of the s+1 gaps before/between/after the b's. The minimum number of coins yielding m is q+Σ digits of m mod d^s by the normal form. Repeated splitting of a coin d^j into d coins d^(j−1) increases count by d−1 until all coins are ones (count m). Thus exact r is possible iff minimum count <=r<=m and r≡m mod (d−1). In radix 2 the congruence is automatic. Counting by remainder popcount j, with q from 0 through r−j, then deleting the r numerators m=0,...,r−1 (which all satisfy the minimum-count bound) gives
# distinct maps with exactly r a and s b_2
= Σ_(j=0)^s binom(s,j) max(0,r−j+1) − r.
For r>=s this simplifies to (r+1)2^s−s2^(s−1)−r, with s=0 interpreted directly. This is much smaller than the binomial number of words in nontrivial ranges.

## 4. The order-four tournament height diamond is a quotient shadow

There are four tournament classes on 4 vertices: transitive H=1, a source or sink adjoining a directed triangle (two classes H=3), and the strong class H=5. The undirected arc-flip class graph on distinct classes is K4 minus the edge between the source/sink classes. To see the edges, flip one extreme arc within a transitive triple at either end of a transitive board for the two H3 classes; flip an extremal arc from the first to the last vertex of the whole board for the H5 class. From a source+triangle, flip a source arc into a triangle vertex and the board becomes strong (the cycle supplies all internal reachability); converse gives the sink case. The missing edge follows from the score multisets (1,1,1,3) vs (0,2,2,2), whose sorted L1 distance is 4, while a single arc reversal changes two named scores by one and sorted L1 cannot exceed 2.

Thus the full flip graph has a direct 1→5 shortcut that is absent from the Boolean square. If orient interclass flip edges from smaller H to larger H and take the transitive reduction, precisely the diamond remains, with complementation swapping the two H3 middle elements and fixing extremes. This is the exact scope of the old Boolean shadow. It is not an isomorphism of literal composition monoids or of the full metagraph.

## Replay

Enumerated all chronological words at each length through 13 for d=2,3,4,5 as distinct integer pairs (s,m); checked minimal digit-length upper bounds on 79,871 cumulative map observations and the generating function recurrence for every layer. Independent mathematical review verified termination, uniqueness, minimum coins, binary counts, asymptotic growth root and n4 graph edge/nonedge characterization. The algebra on rational maps is complete; integer-domain restrictions or Collatz parity dynamics are different questions and not inferred.
