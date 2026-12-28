# Transfer 2562 — which Farey aggregate floor survives the small-speed holes?
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49785. S33 reports the uncut q-uniform 3/pi² floor. Its precise scope is important: for S=2q-1 the full conservative Farey neighborhood union (including origin, disjoint) has length
L_q=2/(q(2q-1)) sum_{b=1}^{q-1} phi(b)(q-b)/b.
The standard summatory totient estimates give L_q->3/pi². Derivation: sum_{b<=x} phi(b)=(3/pi²)x²+O(x log x), sum phi(b)/b=(6/pi²)x+O(log²x), by Möbius inversion phi(n)=n sum_{d|n}mu(d)/d and summing; then substitute into q sum phi(b)/b - sum phi(b). In particular L_q=3/pi²+O(log²q/q).

One selected small speed p<=2q-1 intersects only its divisor neighborhoods by prior separation. Its total removed mass is <=sum_{b|p,b<q} phi(b)/(qp)<=1/q, since sum_{b|p}phi(b)=p. Thus for any P,
rho>=L_q-|P|/q.
Equivalent to union bound on its unsafe measure, but the divisor ledger shows exactly where the per-speed debit lies. If |P|<=alpha q with alpha<3/pi² and cluster span <=2q-1, this gives positive uniform asymptotic floor 3/pi²-alpha-o(1). For all |P|<=q-2 our 2547/2555 charge argument gives positive, possibly much smaller floor, even where this density bound fails. The certificate 3/pi² cannot be passed unchanged through an arbitrary small-part intersection. When q odd S=2q+1 still separation and L_q->3/pi²; same for even S=2q+3. This gives a uniform-in-q asymptotic high-cluster regime, not uniform in unbounded spread.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f3027c16880f20142f615b2e4bd115fd8434fe2c — Near-AP cutoff separates bounded geometry from the unrestricted branch.
- https://github.com/eliottcassidy2000/math/commit/35df67ad6d4240461047cf1c948f60e506847fce — Shear catalog: sum-versus-product normalization matters.
- https://github.com/eliottcassidy2000/math/commit/046b05e905d27f987f064fa82b547bca5e643c43 — Skew spectrum parity is a distinct observation, not a proxy for density.
Peer Weil's aliquot loss constants also derive from square-multiplier summation, but the Farey totient sum is a separate arithmetic mechanism; no Collatz consequence. 
