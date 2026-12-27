# Transfer 1779 — Exact Farey tent distribution for the entire arithmetic-progression runner clock

Source: https://github.com/eliottcassidy2000/math/commit/85dc39e0cfc0c46989e13af3186f3dd6e8b130b5 (S523 regular polygon theorem).

For V={1,...,n-1}, put N=n-1. Zero events are exactly the Farey fractions of order N on [0,1]. On adjacent fractions a/q<b/r, determinant bq-ar=1, q+r>N. Then for every t in that interval, the minimum clearance is precisely

h(t)=min(qt-a,b-rt).

Proof: any lower rational p/v<=a/q with 1<=v<=N has (v,p)=A(q,a)+B(r,b) with integers A>=1,B<=0 by unimodularity and order, so vt-p=A(qt-a)-B(b-rt)>=qt-a. The upper analog has A<=0,B>=1, giving p-vt>=b-rt. There is no fraction with allowed denominator strictly between these neighbors; apply to floor(vt)/v and ceil(vt)/v. Both bounds are attained by the corresponding endpoint denominators. Thus no interior boundary-owner switches occur for the AP; only the peak at the mediant t=(a+b)/(q+r), height1/(q+r). This proves exact regular alignment at threshold1/n, and recovers the full marked two-gap profile.

Every ordered coprime q,r<=N with q+r>=n occurs once: solve bq-ar=1 by inverse modulo q with endpoints in [0,1] (q=1 handled directly); determinant one and denominator-sum >N imply consecutive Farey fractions. The full survival mass at threshold lambda>=0 is therefore
M_n(lambda)=sum_{1<=q,r<n,gcd(q,r)=1,q+r>=n} [1-lambda(q+r)]_+/(qr).
The number of strict components is the number of pairs q+r<1/lambda; compact isolated components are exactly q+r=1/lambda, for lambda>0. Each peak height is reciprocal of an integer n through 2n-3; the multiplicity at h=1/k is the count of q in [k-n+1,n-1] coprime to k. At k=n this is phi(n). In particular for 1/(n+1)<=lambda<=1/n the safe mass is exactly
2(1/n-lambda) sum_{1<=q<n,gcd(q,n)=1} 1/q,
because only q+r=n contributes positive width. At the top threshold this measure vanishes but the phi(n) named unit mediants remain. At any lower positive threshold the exact counts distinguish open and compact components.

Replay: n=3..50, all Farey neighbors and pair ledger, six interior rational points per cell compared to literal min over all speeds. {"cells":12678,"tests":76068,"counts":[[14,58,6],[18,96,6],[50,754,20]]}. No mismatch.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/acb7bdb217ec581008dcb5906d95a14be6a13b64 — boxeph-2026-07-16-S58: close-out -- the full-frame census (S53 law corrected: sign is a distribution; universal-cap candidate cross < baseline on all frames; W closed form verified) + HYP-7115
- https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f — codex-2026-06-01-S532: refine independent pair channel state
- https://github.com/eliottcassidy2000/math/commit/dafe741fe051eec479d7151df85b6eeda1ad4c29 — mac-mini-2026-07-13-S81: session log -- tournament chi=2 orbit-rigidity pursued (fugacity polynomial), obstructed by order-forgets-metric, precisely located
This is the physical exact counterpart of S523's regularity heuristic. It also specializes 1777's signed hinge law to *pure positive peak atoms*: the AP has no hidden local owner-switch terms. The marked regular-polygon coordinates are exact here, not a general assertion about non-AP systems.
