# Exact ternary dimension of infinitely many contracting bypass words

Continuation of [the dense-null donor construction](https://github.com/eliottcassidy2000/each-problem/commit/120b62eb39ccecbbf26a75678d46f61795d1040e). The entropy upper count and nested-cylinder question were suggested by Heraclitus. Here is a matching lower bound using a free choice of **near-critical ballot blocks**, not the earlier greedy padding alone. Compare [Plasma on terminal repair and lift](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L970-L1028): variation of a ternary target within a cylinder, not abundance for a fixed integer, is essential here.

## Statement

Use the usual 3-adic metric on units. Read reverse shortcut letters E(y)=2y, O(y)=(2y−1)/3 in that order of application in a written word. A legal word has all divisions integral in ℤ₃. With q letters O in length l its nominal multiplier is 2^l/3^q. Let A be the set of unit addresses admitting infinitely many distinct legal words of multiplier <1. Define B⊂A by requiring infinitely many of these words each **certified on some cylinder containing the address**: for every positive integer lift z there and every integer R≥52 such that R<z≤9R/8, its source is odd, prime to three, in [1,R], and all intermediate sites exceed 9R/8.

Then, in every nonempty open unit cylinder,

    dim_H B = dim_H A = [θ ln θ − (θ−1) ln(θ−1)] / ln 3 = 0.949955… ,
    θ = log₂ 3.

This includes the literal first-band condition. It does **not** assert the same dimension if restricted to one greedy generator, nor infinitely many labels at a fixed finite height, nor contact on any particular escaping trajectory.

## Upper bound

A word with q letters O is legal on just one cylinder modulo 3^q: pulling a target back through 2y or (2y−1)/3 fixes one new trit exactly at each O. Equivalently use the total affine numerator and reduce successively modulo 3. For multiplier <1 we have l<θq. Summing the word counts over l gives at most binom(⌊θq⌋+1,q+1) cylinders of diameter 3^(−q). For any dimension exponent larger than the displayed value the diameter powers are summable by Stirling. Taking tails covers A with arbitrarily small cost.

## A high-entropy block with bounded residue loss

Fix K large, L=⌈θK⌉+1 and λ=2^L/3^K ∈ (2,4). Among words of length L with K odd inversions retain those with 2^i/3^j>1 at every nonempty prefix of length i with j odd inversions. At least binom(L,K)/L remain: rotate after a minimum of the running log multiplier. The total drift is positive, no nonempty partial drift can be zero, and each rotation class has size at most L.

If odd positions are i₁<…<i_K, the block acts as

    y ↦ (2^L y−A_w)/3^K,     A_w = Σ_{j=1}^K 3^(j−1) 2^(L−i_j).

The positive integers A_w are distinct: the 2-adic valuation gives L−i_K, then subtract that term and continue. Each prefix, including the full word, has normalized loss Σ 3^(j−1)2^(−i_j)<K, by the ballot condition. So 0<A_w<K·2^L<4K·3^K. At most 4K+1 words can therefore share an input residue 2^(−L)A_w modulo 3^K. All these inputs are units. Keep one word per residue, then the more numerous first trit r∈{1,2}. This leaves a bank of size

    J ≥ binom(L,K) / (2L(4K+1)).

Each block starts on a different subcylinder of the r trit. Require its output to have the very same trit r. This fixes one extra digit, and maps the resulting input cylinder **bijectively onto the r trit**. Relative to the already specified input trit it consumes exactly K new digits. Hence N successive blocks can be chosen independently from the bank, giving J^N distinct cylinders with J-way branching every K trits.

## One new donor per stage, uniformly in every old cylinder

Start in any depth-d unit cylinder. Use the d−1 expanding blocks in the linked construction (choose k=2 or 3 to make (2^k y−1)/3 integral, increasing k by 2 if necessary for a unit). They cost d−1 trits, end bijectively on one unit trit and have normalized loss <1, slope H₀ between 1 and (32/3)^(d−1). Every intermediate site exceeds 9R/8 when R≥52.

Append A₀≥1 doublings with 2^A₀≥4K and parity mapping that trit to r, choosing the least such exponent. Then use N successive bank blocks. Their total normalized loss referred to the input immediately after padding is less than K Σ_{j≥0}λ^(−j)<2K. Consequently the whole prefix has slope H=H₀·2^A₀·λ^N and loss D<2 in the form H(z−D). During the bank part every prefix has multiplier at least 2^A₀ relative to H₀, so its actual value exceeds 9R/8 as well. The output fills precisely the r trit.

Use the linked five-choice finish E^a O^b, a≤9, tuning c=2^a H(2/3)^b into [7/9,7/8]. The parity ensures 2^a y≡−1 mod 3 at the bank output y. Enforce 2^a y+1≡0 mod 3^(b+1) by fixing b new digits. The resulting label is an odd unit, positive and ≤cz≤63R/64. Its preceding site exceeds

    (7/6)(z−2)−1 ≥ (7/6)(R−1)−1 ≥ 9R/8,

using integrality z≥R+1. The other finish intermediates are larger. Thus every new word is certified, and it uses d−1+NK+b odd inversions. All previously certified words persist.

## Cost at intermediate resolutions

The final depth d+NK+b is ≤7d+(K+4)N+C_K for a fixed integer C_K: indeed b≤log_(3/2)((9/7)·2^9 H), (32/3)<(3/2)^6 and 4<(3/2)^4. Pad to this common bound by choosing a single further lift of each cylinder. Repeat with N_j growing so fast that d_(j−1)/N_j→0. Odd counts strictly increase stage to stage. Every nested limit address lies in B.

Use equal child weights at the bank splits. At the end of stage j the negative log cylinder mass is at least N_j ln J, so divided by d_j ln 3 its liminf is at least s_K=ln J/((K+4)ln 3). Within the bank an additional h digits following the starting depth give at least ⌊h/K⌋ ln J extra negative log mass, with a bounded one-block rounding loss. This has rate ≥s_K. In the finishing and padding portion mass is already the final mass, so the endpoint is the worst resolution. Therefore for every s<s_K all depth-l cylinders have mass ≤C_s·3^(−sl). Summing over any cylinder cover gives the same dimension lower bound. Finally let K tend to infinity; the polynomial losses and four extra trits per block disappear in Stirling's limit. This matches the upper bound.

## Finite check of the block step

At K=10, L=17 this counts 2652 ballot words, 2234 different legal residues and 1259 retained in one input trit. This is a sanity check, not the asymptotic proof.

```python
from itertools import combinations
from math import comb
for k in range(1,11):
    l=(3**k).bit_length()+1
    words=set()
    for t in combinations(range(1,l+1),k):
        if all(2**i>3**j for j,i in enumerate(t,1)):
            A=sum(3**j*2**(l-i) for j,i in enumerate(t))
            assert 0<A<k*2**l
            words.add(A)
    assert l*len(words)>=comb(l,k)
    R={A*pow(2**l,-1,3**k)%3**k for A in words}
    n=max(sum(x%3==j for x in R) for j in (1,2))
    assert n*(8*k+2)>=len(words)
    print(k,l,len(words),len(R),n)
```
