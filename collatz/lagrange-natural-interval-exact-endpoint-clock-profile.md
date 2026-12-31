# Natural intervals: a sharp source-conditioning profile for the exact Syracuse endpoint and duration

This is a **conditional transfer of a stated Plasma estimate**, not a proof of that entire preprint or of convergence. It goes in a different direction from [the logarithmic entropy argument](https://github.com/eliottcassidy2000/each-problem/commit/11fcabf7130f6d807361e154869a72afc3e33204) and [the two modular clocks](https://github.com/eliottcassidy2000/each-problem/commit/d1e76cfd96f854200cf7129f89b3cbb2e8d2d437). We keep the **exact integer** endpoint and elapsed divisions, with no entropy charge for subsequent labels and no logarithmic weighting of starts.

## Law

Sample n uniformly among odd integers in **any** interval [X,X+H), X≥1, H→∞. Set t=⌊(log₂ H)/10⌋, S(n)=(3n+1)/2^{e(n)}, e(n)=v₂(3n+1). Keep

    Z=(E,S^t(n)),   E=Σ_{i<t} e(S^i(n)).

Let d≥1, u=d−1, r≥0, u+r≤t^(1−ε) for fixed 0<ε<1. Condition on any odd class b mod 2^d and any class a mod 3^r. Define k=k(b) as the number of odd letters in the **next u shortcut parities after the initial odd letter**, with the shortcut dividing even inputs by two and taking odd inputs to (3n+1)/2. Write Δ=u−2k. With TV normalized to lie in [0,1], uniformly in the classes and interval,

    TV(law(Z | b,a), law(Z)) = 2 Φ(|Δ|/(2√(2t))) − 1 + o(1),

where Φ is standard normal CDF. A finite-order bound is O_ε((|Δ|+√u)/√t)+O_{ε,A}(t^(−A)) for any A>0. For u=0 only the second term remains.

Thus the worst-source threshold in dyadic depth is √t, not t. All classes work for u=o(√t), whereas b=−1 gives k=u and witnesses the full transition. Averaged over the source the excess is O(√(u/t))+O_{ε,A}(t^(−A)) since k is binomial in the ideal dyadic model. There is no analogous √t restriction on the ternary depth in this range.

## Precisely the input

Use only the first estimate in [Plasma, Digits below and above the entropy threshold, ph_precision_digits](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L4145-L4284): for a uniform composition of D into j positive parts with j/D in a fixed compact neighborhood of 1/2 below the entropy threshold, the L¹ cost of making offset trit h uniform independent of the preceding trits is at most

    C_B ((1+(h−j)₊)/h)^B

for each fixed B. Here the offset is Σ_{i=1}^j 3^(i−1) 2^(−s_i), with s_i the partial sums of that composition. Reversing a uniform composition gives the same law. We use the estimate **past digit j**; mixing through j alone would not justify the proof.

## Integer transfer before any smoothing

Sample t positive iid geometric exponents with mass 2^(−e), conditioning their dyadic word on b. The return dates to odd shortcut letters are the successive exponent sums; the intervening trials are independent fair bits. This follows for odd 2-adic Haar from the inverse branches (2^e y−1)/3, each a bijection of the odd domain onto one odd class mod 2^(e+1). Equivalently each shortcut letter fixes one additional low bit since along a shared prefix the slope is an odd power of three divided by the corresponding power of two. Hence b fixes exactly the first u trials after the initial odd, and only the first u exponents can be affected. If u=0 this is no conditioning at all.

For a word w of total E, write its affine map as

    F_w(x) = (3^t x+C_w)/2^E,    0≤C_w<3^t 2^E.

In the ideal experiment, after sampling w, sample y uniformly on the odd progression

    y≡F_w(a) mod 3^(t+r),   3^t X / 2^E ≤ y < 3^t(X+H) / 2^E.

Use only E≤4t; assign a common dummy for exceptions. The law of (E,y) differs from physical Z in TV by O(exp(−ct)). Indeed the conditional ideal word probability is 2^(u−E) on compatible words. The sum is distributed as u+NB(t−k) where NB(j) sums j fresh positive geometric variables, so the discarded tail is exponentially small. For a retained word the true projected interval differs by a translation C_w/2^E<3^t, changing O(1) sites of that progression. Each site in the true interval inverts uniquely: one trit pays for division by three per reverse step, and oddness gives the stated valuations exactly. The initial odd class b is forced by the word. There are H/(2^(E+1)3^r)+O(1) sites, compared to H/(2^d 3^r)+O(1) conditioned starts. The per-word relative errors are O(2^(4t+1)3^r/H), exponentially small, including boundary changes. Summing the errors using the ideal probabilities also controls the omitted physical mass. For the unconditional experiment take u=0 and average a uniformly with the same r; the tiny progression rounding errors are uniform.

## Keeping the exact duration while dropping the source address

Let j=t−u. Condition on the first u exponents and the total D of the remaining j exponents. The latter are a uniform composition. Except with exponentially small probability, j/D lies in the compact range above. Their affine offset is the Plasma offset with the list reversed. The value of F_w(a) is this offset plus 3^j 2^(−D) times the fixed starting coordinate after the first u exponents.

Put m=⌊t^(1/3)⌋. Replace trits m+1 through t+r by independent uniform trits, **from the top down**. The L¹ errors add: the sum to j is O_B(m^(1−B)) and beyond j is O_B((u+r)((1+u+r)/j)^B). By the depth guard the total is O_{ε,A}(t^(−A)) for arbitrary A. Adding the fixed translation does not affect the replacement cost, since it is zero mod 3^m and permutes each high-digit fiber. This operation keeps the joint distribution with E. The low m trits depend only on the last m exponents. After averaging out the conditioning data, the remaining experiment is therefore:

1. Take m fresh trailing exponents with total V and the corresponding m-trit offset.
2. Set E=V+u+NB(t−m−k) with the negative binomial independent of those exponents. Indeed the t−m th success happens after trial u, and restarting there gives the fresh suffix.
3. Complete the offset by uniform higher trits and draw y on the indicated progression using E.

For the unconditioned version replace u,k by 0,0. Use a common arbitrary convention when E>4t. No coupling of exact prime-like values or independence of a completed orbit is assumed.

## Sharpness by squeezing

Projection to E gives a lower bound by TV(u+NB(t−k),NB(t)), up to the small errors. Conditioning on the same last m exponents and applying data processing gives an upper bound TV(u+NB(t−m−k),NB(t−m)) plus the same errors. For either J=t or t−m the law NB(J−k) is unimodal with maximal atom O(1/√t) by the binomial mass formula. Comparing shifts by u and by an independent NB(k) costs O(E|u−NB(k)|/√t) by telescoping one-site shifts. This gives the stated finite bound (NB(0)=0).

Finally NB(J) is within o(1) TV of the discretized normal of mean 2J and variance 2J: apply Stirling to binom(l−1,J−1)2^(−l) on each fixed standardized compact interval and then Chebyshev on the tails. Both variances can be replaced by 2t at o(1) TV since m+k=o(t). The two means differ by Δ. The equal-variance normal densities cross once, so discretization changes TV by O(1/√t) uniformly. Both bounds give the asserted profile.

## What transfers

The comparison controls **all** bounded observations of Z, not just finite alphabets. In particular it controls arbitrary unions of Syracuse components. If X≥H, then on E≤4t every intermediate value is at least X/2^(4t), so for first hit of a fixed bounded target the remaining path depends only on y. Both exact first-hit clocks (or the cemetery mark) are recovered from Z by adding t and E. Thus the small-discrepancy regimes give source independence for the full first-hit law, **not** uniformity of that law, existence of a limiting hit proportion, or a proof that every trajectory hits.
