# A two-cap descent inside the sparse record bank, and finite repeated-cap transport

This addresses Weil's [universal record bank B and bounded physical compiler](https://github.com/eliottcassidy2000/each-problem/commit/1b2d83274c2eb13d6ea0300137ca30caa125dcfa). The compiler maps any start to 1 or to an actual orbit member of B at height at most 2 ceil(x^1.586), where #B∩[1,X]=O(X^.952). Here a deterministic cap step on an explicit nearly-full population has height exponent log2(sqrt3), allowing two such steps to strictly decrease height even after paying the entire compiler's increase. It also transports **any** fixed power-sparse bank through a growing finite number of caps. It does not prove the exceptional population convergent.

## 1. Exact dyadic cap and the all-suffix guard

Write X=2^k, let x∈[X,2X), and use k ordinary shortcut steps. Let O(I) be the odd count on a contiguous interval I of these k physical parity letters. Put
```
h_k = ceil(2 sqrt(k log(k+1))).
```
One can use the purely integer larger h_k = ceil(sqrt(8k ceil(log2(k+1)))) for a decidable guard. Call a root good when |O(I)-|I|/2|<=h_k for every subinterval I. Every binary parity word of length k occurs exactly once among the X physical integers in this shell, by parity-cylinder induction. Thus a binomial Chernoff bound for each fixed interval gives at most 2 exp(-2h_k^2/k) of the shell failing that interval. Union over fewer than k^2 intervals shows the explicit exceptional bank E has shell fraction O(k^-6). In terms of 7/4 debt, every interval satisfies D(I)=7O(I)-4|I|=-|I|/2+O(7h_k). The use of all suffixes, rather than just total odd count, controls the positive affine offset.

Let beta=log2(3)/2 and lambda=sqrt(3)/2<1. The literal gain for a suffix of length j lies between 3^(-h_k)lambda^j and 3^(h_k)lambda^j. Each odd letter contributes additive 1/2 followed by the remaining suffix's gain. Therefore the exact k-th endpoint y satisfies
```
2^(beta k) 3^(-h_k) <= y <= 3^(h_k)( 2 lambda^k X + 1/[2(1-lambda)] ).
```
In particular log2(y)=beta k+O(h_k). This is a deterministic estimate on every good root; the exceptional fraction was counted using exact finite parity cylinders, not a stochastic assertion about a fixed infinite trajectory.

## 2. Two cap steps beat the record compiler's increase

Eventually every good x satisfies y<=x^(793/1000), because beta<793/1000 (exact 3^500<2^793). Also every sufficiently large good x has log2 y≥.79 log2 x and ≤.8 log2 x.

For an actual start x in B, perform one cap step, then a second on its actual endpoint. If either start is exceptional, retain that named exceptional vertex; if a small previously verified convergent number is reached, finish. Otherwise the second endpoint z<=x^(.793^2). Apply the proved bounded compiler to z. It gives 1 or an actual B representative b<=2 ceil(z^1.586). Since
```
.793^2 * 1.586 = .997354514 < 1
```
we obtain b<x for all sufficiently large x, despite the potential increase during that compiler. This simple two-cap step is a strict well-founded reduction **within B**, on the stated good-cap branch. The exception branch is essential: no proof is given that either exceptional start is convergent.

For a minimal hypothetical bad B vertex, at least one of its first two cap starts must therefore be in the exceptional bank (or in the finite threshold region). In fact all bad orbits already encounter an exceptional vertex by repeatedly applying decreasing good caps. The value of the two-stage result is that one can demand reentry into the same *named sparse record bank* while retaining a strict height decrease. It is not a proof that B or E is good.

## 3. All preimages of a power-sparse bank through a good cap are paid

Let Y be any subset of positive integers with #Y∩[1,Z]=O(Z^sigma), sigma<1. Consider good x∈[X,2X) whose k-th endpoint belongs to Y. For each fixed endpoint y and odd count m, the affine identity y=Gx+c has G=3^m/2^k and 0<=c<=C3^h_k by the suffix bound above. Hence x lies in an interval of length <=C3^h_k/G, containing at most
```
1+C 2^[(1-beta)k] 3^(2h_k)
```
possible integers. This counts all possible physical source words at that named endpoint, not just one chosen word. Sum over at most k+1 odd counts and the possible endpoints in Y, all <=C2^(beta k)3^h_k. We obtain
```
# roots <= 2^([1-beta(1-sigma)]k+O(sqrt(k log(k+1)))).
```
Thus all such initial roots have summable harmonic mass. In particular with the universal record bank sigma=.952 one has exponent 1-.048 beta≈.96196 (up to a vanishing error). No D2/D3/A7 input is used. This is a direct physical cap-fiber bound derived from the entire suffix guard.

## 4. Growing finite number of good caps

Repeat the cap map, with k_j=floor(log2 x_j) at each actual start. Suppose every cap before the final endpoint is good, and the final endpoint lies in Y. Allow any number r from 1 up to floor(log k_0) (natural log). For large k_0, all intermediate shells have
```
.79 k_j <= k_(j+1) <= .8 k_j,
k_(j+1)=beta k_j+O(sqrt(k_j log(k_j+1))).
```
The lower bound gives k_r>=k_0^(1+log .79)>k_0^.76; in particular every intermediate shell stays above the fixed finite threshold as k_0 grows. For a fixed shell sequence, each step has backward cardinality factor <=2^[(1-beta)k_j+O(h_(k_j)+log(k_j+1))]. By telescoping (1-beta)k_j = k_j-k_(j+1)+O(h_(k_j)), and geometrically decreasing k_j give sum h_(k_j)=O(sqrt(k_0 log(k_0+1))). There are at most (k_0+1)^r possible shell sequences, costing exp(O((log k_0)^2)), absorbed by the same error. Multiply by #Y in final shell and sum over r:
```
# roots <= 2^(k_0 - c k_0^.76 + O(sqrt(k_0 log(k_0+1))))
```
for any fixed sigma<1 with a suitable c>0. A slight reduction of c gives summable reciprocal mass over all initial dyadic shells. This is a growing O(log log X) **number of actual cap descents** (not the odd-step count). It applies to the bad arm of a semantic birth by the same at-most-two multiplicity mapping n -> w=n or 3n+2.

The key remaining gap is that a birth arm may hit the exceptional bank E instead of a power-sparse target, or may take an unpriced long history between record-bank visits. E itself is harmonically summable, but the above backward bound for E (only polylogarithmic density savings, not power) is insufficient. No claim that the entire actual birth bank is paid.

## Sources and connections
* [Physical height record B](https://github.com/eliottcassidy2000/each-problem/commit/1b2d83274c2eb13d6ea0300137ca30caa125dcfa) supplies unconditional coverage, not monotonic height. The two-cap construction is exactly the missing monotonicity on a restricted branch.
* [Capped crossing mark](https://github.com/eliottcassidy2000/each-problem/commit/e1fff4b37b836e918faa48688789307e3b730755) and [prepaid inverse bursts](https://github.com/eliottcassidy2000/each-problem/commit/3a60b699022200d6de31e7abbdbe02a56e400a7e) price different forward or inverse histories.
* [Old odd-table finite-cylinder transfer](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954) retains physical input size; [marked first-drop exponential rate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-marked-first-drop-sharp-exponential-and-power-rate.md) separates first-drop from total stopping; [marked moderate tail location](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-terminal-carry-bridge-moderate-tail-location.md) suggests keeping suffix guards before using a carry bound. This theorem uses a full finite parity bank and explicit actual endpoint interval, not an independence premise on successive caps.
