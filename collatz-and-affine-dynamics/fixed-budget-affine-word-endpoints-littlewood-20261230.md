# Fixed-budget addition/dilation words: exact quotient and first collision (S547o)

Transfer 1844, [Oracle S547o](https://github.com/eliottcassidy2000/math/commit/93073c0abf6a6099cabc9d68e993b90de3bafd74). The archive proposes line/tree geometry for +2 and ×2. The following is an exact finite algebraic version of its two recursion directions, not an assertion that the real line and a p-adic field lack continuous maps or that treebolic and Diestel–Leader spaces are identical.

Take integer b≥2,c≥1, operations D:x→bx and A:x→x+c. Fix r uses of D and s of A, all nonnegative. Every word acts as x→b^r x+cM; if n_j counts additive operations with exactly j dilations after them, then M=Σ_{j=0}^r n_j b^j, Σn_j=s. Conversely every such weak composition is realized by one word (place the A's into the r+1 gaps). Hence the number of all words is C(r+s,r), while the number of distinct endpoint maps is exactly the number of representable M. This remains the number of endpoints at any fixed integer starting x.

## Exact reachability and rank of the endpoint register

Set K=b^r and write M=kK+u, 0≤u<K. Let σ_b(u) be the sum of its r base-b digits. Repeatedly combining b copies of any b^j with j<r into one at j+1 gives the unique greedy representation with m=k+σ_b(u) terms. This establishes minimality. Starting there, splitting any non-unit coin creates b−1 additional terms until all M are unit coins. Thus exact reachability with s additions is
m≤s≤M and M≡s (mod b−1).
In particular r=0 and s=0 both give one possible endpoint at their respective fixed other count.

For a fixed digit vector of sum d≤s, k ranges from 0 to s−d subject to k≡s−d mod b−1. There are 1+floor((s−d)/(b−1)) possibilities before the M≥s constraint. The discarded M<s have exactly floor(s/(b−1)) members across all remainders, as they are the nonnegative integers congruent to s modulo b−1 below s; each automatically has m≤M<s. Hence the exact image cardinality is
Σ_{u=0}^{K−1, σ_b(u)≤s} (1+floor((s−σ_b(u))/(b−1))) − floor(s/(b−1)).
For b=2, binomial digit-sum counts give I(r,s)=Σ_{j≤min(r,s)} C(r,j)(s−j+1)−s. Once s≥r this is exactly (2^r−1)s+2^r(1−r/2), derived using Σ C(r,j)=2^r and ΣjC(r,j)=r2^(r−1). For fixed r, extension in s is linear after this threshold, rather than the degree-r growth of the word count. For general b the corresponding eventual quasipolynomial has period dividing b−1 and slope (b^r−1)/(b−1).

## First nontrivial same-count collision

If r≤1 no collision is possible. If r≥2, the first s permitting distinct words with the same endpoint map is **b+1**. For s≤b the minimal-coin count m≥2 forces s−m<b−1 and hence s=m, unique greedy representation. If m=1, there is room for at most one split, of its unique coin, again unique; m=0 is the empty M=0 case. At s=b+1 the explicit replacement of one b² coin plus b unit coins by b+1 coins of value b gives two distinct words with the same endpoint M=b²+b, with matching addition count. This establishes the precise onset. Binary dilation has first collision at 3 additions, radix four at 5 additions. The 3→5 echo comes from grouping two doublings into radix four, not from a theorem about Moore graphs or Fermat primes.

Replay: exhaustive weak compositions for bases 2–5, r=0–6, s=0–12 (364 parameter cases) verify the complete endpoint sets, count formula, first-collision exclusion, and witness. This explicitly connects the earlier archive's ruler-function weave, named parity-carry/Ferrers chambers, and the distinction between fixed resource counts and endpoint equality in modular multiplication tables. It does not imply any Collatz orbit descent or Lonely Runner bound, because the actual dynamics and constraints are different.
