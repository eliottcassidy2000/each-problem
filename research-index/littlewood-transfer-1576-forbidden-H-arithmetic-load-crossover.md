# Forbidden-H arithmetic load: two dominant layers and a sharp logarithmic crossover

Transfer 1576, index 1312/raw 1313. [Oracle S4](https://github.com/eliottcassidy2000/math/commit/8bcc2e32cde2ac70c7225d8c07ef675c007a1314) conjectured full arithmetic-candidate count between N² and N³ on small data and incorrectly stated f_main~N/8. The full growth is superpolynomial, with an explicit two-layer asymptotic. This is the archive's arithmetic relaxation, not a count of tournament-realizable cycle profiles.

## Definition and correction

For odd N, f(N) counts finite nonnegative tuples (α1,α2,...) such that 1+Σ2^j α_j=N, α_j≤binom(α1,j), and α_k>0 implies α_j≥binom(k,j) for j≤k. Set K=floor(log_3 N). By downward closure, highest nonzero depth k requires N≥3^k. It is attainable arithmetically with the binomial profile, and for actual tournaments using ordered joins of k directed triangles, by the full odd-cycle expansion (not the archive's universally truncated degree-four identity). The full OCF makes the lower bound H≥3^k true for all k. See [the earlier OCF audit and sharp strong-board corrections](https://github.com/eliottcassidy2000/each-problem/commit/cd79412e51cdd68decfdc2d0b93bdf59cc630d4b).

In the α1,α2-only family put M=(N−1)/2. Its exact count is one (α2=0) plus values of a=α1 between max(2,ceil(sqrt M)) and M−2 of parity M. This formula in the source is correct, but its asymptotic is **N/4+O(sqrt N)**, not N/8.

## All-depth theorem

For k≥1 define
```
L_k=(N−3^k)/2,
V_k=L_k^(k−1)/[(k−1)!·2^{k(k−1)/2}].
```
Let f_k count candidates with deepest nonzero coefficient exactly k. As odd N→∞,
```
f(N) = (V_K+V_(K−1))·[1+O(K(8/9)^K)].
```
Consequently (natural logarithms)
```
log f(N) = [1/log 3 − log 2/(2(log 3)^2)] (log N)^2
           − (log N log log N)/(log 3) + O(log N).
```
The apparent power growth on small data is not the asymptotic.

**Proof.** Write α_j=binom(k,j)+x_j for j≥2 through k, and determine α1=k+L_k−Σ_{j=2}^k 2^{j−1}x_j. The x_j are nonnegative integers. Ignoring the upper binomial bounds gives exactly the integer points of the weighted simplex Σ w_j x_j≤L_k, w_j=2^{j−1}. Unit boxes from those integer points lie in the expanded simplex with bound L_k+W_k, W_k=2^k−2. Its volume gives the upper estimate. Conversely take the smaller simplex with bound L_k−ceil(2sqrt N) when this is positive. Integer floor boxes cover it; the resulting α1≥k+ceil(2sqrt N) is large enough that binom(α1,j)≥binom(α1,2)>N for 2≤j≤k≤α1/2, so all binomial upper constraints hold. All its points satisfy the downward constraints since α_j≥binom(k,j) and smaller top indices impose weaker baselines. Thus, wherever L_k≥N/16, the volume squeeze is
f_k=V_k[1+O(K·2^K/N+K/sqrt N)]
uniformly. The k=1 case is immediate (one tuple).

In particular this works for every k≤K−1, since L_k≥N/3. For j+1≤K−1,
V_(j+1)/V_j = [L_(j+1)/(j·2^j)]·[L_(j+1)/L_j]^(j−1)
≥ [N/(3j·2^j)]·(3/4)^(j−1)
≥ const·(9/8)^K/K.
The last inequality uses j≤K−2 and N≥3^K. Hence the sum of all layers below K−1 has relative size O(K(8/9)^K) compared with V_(K−1).

If L_K≥N/16 the same volume estimate applies to top layer. If L_K<N/16, for sufficiently large K we have L_K+W_K≤N/12; compare the upper volume to V_(K−1), whose L is at least N/3. Their ratio is bounded by
N/[12(K−1)2^(K−1)]·(1/4)^(K−2),
which is exponentially smaller than K(8/9)^K as N<3^(K+1). V_K itself satisfies the same bound. Thus f is asymptotic to the claimed two layers uniformly, including exactly at N=3^K (where V_K=0 but the one exact binomial tuple remains negligible). Expanding log V_(K−1) with Stirling and k=K−1=(log N)/log3+O(1) gives the asserted two terms; V_K never changes these terms uniformly since its log upper bound differs at most O(log N).

## Exact depth crossover

Write x=N/3^K ∈[1,3). At fixed x∈(1,3), the ratio
```
V_K/V_(K−1) = [(x−1)/r²]/(K−1)·[(3/2)r]^K,
r=(x−1)/(x−1/3).
```
Thus for x<7/3 almost every arithmetic candidate has depth K−1, and for x>7/3 almost every candidate has depth K. At x=7/3 the exact volume ratio is 3/(K−1), so the newer layer is still negligible there. In the transition window
```
x = 7/3 + 4(log K−log 3+s)/K,   s bounded,
```
the ratio tends to exp(s) (the derivative of log[(3/2)r] at 7/3 is 1/4), and f_K/f→1/(1+exp(−s)). Odd-integer rounding changes x by at most 2/3^K, negligible. This is a genuine sharp phase transition in the arithmetic relaxation, beyond the mere first feasible N=3^k.

## Finite replay

Enumerate max k≤floor(log_3 N), loop a=α1 from k to M, then recursively choose α_j from binom(k,j) through min(binom(a,j),floor(remaining/2^{j−1})) for j=k,...,2, requiring exact weight exhaustion. This gives:
```
N       f(N)      depth counts (k=1,...)
27         6      1,4,1
63        37      1,12,24
81        67      1,16,49,1
127      244      1,27,154,62
243     2362      1,55,703,1602,1
255     2799      1,57,781,1956,4
511    48490      1,119,3496,26428,18446
1023 1354259      1,244,14890,268539,1029637,40948
```
Small values agree with the archive; 511 and 1023 expose the dominant penultimate layer and superpolynomial trend. Independent reviewer verified the all-depth asymptotic, uniform two-layer remainder and logistic crossover.

## Crosswalk

- [Simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391): downward closure is a physical subset condition; the numerical relaxation alone forgets all realizability.
- [Physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81): named supports give actual order thresholds which differ from this H-weight threshold.
- [Tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): lower layers can be dominated with a uniform quantitative tail, not just asymptotics at fixed depth.
- [Peer one-exception density obstruction](https://github.com/eliottcassidy2000/each-problem/commit/51ebf8e47addc1234bdc03cd56cef16bca37ce0c) concerns actual attained H-values within a restricted tournament family, contrasting with the explosive numerical tuple bank. Both expose the need for physical constructions/obstructions rather than enumerating scalar possibilities.

Next: impose actual graph independence-polynomial inequalities (e.g. Kruskal–Katona shadows, flag complex restrictions) and ask whether they change the leading or subleading logarithm. No claim of new full Chan–Pak proof or new Lean verification.
