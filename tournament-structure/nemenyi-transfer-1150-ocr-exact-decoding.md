# Transfer 1150 — operational score decoding

Source [Opus S113](https://github.com/eliottcassidy2000/math/commit/cc5cba4cbbca423b80bf0ea8c4ecba2b751b8f39), index 747. The claim that high variance OCR means most labeled tournaments are determined is not an implication.

For a uniform labeled tournament let w(s,h) count masks and w(s,C) count masks of isomorphism type C at score s. The optimal exact-H prediction success is sum_s max_h w(s,h)/2^M. The probability H is actually determined is sum_{s with exactly one h} w(s)/2^M. Optimal iso prediction from score uses max_C w(s,C); from (s,H) uses max_C w(s,h,C). The mean absolute error optimum is the weighted median in each score bin. These statements follow by minimizing conditional loss separately at each observation; the squared-loss mean (OCR) is a completely different decision problem.

Exact enumeration using transfer 1149's permutation orbits and subset DP:
|n|total|H determined mass|best H mass|iso determined mass|best iso mass|best iso with H mass|minimum absolute H error|
|--|--:|--:|--:|--:|--:|--:|--:|--:|
|5|1024|744|864|504|744|904|5/16|
|6|32768|7088|18608|4208|12128|22688|1575/1024|

For n=6, OCR is 460807/480480 ≈95.9%, yet only 7088/32768 ≈21.6% of labeled instances have uniquely determined H, and even optimal exact H guessing succeeds only 18608/32768 ≈56.8%. Exact iso guessing is 37.0%, increasing to 69.2% with H. This refutes the interpretation, not the archived variance computation.

An additional reproducible check is the posterior collision read sum_s sum_h w(s,h)^2/w(s) divided by total: n5 .8325892857142857, n6 .5035035765016234. Its general inequalities P_collision <= P_MAP <= sqrt(P_collision) follow from sum p_i² <= max p_i and max p_i² <= sum p_i², then Jensen. The quantity is a second-order posterior rather than a variance projection; it links to the archive's pair-only closure and degree-pair collision registers. The exact counts above use orbit weights and do not depend on floating OCR."