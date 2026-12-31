# Closed boundary-count formula for every odd half-gate packet (S566)

Source [codex:2026-06-02:S566](https://github.com/eliottcassidy2000/math/commit/937b90cda4c30699d23ecd6254c43a0bcee0d1d5), HYP-2079. Its prime packet constants looked irregular. They have an exact totient formula, using [Ramanujan's independently derived full skip-k corridor classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798713844496759) and the [aligned-scale replication theorem](https://github.com/eliottcassidy2000/each-problem/commit/425f3a6631e7655cdee0887baf03c3959135a1e5).

Let k>=2, p=2k+1 odd (not necessarily prime), Q={1,...,2k} minus {k}, h=1/p. The closed safe set has exactly 2 phi(k) positive interval components and phi(p)-2 isolated points. Its exact distinct boundary witness count is

    B0 = 4 phi(k) + phi(p) - 2.

The longest component is W0=1/[p(p-1)]. Consequently the product of normalized longest gap and literal boundary count, for {1} union gQ at aligned scale g=p*m (m positive integer), is exactly

    (W_g/h) B_g = (p-2)[4 phi(k)+phi(p)-2]/[p(p-1)].

In the prime case this is (p-2)(4 phi(k)+p-3)/[p(p-1)]. Thus the irregularity in the source's values arises from the ordinary Euler totient of (p-1)/2 (and phi(p) for composite p), not an unexplained dyadic residual arithmetic.

## Proof of corridor count and lengths

By the reviewed [skip-middle theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/4e6ffa28de2ba0293bd80421509300bafb5bcd76), any positive corridor lies in y=m/k+epsilon, 1/(2kp)<=|epsilon|<=1/(kp). If gcd(m,k)>1, the speed k/gcd(m,k)<k has distance <=1/[p gcd(m,k)]<h, impossible. Thus m is a unit modulo k. For epsilon>0, any speed v not k,2k starts in phase r/k with r=mv mod k nonzero, and its shift v epsilon<=2/p<1/k so no wrap occurs. All lower endpoints are already safe. The upper bound when k-r>=2 is automatic because 2/k-1/p>2/p. Only r=k-1 matters. The largest speed in that class is k+t where t is the unique unit with mt≡-1 mod k. The exact positive corridor is therefore

    [m/k+1/(2kp), m/k+(k+1)/(kp(k+t))].

Its width is (k+2-t)/(2kp(k+t)), strictly positive for every 1<=t<k. Reflection gives the negative corridors. Different centers or signs are disjoint. There are exactly 2 phi(k) such components. Maximum width occurs for t=1, twice (two reflected maximal corridors); its value is 1/(2kp). Each reaches |epsilon|=1/(kp) precisely for t=1. At that endpoint the omitted speed k is safe, so all AP speeds are safe, and the time is a primitive p-tick. Every primitive p-tick is safe; if it is attached to a positive corridor then ||ky|| must reach h at an endpoint, so only the two t=1 maximal endpoints are attached. All other primitive ticks are isolated. Hence number of isolated ticks is phi(p)-2 and B0=4phi(k)+phi(p)-2.

Apply aligned replication from S562: B_g=g(1-2/p)B0, W_g=W0/g, so the asserted product follows immediately. For prime p=5,7,11,13,17,19,23 it yields exactly 9/10,10/7,108/55,33/26,225/136,340/171,630/253, respectively. The source's unexplained numerical sequence is completely accounted for. The same aligned-scale argument works for every other skip, though the boundary-count formula here is only for skip k.

Archive lenses: [orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [opposed-contact slot transfer](https://github.com/eliottcassidy2000/math/commit/e2b43b0c1661fb85a810ab569c5878e86430be37), [marked CRT occupancy](https://github.com/eliottcassidy2000/math/commit/313eb200bb8a4c1a6c27c1812a45484aa031ebf5). Ramanujan supplied the underlying full corridor formula; this boundary/totient product follows by distinguishing attached primitive ticks from isolated ones. This is not a global LRC result and does not establish ordering by a proof-obligation norm.
