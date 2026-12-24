# S31af (level-7 synthesis) — solo jump sieve on the six-carrier boundary

[Archived source](https://github.com/eliottcassidy2000/math/commit/a4cda971d27e2264dacbe66f23ff4582c27d2682) states the seven-lift majority criterion. One qualification: if all thirteen speeds are divisible by 7, strictness need not hold (e.g. 7·{1,…,13}); the usual lower-runner argument applies to at least seven but at most twelve carrier speeds, conditional on the appropriate lower-runner conjecture. We instead prove an unconditional boundary criterion for exactly SIX multiples of 7, using finite named event collisions even when all heights are unbounded.

## Seven forbidden lifts: a solo event forces clearance

Let S={7p_1,…,7p_6}∪W, W seven distinct speeds each coprime to 7. At t=(u+k)/7, k=0,…,6, carriers are safe iff ||p_i u||>1/14. For generic u, each w∈W forbids exactly one lift k:
```
k_w(u)=−w^(−1) round(wu) mod7.
```
Here round means nearest integer, with half-integer ties treated as boundaries. If a carrier-safe u0 is a rounding jump of exactly one residual speed v (u0=(2j+1)/(2v), j=0,…,v−1), then on either side of u0 its forbidden label changes by −v^-1≠0 and the other six labels are fixed. Both lists cannot be permutations of seven labels. At least one adjacent open interval has a repeated forbidden label and hence a free strict lift. This proves M(S)>1/14, with no lower LRC assumption.

## Explicit divisor-sieved event budget

On the v-event grid, let g_i=gcd(v,p_i), a_i=v/g_i. The values p_i u form a shifted a_i-gon with multiplicity g_i. Closed danger arc of length 1/7 contains at most ceil(a_i/7) points since 7∤a_i. Thus total carrier-bad event count ≤Σ g_i ceil(a_i/7). Coincidence with w≠v in W occurs exactly when both v/gcd(v,w) and w/gcd(v,w) are odd and the odd numerator 2j+1 is divisible by v/gcd(v,w). Each such set has gcd(v,w) events. Their union has an exact inclusion-exclusion over lcms of the odd divisors (all divide v), giving the number U_v of genuinely solo events:
```
U_v= Σ_(J subset of collision divisor bank) (−1)^|J| v/lcm(J),
lcm(empty)=1.
```
A sufficient, effective, entirely integer gate is U_v>Σ_i g_i ceil(a_i/7). It can be stronger if carrier subsets overlap or some of the solo residue classes are retained individually. At a qualifying event, take u0±1/(100vV), V=max(W,p_i), and test seven lifts for an explicit rational witness. Distinct event or carrier-danger boundary rationals have separation ≥1/(28vV); the small displacement remains in the same adjacent cell. This is an actual first-hit certificate, not only a positive measure.

## Prime residual split

Suppose v is a prime in W, v≠7, dividing none of p_i or the other W speeds. (Thus there is no upper bound on any other speed.) For v=2 the two event times 1/4,3/4 are strictly carrier-safe and solo. For odd prime v, all collisions can occur only at u=1/2. On the v-event grid, an even carrier p hits an unshifted v-gon and its bad count is B_e=2 floor(v/14)+1; an odd carrier hits a half-shifted v-gon and its bad count is B_o=2 floor((v+7)/14). For E even carriers, the union of bad events has at least E−1 duplicate incidences at u=1/2 when E>0. That midpoint is already charged. If E=0 charge one extra event for midpoint. Therefore the number of carrier-safe solo events is at least
```
v−6B_o−1                   (E=0),
v−E B_e−(6−E)B_o+E−1       (E≥1).
```
Positive for every parity profile at v=3,5,17,19,29,31 and every prime v≥41. At v=11,23 it is positive if E≥2; at 13 or 37 if E≥1. The actual finite counts:
```json
[{"v":3,"be":1,"bo":0,"L":[2,2,2,2,2,2,2]},{"v":5,"be":1,"bo":0,"L":[4,4,4,4,4,4,4]},{"v":11,"be":1,"bo":2,"L":[-2,0,2,4,6,8,10]},{"v":13,"be":1,"bo":2,"L":[0,2,4,6,8,10,12]},{"v":17,"be":3,"bo":2,"L":[4,4,4,4,4,4,4]},{"v":19,"be":3,"bo":2,"L":[6,6,6,6,6,6,6]},{"v":23,"be":3,"bo":4,"L":[-2,0,2,4,6,8,10]},{"v":29,"be":5,"bo":4,"L":[4,4,4,4,4,4,4]},{"v":31,"be":5,"bo":4,"L":[6,6,6,6,6,6,6]},{"v":37,"be":5,"bo":6,"L":[0,2,4,6,8,10,12]},{"v":41,"be":5,"bo":6,"L":[4,6,8,10,12,14,16]},{"v":43,"be":7,"bo":6,"L":[6,6,6,6,6,6,6]},{"v":47,"be":7,"bo":6,"L":[10,10,10,10,10,10,10]}]
```

**The v=37 all-odd leftover also closes.** Work on the eighteen antipodal pairs of nonmidpoint v-events. Each odd carrier forbids a multiplicative translate of {±1,±3,±5} modulo 37; an even one forbids only two pairs. Six carriers could cover eighteen pairs only if all six are odd and their three-pair footprints tile F_37^*/{±1}. In additive logs to generator 2 of this cyclic group of order18, the footprint is {0,8,5} up to translation (2⁸≡±3 and 2⁵≡±5). Its mask polynomial 1+z^8+z^5 has NO zero at any 18th root of unity. Indeed three unit complex numbers sum to zero only at the two distinct nontrivial cube roots paired with 1. This would force z^24=z^15=z^18=1, hence z³=1, but z⁸=z⁵ then equal. A tiling would force the Fourier transform of the six-element translate set to vanish at every nontrivial character, making its indicator constant 1/3, contradiction. Thus v=37 always gives a solo safe event. An exact subset union replay even bounds the max at sixteen of eighteen pairs. The v11,13,23 masks can cover all nonmidpoint labels, so this particular one-event method does not automatically close those exceptional primes.

In summary, under the prime-distinguished hypothesis the only exceptions to the unconditional all-parity strict gate are v∈{11,13,23}; the parity-qualified versions may handle these too. This is a structural prime-power/modular sieve on actual event positions, not an assertion that every six-carrier row has such a prime.

## Exact replay

Test 2850 deterministic generated prime-bank rows, arbitrary other speeds up to5000 not divisible by v, residuals also nonmultiples7. Every row's exact event count exceeds or equals the proved lower bound, and all 2850 tested rational lift witnesses pass. Minimum slack was 0. Example rows:
```json
[{"v":17,"p":[2677,1540,1847,1086,3769,1568],"w":[17,3075,2922,4317,2276,727,4118],"bound":4,"actual":6,"first":5},{"v":41,"p":[4754,3109,284,4478,3209,768],"w":[41,4547,1258,4845,4588,3919,4310],"bound":12,"actual":18,"first":3},{"v":43,"p":[28,2927,4846,1377,1448,3603],"w":[43,4930,4621,2076,4175,2990,3264],"bound":6,"actual":18,"first":7}]
```
Antipodal union DP at v=11,13,23,37 includes masks for every p mod2v, p∤v. Use bit positions for odd n=1,3,…,v−2, then mark if 14 min(p n mod2v,2v−(p n mod2v))≤2v. Start empty mask; OR six carrier masks. Exact maxima at six:
```json
[{"v":11,"uniqueMasks":6,"final":{"k":6,"states":32,"cover":true,"max":5,"example":[21,21,19,17,15,13]}},{"v":13,"uniqueMasks":7,"final":{"k":6,"states":64,"cover":true,"max":6,"example":[25,23,21,19,17,15]}},{"v":23,"uniqueMasks":22,"final":{"k":6,"states":2047,"cover":true,"max":11,"example":[45,43,41,33,27,25]}},{"v":37,"uniqueMasks":36,"final":{"k":6,"states":136416,"cover":false,"max":16,"example":[59,58,55,51,47,39]}}]
```
This differs from the previous [marked gap-cluster floor](https://github.com/eliottcassidy2000/each-problem/commit/3b204ffafa417a9f54c4de320135a4b4b027c5e8): rather than force a collision on an interval through a short-gap cluster, one isolated rounding event forces a collision on one of its sides. General six-carrier sets without the divisor gate, and fewer carrier sets, remain unresolved.
