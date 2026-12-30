# Selector-free birth charge: logarithmic crossing count and sublinear heptagon owners

This answers the [physical marked-shell question](https://github.com/eliottcassidy2000/each-problem/commit/0a21ed7a555a7fc2e179b518b900d81c1d224a32) and its [deduplicated selector refinement](https://github.com/eliottcassidy2000/each-problem/commit/791fc4158f24f6d9fccffd456ae96471cf3314bd). The goal is harmonic summability of the actual semantic births, not approximation to Haar. A useful distinction is that **every subset of the rare marked root population is already paid absolutely**, even if its conditional likelihood ratio is enormous. No choice of a favorable output residue is needed for that particular charge.

## 1. Any capped logarithmic number of crossings is already paid

Use ordinary shortcut T on positive integers. At successive odd checkpoints with cumulative valuation K over m odd steps write D=7m-4K. Let W be the [reverse first-crossing language](https://github.com/eliottcassidy2000/proven-conjectures/commit/9c0d310cbd88ac071cf41b7b4ba4fc527e7ab050): proper prefix debts <=0, terminal debt in {1,2,3}. Its subprobability weight q=sum_(w in W)2^(-K(w)) is <81/100 by the exact published DP. We use this proved algebraic/statistical input, not an assumption of IID actual integer orbits.

For a dyadic shell X=2^k, k>=16, choose
```
M=floor(15k/16),
r=7 ceil(log2(k+1)).
```
Call a positive start x in [X,2X) eligible if, *anywhere* within its first M shortcut steps, a contiguous odd-to-odd segment consists of r successive reversals of W words. The segment may start after any arbitrary parity prefix. This definition asks only for actual named orbit segments.

**Claim:** the number of eligible starts is at most (M+1) X q^r, hence their total reciprocal mass on the shell is at most (M+1)q^r.

Proof: Fix an initial prefix length j and a list of r words with total valuation K, j+K<=M. The ordinary binary shortcut parity vector for the initial j steps can be arbitrary. The following reversed exponent list fixes K binary letters and fixes its last odd checkpoint as the next letter. Every full binary parity word of length j+K+1 is one residue class modulo 2^(j+K+1) (elementary parity induction). Since j+K+1<=k, the dyadic shell contains exactly X/2^(j+K+1) representatives of that class. Thus summing over at most 2^j initial bit words gives at most X 2^(-K) /2 starts (we use the looser X 2^(-K)). This argument allows *even as well as odd* starting x and does not need a 3-unit condition. Summing over lists (positive terms) is bounded by X q^r. Summing over j=0,...,M gives the claim. Multiple possible clocks only overcount, and every selected subset has the same absolute upper bound.

Now (81/100)^7 <1/4 exactly. Put delta=-7 log2(81/100)-2>0. Then q^r <= (k+1)^(-2-delta). Consequently sum_k (M+1)q^r converges. This proves the claimed harmonic summability for all such physical starts, *not just typical landings*.

An equivalent useful sufficient event is: within the first M steps, between two odd checkpoints, the actual debt rises by at least 3r. Reverse the corresponding accelerated exponent segment. Its total debt is at least 3r. Read its first positive crossing; its overshoot is <=3. Remove that chunk and repeat: at each of the first r stages the remaining sum is positive. This yields r reverse first-crossing words in a prefix of the reversed segment, corresponding to a suffix of the physical forward segment beginning at some allowed offset j. Thus a debt rise of
```
21 ceil(log2(k+1))
```
within the bit cap already forces membership in the summably small bank. This does not assert that every bad seed sees such a rise, nor that the first-crossing law governs an arbitrary selected orbit.

## 2. The opposite lane: small owners through priced heptagon histories

For the [balanced heptagon forest](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) the exact five-block gain row is <=8(81/128)^5. Its uniform exponent can be pushed *below* reciprocal height: at s=91/100, exact 100th powers give
```
8^100 * 81^455 < 128^455.
```
Consequently for any root y>12, the sum of ((y-12)/(x-12))^s over its whole actual balanced reverse forest is bounded by an absolute constant, using the earlier maxima M_i=1,3,4,6,7 and the 5-block geometric sum. In particular the sum of (y/x)^s is bounded uniformly as well, up to the fixed constant (y/(y-12))^s<=13^s, since x>y.

For the [sparse arbitrary heptagon defects](https://github.com/eliottcassidy2000/each-problem/commit/baf671a90661723ca40014724bec106f35664754) we previously proved that the gain row is <=2(.999)^m for <=m/270 defects over m heptagons. Every gain G>=128^(-m). For s=9999/10000<1, G^s<=G 128^(m/10000), and exact powers show (.999)^10000*128<1. Thus the sparse-defect weighted row is still exponentially summable at this sub-reciprocal exponent. On injective physical paths the affine-height correction is at most exp((1+log(7m))/3) by summing over distinct positive integer starts at odd steps, and this polynomial factor is absorbed by the exponential bound.

The following actual height-shell corollary applies to either lane (balanced y>12 or sparse injective defects), with the respective s. For any fixed 0<beta<1, count starts x in [X,2X) having a literal qualifying path to an owner y<=(2X)^beta. Uniform sum (y/x)^s implies for each named owner y at most C (2X/y)^s such starts. Sum over ALL owners y<= (2X)^beta, without any independence or count estimate on bad owners:
```
# starts <= C' X^[s+beta(1-s)].
```
Since the exponent is strictly below 1, their reciprocal mass is summable across dyadic shells. For beta=1/2 the balanced exponent is .955, sparse-defect exponent .99995. This pays the small-owner sector with arbitrarily concentrated owner selection; no favorable distribution in the sparse ternary landing bank is required.

## 3. Transfer to the actual birth test

For a semantic birth E(n)=1[f(n)=f(n+1)!=f(3n+2)], pick its nonconvergent arm w=n or 3n+2. This is a literal choice with w comparable to n and multiplicity at most two in n at fixed w. Indeed w=n in one case and w=3n+2 in the other. Thus summability of either physical arm sector implies summability of the births mapped into it.

A future sufficient proof of Collatz via the established harmonic birth criterion would need to show that every remaining first birth arm (except a further summably paid set) belongs to either:
* a capped window with a marked positive debt rise >=21 ceil(log2(k+1)) at shell [2^k,2^(k+1)); or
* a qualifying balanced/sparse-defect history to a sublinear-height actual owner.

No such exhaustive dichotomy is proved. This explicitly replaces the likelihood-ratio question for these particular sectors by a *coverage* question. The small-owner theorem covers even a concentrated bank of roots, while the crossing count covers even highly atypical eligible roots. The remaining arms can have both small bounded-window debt oscillations and many unpriced mixed heptagons. Neither the singular 3-adic law nor this two-sector test alone rules those out.

Three archive lenses: [odd-table exact physical finite cylinders](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954), [marked strict first-hit versus meeting](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [higher carry cut period](https://github.com/eliottcassidy2000/math/blob/43b9c94a7bc2a618fe456def7a0302dfac0249f3/research/weil-collatz-widened-center-cut-period-12012.md). The peer's [physical spacing test](https://github.com/eliottcassidy2000/each-problem/commit/d983782d39e91f15e04298c05260c3f974a39065) gives another sufficient linear-price bank, but its joint selection cannot be inferred merely from these source counts.
