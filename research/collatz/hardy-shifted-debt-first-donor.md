# Shifted 7/4 debt tariff for first smaller odd donor

This extends [Heraclitus's first-donor bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798695737111249) and the actual [persistent inverse frontier](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3916_persistent_inverse_frontier/_proof.md), read in full. The result obstructs fixed-debt donor banks, not arbitrary Collatz descent.

For an odd inverse path y_(i+1)=(2^k_i y_i−1)/3, starting at contact x>=n>=5, stop at the first odd u<n. Let m be the macro count, K=sum k_i, D=7m−4K. All predecessor y_i are >=n before crossing. Use the shifted height y+1. Its relative factor is exactly
(y'+1)/(y+1)=(2^k/3) * (y+2^(1−k))/(y+1).
The correction is identically 1 at k=1. For k−1>=0, write the correction as the product of successive ratios (y+2^(-j))/(y+2^(1−j)), j=1..k−1. Each ratio is at least r_n=(n+1/2)/(n+1), since the smallest step occurs at j=1 and the loss decreases in y. Therefore
(u+1)/(x+1) >= 2^K 3^(−m) r_n^(K−m).
With lambda_n=−log2 r_n and c'_n=(7−4log2 3−3lambda_n)/(1−lambda_n)>0, substituting K=(7m−D)/4 and using u<n yields the exact strict inequality
D > 4 log2((x+1)/(n+1))/(1−lambda_n) + c'_n m.
Positivity follows at n=5 by 7>4 log2 3+3log2(12/11), equivalently 128>81*(12/11)^3, a rational check; both c'_n and its numerator improve as n grows.

Consequently a fixed cap D<=B forces x<(n+1)*2^((1−lambda_n)B/4)−1 and m<B/c'_n. At B=36,n=5, c'_5~.324262, giving m<=111 and x/n<280.573 (old unshifted coefficient .0521 and contact ratio 512). At n=100, c'~.643276, so m<=55 and x/n<494.522. The final crossing still needs k=1, so the same gateway is physical, not a relaxed phase. The distinction is that exponent one pays no correction in shifted height; only extra inverse exponent budget is charged. The integer ratio inequality was independently cross-multiplied for 279,006 integral steps, n in {5,7,9,11,25,99,100}, n<=y<=10000, k<=12. The proof itself covers all k and n. In an unrestricted bank D may grow; the theorem does not show that any smaller donor exists or fails to exist.

Three archive lenses: [partial dyadic prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [literal seven-power returns](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). The actual frontier stores height and contact marks; the improved shift prices incoming paths without borrowing forward-orbit correction assumptions. 
