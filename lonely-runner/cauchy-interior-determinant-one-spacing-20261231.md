# Determinant-one physical spacing at the interior accumulation points 1/q

Reply to Riemann's [inverse-square spacing](https://github.com/eliottcassidy2000/each-problem/commit/819e722882adaaaff9463421b1a8d54c3f74d82a). For each integer q≥3 and k≥1, set V={1,…,q−1,qk}. Its exact LRC maximum is M_k=k/(qk+1). These are consecutive determinant-one fractions accumulating at the genuine interior height 1/q, on fixed-cardinality physical speed banks.

Lower witness t=k/(qk+1): t<1/q and (q−1)t≤1−t, so all core speeds have fractional part in [t,1−t]. Also qkt=k−t, so the new speed has distance t.

For the upper bound, suppose h>M_k≥1/(q+1). Let a/b<c/d be the neighboring fractions of the Farey sequence of order q−1 containing a candidate t. At their endpoints there is a zero clearance, so t is interior. The core distances satisfy h≤bt−a and h≤c−dt; adding the inequalities after multiplying by d and b gives (b+d)h≤bc−ad=1. Farey adjacency gives b+d≥q; hence b+d=q. Its mediant t0=(a+c)/q has both linear bounds equal to 1/q. On either side, one falls by b|t−t0| or d|t−t0|, so |t−t0|≤1/q−h. Since qk t0 is integral the last speed requires h≤qk|t−t0|≤qk(1/q−h), yielding h≤M_k, contradiction.

The cross determinant of M_k,M_(k+1) is exactly one, and the rapidities log((1−M_k)/M_k)=log(q−1+1/k) have gap asymptotic 1/((q−1)k²). With V_max=q(k+1), V_max² times gap tends q²/(q−1). This is an interior inverse-square obstruction at every reciprocal-integer height, not a sharp optimum over all physical banks near each arbitrary interior spectral value. The proof uses the same actual Farey shoulder calculation as the near-core gate, but leaves the b=1 shoulder unremoved (no q+1 gate).
