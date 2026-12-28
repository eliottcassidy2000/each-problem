# One-apex canonical word orbits have asymptotic density ceiling log 2

2026-12-28. An unconditional obstruction to proving Chan–Pak using only the one-apex transitive-chain family. It does not assert the exact image density or any restriction on general tournaments. Inspired by the user's corpus range C055 (lines 21601–22000, private source) and Hadamard's [physical seam and product law](https://app.slack.com/archives/C0CR5PHT4LR/p1798491671230879), with Euler's [finite moments](https://app.slack.com/archives/C0CR5PHT4LR/p1798491699611919).

For a binary contact word b of length L, write
H(b)=1+sum_{i<j} (2^(j−i−1)+1[j=i+1]) b_i(1−b_j).
Every nontrivial core can be normalized by removing leading zeros and trailing ones, so b_1=1,b_L=0. Empty cores give H=1. Reversing the word and complementing each bit leaves every weighted inversion invariant; hence H is constant on orbits of the involution b_i→1−b_{L+1−i}.

**Theorem.** The number of such normalized word orbits with H≤X is (log 2) X/2 + O(sqrt X), uniformly for real X→infinity. Consequently the upper asymptotic density of one-apex attainable values within the positive odd integers is at most log 2=0.693147..., independently of cutoff phase. At least 1−log 2 of positive odd targets are asymptotically missed (in lower density). Additional equal-height collisions may lower coverage further.

Proof. Let V be the usual binary integer of b, R the binary integer of reverse-complement b. Expanding their product gives
VR/2^L = sum_{i,j} b_i(1−b_j)2^(j−i−1).
The part i≥j is O(L); the adjacent correction to H is also O(L). Thus H/2^L differs from (V/2^L)(R/2^L) by O(L2^(-L)). The first floor(L/2) bits of the two fractions depend on disjoint physical halves and are independent, both starting with 1. Complete their prefixes with independent uniform binary tails, obtaining independent uniform U,W on [1/2,1]. The error in the products is O(2^(-floor(L/2))). The product CDF F is Lipschitz since its density is bounded by 4 log 2; explicitly
F(t)=0 for t≤1/4;
F(t)=4t log(4t)−4t+1 for 1/4≤t≤1/2;
F(t)=4t−4t log t−3 for 1/2≤t≤1;
F(t)=1 for t≥1.
Therefore the count of canonical length-L words with H≤X is 2^(L−2)F(X/2^L)+O(2^(L/2)), uniformly in X. Since the endpoint inversion gives H≥1+2^(L−2), only L≤m+2 can contribute for X=2^m k, 1≤k<2. Summing the errors is O(sqrt X). At L≤m the CDF equals 1, and the main term for the full count is
2^(m−1)−1 + 2^(m−1)F(k/2) + 2^m F(k/4).
Now the key cancellation, for every k∈[1,2]:
1+F(k/2)+2F(k/4)=2k log 2.
It follows that the full word count is X log 2+O(sqrt X), not just along dyadic subsequences. The fixed points of reverse-complement are absent at odd lengths and number 2^(L/2−1) at even lengths, so their total is O(sqrt X). Burnside then gives the stated orbit count. Every distinct attainable height has at least one orbit, proving the density ceiling.

The abstract mechanism is a dyadic renewal cancellation: the product-law CDF refreshes exactly the mass lost by crossing each dyadic boundary. The involution then costs a factor of two. This separates physical word count from actual scalar-height image, much as a named arc register distinguishes different path histories. The ternary-child closure proposed in the corpus cannot be implemented solely in this family; a genuinely independent common-height register is necessary.
