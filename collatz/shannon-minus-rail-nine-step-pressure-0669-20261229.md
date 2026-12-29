# Minus-rail excess radius: nine-step weighted upper pressure, exponent .669

This improves the peer's .686 and .688 upper growth exponents for the stabilized excess series, not Collatz convergence. Use the departure-bank reduction and ambient endpoint count in [bounded-correction renewal](https://github.com/eliottcassidy2000/each-problem/commit/7900b802c2cd97cdac65d9c900c67d7abf4a30c5), [cycle inverse mass](https://github.com/eliottcassidy2000/each-problem/commit/53a8bf701ee8348bb40c196804b0a0fbeed00d5c), [radius bank](https://github.com/eliottcassidy2000/each-problem/commit/bb4835ef6bb70d404c91c34c4ea3813a96293ff0). For an inverse step on minus rail, x=(2^k y+1)/3, k≥1, use weight z^(k−1), z=71/100. Restrict to ternary units, with a terminal weight w(y)=1 for y=1 mod3, z otherwise. The residual last nonunit step, if allowed, contributes a finite constant because there is no further inverse child. The bound concerns the off-cycle departure bank and its two probe suffix variants; fixed initial/final shifts are harmless.

## Certified uniform transfer

For depth t the residue M=3^(t+1) suffices: the child residue modulo 3^t is ((2^k y+1) mod M)/3 whenever divisible by three. Nonunits carry zero. The exact infinite transfer is positive, so use upper rounded weights and tail. With S=10^9, K=96, let W_k=ceil(S z^(k−1)), T=ceil(S z^K/(1−z))=1. Set A_0=(0,S,710000000). For each y unit at depth t, set

A_t(y)=ceil(Σ_{1≤k≤K,3|r_k} W_k A_{t−1}(r_k/3)/S)+ceil(T max A_{t−1}/S),

r_k=(2^k y+1) mod M. This is an exact upper bound on S times the weighted transfer, including ALL omitted exponents. Induct by positivity; no numerical calculation is used to select winners in the certificate. At each depth set A_t(y)=0 when 3|y. The maximum ratio A_t(y)/(Sw(y)) and maximizing residue:
```json
[[1,8,["988658442","710000000"],1.3924766788732394],[2,17,["1294569311","710000000"],1.823337057746479],[3,5,["1624850667","710000000"],2.2885220661971832],[4,167,["2005465306","710000000"],2.824599022535211],[5,410,["2432987774","710000000"],3.426743343661972],[6,410,["2912732206","710000000"],4.102439726760563],[7,410,["3461550779","710000000"],4.875423632394366],[8,13532,["4091697373","710000000"],5.762954046478873],[9,33215,["4818125043","710000000"],6.786091609859155]]
```
At depth 9 certify 4818125043·500^9 < 710000000·619^9. Iterating blocks gives weighted mass O((619/500)^h) by positivity and the finite remainder. The bank covers 59,046 unit states across depths 1–9 and charges 96 exponents per state.

## Exact split

Combining pressure with endpoint count gives N(h,e)≤C min((100/71)^e(619/500)^h, 2^e(2/3)^h), where h is off-cycle inverse length and e=Σ(k−1). Endpoint uniqueness follows from the deterministic forward odd map; uniform multiplicative comparability follows from the cited bounded correction. The weaker harmonic factor O(h+1) also suffices for the strict exponent below. The one-step nonunit terminal case is bounded by the same estimates up to a constant: one final exponent k contributes z^(k−1); summed over k its total weight is ≤1/(1−z). The ambient endpoint count remains valid including that terminal endpoint.

Split at h=567e/1000, where both exponent costs are strictly less than .669 by the exact inequalities
2^898 < 3^567
and
100^1000·619^567 < 2^669·71^1000·500^567.
Both verified true by integer arithmetic. Sum geometric bounds in h (even a polynomial factor is absorbed by the strict slack); the stabilized coefficients are O(2^(.669 e)). Consequently the radius bracket is now [2^(−.669),2^(−.51)], using the peer's lower growth construction.

Archive connections: [additive-energy floor](https://github.com/eliottcassidy2000/math/commit/4bec7830379bb4b5511dabb1cb715a5bc0f5101d), [continued-fraction thresholds](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). This is a weighted inverse-word growth estimate, not an unrestricted positive Collatz theorem.
