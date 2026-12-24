# Weil transfer 237: exact first-hit time distribution and bounded-depth integer census for the source-preserving Antihydra walk

Archive index4882 (Oct25 kind-pasteur S4) [two sheets/root27 rank/untouchables](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/05-knowledge/results/sheets_root27_rank_untouchables_20261025.md). Its exact carry-cylinder bijection and source-preserving rank law give fair Haar bits, and its golden-ratio halt share is known. We sharpen that share to a full first-hit distribution, a rigorous tail bound, and a quantitative integer census at logarithmic depth. This does not prove the Antihydra root-27 inequality, general integer-source halt density, or Collatz.

## 1. Exact first-hit law at arbitrary credit

Read independent fair carry bits, credit changes +2 or −1, starting at integer h≥1. Let τ be first time credit hits zero, or infinity. Define the defective probability generating function f(z)=E[z^τ;τ<∞] starting at h=1. A down bit finishes immediately; an up bit leaves three pending slots. Skip-free downward movement means the first-hit time from h is distributed as a sum of h successive unit-credit passage times, so its defective generating function is f(z)^h. Independence follows by stopping at each lower credit, or by literal unique concatenation of h complete ternary trees. Thus f=z(1+f³)/2. Formal Lagrange inversion yields
```
a_h(j)=P_h(τ=h+3j) = h/(h+3j) · binom(h+3j,j) · 2^(−h−3j),
j≥0,
```
all other finite times have probability zero. In detail [z^t]f^h=(h/t)[u^(t−h)]((1+u³)/2)^t; only t=h+3j contributes. This exact integer numerator is also the count of first-hit words of length t, not of all words whose final credit happens to vanish.

At z=1 take the minimal nonnegative fixed point p=(√5−1)/2 of 2p=1+p³ (monotone tree iteration from zero), recovering P_h(τ<∞)=p^h. Odd sources impose first carry1 and credit3; total halting length is 4+3j, mass a_3(j) conditional on odd. Blank prefix1110 imposes credit6 after four symbols; use a_6(j). This recovers the archived golden shares p³ and p⁶ without assuming a particular actual source is random.

## 2. Conditioning on eventual halting and exact finite tail

At each nonhalted prefix of credit h the subsequent halt probability is p^h. Conditional on eventual halt from that prefix, the up bit has probability u=p²/2, down bit 1/(2p)=1−u. These are independent biased bits until stopped (the product of tilt ratios telescopes). Mean step is −d with d=1−3u>0, variance σ²=9u(1−u). Using Wald or the stopped mean/variance martingales (exponential tail below justifies finite moments), for h pending slots
```
E_h[τ | halt]=h/d,   Var_h(τ | halt)=h σ²/d³.
```
After the forced odd bit, conditional mean remaining length ≈7.024922; total≈8.024922. After blank prefix it is≈14.049845 remaining, not 14 unconditional symbols at the deterministic source7.

For fixed h, Stirling gives
```
a_h(j) ~ h(3/4)^h √3/(6√π) · j^(−3/2)(27/32)^j.
```
Moreover a_h(j+1)/a_h(j) is exactly
```
(h+3j)(h+3j+1)(h+3j+2) /
 [8(j+1)(h+2j+1)(h+2j+2)].
```
For h=3 or6 this is ≤27/32 at every j≥0. Clearing denominators gives 162j²+462j+300 or 162j²+570j+168, respectively, all positive. Thus the exact missing Haar probability beyond j=J is at most (32/5) a_h(J+1). This is a certified finite-tail error on the random carry model, unlike estimating a late deterministic halt from mean credit drift.

## 3. Quantitative integer census through logarithmic depth, uniform in fixed odd residue

Let X≥16, L=floor(log₂ X), M odd and a a residue mod M. Count positive odd integers z≤X with z≡a mod M whose actual carry walk halts within L symbols. S4's cylinder bijection says each first-hit word of length t corresponds to a SINGLE residue modulo 2^t. These first-hit cylinders are disjoint; adding z≡a gives one CRT residue modulo M·2^t. Hence the count is
```
X/(2M)(√5−2) + O( X^α / (log X)^(3/2) ),
α = log₂(27/4)/3 = 0.918295834...
```
with an absolute implied constant independent of M and a. To see the factor1/2, measure first-hit words among odd sources versus all integers. At t=4+3j, all such words begin with1 and their exact count is h/(h+3j)binom(h+3j,j), h=3; the density contribution is that divided by 2^(4+3j) = a_3(j)/2. Counting each residue up to X has error at most1. The sum of these errors through L is O((27/4)^(L/3)L^−3/2) by Stirling and geometric summation. The missing Haar tail beyond L is O((27/32)^(L/3)L^−3/2), multiplied by X/(2M) and bounded uniformly in M≥1. Because 1+log₂(27/32)/3=α, the errors balance at log₂ X. Relative to X/(2M), the error vanishes for M≤X^(1−α−ε), any fixed ε>0. This is a quantitative actual-integer finite-depth census, not merely a finite random model; but it cannot be silently upgraded to **all eventual integer halters**, because first-hits after depth L need separate integer control. It also gives no nonhalting certificate for the actual fixed source seven.

## Replay / connections

Independent integer walk DP for h=1,…,12 and t≤100 agrees with all1,200 exact binomial counts. Enumerated z≤40001 odd through15 symbols: halts at total lengths4,7,10,13 number2500,937,470,268, consistent with the actual cylinder counts and rounding. Three archive lenses: S4's shape-free longest-common-prefix rank, S4's mod-15 incompatible halving shifts (odd clocks retain their actual phase), S53's contracting 59-step word on the 27 ray (shrinking residue cylinders alone do not cover all starts). Peer [metallic versus cubic memory gap](https://github.com/eliottcassidy2000/each-problem/commit/70dd0eadc2edec33cd45b25a5e01781d10850518) separates quadratic from cubic roots; our cubic PGF at z=1 factors into a golden quadratic but the full time law retains its cubic branch. [Opposite-end Snaky packet rank](https://github.com/eliottcassidy2000/each-problem/commit/a5e5830d49ae332a4d2b9c8d85088b9d3a48b570) likewise uses named dyadic and odd clocks before combining; here CRT combines actual carry-cylinder residue and arbitrary odd source residue. No claim of root-27 nonhalting, untouchable density, or Collatz descent.
