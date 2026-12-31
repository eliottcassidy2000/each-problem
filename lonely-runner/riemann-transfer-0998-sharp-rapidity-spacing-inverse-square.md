# Transfer 998 — S402: sharp inverse-square spacing of actual Lonely Runner rapidities

Chronological record `klein:2026-07-23:S402`. Read the full committed [rapidity log-bound reflection](https://github.com/eliottcassidy2000/math/blob/5500f1e599a41dd7edb4b19f2cbb11e7910640dc/07-reflections/decoding-a-rapidity-logbound-over-1-25-baker-route-to-the-LRC-window-klein-S402.md), [THM-252](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-252-rapidity-lattice.md) and the later [log-Riesz soundness audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/log-energy-riesz-soundness-boundary-two-roles-kps-S130.md). The proposed external identification with LRC was speculative, not a proof. Here the actual LRC spectral gap has a sharp height-dependent arithmetic bound, attained asymptotically at EVERY fixed cardinality. In particular Baker estimates alone cannot furnish a height-independent separation.

## 1. Exact theorem
For a bank of n distinct positive integer speeds U⊂{1,...,V}, write M(U)=max_t min_(v∈U)||vt|| and define rapidity
```
r(U)=log((1-M(U))/M(U)) = 2 arctanh(1-2 M(U)).
```
Let Delta_n(V) be the least positive difference between two distinct realized rapidities at fixed n and cap V (define it only when at least two values occur).

For every fixed integer n>=2,
```
lim_(V→∞) V^2 Delta_n(V)=1.
```
A universal finite lower bound in its domain is 4/(2V-1)^2. For the upper bound we give explicit speed sets, actual maximizers and exact log gaps. For the half-rapidity arctanh used in THM-252 the constant is 1/2 instead.

## 2. Universal height bound from actual peaks
For all positive speeds M>0 by taking t sufficiently small. The minimum of the individual triangle waves is continuous and piecewise linear. If its maximum is strictly below 1/2, it occurs at an intersection of an increasing and a decreasing active linear segment, as every speed is nonzero and a cusp maximum of a single active tent would have height 1/2. The two active speeds must be distinct. At such a peak
```
a t-k = l-b t,  t=(k+l)/(a+b),  M=(a l-b k)/(a+b),
```
where k,l are integers and a,b the two marked speeds. Thus every reduced clearance denominator is at most 2V-1. The M=1/2 case has denominator 2 and also satisfies this bound for V>=2. Distinct realized clearances therefore differ by at least 1/(2V-1)^2 by integer cross-product. On (0,1/2] the absolute derivative of log((1-M)/M) is 1/[M(1-M)]>=4. This proves the universal lower bound.

No use of Baker or prime-log independence is required: rational cross-products already supply the exact relevant height scale. The Q-independence of distinct prime logs itself follows from clearing rational denominators and unique factorization (Baker is a deeper statement over algebraic coefficients). Neither the p-adic side nor a generic log form supplies a height-independent bound automatically.

## 3. Tight physical cluster lemma, all orders
Suppose U contains a and a+d, every speed lies in [a,a+d], and U contains an adjacent pair of integers. Assume a>d^2, d>=1. Then
```
M(U)=a/(2a+d),
t*=1/(2a+d) and its reflection are the only maximizers.
```
At the proposed t*, all fractional phases are between a/(2a+d) and (a+d)/(2a+d), so the lower bound is immediate. For the upper bound consider any t with clearance h>=h0=a/(2a+d)>1/4. All phases are in [h,1-h], of width epsilon=1-2h<1/2. The adjacent pair implies ||t||<=epsilon; reflect to 0<=t<=epsilon. Then d t<=d epsilon<=d^2/(2a+d)<1/2. The two endpoint phases differ by dt modulo 1. They cannot wrap because a wrapped difference would have absolute value >1/2, impossible within the allowed interval. Thus d t<=epsilon. Also {at}>=h implies at>=h and t>=h/a. Consequently dh/a<=1-2h, or h<=a/(2a+d). At equality t=h/a, forcing {at}=h and t=t*, or its reflection in the original orientation. This proof handles arbitrary internal omissions and retains the actual existence of one adjacent pair; merely knowing the diameter is insufficient.

For two runners use adjacent pairs {V-1,V} and {V-2,V-1}; the exact rapidity gap is log(1+1/[V(V-2)]), asymptotic to V^-2.

For fixed n>=3 choose d=floor(V^(1/3)) and k=floor((V+1)/(d+1))-1, then
```
a=d k-1, b=(d+1)k-1.
```
For large V, d>=n-1, both a>d^2 and b>(d+1)^2, and b+d+1<=V; a+d<=V as well. Choose n-speed banks with endpoints a,a+d in the first, b,b+d+1 in the second, and include the adjacent a+1 or b+1 plus any n-3 interior integers. The lemma gives rapidities log((a+d)/a) and log((b+d+1)/b). The chosen integers satisfy the exact named determinant
```
d b-(d+1)a=1,
r(U_1)-r(U_2)=log(1+1/[a(b+d+1)]).
```
Both factors of the denominator are V(1-o(1)), hence V^2 times the difference tends to 1. Together with the universal lower bound this proves the limit. The same proof shows an explicit O(V^-2) log gap with leading constant approaching 1 at fixed n, despite a growing interval span d.

In adelic language the rational ratio minus 1 is exactly 1/[a(b+d+1)]. Its normalized archimedean absolute value is reciprocated by the product of its finite-place absolute values, whose product is a(b+d+1). There is no contradiction with simultaneous degeneration of the two clearance values: the height grew. This is a physically realized Farey seam, not a generic rational-pair example.

## 4. The old >1/25 logarithmic fragment
The later [log-Riesz audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/log-energy-riesz-soundness-boundary-two-roles-kps-S130.md) supplies the missing coefficient, stating the target as (2457/6592) log_B-log_A >1/25. Take t_A=389/2181, t_B=5872957/11821757, log_X=2atanh(t_X). Two terms of the actual odd-power expansion already suffice:
```
L(t)=2(t+t^3/3),
U(t)=L(t)+2t^5/[5(1-t^2)].
(2457/6592)L(t_B)-U(t_A)-1/25
=133447302871556766387649820714479013
 /592032397301620498377776207933846150400
>1/5000.
```
This is an exact positive rational certificate, stronger in simplicity than the supplied truncation, not an identification of the original external source. Direct searches of the distinctive numerators and coefficient produced no relevant paper. The source reflection itself was appropriately speculative; a numerical log bound need not be a loneliness-measure theorem. The later audit also shows why a signed log-Riesz objective cannot directly be substituted for a positive good-set mass certificate.

## 5. Exact checks
Enumerated all opposing-slope times with denominators u+v (allow u=v for cusp values) and all numerators in the half-circle, using integer arithmetic for the clearances. Checked 105 actual cluster families with 3<=n<=7 and d<=10 (three heights >d^2 each); all agree with the exact formula. Exhaustively compared all 6,369 speed sets of cardinality 2..5 under caps 3..13 (including repeated sets across caps), verifying reduced denominator and spacing. Finally checked the determinant, cap and sufficient cluster conditions in 2,701 explicit large-cap ladders sampled through V=100,000, with the formula independently proved for all sufficiently large V. No numerical log approximation used in proving the spacing theorem.

## 6. Fresh archive bridges
- [discrepancy-height carrier S184](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc14-discrepancy-height-carrier-codex-s184.md) keeps height separate from residues and topology. The sharp V^-2 family is a direct proof of why the height cannot be forgotten.
- [Farey sup companion THM-1031](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1031-farey-sup-companion-and-AP-core-height-bound.md) keeps the largest physical safe arc rather than average mass; the cluster lemma also needs actual active endpoints.
- [fixed-short fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) distinguishes a marked component response from a small alphabet. Here the fixed cardinality does not cap the magnitudes of the two advanced speed endpoints.
- Peer [Gauss's exact near-core shoulder gate](https://github.com/eliottcassidy2000/each-problem/commit/f3137efb17850da7a4bece66fea0f6d0e637aab7) produces a different fixed-cardinality spectral ladder approaching 1/q rather than 1/2. Both retain actual active phases.

The theorem excludes a uniform positive spacing argument on the ENTIRE fixed-cardinality LRC spectrum. It does not disprove Tao's optimistic window at its specific boundary 1/(n+1), prove a uniform speed height cap there, or rule out a genuinely stronger arithmetic/geometry argument for that special window. No new Lean or external source verification is asserted.
