# S164: exact modular memory width of the nonuniform-head operator

Chronological transfer 535/5415, index 5181, S164; frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. The [archived head operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/nonuniform_operator/NOTE.md) adds two directed-triangle heads and a final apex G to a nonempty tail Z, retaining Z literally and making the result strong. Its exact profile update is

    (LF)(r)=r[B(r)F(r+1)+A(r)F(r)-E(r)F(r-1)],
    B(r)=(r²+r+1)(2r+1)(r²+r+3),
    A(r)=r⁶+2r⁴−2r²−2, E(r)=−B(−r).

Here F counts ordered path covers with empty slots, H=F(1). The source proved infinite linear rank over characteristic zero on all transitive tails and all repetitions. We give the exact finite-field replacement, a prime-power upper window with sharp formal support, and its asymptotic.

## 1. The exact prime observer

For odd prime p define

    d_p=min{r>=1: p | r B(r)}.

Always d_p<=(p−1)/2 by the linear factor. For every nonempty tail Z, all counts H(G^k(Z)) modulo p are determined by F_Z(1),...,F_Z(d_p) and the same d_p-by-d_p tridiagonal update (0 at the missing left slot, with no outgoing dependency on d_p+1). Both the dimensions and evaluations are physical path-cover reads. The exact minimum dimension of any linear observer over F_p working for all transitive tails and all repetitions is d_p.

Proof: F_Z(0)=0 and L preserves that vanishing. The upper shift coefficient at d_p is zero mod p, so the displayed bank is closed. In row e_1^T L^k no position beyond k+1 can appear; for k<d_p its coefficient on position k+1 is

    c_k=prod_{j=1}^k j B(j),

nonzero mod p. The first d_p rows are therefore triangular and independent on the first d_p evaluations. For transitive Z=T_n these evaluations are r^n; the matrix r^n with 1<=r,n<=d_p is a Vandermonde multiplied by invertible nonzero column/row factors. Thus those actual tails span the entire d_p-coordinate vector space. The H-output table of the first d_p repetitions on the first d_p tails has rank exactly d_p, so no smaller linear state realizes it. Sufficiency holds on all nonempty tails, not merely transitive ones. This is a linear-observer result, not an impossibility theorem about nonlinear encoders.

In terms of roots, d_p is the first positive residue among -1/2 and the roots of r²+r+1 or r²+r+3. Their discriminants are -3 and -11. If both are nonsquares, d_p=(p−1)/2. Conversely, for p>=5 a quadratic root first occurs at r>= (sqrt(4p−11)−1)/2; the linear root also meets this lower bound. In particular the memory cannot remain bounded as p increases. At p=3, d=1 gives H(G(Z))=-H(Z) mod3. At p=5, d=1 similarly reads H alone. At p=11, d=5, where the linear factor and the double root of r²+r+3 coincide.

## 2. Prime powers: first blocked path product, not first blocked edge

For a>=1 put

    V(N)=sum_{j=1}^N v_p(j B(j)),
    d_{p,a}=min{N>=1: V(N)>=a}.

Then H(G^k(Z)) mod p^a needs only the first d_{p,a} evaluations and the truncated update, for ALL k. Since the linear factor reaches p^a at r=(p^a−1)/2, d_{p,a} is at most that value. Unlike the field case, a single upper-shift coefficient need not vanish; truncating at the first one divisible by p would be wrong.

Proof: use the finite evaluation table mod p^a, with F(0)=0 and zero row at 0. Each term of the row expansion of L^k corresponds to a walk in the line of evaluation addresses starting at 1, moving up/down/staying. To reach d+1 it has traversed every forward edge j->j+1 for j=1..d at least once. The weight has valuation at least V(d)>=a. Likewise every walk which ever leaves the window has zero weight, including ones returning to it. Hence deleting the outside addresses and their edges cannot affect any H-output. The shortest path to d has product c_(d−1) with valuation <a, so coordinate d really appears in the formal row bank. This is exact support for a general evaluation vector, not a claim that the values on actual tournament profiles are independent over the nonfield Z/p^a; the latter may have extra Smith compression.

For p not in {2,3,11}, all roots of Q(r)=r B(r) mod p are simple and distinct. Let m_p=2+2*1[(-3/p)=1]+2*1[(-11/p)=1]. At each power p^j precisely m_p Hensel classes give p^j|Q(r). Counting r<=N in those classes gives m_p N/p^j+O_p(1). Since Q has degree 6, only O_p(log N) powers contribute for r<=N. Therefore

    V(N)=m_p N/(p−1)+O_p(log(N+1)),
    d_{p,a}=(p−1)a/m_p+O_p(log(a+1))  (a→infinity, fixed p).

The error bound uses the actual integral forward coefficients, not just the number of distinct prime roots. The ramified primes 3 and 11 are excluded from this asymptotic statement, but the exact prefix-valuation formula applies to them too.

## Controls

Independent row-walk replays for all 24 odd primes 3..97: 385 step checks of support and triangular leading coefficient. For p=3,5,7,11,13,17,19 and a=1,2,3: another 333 checks up to 2d+3 steps. The widths by prime are

    p   d(p,1),d(p,2),d(p,3)
    3   1,1,2
    5   1,2,3
    7   2,3,4
    11  5,5,11
    13  3,6,9
    17  8,17,25
    19  7,9,11

The proofs above, not the replays, give unbounded depth and precision.

Three archive lenses: [nonuniform head operator and infinite rational rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/nonuniform_operator/NOTE.md), [canonical return language and mod-7 reachability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/CANONICAL_RETURNS.md), [rooted guard slack](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/complementary_guard/UNIVERSAL_GUARD_LIFT.md). The peer's [Eulerian congruence ideal](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b) preserves actual coefficients before evaluating roots of unity. Here the named coefficient product, not merely a root count, is the clock. Neither the finite linear decoder nor the inaccessible higher evaluations gives actual arbitrary target heights or a complete Chan–Pak proof.
