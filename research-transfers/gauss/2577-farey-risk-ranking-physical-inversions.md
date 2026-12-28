# Transfer 2577 — Binding denominator is not a risk order outside a fixed excess rail
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48215 (S130 mutated Farey operators). Status: algebraic theorem and four physical exact examples. The archive's ranking agreement is a finite-bank phenomenon, not a global inference.

For reduced M=p/q, threshold 1/Q, e=Qp−q, the exact excess comparison is e1 q2 versus e2 q1. At fixed positive e, admissible pairs are (p,Qp−e), gcd(p,e)=1, p>e/Q; every payload q,p+q,pq,p^q,q^p increases with p (for p,q≥1). The primitive rail omits precisely the p not coprime to e. Thus e is fixed and larger q really does mean smaller gap. Across different e rails this need not hold. Moreover for q1<q2, the sum ranking reverses precisely when e1−e2>(Q+1)(q2−q1), by multiplying p_i+q_i by Q. A tie is equality. No nonlinear payload can be presumed to preserve the exact risk.

Physical examples, thirteen positive speeds, exact tent envelope:
P=[15,16,25,26,27,28,34,36,38,39,40,42,46], M=15/61 at t=1/61, e=149, sum=76.
R=[2,6,9,11,13,14,15,19,31,33,40,44,45], M=10/63 at t=26/63, e=77, sum=73.
Here q increases 61→63 but sum decreases 76→73; exact inequality 72>30 in the algebraic criterion. A second pair
A=[1,6,7,16,19,23,27,31,35,38,41,44,48], M=4/25 at t=9/25, e=31,
B=[8,10,11,20,22,24,29,31,34,41,42,45,47], M=18/83 at t=36/83, e=169.
Despite 25<83, 4/25<18/83, so moving to the larger denominator moves AWAY from the threshold. This is opposite the fixed-excess rail. P,R exhibit the sum-vs-q ranking failure independently.

Exact replay: collect D={2a:a∈S}∪{a+b:a<b in S}, for d∈D scan k=0,...,floor(d/2) and compute z=min_a min(ak mod d,d−ak mod d); maximize z/d by cross multiplication. The four candidate counts are 1519,1470,1637,1811. Completeness: reflection restricts t to [0,1/2]; an interior maximum below 1/2 requires two opposite slope tents, whose equality implies (a+b)t∈Z, and a one-tent peak at 1/2 is included by 2a. Endpoints included as well. Thus no floating-point reliance.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/473772a8ad5dfc711d52dc67e9a187a112ac17e7 — Kernel-pure covering equivalence: the original inequalities, not the archive ranking, determine a valid certificate.
- https://github.com/eliottcassidy2000/math/commit/7e454cb9ec97737e55a3154feb2e6e4b8803b4a9 — U-spectrum versus flip-rank excess: scalar ranking is not injective on the physical object.
- https://github.com/eliottcassidy2000/math/commit/018c1caa9394e6a68bcda58fb8a07b976fc48627 — Good-cut bucket coordinate: a ranking should be used within the stratum where its monotonicity is established.
