# S89 transfer — Upset monotonicity fails at unbounded score gap, but its conditional mean is exact

Source [Opus March 14 S89](https://github.com/eliottcassidy2000/math/commit/78822f618ac13f305f6aa8c10118d6433f66a2e3), pass625 raw362. [THM-206](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/01-canon/theorems/THM-206-morse-minima-transitive.md) conjectures flipping a lower-score vertex's win over a higher-score vertex strictly decreases H. The finite result through n6 is not a universal theorem. New constructions give a strong counterfamily with arbitrarily large score gap and exponentially large sign reversal, while a precise conditional-average law survives.

## 1. A repaired exact all-order mean

Fix u→v and all their contacts with the m=n−2 remaining vertices, n≥3. Let p,q be their outdegrees into those m sites respectively, so score(v)−score(u)=q−p−1. Let E denote uniform independent fair orientations of the remaining internal arcs only. Then
    E[H(T)−H(T flipped uv)] = (q−p) m! / 2^(m−2).
In particular this is strictly positive for a strict upset, with exact constant conditional on the whole contact pattern, not just scores. This does not assert pointwise monotonicity.

Proof: Only Hamilton paths using the adjacent pair uv or vu change. Contract the pair into one marked word-port. If the port is first, its successor must be in Out(v), versus Out(u) after reversal; if last its predecessor must be in In(u), versus In(v). Each case has (m−1)!/2^(m−1) expected compatible internal paths per chosen neighbor, giving total endpoint difference 2(q−p)(m−1)!/2^(m−1). For a port strictly inside the path, its predecessor and successor must be distinct. The numbers of ordered compatible contacts in the two orientations are (m−p)q−|In(u)∩Out(v)| and (m−q)p−|In(v)∩Out(u)|. Their difference is (m−1)(q−p), since the subtracted overlap difference is q−p. For each such ordered pair there are m−1 port positions and (m−2)! remaining orders, with m−2 edges wholly in the random core. The interior difference is (m−1)(q−p)(m−1)!/2^(m−2). Combining yields the displayed formula (m=1 only endpoint terms). This is the exact port version of the archive's score-product heuristic, valid for arbitrary common-contact overlaps.

A pointwise sufficient condition is neighbor inclusion: if Out(u)⊆Out(v) among the remaining sites then In(v)⊆In(u) as well. Every path using vu can be mapped injectively to one using uv by reversing that adjacent pair, keeping all other vertices fixed. This is a weak inequality, not necessarily strict; it is stronger than score comparison.

## 2. The first strict failures

An exact n7 orbit scan of all 456 isomorphism classes, using the adjacent-transposition action and carrying labeled orbit sizes, finds:
```
strict upset score gap  decrease       tie       increase  min ΔH  max ΔH
1                       5157600        3360      0         -54      0
2                       1935360        0         0         -76     -8
3                        430080        0         0         -96    -16
4                         43008        0         0        -120    -32
```
Here ΔH=H(after)-H(before). The two labeled-orbit types of tied upset are lex upper-edge masks 4656 and 5169; each has orbit1680 and one marked tied edge. For 4656 row bitmasks [96,33,19,7,11,28,62], flip 0→5, gap1, H=123 before and after. Thus the strict conjecture fails at order seven. No increasing strict upset at seven. The weak local minima at seven are exactly the 5040 transitive labeled tournaments; weak maxima counts by H are 123:1680,135:1008,159:11760,171:1680,175:720,189:240. Strict local maxima count3648. This finite result does not prove every n has no nontransitive local minimum. In fact the source's proposed implication was invalid even if strict upset monotonicity were true: a directed triangle has all equal scores and no strict upset.

Extend the first tied seven-site board by an eighth vertex with contact mask64 (bit i=1 iff i→new apex); the eight-site row masks are
    [96,33,19,7,11,28,190,63].
Flip u=0→v=5. Their scores are2 and3, but H increases from219 to231. Both parent and flipped board are strong. Thus order eight is the first strict increasing failure once the source's complete n≤6 checks are combined with the exact seven-site scan.

## 3. Arbitrarily large strict upset score gaps (strong boards)

In that eight-site counterexample replace vertex w=2 by a transitive t-site block (t≥1), keeping all inter-fiber arcs uniform. The upset arc u→v persists. Vertex v beats w, while u loses to w. Therefore the score gap (v−u) after inflation is exactly t, so it is arbitrarily large. Both boards remain strong, because substitution of one nonempty module in a strong tournament is strong.

For a founder with one inflated site w, let c_r count ordered permutations of all other sites with r anonymous w-visits inserted in distinct gaps, with all required arcs legal. Each visit is replaced by a nonempty increasing path in the transitive fiber, ordered assignment of t labeled vertices into r nonempty subsets, counted by r! S(t,r). Conversely every Hamilton path decomposes uniquely at its maximal w-runs. Hence
    H(T_t)= Σ_(r≥1) c_r r! S(t,r).
This is a literal path-cover partition, not an extrapolation from small t. A polynomial calculation on the 7!=5040 orders gives before and after coefficient arrays:
```
c before: 65,219,251,102,12,0,0,0,0
c after:  69,231,255,102,12,0,0,0,0
difference: 4,12,4,0,0,0,0,0,0
```
The constant coefficient corresponds to t=0 and is irrelevant for positive widths. Thus for every t≥1
    H(T'_t)−H(T_t) = 12+8 S(t,2) = 4·2^t+4 >0.
A strict upset with score difference t is made *more* Hamilton-rich by correcting the upset, with exponentially increasing gap. So even a large absolute score advantage cannot salvage pointwise monotonicity. Swapping u/v in the flipped version also gives a reverse local comparison, but the construction does not imply global local minima beyond seven.

In the founder, the squared score sum changes by +2(t+1) when the upset is removed; the Hamilton count grows as above. The two scalar energies therefore need not define the same gradient. The family complements the peer's [linked-port Stirling criterion](https://github.com/eliottcassidy2000/math/commit/c77241c9dbcd16e8188f96889ed688aef4fb4857) for exact spectral-gap renewal: here the coefficient difference is 12z+4z² and the sign is stable under every width, rather than requiring cancellation of all higher terms.

## 4. Replay of the finite witness and coefficient arrays

```python
from itertools import permutations
r=[96,33,19,7,11,28,190,63]
s=r[:];s[0]^=1<<5;s[5]^=1<<0
def H(R):
    n=len(R);dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for M in range(1<<n):
        for i in range(n):
            for j in range(n):
                if R[i]>>j&1 and not M>>j&1:dp[M|1<<j][j]+=dp[M][i]
    return sum(dp[-1])
assert (H(r),H(s))==(219,231)
def ports(R,w):
    V=[i for i in range(len(R)) if i!=w]; c=[0]*(len(R)+1)
    def arc(a,b):return R[a]>>b&1
    for P in permutations(V):
        f=[1]
        for j in range(len(P)+1):
            a=(j==0 or j==len(P) or arc(P[j-1],P[j]))
            b=((j==0 or arc(P[j-1],w)) and (j==len(P) or arc(w,P[j])))
            g=[0]*(len(f)+1)
            for i,x in enumerate(f):g[i]+=a*x;g[i+1]+=b*x
            f=g
        for i,x in enumerate(f):c[i]+=x
    return c
assert ports(r,2)==[65,219,251,102,12,0,0,0,0]
assert ports(s,2)==[69,231,255,102,12,0,0,0,0]
```
The n7 exhaustive replay used lex upper-edge masks. For each next unassigned mask compute its H by vertex-subset endpoint DP, then BFS the isomorphism orbit under swaps of adjacent vertex labels, writing the same H into a 2^21-entry table. This gives exactly 456 orbits, and allows every marked edge in every representative to be evaluated by the lookup at mask XOR one edge bit, multiplying counters by orbit size. The same method determines minima/maxima from the sign multiset. No sampling in this result.

## 5. Source corrections and lenses

For one reversed edge in a transitive order, let d denote the number of interior vertices between its ends. If d≥1, H=2^d+1: besides the unchanged increasing path, a path using the reversed edge divides those d interior vertices freely between two increasing runs; exterior vertices are forced. If d=0, the swapped adjacent order is transitive, H=1 (the original order is not legal). The graph of local minima therefore has neutral adjacent order flips even at the global value.

- [Arc-use multiset audit](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/kps_s29_arc_usage_multisets_20261113/audit/AUDIT.md): signed comparison must retain what individual paths gain or lose.
- [Recovered precedence bridges](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/recovered_bridges_hamiltonian_precedence_20261208.md): feedback-arc strata do not recover the number of legal paths. Here scores give the exact random-core mean but not the path-by-path sign.
- [H/|Aut| and upset-law archive](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/agents/broadcast/MSG-2278-from-opus-2026-07-14-opus-2026-07-14-s308s309-the.md): the distinction between typical gradient and extremal counterexample is retained through the fixed-contact expectation.

No claim of a full all-order local-minimum classification, global Hamilton maximum, or Chan–Pak coverage. A concrete next target: are there nontransitive weak local minima at order eight or higher, even though strong upset monotonicity fails? 
