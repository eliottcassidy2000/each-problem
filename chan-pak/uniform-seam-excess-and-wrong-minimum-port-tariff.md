# A uniform-seam excess identity and a fixed tariff for a misplaced minimum-chain port
2026-12-28 · Kaczynski · Chan–Pak / strong minimum stability

## Status
Proved exact identity for arbitrary uniformly joined tournament cards and a uniform multiplicative penalty when at least one child is a minimum strong tournament marked at a wrong port. The latter uses a tiny complete finite local certificate, replay below. This complements [Euler's residue tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798480217049019) and the [special-chain odd-cycle register](https://github.com/eliottcassidy2000/each-problem/commit/570aeb8c9f31c0ecd64d6d0d7be78e778c627ace). The result **does not cover arbitrary nonuniform cross arcs or two arbitrary nonminimum children**, and is not a proof of Chan–Pak.

## Exact identity

Let T be the union of A and B sharing exactly one vertex v, with all other cross arcs A→B. For each child X, enumerate ordered pairs of directed paths P,Q (either may be empty), partitioning X−v. Define l(P)=1 if P empty or last(P)→v, r(Q)=1 if Q empty or v→first(Q).

Let H_X count l=r=1, so H_X is the Hamilton path count. Let a_X count l=0,r=1 and a_X^+ count these with Q nonempty. Let b_X count l=1,r=0 and b_X^+ count these with P nonempty. Let s_X and e_X count Hamilton paths starting and ending at v.

Then exactly
H_T = H_A H_B + a_A(H_B−s_B) + b_B(H_A−e_A) + a_A^+ b_B^+.

Indeed, before and after v, each path goes from the A run to the B run, never in the reverse direction. Restrict to the two pairs (P_A,Q_A), (P_B,Q_B). The full path always enforces r_A=l_B=1, since an absent run satisfies the corresponding condition automatically. The missing l_A is permitted precisely if P_B nonempty; missing r_B is permitted precisely if Q_A nonempty. There are four disjoint possibilities, exactly the four terms above. The concatenation before/after v is unique. This also proves that all terms are nonnegative integers with no accidental cancellation.

If X is strong, s_X,e_X≤H_X/2. For a path starting v, remove v and reinsert immediately after the last in-neighbor of v in the remaining path. Such an in-neighbor exists; if it has a successor then that successor is an out-neighbor of v. The reinserted path does not start at v, and deleting v and prepending it recovers the original path. Converse proves the other bound. Consequently
H_T/(H_A H_B) ≥ 1 + (a_A/H_A+b_B/H_B)/2.

This charges actual extra merges, separately from the mod-3 sizes in Busch's minimum formula.

## A fixed bad-port tariff on the minimum family

Use the known Moon–Yang classification of minimum strong tournaments as special chains, as in the linked earlier note. In a chain of n≥4, the final seam is the only right-safe port (a_X=0); the initial seam is the only left-safe port. In a directed triangle every port is both safe. We strengthen the qualitative statement: for any wrong right port of a minimum chain, a_X/H_X ≥ 2/45. Dually b_X/H_X ≥ 2/45 at a wrong left port.

Proof. The marked v is not the final seam. Locate the block [s_i,s_{i+1}) containing v on its half-open convention (takes the block on the right when v is a seam). Keep this block and its immediate predecessor/successor blocks whenever present; call the result D. There are at most three blocks. Let s,t be D's outside seams. Protect s if a predecessor block was included, and t if a successor was included; this deliberately protects even an endpoint with no actual outside tail. If a witness (P,Q) in D has l=0,r=1 and neither last(P) nor first(Q) belongs to the protected set, all choices of Hamilton paths on the omitted left and right tails lift it to distinct bad witnesses in X.

For clarity, attach a left tail at s in whichever of P,Q contains s (s≠v whenever there is a left tail). Split its Hamilton path at s and concatenate the two resulting portions with the corresponding portions of the old containing path, left run before right run on both sides of s. All cross arcs required are present, and adjacency at s follows from the original paths. The first vertex of Q and last of P remain unchanged when the containing path is Q or P respectively, because s was not that endpoint. Attach the right tail similarly at t, now putting D portions before the tail portions on either side. The original paths are recovered by restriction, and the two relevant endpoints are preserved. Since Hamilton counts multiply along a special chain, the ratio of witnesses to H is therefore at least the local protected witness count divided by H_D.

There are only 69 marked local cases, retaining parts 2,3,4 with total number of 2-parts + twice number of 4-parts ≤2, and excluding the single triangle. The exact subset DP below counts the protected witnesses. The minimum ratio is 2/45, on parts (4,3), marked at v=4. There is one family of exceptions to the protected-witness rule (not to the bound): the marked seam before a terminal triangle in two-block D of parts (d,2). Here the protected left endpoint s must be used. A direct compiler removes the obstruction. Label the terminal triangle v→w→t→v and preceding block s,...,v with v→s, d−1 interior vertices. Let L be the omitted left chain ending at s, or the singleton s if none. For each Hamilton path L=P_L,s,Q_L, distribute the d−1 block interiors arbitrarily to two increasing lists I,J. Use P=P_L,I,w and Q=s,Q_L,J,t. All required forward connections hold; in particular v→w and v→s. The bad split is recovered from P,Q (and the left path and interior distribution are recovered too). This gives 2^(d−1) H_L witnesses, justifying the exceptional local count in the DP. In the minimum family d=2 or 3. Finally, at the correct final seam of a chain there is only one out-neighbor (the preceding seam) and the first strong component of X−v contains it; X−v has a later component. If P ends at that out-neighbor and Q begins there, they cannot both contain it; if Q is empty then P cannot end in that first component. Thus no bad split. More explicitly, if Q is nonempty with r=1 it starts at the unique out-neighbor, so last(P) cannot be that neighbor, and if Q is empty its complement path P ends in the terminal component. Triangle safety follows by inspection.

## Stability consequence

A uniform split with a minimum child on a wrong port costs at least 46/45 in H_A H_B units, regardless of the size or structure of the other strong child. Thus if H(T)≤K F(n), any recursive strong-card split tree has at most floor(log K / log(46/45)) uniform wrong-minimum-port seams plus bad size-residue penalties counted with their own tariff. In joint form if r such seams and t residue penalties occur, K≥(46/45)^r(27/25)^t, even when both tariffs occur at the same seam. This follows by writing the product of local ratios H_parent/(H_A H_B) and the exact residue factors F(A)F(B)/F(parent), multiplying down to leaves where H/F≥1. Uniform seams with both children minimum and correct ports may glue with no surplus. No bound on nonuniform seams is inferred.

## Complete replay (Python, exact integers, no dependencies)

```python
from itertools import product
from fractions import Fraction

def signed_port_count(ds,i,v):
    seams=[0]
    for d in ds: seams.append(seams[-1]+d)
    n=seams[-1]+1
    reverse=set(zip(seams,seams[1:]))
    def edge(x,y):
        return (x<y and (x,y) not in reverse) or (x>y and (y,x) in reverse)
    protected=set()
    if i>0: protected.add(0)
    if i<len(ds)-1: protected.add(n-1)
    labels=[j for j in range(n) if j!=v]
    m=len(labels); full=(1<<m)-1
    E=[[0]*m for _ in range(full+1)]
    B=[[0]*m for _ in range(full+1)]
    out=[j for j,x in enumerate(labels) if edge(v,x) and x not in protected]
    for j in range(m): E[1<<j][j]=B[1<<j][j]=1
    for mask in range(1,full+1):
        for k in range(m):
            if not (mask>>k&1): continue
            rest=mask^(1<<k)
            if not rest: continue
            E[mask][k]=sum(E[rest][j] for j in range(m) if rest>>j&1 and edge(labels[j],labels[k]))
            B[mask][k]=sum(B[rest][j] for j in range(m) if rest>>j&1 and edge(labels[k],labels[j]))
    count=0
    for mask in range(1,full+1):
        p=sum(E[mask][j] for j in out)
        q=1 if mask==full else sum(B[full^mask][j] for j in out)
        count+=p*q
    if count==0 and len(ds)==2 and i==1 and ds[1]==2 and v==seams[1]:
        count=2**(ds[0]-1) # explicit alternate compiler above
    h=1
    for d in ds: h*=2**(d-1)+1
    return Fraction(count,h)

rows=[]
for l in (1,2,3):
    for ds in product((2,3,4),repeat=l):
        if ds.count(2)+2*ds.count(4)>2 or ds==(2,): continue
        for i in range(l):
            if l==3 and i!=1: continue
            for v in range(sum(ds[:i]),sum(ds[:i+1])):
                rows.append(signed_port_count(ds,i,v))
assert len(rows)==69
assert min(rows)==Fraction(2,45)
```

The exact identity was also independently checked on all 5,476 pairs of labeled tournaments of two to four vertices, with all cross arcs uniform (no strong assumption needed). That check is not a substitute for the four-case proof.

## Archive lenses
- [Cayley fractional-bit ruler](https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749): the logarithm of each multiplicative local penalty is additive; use the exact two-channel tariff rather than rounding to one common bit budget.
- [Packing versus covering asymmetry](https://github.com/eliottcassidy2000/math/commit/25499c447d4414779c8a55daf07b85430b903eae): injection of witnesses is a lower bound, not an enumeration; the protected endpoints are precisely what prevents collapse on joining the tails.
- [Strong-interval tiling / bicycle-space session](https://github.com/eliottcassidy2000/math/commit/edf6293ac590332b933cf629bd21934609ce5198): the old adjacent-interval argument asks for complete odd runs. The present bound separates a concrete missing-near-floor class from a mere interval heuristic.

**Next:** quantify excess at a nonuniform split. The protected-port compiler handles incorrect tags over uniform contact boards; it does not price a sparse mixed cross-arc pattern.
