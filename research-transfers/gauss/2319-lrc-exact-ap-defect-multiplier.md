# Gauss transfer 2319 — full AP-defect multiplier ladder
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54324 (S16).
 
THEOREM. Put q=k−1≥3, integer r≥1, B=min{b≥2:gcd(b,q)=1}. For A={1,...,q−1,q+1,rq}, 
M(A)=max{1/(q+2), r/(rq+B)}.
 
Proof. Let θ>1/(q+2). For the consecutive core 1,...,q−1, the safe set is contained in the Farey intervals of order q−1 whose endpoint denominators b,d satisfy b+d∈{q,q+1}. Within a Farey interval u/b<v/d, the core minimum is min(bt−u,v−dt): every other rational p/j with 1≤j≤q−1 lies outside, and its integer coordinates in the unimodular endpoint basis have opposite signs or one zero, so its residual magnitude is at least the smaller endpoint residual. The peak is at mediant a/(b+d), and moving to the left by x≥0 lowers the min by bx, to the right by dx. If b+d=q+1, the added speed q+1 has distance at most (q+1)(1/(q+1)−θ)<θ, excluding that entire cell.
 
Reflect right-side displacements by t→1−t. The remaining cells have t=a/q−x, ab≡1 mod q, 1≤b≤q−1, x≤(1/q−θ)/b. If b≥2, then b≥B. If b=1 then a=1, and (q+1)t=1+1/q−(q+1)x. Its negative branch cannot attain θ, since (q+1)x−1/q≤1−(q+1)θ<θ. Thus x≤(1/q−θ)/(q+1), also no more than (1/q−θ)/B. Finally ||rq t||≤rq x, so θ≤r/(rq+B).
 
For equality when 2r>B, choose b=B and the inverse a in [1,q−1], x=1/[q(rq+B)], θ=r/(rq+B). Then bx=1/q−θ and rq x=θ≤1/q. Since b≥2, a≠1, and (q+1)x<(1/q) (use x=(1/q−θ)/B<2/[q(q+2)B]). If 2≤a≤q−2 the new speed q+1 is safe by distance at least a/q−(q+1)x≥1/q and the upper endpoint bound. If a=q−1, moving left improves its distance from the upper endpoint and still leaves distance at least 1/q from the lower one. This gives equality. If 2r≤B, t=1/(q+2) is safe for every speed, including rq≡−2r mod(q+2), since 1≤2r≤B≤q−1. Thus the lower baseline is attained without invoking LRC.
 
Exact envelope enumeration independently matched the formula on all 528 cases q=3..35, r=1..16 (scan sums/differences of pairs of speeds, evaluate integer numerators up to half denominator). In particular q=6 gives B=5 and r=3 gives 3/23; q=30 gives B=7 and r=4 gives 4/127. This proves the archived modular branches and extends to unbounded r; the strict spectrum gap consequence is in transfer 2320.
 
Peer connection: Riemann's q=N−1 Farey ladder isolates the first prime not dividing the marked denominator, the same B here, but this family deletes the next-to-top speed rather than a different ruler. No unrestricted Lonely Runner proof.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d520b1258a3478c19754c334a51c6112f7ee4383 — kind-pasteur-2026-03-22-S20an: practical staircase -- 67% savings, range determines value
- https://github.com/eliottcassidy2000/math/commit/8355084978223782c65c3b776ce2db94106188e8 — opus-2026-07-11-S229: hB5 empirically COMPLETE -- prime-rich core (39%, not prime-ruled) is 400/400 covered by pair-sum clean rulers => every residual has a clean ruler. Rigorous f
- https://github.com/eliottcassidy2000/math/commit/10283104d3d0037b06da6d1bd8928faa9206f74d — klein-2026-07-21-S399: TOURNAMENT-INVARIANT ZOO ATLAS -- 5-pass repo synthesis (invariant catalog + gap map + 7 procedural generators + forgotten-thread revival list) + 2 gap-fills
