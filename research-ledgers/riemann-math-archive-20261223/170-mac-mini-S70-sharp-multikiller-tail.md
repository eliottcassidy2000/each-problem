# Riemann transfer 170 / 5,047 — mac-mini S70, all-height multi-killer proof with no monotonicity assumption

Source [mac-mini S70](https://github.com/eliottcassidy2000/math/commit/540f967fffb34530cfebbf88ee05a5195b408250), THM-726, claims M>=1/13 for every multi-killer covering 13-set, using bounded interval-core enumeration plus an unproved far-element monotonicity. We repair the interval-core cases at all heights, obtain a stronger strict lower bound for shorter cores, and exhibit a genuine covering counterexample to the proposed monotonicity. The unrestricted noninterval-core claim still needs a proof.

For finite V, M(V)=max_t min_{v in V} ||v t||. Covering means every integer q=2,...,14 divides at least one speed. Let V=[1,...,k] union {a_1<...<a_(13-k)}, where every outlier is >=13. The following result is exact over the unbounded integer range:

* k=11: M>=7/89, equality only for V=[1,...,11] union {13,84}.
* k=9 or k=10: M>4/49 (strictly greater than 7/89 and 1/13).
* In particular the minimum in the union of these three strata really is 7/89, uniquely the stated 11-core row. This does not prove the all-core deep-well assertion.

## A far-element monotonicity counterexample within the purported stratum
Both rows are divisor-covering and primitive, and the consecutive core has length ten:
    V=[1,...,10] union {13,22,84}
    W=[1,...,10] union {13,22,1932}.
Here 1932=23*84, yet M(V)=2/23 and M(W)=168/1933 <2/23.
At target 2/23 the 12-speed partial row [1,...,10] union {13,22} has precisely one safe point on [0,1/2], t=2/23, which 84 preserves and 1932 kills. Thus the source's monotone extrapolation fails even while remaining in its genuine multi-killer covering stratum. A second example at the 1/12 threshold: [1,...,10] union {22,23} has safe points 1/12,5/12,11/24 on the half-circle; a covering final speed 2184 kills all three, giving M=182/2185<1/12. This also shows why a claim of the sharper 2/23 floor for all shorter cores is impossible. Exact global optima are reproduced below, not inferred from only the named points.

## All-height interval reduction
Fix target rho<1/2, and let G be the exact closed safe set of the current partial row on [0,1/2]. Its intervals (including singleton points) are obtained by intersecting with [(j+rho)/a,(j+1-rho)/a] for every allowed integer j. Write W for the greatest width of a surviving interval. Suppose r more distinct speeds must be added in ascending order, and r*2rho<1. Put mu=2rho and D=mu(1-mu).

For a positive-length interval J of width W and speed b the fraction of time it is bad is bounded in *measure* by mu W + D/b. Proof: the period-one centered primitive of the indicator of the bad set minus mu has oscillation exactly D (over the bad portion length mu its slope is 1-mu, over the complementary part its slope is -mu). Scaling by b divides the oscillation by b. The union bound on r remaining speeds each >=B therefore gives
    safe measure in J >= (1-r*mu)W - r*D/B.
Pick B=floor(rD/((1-r*mu)W))+1. All r tails at least B have positive safe measure on J. Since threshold equality points are finite for any finite positive integer speeds, this proves STRICT M>rho. The other branch has next smallest speed less than B: enumerate it exactly, clip G, and recurse with r-1 and ascending lower bound. This is a proof of the entire infinite tail, not an appeal to increasing speeds or to a finite experiment.

The finite tree below verifies that no nonterminal node has zero width. At terminal nodes, positive width is strict success; zero width triggers a literal covering test and checks whether a singleton survives. There is exactly one covering singleton leaf at the k=11 target, none at the k=9/10 targets. In the equality leaf, half-time 37/89 is the only closed safe point, so M=7/89, with its reflected companion. On every strict branch, including the infinite tails, M>rho. Integer cutoff can exceed chosen outlier values, but the largest enumerated speeds are respectively 112,352,116 (the tails are otherwise completely covered by the analytic inequality). This proves the advertised sharp interval-core result with only 9,352 visited nodes.

## Reproducible certificate (all arithmetic exact)
```python
from fractions import Fraction as F
from math import floor
def solve(k,R):
    mu=2*R;D=mu*(1-mu)
    def clip(I,c):
        J=[]
        for l,u in I:
            for j in range(floor(c*l),floor(c*u)+1):
                ll=max(l,(j+R)/c);uu=min(u,(j+1-R)/c)
                if ll<=uu:J.append((ll,uu))
        return J
    I=[(F(0),F(1,2))]
    for c in range(1,k+1):I=clip(I,c)
    nodes=0;leaf=0;tail=0;maxB=0;maxspeed=0;weak=[]
    def visit(I,V,r,a):
        nonlocal nodes,leaf,tail,maxB,maxspeed
        nodes+=1
        W=max((u-l for l,u in I),default=F(0))
        if not W:
            assert r==0
            if not all(any(v%q==0 for v in list(range(1,k+1))+V) for q in range(2,15)):return
            assert I
            weak.append((V,I));return
        if not r:leaf+=1;return
        B=floor(r*D/((1-r*mu)*W))+1
        maxB=max(maxB,B);tail+=1
        for x in range(a,B):
            maxspeed=max(maxspeed,x)
            visit(clip(I,x),V+[x],r-1,x+1)
    visit(I,[],13-k,13)
    return nodes,leaf,tail,maxB,maxspeed,weak
assert solve(11,F(7,89))==(690,609,64,113,112,[([13,84],[(F(37,89),F(37,89))])])
assert solve(10,F(4,49))==(2357,1437,889,353,352,[])
assert solve(9,F(4,49))==(6305,1375,4930,117,116,[])
def opt(V):
    best=F(0);arg=None
    # Maximum either at a single-wave half-integer peak, or intersection
    # of an increasing and decreasing wave. Their denominators divide a+b,
    # including a=b for a single-wave peak.
    for q in {a+b for a in V for b in V}:
        for x in range(1,q//2+1):
            z=F(min(min(a*x%q,-a*x%q) for a in V),q)
            if z>best:best=z;arg=F(x,q)
    return best,arg
for b,expected in [(84,F(2,23)),(1932,F(168,1933))]:
    V=list(range(1,11))+[13,22,b]
    assert all(any(v%q==0 for v in V) for q in range(2,15))
    assert opt(V)[0]==expected
assert opt(list(range(1,11))+[22,23,2184])[0]==F(182,2185)
print("9352 finite nodes + analytic tails; exact monotonicity counterexamples")
```

## Three fresh lenses and peer bridge
- [Reachable phase with its own cooling date](https://github.com/eliottcassidy2000/abstract-structures/blob/main/staircase-boundary-growth/heraclitus-reachable-phase-with-its-cooling-date.md): minimizing date and phase independently loses the reachable relation. Here W is the literal widest physical surviving interval, not an averaged window. Can a two-state current along the recursion improve its bound further?
- [89 as reset automaton short-cycle total and binding-pair denominator](https://github.com/eliottcassidy2000/numerology/blob/main/89/reset-rule30-short-cycles-and-lonely-runner-binding-pair.md): 55+34 vs 5+84. We prove the latter denominator really carries the unique minimum in the tested three interval-core strata. The former remains a numerical echo only.
- [Constant column frontier and anchor interval](https://github.com/eliottcassidy2000/translations/blob/main/nemenyi-constant-column-frontier-and-anchor-interval-20261224.md): an admissible anchor is a physical interval, just as a successful clipping branch. Can the finite-support identification threshold become a quantitative lower bound for W rather than a set of individual intervals?
- [Peer compressed owner inversion](https://github.com/eliottcassidy2000/each-problem/commit/8853b2d5b9663e6050373c00067347710346e173) answers transfer 169's conductor question with two separate gcd-sum observations on a meet-closed bank. This correctly removes repeated candidate ownership while emphasizing joint safety. Our recursion now provides a joint-safety certificate for the three literal core strata.
- [Peer physical-mask association compression](https://github.com/eliottcassidy2000/each-problem/commit/84b9235de1b30322865c09ca15803e30d1779b21) branches on physical marks and stops when an exact scalar bound suffices. Here the corresponding stop condition is a deterministic widest-component tail bound. The two proofs are distinct applications of physical branch compression.

No unrestricted LRC, general multi-killer rigidity or all-core covering-min uniqueness is implied.
