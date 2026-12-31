# Drop-last one-slot repairs at n=14 and n=18: exact infinite-height product minima

Actual [codex S455 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59314-L59324) and [script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n14_n18_alternating_noise_s455.py). It compares the smallest *gap* in a finite add-one scan, not the product. For V={1,...,n−2,v}, v≥n, let g=longest good component length, D=distinct unprotected endpoints, P=n g D. Then:
- n=14: min P=5/13, uniquely v=26, debt 10.
- n=18: min P=5/17, uniquely v=34, debt 10.
If insist n|v, the minima are instead 6617/8085 and 286654/405405 respectively, attained exactly at multiples of 388080 and 12972960 respectively. These are true all-height results, not extension of the source's finite scan. Both families have positive gaps at every height; the lower bound for their product does not generalize to arbitrary speed sets.

## Base interval ledger
Let F be the good set of 1..n−2 at fixed threshold 1/n. Exact open-forbidden merging on common denominator L=n·lcm(1,...,n−2), keeping touches, gives:
n | L | positive components | isolated | distinct endpoints | longest g₀ | μ magnitude
14 | 388080 | 12 | 4 | 28 | 1/168 | 6617/194040
18 | 12972960 | 16 | 4 | 36 | 1/288 | 143327/6486480
(The displayed μ values are exact; the base endpoint-denominator lcm is L in both cases.)

Clip each base component [a,b] in physical time by the v-gate good set; scaled time is intersection [va,vb] with intervals [j+1/n,j+1−1/n]. Exact accounting of debt has two disjoint parts:
(i) base endpoints whose phase lies in [1/n,1−1/n],
(ii) gate endpoints j+1/n,j+1−1/n lying *strictly inside* a positive scaled base component.
This handles boundary coincidences at arbitrary v without double counting. For x=va,y=vb and either cut h=1/n or 1−1/n, the count in (x,y) is max(0,ceil(y−h)−floor(x−h)−1). The max clipped length is obtained by checking indices floor(x), floor(x)+1 and floor(y); if a complete intermediate interval exists it has the same length as the next interval. Divide this length by v.

For vg₀≥2 there is a complete gate good interval and hence ng=(n−2)/v. Each progression of gate boundary points has at least v(b−a)−1 points in the strict interior, even if endpoints coincide with cuts, so D≥2vμ−2C where C=#positive base components. Therefore P≥2(n−2)μ−2(n−2)C/v, uniformly in all residues and height.

At n=14 and v≥1024 this bound exceeds 5/13. At n=18 and v≥2048 it exceeds 5/17. Literal integer clipping (scale coordinates v a_num, v b_num over L and cut L/n) in the intervening 1,010 and 2,030 cases gives the exact stated unique minima. Their normalized gap is 1/26 and 1/34 respectively, debt 10. This is a different optimization from the source's gap minima.

If n|v, every base endpoint's phase denominator is ≤n−2, so it is either zero or strictly inside the gate-good window. The count identity from the [16-runner shallow gate theorem](https://github.com/eliottcassidy2000/each-problem/commit/360a65c441a4ee5f91eef17d727228eaf5c024ec) applies: positive base interval contributes exactly ceil(vb)−floor(va) positive good components, and D≥2vμ, with equality iff all scaled base endpoints are integral, including isolated ones. For vg₀≥2 this gives P≥2(n−2)μ, attained iff L|v. For shorter multiples, the exact finite ledger yields minima 12/11 and 16/15 respectively, both strictly larger. Thus the forced-gate optimum differs from unrestricted one-slot replacement, precisely because the nonmultiple gate can clip actual boundary components.

This extends the source's finite bridge-fiber comparison while not asserting that gap×debt has a positive lower bound on all primitive runner sets. In particular gap alone tends to zero as v grows, whereas the debt grows linearly. The family's marked interval ledger is what controls the product.

Archive lenses: [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [spread AP finitization](https://github.com/eliottcassidy2000/math/blob/6c0586d1a59a06021f6de69aad369024165a8848/07-reflections/the-spread-ap-residual-finitized-exactly-kps-S69.md), [weak reset charge](https://github.com/eliottcassidy2000/math/blob/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a/agents/broadcast/MSG-3162-from-opus-2026-10-05-opus-2026-10-05-s8-excess-rat.md). Compare the peer's interval cover repair cost: the actual boundary count matters even when the coarse occupancy count agrees.
