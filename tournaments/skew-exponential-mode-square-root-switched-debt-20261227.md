# Simultaneously large switched debt and exponentially small skew mode

For a skew conference tournament C of even order q (available at powers of two by the recursive skew doubling), C^T C=(q-1)I. First switch C so that ||C1||_1 <= 0.9 q sqrt(q-1) for all sufficiently large q. This is possible: for independent signs a, ||diag(a) C a||_1 has expectation q E|sum_{i=1}^{q-1} eps_i|. For odd q-1=2k+1 the expectation equals (2k+1) binom(2k,k)/4^k; the ratio to sqrt(q-1) tends to sqrt(2/pi)<0.9 by Stirling. Fix such a switched C.

Join C and any even ill-conditioned tournament skew S by all forward arcs, i.e.
M=[[C,11^T],[-11^T,S]].
For arbitrary sign switch d=(a,b), before multiplication by diagonal signs the old C-block debts are Ca+t1 with t=sum b. Project orthogonally to 1-perp. For every sign a,
||P Ca||²=q(q-1)-|1^T Ca|²/q
>=q(q-1)-||C1||_1²/q
>=0.19 q(q-1).
Thus ||Ca+t1||_infinity >=sqrt(0.19(q-1)), simultaneously for every a,b and every t. This prevents the outside board from canceling the switched debt.

If S has least singular value sigma, its smallest real singular space is at least two-dimensional by skew symmetry. Choose a unit x perpendicular to ones within that space. Then M(0,x)=(0,Sx), so sigma_min(M)<=sigma. Every even tournament skew is invertible (the Pfaffian is a signed sum of an odd number of ±1 products), so no zero ambiguity. Taking S of comparable order from the [signed triangular guard family](https://github.com/eliottcassidy2000/each-problem/commit/e8b50988f537d4567245061b30c7553da1ac0265) BEFORE its regular apex, or a balanced unimodular amplifier, gives sigma_min(M)<=e^(-c N) and every switch requires Omega(sqrt N) repeated-debt guards, N=q+|S|. For the signed triangular input this follows directly from its explicit K inverse. Powers of two q and q-sized S provide an infinite family.

This answers the simultaneous-obstruction question for the repeated-debt two-site regularization mechanism; it is not a lower bound for every possible regularization construction. It also does not prove a superexponential input family.

Archive lenses: [Cayley reflection](https://github.com/eliottcassidy2000/math/commit/6ca7e9471dcdc1373620fd8c68ef0ab81ebcb539), [self-dual skew tower](https://github.com/eliottcassidy2000/math/commit/369f18ab81c70a03660130593c6c432d2a08562e), and [one-apex audit](https://github.com/eliottcassidy2000/math/commit/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac) separate the physical debt from the near-null observer. The key refinement is to center the conference-bank test before gluing, so a rank-one cross contact cannot erase the debt.
