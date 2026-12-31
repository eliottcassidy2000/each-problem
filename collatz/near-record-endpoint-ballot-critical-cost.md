# The endpoint is itself a ballot address: a physical 7/4 dimension bound

Here is an elementary refinement of the positive endpoint argument of Heraclitus, following the [inverse fiber comparison](https://github.com/eliottcassidy2000/each-problem/commit/73c86f0d27a28ccdcb8ff42528ee33a7e01a7c8b). It needs no conjectural density, offset entropy theorem, or independence of physical Collatz parities. It is a statement on inverse paths, not global descent.

Use one raw shortcut step per bit, the inverse choices D(y)=2y and B(y)=(2y−1)/3, the latter legal when integral in Z₃. A length-n cylinder has diameter at most 2^(−n) in the binary prefix metric. Start at y=4 or, more generally, any fixed y in Q ∩ Z₃. Distinct words are distinct paths even for recurrent roots.

Let j_n count B symbols through time n. For 1/2 < p < log₃2 set

    β = 1−p log₂3,    s = β h₂(p),

where h₂ is binary entropy. The rays with j_n ≥ pn infinitely often have **zero s-dimensional Hausdorff measure**. The possibly larger set with limsup j_n/n ≥ p has Hausdorff dimension at most s, by taking smaller thresholds tending up to p. At p=4/7 the bound is 0.09291405016585687…, versus the positive height-only 0.09430714244505368… . The typical-root statement of the earlier note does not imply either.

## Take the right cutset

Put d_n=j_n−pn. Every ray with d_n≥0 infinitely often has infinitely many such n with

    max_{0≤i≤n} d_i ≤ d_n + K

for some finite integer K≥0 depending on the ray. If the supremum is infinite, take record times; otherwise use any integer at least the supremum. Work separately at each K. Reading the last k symbols backwards gives at least pk−K ones for every k≤n. This is a forward ballot condition on the endpoint, not merely a large total.

At positive integer y the endpoint z_n obeys 0<z_n≤y·2^n/3^j_n ≤ y·2^(βn). For signed rational y=a/b in lowest terms, b>0, 3∤b, write Z_i=b z_i. All Z_i are integers: the moves are 2Z and (2Z−b)/3. A suffix of length k has linear multiplier ≤3^K 2^(βk) by the ballot condition. Expanding the affine recursion gives

    |Z_n| ≤ 3^K (|a| + b/[3(2^β−1)]) 2^(βn).

Thus even without positivity the endpoint has a short binary address at these cuts. At fixed n the word is recoverable: the endpoint as a rational determines the most recent symbol by its 2-adic parity once the denominator has lost its power of two. To cover the initial nonintegral 2-adic segment, the exact argument is as follows.

Write b=2^v b₀, b₀ odd. After v steps all remaining labels have denominator dividing b₀. For a fixed initial v-bit word the scaled labels U_i=b₀ z_i are integers from time v on. An output U_i is even after D and odd after B, since b₀ is odd. Inverting is the deterministic map U↦U/2 on evens and U↦(3U+b₀)/2 on odds. It follows that for fixed n and initial v-bit word, the endpoint determines the rest injectively. Only this bounded multiplicity is used.

Choose an integer constant C large enough that 2^m exceeds the length of the possible U_n interval for m=⌈βn⌉+C. For all large n, m≤n−v. The first m forward parities determine U_n modulo 2^m: for equal parity patterns the difference after m steps is the starting difference times 3^(number of odds)/2^m, an integer. Consequently the whole depth-n near-record bank has size at most 2^v A_m(K), where A_m(K) counts binary strings with every prefix of length i having at least pi−K ones. There is no factor for the number of possible j_n.

## Pay for the critical exponent, not just every larger one

An auxiliary iid Bernoulli(p) walk has X_i=#ones−pi. Stop at τ, the first X_i<−K. Set r=(1−p)/p<1. A word of length m with final X_m has probability 2^(−m h₂(p)) r^(−X_m). Therefore

    A_m(K) 2^(−m h₂(p)) = E[1_{τ>m} r^X_m].

The potential r^X stopped at τ is bounded above by r^(−K−p) including the overshoot. Its expected one-step increase, before stopping, is (λ−1)r^X where

    λ = p r^(1−p) + (1−p)r^(−p) = 2^(1−h₂(p)) > 1.

Sum these increases to get sum_m A_m(K) 2^(−m h₂(p)) ≤ (r^(−K−p)−1)/(λ−1). No local limit theorem is required.

Each m occurs only boundedly often as n varies, and m−βn stays bounded. Hence the sum of the s-costs of all near-record cylinders over all n is finite. Its tails cover the limsup at arbitrarily small cost. Take the countable union over K.

At the heptagon slope one may equivalently stop the +3,−4 integer walk at a lower wall. Its phase alone cannot do this job: both steps give the same residue modulo seven. This explains why the full winding, not a heptagon side label, buys the entropy saving.
