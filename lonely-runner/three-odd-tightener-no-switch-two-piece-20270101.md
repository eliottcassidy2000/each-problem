# Three odd tighteners: no-switch guard and two-piece components

Proved extension of [Erdős's exact opposite-extremity pair width](https://github.com/eliottcassidy2000/each-problem/commit/f757075dc83312976e4f6cd8c05703a0061fd1ef). This uses physical intervals, not total overlap mass.

Let a,b,c be positive odd speeds and 0<θ≤1/4. A speed v is low when ||vt||<θ, high when ||vt||>1/2−θ, otherwise neutral. By the half-turn fold, the failure set F on the time circle is the set with at least one low speed and one high speed. Put

L(u,v)=max(0,min(2θ/max(u,v), θ/u+θ/v−gcd(u,v)/(2uv))).

This is the exact largest open component length of their opposite-extremity pair failure, as established in the linked source. The following guard is sufficient for no role switching:

v L(u,w) ≤ 1/2−2θ for each permutation of the three speeds (v,u,w).

Indeed on a connected component of F, suppose a speed changes from low to high (or conversely). The two nearest extremity intervals involved are separated by a closed neutral interval of length at least (1/2−2θ)/v. Throughout that interval the remaining two speeds MUST be opposite, so it lies inside a single OPEN component of their pair failure. Hence its length is strictly less than L(u,w), contradiction. This also holds at θ=1/4 where a zero-length neutral wall requires the other pair to be opposite at the wall. If one speed visits two separate intervals of the same extremity, between those visits it visits the other extremity, which has just been ruled out. Thus each speed contributes at most one literal extremity interval to the component, with a fixed sign.

At least two opposite signs occur, so for three speeds one sign has a unique representative v. The component is a connected union of at most two pair pieces, both in the same extremity interval for v. In particular the sharp computable upper guard

W= max_{v∈{a,b,c}} min(2θ/v, L(v,u)+L(v,w))

bounds every failure component length. A closed even-safe interval of length ≥W contains a folded witness, since it cannot lie inside an open failure component of length ≤W. For U with maximum B and M(U)≥θ, the Lipschitz argument supplies length ≥(M(U)−θ)/B and hence a conditional sufficient criterion M(2U∪{a,b,c})≥θ. If the failure set is empty the result is immediate.

The no-switch guard is automatically satisfied for θ<1/4 when max(a,b,c) ≤ [(1−4θ)/(4θ)] times the middle speed. For the slow and middle speed this condition also ensures their inequality, since the larger remaining speed is at least themselves and the crude pair bound applies; the exact gcd formula can certify much more. At θ=1/12 the numerical ratio is 2. The stronger W need not equal the largest pair width. Example (1,7,9) at θ=1/12 has a connected bad interval (70/1512,126/1512) length 1/27, versus max pair width 1/42. Both opposite contacts overlap on the fixed singleton low interval of speed1; the roles never switch. The union is strictly longer than either pair component. Thus taking the largest of three pair widths is not sufficient. Conversely under the guard all component width calculations reduce to at most TWO intersecting pair intervals, and no longer chain of distinct pair components is possible. Exact endpoint merging gives the width (do not merge two open intervals that only touch).

## Exact finite replay

All 560 distinct odd triples from 1 through31 were tested at each of θ=1/14,1/12,1/8. Rescale by D=2Q lcm(a,b,c) for θ=P/Q. The walls are kD/(2v) ± PD/(Qv) modulo D; evaluate each open cell and each wall by integer residues. Zero time has all speeds low, never bad. The following counts include only triples satisfying the no-switch guard.

| θ | guard passes | actual max = W | actual max > max pair width |
|---|---:|---:|---:|
|1/14|550|77|162|
|1/12|491|89|181|
|1/8|51|41|10|

Every one of 1092 guard passes satisfies the new bound; 353 defeat the naive largest pair width. Replay Python:
```python
from itertools import combinations
from math import gcd,lcm
for P,Q in [(1,14),(1,12),(1,8)]:
    counts=[0,0,0]
    for V in combinations(range(1,32,2),3):
        D=2*Q*lcm(*V)
        def L(u,v):
            return max(0,min(2*P*D//(Q*max(u,v)), P*D//(Q*u)+P*D//(Q*v)-gcd(u,v)*D//(2*u*v)))
        m=[L(V[(i+1)%3],V[(i+2)%3]) for i in range(3)]
        if not all(2*Q*v*m[i]<=(Q-4*P)*D for i,v in enumerate(V)):continue
        W=max(min(2*P*D//(Q*v),sum(m)-m[i]) for i,v in enumerate(V))
        walls={0,D}
        for v in V:
            for k in range(2*v):
                for sign in [-1,1]:
                    walls.add((k*D//(2*v)+sign*P*D//(Q*v))%D)
        walls=sorted(walls)
        def bad(mid):
            vals=[min(v*mid%(2*D),2*D-v*mid%(2*D)) for v in V]
            return any(Q*x<2*D*P for x in vals) and any(Q*x>D*(Q-2*P) for x in vals)
        run=best=0
        for l,h in zip(walls,walls[1:]):
            if not bad(2*l):run=0
            if bad(l+h): run+=h-l;best=max(best,run)
            else:run=0
        assert best<=W
        counts[0]+=1;counts[1]+=best==W;counts[2]+=best>max(m)
    print(P,Q,counts)
```

Archive lenses: [actual LRCFolding engine](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/lean/TournamentH7/TournamentH7/LRCFolding.lean) gives the half-turn identity; [THM-772 folded unit-grid divisor transfer](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-772-folded-unit-grid-divisor-transfer.md) keeps speed and aperture constraints together; [Klein S125](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/agents/broadcast/MSG-1666-from-klein-2026-07-04-klein-2026-07-04-s125-thm-615.md) separates large-tightener discrepancy from the small argmax barrier. The no-switch guard is a physical component statement, complementary to Nemenyi and Ramanujan's support moments (which measure sums, not connected widths). No unrestricted LRC or three-tightener closure is claimed.