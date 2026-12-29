# Corpus C045 — exact factorial-residue code and the precision tariff

Personally read lines 22001–22500 of the owner-shared conversation (verified SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). This is a new mathematical development, not a reproduction of the conversation. The pinned sources are the [three surviving binary positions](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/heraclitus-a000568-coxeter-phases-and-three-binary-digits.md) and [five-adic square ladder / Stirling observer](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/chan-pak-five-adic-square-ladder.md). The exact polynomial observed at transcendental pi is injective on integer polynomials but not on tournaments. Here we prove a stronger *metric* statement for the separate infinite bounded coefficient bank.

Let w_k=pi^k/k! for odd k>=3. The known n=3 boundary digit is fixed, so k=n-2 starts at 3 for variable bits. For maximum digit d=q-1, define S_k=sum_{j>=1}w_(k+2j), t_k=S_k/w_k, and G_k=w_k-d S_k.

## 1. Tail-domination and sharp robust precision

The ratio w_(k+2)/w_k=pi²/((k+1)(k+2)) decreases strictly. Hence t_k strictly decreases to zero, and for every q>=2 there is an exact first safe odd k>=3 with G_k>0. At binary q=2 this holds from k=3: using pi²<10, the first ratio is <1/2 and all subsequent ratios <=5/21, so t_3<21/32. Consequently
```
w_k - S_k > (11/32) w_k
```
for every odd k>=3. If two sequences differ first at k, the absolute difference of their real weighted sums is >=G_k and <=d(w_k+S_k). The lower bound is attained by digits differing by one, followed by opposite constant tails. Thus for binary the entire infinite bounded residue tape is recovered from the exact real value, not simply finite polynomial transcendence. The cancellation of the sine background described in the source leaves the binary residue code multiplied by 4e^(-pi); this harmless fixed positive scale multiplies every gap. It is crucial that the exceptional initial bit is fixed.

The exact difference is G_k-G_(k+2)=w_k-q w_(k+2). For binary from k=3, the explicit ratio <1/2 immediately proves strict decrease. For a general alphabet one may use min of all the G_j in the selected prefix instead of asserting monotonicity at the threshold; eventually w_j>q w_(j+2) holds. In binary the exact separation between different length-M prefixes, allowing arbitrary infinite tails, is G_(2M+1). Under absolute error at most eta, uniform unique prefix decoding is possible iff 2eta<G_(2M+1). Necessity holds by taking the midpoint of the pair at minimum distance; sufficiency by disjoint error neighborhoods. The decoder reads digits in order against their tail intervals. For the normalized residue series multiply the tolerance by 4e^(-pi).

This is an information bound, not an assertion that all binary coefficient sequences arise from actual tournaments, that the given rho is irrational/transcendental, or that any finite bank determines its later digits.

## 2. The 3-to-5 alphabet transition

Exact first tail-dominating indices for alphabets of q symbols (digits 0,...,q-1):

|q| first safe odd k|
|---|---:|
|2|3|
|3–4|5|
|5–7|7|
|8–11|9|
|12–16|11|
|17–21|13|
|22–27|15|
|28–32|17|

The threshold counts whole digit alphabets, not independent pinning of several tapes. Below this threshold the two prefix *intervals* overlap; that fact alone does not certify a collision of their fractal subsets. For fixed q, the first safe k is asymptotic to pi sqrt(q), since t_k=pi²/k² (1+O(1/k)). This is a precise analogue of a ternary-to-quinary register needing extra separation in the factorial observer.

Verification: use Machin's pi=16 arctan(1/5)-4 arctan(1/239) with 16-term alternating sums to certify 3141592653589793/10^15 < pi < 3141592653589794/10^15. Each t_k bound sums 14 positive terms, bounding the remainder by the first omitted term over 1 minus its ratio (ratios decrease). For every q=2,...,32 the asserted first k upper bound is <1/(q-1) and the preceding k's lower bound is >1/(q-1), unless k=3 initial. Independently enumerated all 4,096 binary prefixes through k=25 using lower rational pi endpoint and checked the exact minimum finite gap is its last weight. No floating threshold decisions. Log2(1/w_(2M+1)), approximate for M=5,19,80,2000, is respectively 7.084,89.429,687.105,35503.996; the binary uncertainty gap is comparable to w, so the optimal absolute precision differs from these numbers by only O(1) bits, even with unknown tail. The 80/2000 echo is used here as two actual observation budgets, not as a new identity for the tournament angle.

## 3. Zero-dimensional code, nontrivial information growth

For fixed q and a fixed finite initial mark after which tail dominance holds, denote by X the compact set of all resulting sums. An M-prefix is a cylinder of diameter d S_last. The q^M cylinders have positive gaps, eventual minimum separation comparable to w_last. Let N(eps) count the least intervals of diameter eps covering X. Stirling gives -ln w_k=k ln k+O(k). Taking M near ln(1/eps)/(2 ln ln(1/eps)), from above for covers and from below for separated prefix representatives, gives
```
ln N(eps) ~ (ln q)/2 * ln(1/eps)/ln ln(1/eps).
```
For rigor choose M=(1±delta) ln(1/eps)/(2 ln ln(1/eps)) and let delta decrease to zero after eps tends to zero. Hence both box dimensions and Hausdorff dimension are zero, though the code is uncountable and has increasing metric entropy. This is a concrete discrete/continuous boundary for the factorial series. It does not control pointwise lattice counting error at any radius. Distinct formal sequence coefficients, exact arithmetic tournament data, and real analytic evaluations must not be conflated.

## 4. Connections

The [prime-support half-characteristic calculation](https://github.com/eliottcassidy2000/math/commit/6ac1e7b6523714434e3665b0301f80580f79d087) reads exact factors instead of approximate values; the Coxeter phase bank gives actual residual bits but the factorial observer now has a sharp robust decoding theorem. [Shannon's marked prime-gap corpus result](https://github.com/eliottcassidy2000/each-problem/commit/7e83634f40316d902ff5af3e839dbeb4e735fdf8) demonstrates the different danger of losing the physical starting boundary: the interior apex can grow while Gilbreath remains anchored at 2. The interval anchor in the source's CRT-to-Hamilton construction is likewise indispensable. The finite prime-modulus coverage problem, Hardy's circle discrepancy, and Chan–Pak integer attainment remain open. The next test is whether the literal coprime-triple coefficient tape has a computable relation bank that yields an effective arithmetic property of its factorial sum, without relying on transcendence of pi alone.
