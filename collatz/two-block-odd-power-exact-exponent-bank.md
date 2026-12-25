# Exact odd-power exponent bank for the 9/8 two-block rail

Use the [source two-block chart](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/two_block_words.tex#L183-L283) and the [peer's AP exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798208023108319). This is a single rail only. Let S_k be the residues of h modulo 8^k that survive k transitions 8h'=9h+s with s=0 or 1. Its two first digits are 0 and 7 modulo 8. On either branch the map is bijective from that input class modulo 8^k to all outputs modulo 8^(k−1), since multiplication by 9 is a unit. Thus each allowed low-digit prefix has exactly two children per further block.

For odd a>1 index its positive odd powers by j≥0 and put h(j)=(a(a²)^j+5)/2. Write r=v₂(a²−1)≥3. LTE gives, for j₁≠j₂,
`v₂(h(j₁)−h(j₂))=r−1+v₂(j₁−j₂).`
For 3k≥r−1, this gives a bijection from j mod 2^(3k−r+1) onto the complete coset h(0) mod 2^(r−1) inside the h-board modulo 8^k. There is no independence approximation.

## Which bases have an eligible exponent?

An odd power can survive a first block only if its value is 9 or 11 modulo 16. The former has v₂(y²−1)=4, the latter has v₂(y²−1)=3, and that valuation is unchanged by an odd power. Checking the unit group modulo 16 gives:
- For a≡3 mod 8, r=3; one of the two index parities gives value 11 mod 16, so the coset h(0) mod 4 selects the first digit 0 or 7 uniquely (here it selects 0 mod4, thus h≡0 mod8, corresponding to 11 mod16).
- For a≡9 mod 16, r=4; all odd powers are 9 mod 16, so the first digit is always 7.
- No other base can survive even once.

In either eligible case one digit is fixed, and all other digits are available. Thus for every k≥1 the period in j is 2^(3k−r+1) and there are exactly 2^(k−1) survivors per such period. At larger height this gives at most C M^(1/3) surviving indices in *any* interval of M consecutive indices if k is long enough that its period is at least M. The bound for infinite survival is therefore uniform in a, unlike a bound with an unconstrained initial r. Complete period counts at k=1,…,5 and all odd 3≤a≤257 agree in 640 exact base/depth panels.

## Infinite 2-adic exponents

Extend the finite isometries coherently to j∈Z₂. The infinite exponent set is nonempty precisely for these two base families and is the image of the binary branch tree with one forced initial digit. Give equal mass to both choices thereafter. A cylinder j mod 2^m that meets the set specifies h mod 2^(m+r−1) and hence floor((m+r−1)/3) full branch digits, plus at most one further bit (the next 0 and 7 classes already differ mod2). Its mass is comparable to 2^(−m/3) with absolute constants. Thus in the **2-adic metric** the set is Ahlfors regular of dimension 1/3, including both Hausdorff and box dimensions. This does not say whether it contains infinitely many ordinary integer indices, nor does it prove ordinary descent when an index exits the rail.

Archive lenses: [nonuniform extremal family versus clean tail](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35012-L35022) motivates doing the first-digit cases rather than hiding the base in a constant; [two-outlier fiber coordinates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22391-L22402) keep the actual conditional grid; [anti-palindrome and marked endpoint fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60608-L60620) motivate counting over a named fiber instead of treating two marginals as independent. The same distinction matters for Gilbreath, but a clean 2-adic branch tree is not a model of consecutive primes.
