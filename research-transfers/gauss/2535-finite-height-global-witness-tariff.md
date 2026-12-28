# Transfer 2535 — finite-height bridge for the corrected global witness

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50762. S83 closed the concrete Mreach compactness handoff; its analytic witness implication remained open. This note gives an explicit sufficient finite-height inequality for the common-tail family, using the robust event in transfer 2534. It is not the unrestricted Part A implication.

Take speeds S=P union {W-e:e in E}, all W-e>0, with 0 in E, W a positive integer. Put B=max E, A=max(P union {0}), h=1/q, rho=mu(G intersect {g>2h}) as in 2534. Assume W>B and q>=3. Then
rho > (sum_{p in P} p + 2DB)/W
is sufficient for M(S)>h.

Proof. For each small p discard the part of G where ||px||<=h+p/(2W); cost at most p/W (if upper cutoff exceeds 1/2 the same upper bound is valid). Discard phase x with 2h<g(x)<=2h+B/W. This costs at most 2DB/W by the distinct oriented-difference argument, even if the upper limit exceeds 1 (if E is singleton, g=1 and B=0). Positive mass remains. Choose such x and the midpoint y of a largest gap, so all ||y-ex||>=g(x)/2>h+B/(2W). Choose t with Wt=y mod 1 nearest x, |t-x|<=1/(2W). For every e, ||(W-e)t||=||y-et||>=||y-ex||-e/(2W)>h. For every p, ||pt||>=||px||-p/(2W)>h. The triangle inequality is on the circle. This is a finite, explicit lift. If P empty and E singleton the isolated case is immediate. The target M is periodic, so no need to restrict the chosen t to the same [0,1] representative.

In particular a uniform rho>=r>0 for offsets with bounded B gives a finite threshold W>(sum p+2DB)/r. If E is a progression, D=k-1, so the sufficient height is linear in spread for fixed k and r. More generally if B grows with W, the ratio comes into the certificate and cannot be removed by compactness alone. The formula is conservative; it pays all distinct gap differences whether or not they are ever largest. A sharper per-cell tariff should use only active extremal pairs. Exact rational endpoint integration gives rho for a fixed shape: split at e*x integer, (e-e')x integer, (e-e')x integer+2h and p*x integer±h, then test one interior point of each interval. All gaps / safety comparisons constant between these cuts. This is a constructive recipe for the positive-mass side, not a uniform certificate over shapes.

## Archive connections
- https://github.com/eliottcassidy2000/math/commit/6894312811c6e51f293a281011fb641b2981d102 — The exact bounded-window kernel needs a physical finite certificate.
- https://github.com/eliottcassidy2000/math/commit/068bf08293b711b7726276500849b5f5300158f3 — Gap debt product keeps the actual cost of moving from a relaxed read to a physical lift.
- https://github.com/eliottcassidy2000/math/commit/2a70cf94be39b16c2a8253b73da4f81408ddd345 — Six-top ceiling is a reminder that a finite witness tariff cannot be claimed uniform when spread grows.
Peer Littlewood's Tribonacci/full-tiling mismatch shows a compressed scalar may agree while actual contacts differ. Here positive relaxed density is not silently identified with a finite native witness; the lost width is explicitly paid.
