"""Arbitrarily connected, substitution-equivalent tournaments with many
different odd-cycle packing depths. Python 3.10+, no packages.

Motivation and mask convention:
https://github.com/eliottcassidy2000/each-problem/commit/63105da3fdce745f66e94fefc67f9022005c7846
Run-cover substitution:
https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56025-L56029

THEOREM. For any k,c>=1 there are k+1 tournaments, all of order
6k+3c and vertex-connectivity exactly c, with identical ordered path
cover vectors (in particular the same Hamilton count), and respective
maximum numbers of disjoint directed odd cycles k+c,...,2k+c.
Even substituting these as one module in an arbitrary larger tournament
preserves the equality of Hamilton counts. Take c=k to retain linear
connectivity and a linear spread of depths.

PROOF. Let P_j(G) count ordered lists of j nonempty directed paths
partitioning V(G), including singleton paths. A Hamilton path in any
substitution splits uniquely into maximal runs of individual modules.
For each legal word of module indices having no adjacent repeats and
using each module, a module occurring j times contributes exactly P_j
choices, in chronological order. Intermodule edges are uniform.
The same holds for an ordered list of nonempty paths: retain separators
between paths and compress separately within each path. A new run may
start in the same module that ended the preceding path. This proves
closure for the entire P vector under simultaneous substitutions.

Replace the earlier 60/81 seeds (different P_2) by the 61/83 seeds.
Their full vectors are both (17,190,828,1752,1800,720). The triangle
vertex masks of 61 are 7,13,21,37 (all use vertex 0); those of 83
are 11,14,41,49 (14 and 49 are complementary). The replay below
proves these finite statements by first-path subset recursion.
Packing depth equals triangle packing depth since a tournament
containing a directed cycle contains a directed triangle on a subset
of the same vertices, by shortening a shortest cycle with a chord.

Make G the ordinal sum of k such blocks, j of type 83, followed by c
singleton vertices. Close into G -> A -> B -> G with A and B transitive
of order c. All P vectors agree by the substitution proof. Removing
fewer than c vertices leaves all three shores nonempty, hence strong;
deleting A suffices to lose strong connectivity. Internal triangles
pack to k+j in G. Any further cross triangle uses one of each shore,
so the upper bound k+j+c holds. Use the c reserved vertices against A
and B to attain it. For c=1 the common Hamilton count is
17^k + 2*224^k: either the B vertex starts and the A vertex ends,
or A,B are consecutive, leaving an ordered pair of possibly empty
G-paths. The latter count multiplies over ordinal sums, giving
P_2+2P_1=224 per seed and 2 per reserved singleton.

No assertion about module-free tournaments or Chan-Pak attainment.
"""
from functools import lru_cache
from itertools import combinations

def inspect(mask):
    adj=[0]*6
    for t,(i,j) in enumerate(combinations(range(6),2)):
        if not mask>>t&1:i,j=j,i
        adj[i]|=1<<j
    @lru_cache(None)
    def H(m,i=-1):
        if not m:return 1
        return sum(H(m^(1<<j),j)for j in range(6) if m>>j&1 and (i<0 or adj[i]>>j&1))
    @lru_cache(None)
    def covers(m,k):
        if not k:return int(m==0)
        return sum(H(u)*covers(m-u,k-1) for u in range(1,64) if m&u==u)
    return tuple(covers(63,k) for k in range(1,7)),[m for m in range(64)if m.bit_count()==3 and H(m)==3]
if __name__=="__main__":
    P=(17,190,828,1752,1800,720)
    assert inspect(61)==(P,[7,13,21,37])
    assert inspect(83)==(P,[11,14,41,49])
    assert inspect(60)[0][1]!=inspect(81)[0][1]
    print('Two complete vectors and both triangle lists verified.')
