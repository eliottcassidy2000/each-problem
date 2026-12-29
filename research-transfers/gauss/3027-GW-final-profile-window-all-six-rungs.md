# All 6k+2 rungs: exact final-profile window for AP versus GW

Source [Klein S88](https://github.com/eliottcassidy2000/math/commit/da04e8573448e354cf6a8a24e365a403f52178a7), with S89 correction from 1/15 to 2/29 at n14. Let n=6k+2≥8, v=n−2, A={1,…,n−1}, B=A\{v}∪{2v}. Write Λ for safe measure at radius r. Then

Λ_A(r)=Λ_B(r) on [2/(2n+1),1/n].
If 5∤v this is the exact final equality-window onset: immediately below 2/(2n+1), Λ_B>Λ_A.
If 5|v the equality persists at least to 1/(n+1).

Proof. In the range [1/(n+1),1/n] every positive AP safe interval is a Farey gap with q+s=n. Its mediant is p/n with p coprime n; its endpoints differ from p/n by at most (1/n−r)/q or /s on the respective sides. At center 2vt≡−4p/n; distance to integer is d/n where d≥2 (n even and n≥8). If d=2 neither neighbor denominator is 1 or2: a denominator1 forces p≡±1 and d=4, denominator2 would contradict coprimality with even n. Thus if d=2 clearance everywhere in that AP interval is ≥2/n−2v/[3n(n+1)]>1/n≥r. If d≥4, even using denominator1 the analogous lower bound is ≥4/n−2v/[n(n+1)]>1/n. Hence there is no AP-safe region lost to the doubled speed in this band.

All possible gains occur near removed danger centers a/v. If a/v is not reduced, its zero is also a core zero at denominator d<v and the core radius r/d covers the old dangerous interval, so no gain. For a reduced a/v, take its neighbors a'/q in F_{v+1}. A side can be newly safe only when δ=|t−a/v|≥r/(2v) but core clearance at the neighbor forces δ≤(1/v−r)/q, provided t is between the two neighboring centers. This proviso holds: the old danger radius r/v cannot extend past a neighbor since neighbor distance1/(vq)>r/v for q≤n−1. Thus a gain requires r≤2/(2v+q). Each neighbor denominator q is coprime v; denominators1 are replaced by v+1 in F_{v+1} (the only fractions adjacent to 0 or1 are 1/(v+1),v/(v+1)). Hence q≥5 because 6|v. This rules out positive measure gains at r≥2/(2v+5)=2/(2n+1). If 5|v, q≥7, so gains also impossible at r≥1/(n+1).

If 5∤v there is a reduced a/v with one Farey neighbor denominator5 (choose numerator by unimodularity). Its other neighbor denominator is v−5, or v−5+v if needed for Farey order; the neighbor gap is exact. Just below the threshold r=2/(2v+5) there is a nonempty open interval δ between r/(2v) and (1/v−r)/5, still inside the old tooth δ<r/v. All core fractions further on either side are harmless because the union of danger arcs for the core is bounded by the nearest Farey neighbors in this gap: to see this explicitly, all fractions with lower denominator on that side lie outside the neighbor and their radius r/d can overtake only if r≥|a'/q−b/d|/(1/d−1/q)≥1/(q−d)>r (since q,d≤n−1 and r≤1/n); the same argument on the other side. The opposite neighbor's tooth also leaves the local interval since at the threshold 1/v−r>0. The doubled speed is safe there, so the gain is strict. At n14 this gives the corrected 2/29, not 1/15; n32 has 5|30 and the tie extends farther than 2/65. Scoped to these sets, not unrestricted loneliness.

## Stronger exact exchange formula on the whole final Farey band

For 5∤v the only possible new safe pieces on [1/(n+1),1/n] are the two ordered Farey contacts between denominator v and denominator5 (all q≥7 require r≤2/(2v+7)<1/(n+1)). Each has length ((1/v−r)/5−r/(2v))_+. There is no further clipping: δ≤(1/v−r)/5≤3/[5v(n+1)]<r/v, and 2vδ<1−r. The opposite-side core contact is harmless, as proved by the same ordered-endpoint argument. Hence the entire profile difference is
Λ_B(r)−Λ_A(r) = [2−(2n+1)r]_+ / [5(n−2)] if 5∤(n−2), and zero otherwise.
This gives the exact linear opening and confirms the absence of any lost interval on this band. Elementary endpoint-interval evaluation at n=8,14,…,80 agrees (not used as proof).
