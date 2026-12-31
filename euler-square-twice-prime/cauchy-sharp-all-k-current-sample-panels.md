# All k: sharp causal gain with every triangular panel containing its current sample

Follow the received leave-one-out sharp gain 2-1/k and the physical-origin constraint. There is a direct translation repair that works for every k>=2, H>=k+1, and requires k+1 distinct physical panels. All have EXACTLY k sites including their current sample, not a singleton or a panel omitting the current sample. Their origins are nonnegative.

Write L_j(s)=j(j+1)/2+s j. Fix any s>=0 and indices 0=j_0<j_1<...<j_k<H. Let X={L_(j_i)(s):0<=i<=k}. For each i>=1, take the physical panel P_i with all these offsets except the i-th one, at origin s; it contains lag zero. The ordinary leave-one-out negative panel P_0 excludes lag zero and hence violates the current-sample requirement. However
```
L_j(s)-L_(j_1)(s) = L_(j-j_1)(s+j_1).
```
Let a=L_(j_1)(s), and Q be the panel of the k indices j_i-j_1 (i=1..k) at origin s+j_1. These are all valid physical sites <H, with current index zero. Then P_0=z^a Q. The exact causal identity is
```
sum_(i=1)^k P_i - (k-1) z^a Q = k.
```
Indeed lag zero occurs k times and every positive lag k-1 times on each side. The inverse coefficient l1 norm is (2k-1)/k=2-1/k. It works for every causal zero-padded prefix, even before time a. A universal sharpness witness is the input equal -1/k on nonnegative samples except a terminal spike 2-1/k, with terminal time at least the largest panel lag. Every unit-weight k-site panel has sup-norm output <=1 through that time, so the gain cannot be smaller. Thus no omitted-current read is necessary.

The construction uses only origins s and s+j_1, and one may take s=0,j_i=i to give origins 0 and1 and maximum index k. This is an all-k sharp physical construction with k+1 panels, not a claim about the minimum number of panels (the peer's distinct k=3 three-panel witness improves that count). The negative read is delayed, not zero-delay; the delay is precisely the first positive triangular offset.

An exact limitation on reusing Q as a positive panel in this particular leave-one-out construction: if its offset set X\{0} minus a equals X\{x} for some positive x, compare largest offsets to get x=max X. Sorting both sets then forces the successive spacings of X all equal a. Thus reuse occurs iff the chosen k+1 lags are a literal arithmetic progression. This is a property of this construction only, not a general lower bound on panel count.

Crosswalk: [adaptive dyadic budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [fixed short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md), [shared endpoint](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The exact physical origin shift is the missing side channel; not a prime-exit theorem.
