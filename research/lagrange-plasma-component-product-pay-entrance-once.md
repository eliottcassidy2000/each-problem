# Charge a winning source only once in Plasma's component product

2026-12-25. In the pinned [endpoint chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex#L414-L560), the finite product P_n over V_d, d=n+1, approaches the component product 𝒫. The published one-sided positive-variation allowance is 4096(63/64)^d. The following accounting sharpens that allowance to 100(49/50)^d without claiming a bound on future decreases.

Write X_e={z_e(y):y∈V_e}, where z_e(y) is the unique winning unit at odd-return depth e and V_e contains the units less than 6·3^e. At a fixed source x, participation in X_e is an interval of depths, possibly empty or infinite. If a source wins at e+1, it wins at e by the prefix rule; after it loses it never wins again. Conversely, once its target S^e x enters V_e, its target stays within later banks: S(u)+1≤(3/2)(u+1), while the height ceiling expands by 3. Thus a source can enter X_e only once, and while present its log contribution does not increase, by the sourcewise inequality 1≤s_{n+1}(x)≤s_n(x)≤1+1/(3x). Each new entrance after depth d has x≥2^d: otherwise its earlier prefix wins and S^d x+1≤(3/2)^d(x+1)≤3^d, already in V_d.

## Uniform bound for the union, not just each bank

Put α=61/100 and R=49/25. For an integer l≥0, the total number of sources in [2^l,2^(l+1)) that ever participate is ≤6R^l. At l=0 it is immediate. For l≥1 split sources by whether they first enter a depth e≤floor(αl). All those early sources together number at most Σ_{1≤e≤floor(αl)}2·3^e≤3·3^(αl).

Every source entering later must win at depth floor(αl)+1, with no restriction on the target at that depth. Follow the first l shortcut steps. For a fixed odd count 1≤j≤floor(αl), the odd part of the image uniquely determines the source within this set because each source wins at its prefix of j odd returns. The source interval, slope, and offset width give at most (3/2)3^j integer images as in the pinned proof. Summing gives at most (9/4)3^(αl) low-count entrants. At higher counts, distinct sources in the shell have distinct length-l parity words and enter with first bit 1. Use the weight (3/2)^(J_l−αl) to bound the high-count total by (3/5)((5/2)(2/3)^α)^l. Both bases are strictly less than R; the integer checks are 3^61·25^100<49^100 and 5^100·2^61·25^100<49^100·2^100·3^61. The constants sum to less than six. This counts the same x only once, even if it would win at many depths.

## The one-sided conclusion

At any step the positive change of log P is at most the sum of fresh entrance log contributions. Each such x contributes at most 1/(3x), at most once in the whole future. Summing over shells gives
```
Σ_{m≥n} (ln P_{m+1}−ln P_m)_+
 ≤ Σ_{l≥d} 6 R^l/(3·2^l) = 100 (49/50)^d.
```
In particular 𝒫≤P_n exp(100(49/50)^d). This is a sharper finite upper allowance; it is not a new deterministic monotone correction of that size, not an error bound in the opposite direction, and not a certificate that 𝒫=4/3.

The analogy to [Heraclitus's fixed-total reservoir](https://github.com/eliottcassidy2000/each-problem/commit/2cb04aaf0d8305934356f851e1c4fedbac89c074) is the cost ledger: a shared named source is not a fresh resource at the next inspection. Three archive parallels: [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) distinguishes reused sites from independent choices; [degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns that a uniform bound at every fixed depth need not bound the union; [shadow or loose](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) motivates separate estimates for the low and high parameter regimes.
