# Multiport even–odd split: exact marked pairing law, first nonzero degree and energy

Pass 284/5413, actual index 20, [Opus S4](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195). The S4 historical statement of equivalence to OCF was corrected: [THM-017](https://github.com/eliottcassidy2000/math/blob/8ef60a02dfeec9207222f56cec208359a65a1585/01-canon/theorems/THM-017-even-odd-split-proof.md) proves the signed identity, but the unsigned OCF equality is a separate theorem. Our previous [one-port position polynomial](https://github.com/eliottcassidy2000/each-problem/commit/19ec03759fe221d24c545eb86ef0635b9abb1a40) classifies the universal single alternating clock. Here the new multiport obstruction is **parity pairing inside a physical forest component**, not just an overall sign.

## Definitions and exact coefficient

Choose k named vertex-disjoint unoriented edges M, with an arbitrary positive direction for each (take ascending labels). Choose P⊆M of size p: these are the marks whose positions are read with the alternating clock. Consider every permutation using all k marked pairs consecutively, in either direction. Weight it by the product of the k marked orientation signs, times (-1)^(sum of the zero-based starting positions of the p alternating-mark edges). Multiply by the ordinary tournament path indicators on its other n-1-k edges. Sum over all such permutations to obtain D_{M,P}. In particular k=1,p=1 is exactly the S4 alternating signed difference. It is a mixed finite difference weighted by named positions, not a sequential flip statistic.

For Walsh support F among unmarked edges, let G=F∪M. The coefficient of D_{M,P} is zero unless G is a linear forest and **every path component has even edge length and contains an even number of marks in P**. If it passes, write L=|G| and c=number of nontrivial path components. The coefficient is exactly

    sigma(G,P) * 2^c (n-L)! / 2^(n-1-k),

where sigma is found by orienting each component arbitrarily, multiplying all arc orientation signs in G and (-1)^(sum of the alternating-mark INTERNAL positions within each component). The result is independent of component orientations and of component order.

Proof: expand the unmarked path indicators as (1+signed bit)/2. G must be contained in a spanning path, hence a linear forest. Contract its components, including singletons. Reversing a component with ell edges and b alternating marks multiplies the sign by (-1)^(ell+b(ell-1)): the ell arc signs reverse, and each marked position t changes to ell-1-t. The multiplier is -1 whenever b is odd (irrespective of ell), or when b even and ell odd. The reversal is a bijection on completions of that forest, so those terms cancel coefficientwise. If all components pass, the prefix shift of each component contributes an even multiple of its placement because its b is even. Thus each of 2^c orientations and (n-L)! block permutations gives exactly the same sign. This proves the formula over arbitrary real skew arc coordinates, not merely Boolean signs.

Consequences:
* Odd p: identically zero at every order and for every physical M. Even p: not a universal annihilator once n>=2k+1. The exact first nonzero order is 2k+1 (when n=2k all components with r disjoint marks need at least 2r edges; impossible if all vertices are marked).
* For even p and n>=2k+1 the first nonzero Walsh degree in unmarked arcs is k. Every passing component with r marked edges needs at least 2r-1 edges, and length must be even, hence at least 2r. One block of length 2k using all marks and one extra vertex attains it.
* At the sharp first order n=2k+1 there are exactly (k+1)! 2^(k-1) nonzero characters, all at degree k. Contract marked pairs to k objects, adjoin the sole extra vertex, order (k+1)! ways and choose 2^k internal directions, then divide by global reversal. For k=2,p=2, n=5 has 12 degree-two characters, while n=4 is zero. For k=3 on seven vertices there are 96 characters for each two-alternating-mark choice, zero for all three.

## Exact energy generating function and leading scale

Normalize D by the unrestricted fair-bit mean H_0=n!/2^(n-1). Orthogonality gives the exact squared L² mass by summing 4^(k+c)/(n)_L² over passing forests. The following formal labeled generating function counts these forests. Use x for ordinary marks, y for alternating marks, t for remaining vertices, and u,v to mark edges and nontrivial components. The component series is

    C = sum_{a,b,s>=0, b even, s odd, 2(a+b)+s>=3}
        (a+b+s)! * 2^(a+b-1)/(a! b! s!)
           x^a y^b t^s u^(2(a+b)+s-1) v.

Every nontrivial path is ordered after contracting its a+b marked pairs and choosing pair directions; divide by reversal. The singleton term is t. The exact count of forests with L edges and c nontrivial components is

    (k-p)! p! (n-2k)! [x^(k-p)y^p t^(n-2k)u^L v^c] exp(t+C).

The formula uses all named marks and extra labels; no approximation by an unmarked overlap histogram.

At first degree L=2k, every nontrivial block with r marked pairs contains exactly one extra vertex and no ordinary unmarked wedge. Partition M into blocks each having even P-count. If c blocks, the character count is

    (n-2k)_c * sum_partitions prod_blocks [(r+1)! 2^(r-1)].

Here (n-2k)_c assigns distinct extra vertices. The most blocks possible is c*=k-p/2, pairing the p alternating marks and leaving the others alone. For fixed k>=1 and even p≤k, this yields the sharp asymptotic

    E[(D/H_0)^2]
     ~ 2^(5k-p) 3^(p/2) * p!/[2^(p/2)(p/2)!] * n^(-3k-p/2).

Thus two additional alternating marks cost one further power of n in variance. For k=2, ordinary difference has leading 1024/n^6, while two alternating marks has 768/n^7.

Proof of remainder: at L=2m (m>=k) with c components, each alternating pair grouping costs at least one potential component, so c<=m-p/2. Indeed a component with r marked pairs and b even alternating marks needs ≥r half-edges, hence its half-edge surplus over one is at least b/2. For each fixed m there are O(n^(2m+c-2k)) realizations, since all 2k marked endpoints are prescribed. Their contribution is O(n^(-m-2k-p/2)); if m>k this is at least one power smaller. At m=k, lower c costs a power too. To control growing m, use the unweighted normalized Hamilton Walsh mass bound at degree 2m ≤(6/n)^m from [pass 281](https://github.com/eliottcassidy2000/each-problem/commit/9e4bd472be112bc03fd7ffc949cd9e6496e60a7b). The fraction of that mass containing a fixed k-matching is ≤C(2m,k)/[(n)_(2k)/(2^k k!)] by label symmetry and counting matching subsets within each forest. The marked coefficient is 2^k times the ordinary coefficient in magnitude, or zero. Consequently the tail m>=k+p/2+1 costs O_k(n^(-3k-p/2-1)), since the polynomial factor C(2m,k) is dominated by the geometric decay. This establishes the asymptotic rigorously. For the leading partition the number of pairings is p!/(2^(p/2)(p/2)!), pair block weight 12 and singleton block weight 2. Multiply by 4^(k+c*) and simplify to obtain the constant.

## Replay and archive connections

For n=3..7, all k<=floor(n/2), all subsets P of M, enumerate permutations using each marked edge consecutively; expand each subset of nonmarked path edges as a signed coefficient at its Walsh mask. Compare with the exact forest law multiplied by 2^(n-1-k). 11,652 exact nontrivial support/view coefficient comparisons passed. For n=6,k=2, the ordinary bank has 32 nonzero characters; the full two-alternating bank 24. At n=7,k=2, they have 300 and 276. Impossible supports absent from the expansion cannot be realized in a spanning path and have coefficient zero.

Three archive roots:
* [S4 signed split](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195), which first discovered the single alternating mark;
* [signed-position Walsh block law](https://github.com/eliottcassidy2000/each-problem/commit/19ec03759fe221d24c545eb86ef0635b9abb1a40), from KPS S8: one clock has a single forced root, whereas several named clocks survive only in even groups in each selected block;
* [marked forest completion law](https://github.com/eliottcassidy2000/each-problem/commit/9a201461521422610c57ff4500db38dc1aa7f110), from KPS S5: ordinary marked coefficients and physical forest supports; the parity marks here remove precisely the components with odd P-count.

The peer's [general port kernel with score-slice gauges](https://github.com/eliottcassidy2000/each-problem/commit/c5b7d5a4adbb1c688451062caec1c2234bb3dd84) retains load/skew data under fixed-score observations, while this theorem distinguishes a named collection of marks under parity weighting. Potential next step: can rank-reduced query banks distinguish the pairings at the smallest nonzero order without reading the entire alternating response tensor? No new OCF proof, Gilbreath claim or Chan–Pak resolution.
