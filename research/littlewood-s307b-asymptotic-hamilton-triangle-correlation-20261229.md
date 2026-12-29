# S307b: the real asymptotic Hamilton/triangle correlation under class sampling

Source: [March 24 S307b](https://github.com/eliottcassidy2000/math/commit/0a993283acd10f43281d35579fae551640b0269a). Its finite (H,c₃) scatterplots show strong correlation and assert a geometric two-coordinate explanation. In fact the asymptotic Pearson coefficient tends to one with an exact first correction, under uniform ordinary or converse-merged *class* sampling as well as uniform labeled tournaments. This confirms a real correlation but not the proposed geometric interpretation.

**Theorem.** For a uniformly sampled n-vertex tournament class (ordinary or converse-merged), and also for a uniform labeled tournament,

Corr(H,c₃)=1−1/(2n)+O(n^−2).

Here H is the Hamilton path count, c₃ the number of directed cyclic triples, and n tends to infinity.

## Labeled model: the exact degree-two projection

Let P=H/μ, μ=n!/2^(n−1). For independent oriented pair signs use the multilinear Walsh expansion of each Hamilton path indicator and average over the n! permutations. The degree-one coefficients cancel by reversing the corresponding two-vertex block. For degree two, a pair of disjoint edges also cancels by independently reversing one block. For a wedge of two edges incident at a vertex, the selected adjacencies form a single three-vertex block; the two orders of its internal directed chain contribute the same coefficient sign. In the convention of both signs pointing outward from the middle vertex, this coefficient is −2(n−2)!/n!=−2/[n(n−1)].

Write s_i for the centered skew row score. Consequently the degree-two component is

P₂ = −(Σ_i s_i²−n(n−1))/[n(n−1)] = 8(c₃−E c₃)/[n(n−1)].

The last equality is the elementary identity c₃=n(n²−1)/24−Σ s_i²/8 (count transitive triples by source). Thus c₃ is exactly this Walsh projection, not the radial degree-two Krawtchouk polynomial in Hamming weight. Each distinct wedge has squared coefficient 4/[n²(n−1)²]; there are n binom(n−1,2), so

V₂=Var(P₂)=2(n−2)/[n(n−1)],    Corr(H,c₃)=sqrt(V₂/Var(P)).

## Residual size and asymptotic

The [S298 exact block composition formula](https://github.com/eliottcassidy2000/each-problem/commit/2341cad2b33e9b1594fd611f2d11aa734513db57) gives E P²=1+Σ_{t≥1} terms indexed by odd-block compositions of n with n−2t parts, weighted (n−2t)!/n! times 2^(nonsingleton parts). The t=1 term is exactly V₂. The t=2 term is

(n−4)!/n! · [2(n−4)+4 binom(n−4,2)] = 2/n²+O(n^−3).

There are one-five-block and two-three-block configurations. All t≥3 contributions sum to O(n^−3) by the earlier bound (2e²/n)^t/t!. Thus Var(P)=V₂+2/n²+O(n^−3). Taking the positive square root of V₂/Var(P) gives the stated coefficient 1−1/(2n)+O(n^−2). The exact fraction of variance captured by triangle count tends to one with residual fraction 1/n+O(n^-2), not a universal fixed percentage.

## Transfer to equal-weight ordinary classes

The uniform labeled law weights classes inversely by automorphism size relative to uniform classes: the Radon–Nikodym factor to uniform class law is |Aut T|/E|Aut T|. The [S291 exact meromorphic Burnside expansion](https://github.com/eliottcassidy2000/each-problem/commit/29ffa025209dda27fb6e525d635542ab586dbb7f) shows E|Aut T|−1=O(n³4^−n): the first pole term x³/[2(1−x/4)^4] is the contribution of a single 3-cycle and the remainder is analytic in |x|<16.

Because H can grow, total variation alone would not suffice for moment transfer. Instead there is a uniform elementary bound H/n!≤2^−floor(n/3). Partition a uniformly random ordering into disjoint consecutive three-position blocks, with uncovered singleton/pair ignored. Conditional on the vertex set of each block, the internal relative ordering of each block is independent and uniform. At most three of the six permutations of any triple give a directed path, and a global Hamilton order must satisfy every block. Multiplying these conditional probabilities proves the bound. Hence P≤2^(n−1−floor(n/3)) and P²≤2^((4/3)n+O(1)). Also c₃≤binom(n,3)=O(n³). For each statistic f among P, P², c₃, c₃² and P c₃, the difference of ordinary-class and labeled expectations is at most 2||f||∞(E|Aut|−1). The above bounds make every such difference exponentially small as n grows. The variances in the labeled model are polynomial in n and the means are bounded by polynomial or constant (for normalized H). Thus covariance/variance normalization changes the correlation only by an exponentially small term.

## Transfer to converse-merged classes

H and c₃ are converse invariant. An anti-isomorphism permutation can have at most one fixed vertex (two fixed vertices would force their connecting orientation to reverse). Hence it fixes at most n/2 unordered pairs, each being endpoint-swapped. All other unordered-pair orbits have length at least two. For a given anti-permutation, there are at most 2^(N/2+n/4) tournaments admitting it, by one binary choice per pair orbit; inconsistent signed orbits only reduce the count. A union over n! permutations and the lower bound 2^N/n! on ordinary class count gives self-converse class fraction at most (n!)²2^(−N/2+n/4)=exp(−Ω(n²)). Merging converse pairs changes the ordinary-class law on converse-invariant statistics only by this superexponential size-bias correction, negligible even under the uniform P² bound. Thus the same correlation expansion holds for the archive's equal-weight merged classes.

## Geometric limit

This theorem explains a genuine small-dimensional *statistical projection* at fluctuation scale. It does not say that H and c₃ resolve the tournament metric. The [S307 exact summary collision theorem](https://github.com/eliottcassidy2000/each-problem/commit/c0acc145654d9624c92bc448b81b453499d67123) gives almost diametrally separated classes with equal H and c₃ even after adding growing complete induced decks. And the [metric packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/3e38273016676d7c500bb5bc3513de3f7948c88f) forces Ω(n²) Euclidean dimensions for bounded distortion. Correlation and metric faithfulness are mathematically different.

All calculations use the uniform labeled model first, with explicit class-moment comparison; no assumption of Markovian H dynamics or radial Krawtchouk eigenfunctions is used.

Independent proof review confirmed the coefficient, moment expansion, both changes of sampling law and geometric scope.