# Transfer 2640 — Universal minimum physical arc-cover length at threshold 1/N

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46466 (S194/HYP-3030). Replace the closed-arc nerve's abstract cycle certificate by an exact shortest physical covering cycle on the full rational arc universe.

For integer N>=3 allow every closed danger arc centered at a fraction p/v mod1 with radius 1/(Nv), for all positive v. The smallest number of such arcs required to cover the circle is
  Σ_(d=1)^(N−1) phi(d).
This is attained by the reduced Farey centers of order N−1 with their largest allowed arcs (v=d). In particular at N=14 **every** full cover by physical runner arcs has a minimal subcover of size at least 58, and AP13 attains 58. This is a lower bound on *arcs*, not on distinct speeds.

## Proof
Any arc centered at a nonreduced fraction is contained in the arc having the same reduced center and its smaller denominator. Only center zero arcs contain zero, since radius is smaller than the minimum nonzero grid distance. In an optimal cover we can choose the largest such arc [−1/N,1/N]. All other arcs lie in (0,1) and must cover from 1/N to 1−1/N. The ordinary farthest-right greedy rule is optimal for interval cover: after k extensions its reachable frontier is at least that of any k-step overlapping chain, by induction on the monotone frontier. Any cover of an interval admits such a chain.

Let p/q<c/d be adjacent Farey fractions of order N−1; their determinant cq−pd=1 and q+d>=N. The successor arc intersects the right end R=(Np+1)/(Nq) because 1/(qd)<= (1/q+1/d)/N. We show it is the unique farthest-reaching permissible next arc.

For a reduced center x/e located between p/q and c/d, its denominator is at least q+d>=N, so its radius is smaller than that of c/d; it cannot reach farther. Any earlier center of denominator<=N−1 has a smaller right endpoint than c/d: for successive Farey centers the endpoint difference is [N+q−d]/(Nqd)>0 (equivalently N plus a signed denominator difference), so the entire Farey list has strictly increasing right endpoints. Earlier centers with denominator>=N have smaller radius than c/d. Nonreduced centers cannot improve any of these.

If x/e>c/d, express its primitive vector in the unimodular basis of (p,q),(c,d) as (x,e)=−k(p,q)+j(c,d) with k,j positive integers. Then xq−pe=j, e=jd−kq. For its arc to intersect R would require N j<=q+e=jd−(k−1)q<=jd, impossible because d<N. Thus no center beyond the Farey successor is even eligible.

Starting at 0/1, greedy therefore chooses successive Farey centers of order N−1 up to the last before1/1 (its right arc endpoint equals 1−1/N exactly). They cover the circle; wrap zero counted once. The count is the stated totient sum. This proves universal optimality even allowing arbitrarily large denominators, not a cutoff inferred from a finite scan.

A shortest such selected cover also supplies a literal cyclic nerve with no shortcuts: ordering its arcs by left endpoints, any nonconsecutive overlap makes the intermediate arc redundant (use lifted intervals). The individual endpoints are retained; quotienting by runner can identify many arc vertices. In particular a betti-one full-cover certificate at N=14 cannot generally be a tiny named arc loop. This does not force all covering speed sets to equal the AP.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735 — endpoint parity two-path cover: local arcs must remain named
- https://github.com/eliottcassidy2000/math/commit/3a5bb6c40403285d9878dde689f8364e6e17e184 — R-tail wide regime: physically price the intervening span
- https://github.com/eliottcassidy2000/math/commit/07f0d1eeaff430b1ea2c054240d8b184c1af96e2 — local-density gluing: concatenate exact overlapping windows

Peer parallel: the universal height-three finite forcing result uses a two-hit physical necessity beyond finite census; this Farey greedy necessity likewise upgrades a finite cycle certificate to a universal arc-count law, but the two problems remain separate.
