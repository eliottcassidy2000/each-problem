# Transfer 1750/5412 — S543: exact marked vineyard crossing count and barcode ambiguity

Actual [S543](https://github.com/eliottcassidy2000/math/commit/88e27d2f81facca6132c49fdaaa8570fe7ef0340) proposes a proof of LRC from anti-correlation, vineyard stability, and left/right observer-gap crossings. The correct directional observer gaps are not global continuous persistence-vines. Nonetheless there is a precise all-order one-crossing-per-zero-cell theorem, with an explicit missing height constraint.

## 1. Exact crossing count on the circle
Let positive integer speeds be v_i, a=min_i v_i, B=max_i v_i. The distinct zero times are the union of grids {j/v_i}. Their count per full period is
    C = Σ_(d divides at least one v_i) phi(d)
      = Σ_(nonempty S subset of speed labels) (-1)^(|S|+1) gcd(v_i:i∈S).
The first identity counts reduced fractions of denominator dividing some speed, including 0 at denominator 1. The second is finite union inclusion-exclusion on cyclic grids.

On a consecutive-zero cell (l,r), no runner crosses zero, so choose floor registers k_i. The right gap from observer to nearest runner is R(t)=min_i(v_i t−k_i); the left one is L(t)=min_i(1+k_i−v_i t). Every affine term in R strictly increases with slope at least a, and every term in L decreases with magnitude at least a. Their continuous one-sided extensions satisfy R(l)=0, L(r)=0, L(l)>0, R(r)>0. Therefore R−L strictly increases and has one and only one zero inside each cell. It is the unique local maximizer of min(R,L). At a collision time the directional functions can jump; only their minimum is globally continuous. Thus counting crossings across sampled discontinuities overcounts true in-cell crossings.

At the crossing let common height H, cell length ell, and zero owners u at left and w at right. Then exact sandwich
    a ell/2 <= H <= (uw/(u+w)) ell.
The lower bound follows because R(t)>=a(t-l), L(t)>=a(r-t), so H is at least the larger of these at the common point. The upper follows R(t)<=u(t-l), L(t)<=w(r-t) and maximizing the minimum of those two affine bounds. Both owners are actual named runners. The exact value may be smaller than the owner upper bound because other runners gate the crossing.

For a uniform t in one cell, the covariance of the directional gaps is strongly negative:
    Cov(R,L) <= -a² ell²/12,
by the independent paired-sample identity Cov(R,L)=E[(R(t)-R(s))(L(t)-L(s))]/2 and opposite monotone slopes of size at least a. This is a true quantitative local anti-correlation, but it supplies no universal crossing-height lower bound above 1/n. Between-cell covariances require separate control.

At the initial n-point AP there are C=sum_(d=1..n−1)phi(d) true crossings, not a count of every sampled sign jump. Example n=4, speeds (1,2,3): C=4; the four genuine crossings are 1/4,2/5,3/5,3/4, and the two interior ones have H=1/5<1/4. The archive's seven sign changes improperly include resets. Strict LRC is exactly max crossing height>1/n, closed LRC exactly >=1/n, because every zero time is unsafe. IVT establishes crossings, not the required height.

## 2. The unpointed H0 barcode loses observer clearance even at two phases of ONE bank
For the geodesic circle metric, union-of-balls H0 death scales are half of the smallest n−1 circular gaps (the final largest gap is not an additional finite death, because the last edge closes the circle). The source's sorted list of all n gaps includes an extra value. One or both named observer-neighbor gaps can be absent from the unmarked barcode.

Explicit primitive bank V={1,2,5}, n=4:
- At t=1/7 the ordered circular points are 0,1/7,2/7,5/7 and gap list (1,1,3,2)/7. Observer's right clearance is 1/7<1/4, so blocked.
- At t=2/7 the points are 0,2/7,3/7,4/7, with gaps (2,1,1,3)/7. Both observer neighbors are at least 2/7>1/4, so strictly lonely.

The full unmarked gap multiset is identical, and H0 finite deaths are 1/14,1/14,1/7 in both cases. Same primitive speed bank, same braid winding register, same unpointed barcode, different status. The named location of the two observer gaps is essential.

Three archive lenses: [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). Peer bridge: [Gauss's whole-chamber min-plus law](https://github.com/eliottcassidy2000/each-problem/commit/3c8777d0763be848da840cdef8c29880078aab0a) keeps all active pair constraints, giving the exact height inside this zero-cell counting register. No topological proof of the global height bound follows.
