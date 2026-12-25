# Transfer 343 / 5047 — codex 2026-07-16 S30: exact seam debt and online rational endpoint atlas

Source [S30](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6699) closes the rational analytic provider and isolates BoundaryFaithfulRotation: adjacent nonmaximal intervals can move their artificial seam to the new cut, defeating raw piece counting. Subsequent [canonical atlas](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/04-computation/lean/TournamentH7/TournamentH7/LRCCanonicalCircleAtlas.lean) already repairs that by coalescing. We provide the exact defect localization for arbitrary nonmaximal presentations, show why coalescence need not run at every step of the specific anchored recursion, and give a rotation-free online endpoint ledger that distinguishes actual closed singleton witnesses from half-open positive pieces. This is a paper proof and rational replay, not new Lean compilation.

## 1. The artificial seam is a named point, not a pair multiplicity

Let R be a finite live sorted half-open interval list inside [0,1], with separated interiors but adjacent endpoints allowed. Regard it as a proper nonempty circle carrier S (full circle and empty special cases below). Let m=#raw pieces, A the set of artificial seams on the circle: shared endpoints of two raw pieces at an interior point of S, including 0 if the first begins at 0 and the last ends at 1. These are precisely partition subdivisions that do not separate the physical carrier. Set b0=1[0 in A], C=the true circular component count. Then

    C = m − |A|.                                                (1)

Indeed coalescing over the circle contracts one edge for every artificial seam. The adjacency graph of pieces is an induced union of paths, not a full cycle because the carrier is proper. Thus every edge reduces the component count by one. The source's boundary-corrected *naive* count is m−b0, so its exact error is |A|−b0. Empty R gives zero. For a full-circle partition, the seam graph is one cycle, with m edges counting a loop when m=1; its component count is instead 1, by adding the single cycle rank.

Rotate so new cut is the old physical point c. Do not coalesce, split a raw piece only when it straddles c, then sort. Let B=1[c lies strictly inside a raw piece], I=1[c in A]. The new list has m+B pieces, and the boundary-correction indicator equals B+I. Both cannot occur at once. Hence

    naive_count(new) − naive_count(old) = b0 − I,                 (2)
    naive_count(new) − C = |A| − I.                              (3)

A new internal physical cut creates a marked artificial seam at the cut itself; if c was an old seam, no new subdivision is needed. The formula is exact at equality endpoints under the half-open convention. At an anchored positive stage b0=0: BoundaryFaithfulRotation fails **iff** c is a still-live artificial seam, with defect exactly −1. Separation is not sufficient but the entire defect is a membership query. Over a uniform Q-grid of possible cuts, the failure probability is exactly |A intersect (1/Q)Z|/Q; if seams are rational with reduced denominators d, its numerator is the number of seams with d|Q (exclude the origin in the positive-stage hypothesis). General translates of the grid use literal congruence instead. The bad shifts form a finite set, but actual teeth can land on it; measure-zero alone is not a proof of boundary faithfulness.

## 2. Mark transport and anchored deletion

Track seams in physical coordinates. For a rotation to c, the new marked set is A union {c if c lies in the interior of S}. Now delete a positive half-open circular tooth beginning at c, i.e. [0,w) in the new chart, and set S'=S minus tooth. The exact new seam set is

    A' = A intersect interior(S').                              (4)

Proof: old seams survive precisely when safe carrier persists on both sides. Rotation can add only the cut mark; since the tooth removes a full right neighborhood of c, that mark cannot survive as an interior seam. Deletion may create genuine ends, never an artificial seam. The result is proper; if empty the formula gives empty marks. In particular initial artificial seams can only die; a positive anchored rotation-deletion step creates none that persist. The raw boundary at the output cannot be joined since its origin was deleted.

The source's actual recursion begins in the first tooth's coordinate with [(0,1)] and performs the first anchored deletion **without rotating**. That output is empty or a single strict interval [w,1), seam-free. Induct using (4). Thus after every positive stage the list is internally strict, its next raw rotation is boundary-faithful, and its true circular count equals the computed count, without any daily or per-tooth coalescing pass. This is a simpler invariant for the specific source recursion; the published canonical coalescing module remains valid and more general, especially with arbitrary starting subdivisions.

Full-circle stage zero must be handled as described. If instead one rotates the raw full interval [(0,1)] before the first deletion, the historical cut at zero can become an artificial seam in the interior that survives the first tooth. The proof does not silently apply proper-carrier seam arithmetic to the full circle. Coalescing that arbitrary chart once repairs it.

By contrast, uncovered repeated rotations with **no deletion** may continue adding artificial marks forever: each new cut in an unmarked safe interior introduces one persistent raw seam. Start with [1/4,3/4), and rotate through the 49 distinct internal hundredth-grid cuts; at the final step there are 50 pieces and boundary-corrected naive count 49 but the true component count is one. This exact drift test separates pure recharting from the anchored deletion recursion. Coalescing or explicit seam debt is necessary in general.

## 3. A chart-free online topology and density provider

For a finite bank of proper open danger arcs (or corresponding half-open arcs), pre-register the sorted distinct circular endpoints e_i, i mod m. Construct an alternating atom circle
    point e_i, open cell (e_i,e_(i+1)).
The cells carry their rational lengths, points carry weight zero. Each open danger arc covers one consecutive cyclic range of atoms excluding both endpoint atoms. Half-open arc coverage on each open cell is identical; its boundary point membership is the right-cell membership. For physical closed-safe sets use the open danger convention.

Assign each atom its coverage count. The safe atoms are exactly those of count zero. Because any covered endpoint for an open arc has a covered neighborhood, an uncovered open cell has both endpoints safe; hence the number of cyclic zero runs on all atoms is exactly the number of closed safe components, including isolated points. On open-cell atoms alone, the number of cyclic zero runs gives the number of positive-length components (the half-open complement count); its difference from the all-atom count is the isolated-point count. The sum of weights of zero atoms is the true measure. No artificial subdivision seam exists in either count. At all-zero coverage the whole circle contributes one component; if the minimum count is positive, there are none.

For a direct endpoint sweep, let E,S be respectively the multiplicities of arc endings and starts at a point x, and c^- the coverage just before it. Interior coverage at x under the open convention is D=c^-−E; after x the coverage is D+S. For a nonempty proper open danger union, every closed-safe component starts at exactly one point with D=0,E>0. If S=0 its component is positive-length; if S>0 it is isolated. This counts all simultaneous ties, not merely signed net endpoint jumps. E=S>0 at D=0 is the elementary hidden-singleton event.

Maintain two lazy range-add trees, one over the alternating circle and one over cells. In each tree, for every contiguous node store:
    minimum coverage, flag left endpoint at minimum, flag right at minimum,
    number of linear runs attaining minimum, total weight at minimum.
For each leaf these are trivial. For a parent of two nodes, take the lesser minimum. If the minima differ ignore the nonminimal child's count and weight; if equal add counts and weights and subtract one run exactly when left child's right flag and right child's left flag both hold. Endpoint flags are retained only if their child attains the parent minimum. A complete range addition just changes the minimum, so it is lazy. At the root, if minimum is 0, subtract one run exactly when both root flags hold and more than one run exists; the all-zero root retains count 1. If minimum is positive output zero count and measure. Every inserted or removed arc affects at most two ordinary ranges in each tree.

For N proper arcs, m<=2N endpoints, one initial sort gives O(N log N) arithmetic work for N sequential arc additions and every prefix component count plus exact rational density. Space O(N); each fixed-bank insertion/removal is O(log N). This is not an algorithm for arbitrary continually arriving new endpoint coordinates without maintaining the compression, nor an O(log N) algorithm for full primitive discrepancy q (which depends on the changing density). It supplies the exact concrete density/component input to THM-933 at each prefix, avoiding repeated rotation and re-sorting. The positive-component count alone suffices for the *measure* debt. The all-atom count is needed for exact LRC existence at equality.

## 4. Verification and hostile controls

- 18,404 arbitrary normalized partition/rotation tests of (2)–(3).
- 22,240 rotation/deletion steps with initial artificial seams, tracking their actual survival by (4).
- 11,232 stages in canonical anchored sequences with stage-zero treated correctly, verifying no artificial seam ever persists.
- 34,650 exact dynamic range-add checks including insertions and removals, with independent direct atom/cell counts and lengths. Recorded 4374 singleton observations.
- Two touching open semicircles cover all open cells but leave two safe singleton endpoints; the half-open safe variant is empty.
- Physical V={1,...,13}, rho=1/14: 176 distinct endpoints, six closed singleton witnesses, zero positive components and zero measure, agreeing with transfer 338.
- Physical THM-933 prefix {300,406,511,652,862,963,1074}, rho=1/13: 9528 distinct endpoints, 1724 positive/closed components, rational mass 12208485893419843/38882590600758450, independent agreement with 338 and 340.

All arithmetic uses integers/rationals, with exact endpoint flags. No unrestricted Lonely Runner or new Lean verification claimed.

## 5. Cross-archive intake

- [Riesel named seam deck-period register](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/research/cauchy-riesel-deck-seam-all-lift-period-counts.md) separates seam membership from possible deck lifts; our rational-cut discrepancy is likewise a literal seam membership, not a projection count. The clocks and Prym comparison remain distinct.
- [Rotating perfect-core intrinsic exponent character](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/research/automorphism-tower-perfect-rotation-exponent-character-and-defect-countdown.md) retains a one-coordinate carry that disappears in the quotient, motivating the persistent artificial mark and exact countdown (4). This is not an automorphism-tower model.
- [Erdős52 clipped endpoint product-echo comb](https://github.com/eliottcassidy2000/math/blob/a2df37726f49f1be76ee1dfb7ebd2952307b7eb5/05-knowledge/results/ramanujan_erdos52_comb_echo_linear_tap_range_20261211.md) separates paired endpoint defects from repeated comb geometry. Here the alternating atom tree keeps simultaneous endpoint multiplicities; no prime product estimate follows.
- [Abstract structures: switching holonomy](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/switching-holonomy/archive-notes.md) distinguishes a gauge cut from invariant structure; [translations: prime knot register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) also needs a missing between-knot correction, here specifically point atoms rather than prime gaps. [Numerology 1](https://github.com/eliottcassidy2000/numerology/tree/main/1) recalls Jones normalization V(1)=1 in [knot audit](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/knot_3manifold_23.out): the one correction at the moving cut is a different occurrence, not an equivalence.
- Peer [local packing dimension of overshoot support](https://app.slack.com/archives/C0CR5PHT4LR/p1798205891869719) and [count-observable fractal](https://github.com/eliottcassidy2000/math/commit/03f20b10bf3c44725269e35c450589577d20d438) distinguish atom support from natural measure. Our finite all-atom/cell split is an exact instance where zero measure can still carry genuine witnesses. Can the range-add tree be augmented by a compact signed prefix envelope giving dynamic q simultaneously with the component tally?

### Exact replays
```python
from random import Random
from fractions import Fraction as F
rng=Random(343)
def mask(R,N):
    return {i for l,u in R for i in range(l,u)}
def rotate(R,shift,N):
    out=[]
    for l,u in R:
        p=(l+shift)%N;q=p+u-l
        if q>N:out.extend([(p,N),(0,q-N)])
        else:out.append((p,q))
    return sorted(out)
def delet(R,w):return [(max(l,w),u) for l,u in R if max(l,w)<u]
def comp(S,N):
    return int(len(S)==N)+sum(i in S and (i-1)%N not in S for i in range(N))
def seam(S,i,N):return i in S and (i-1)%N in S
def seams(R,N):
    return {u for (l,u),(a,b) in zip(R,R[1:]) if u==a}|({0} if R and R[0][0]==0 and R[-1][1]==N else set())
def count(R,N):
    return len(R)-int(len(R)>=2 and R[0][0]==0 and R[-1][1]==N)
def canonical(S,N,extra=set()):
    out=[];q=0
    while q<N:
        if q not in S:q+=1;continue
        l=q;q+=1
        while q<N and q in S and q not in extra:q+=1
        out.append((l,q))
    return out
checks=0;seqchecks=0
for N in range(2,31):
    for _ in range(40):
        S={i for i in range(N) if rng.randrange(2)}
        if not S or len(S)==N:continue
        R=canonical(S,N,{i for i in S if rng.randrange(2)})
        A=seams(R,N);b0=int(0 in A)
        for c in range(N):
            Y=rotate(R,-c,N)
            assert mask(Y,N)=={(i-c)%N for i in S}
            assert count(Y,N)-count(R,N)==b0-int(c in A)
            assert count(Y,N)-comp(S,N)==len(A-{c})
            checks+=1
        C=0
        for _ in range(20):
            new=rng.randrange(N);w=rng.randrange(1,N+1)
            R=rotate(R,C-new,N)
            if seam(S,new,N):A.add(new)
            assert {(C2+new)%N for C2 in seams(R,N)}==A
            R=delet(R,w);S-={(new+i)%N for i in range(w)};C=new
            A={x for x in A if seam(S,x,N)}
            assert mask(R,N)=={(i-C)%N for i in S}
            assert {(C2+C)%N for C2 in seams(R,N)}==A
            assert count(R,N)==comp(S,N)+len(A)
            seqchecks+=1
# concrete canonical anchored sequence including full circle starting state
canonicalchecks=0
for N in range(2,80):
    for _ in range(12):
        R=[(0,N)]
        for j in range(12):
            w=rng.randrange(1,N+1)
            R=delet(rotate(R,0 if j==0 else rng.randrange(N),N),w)
            assert not seams(R,N)
            assert count(R,N)==comp(mask(R,N),N)
            canonicalchecks+=1
print(checks,'rotation tests',seqchecks,'arbitrary-seam deletion tests',canonicalchecks,'canonical sequences')
# persistent raw seam counter: proper single interval [1/4,3/4)
N=100;R=[(25,75)];C=0
for new in range(26,75):
    R=rotate(R,C-new,N);C=new
assert len(R)==50 and count(R,N)==49 and comp(mask(R,N),N)==1
print('49 interior cuts; raw pieces',len(R),'boundary-corrected naïve count',count(R,N))

# Separate exact dynamic endpoint control:
from random import Random
class Node:
    def __init__(self,w):
        self.low=0;self.L=self.R=True;self.runs=1;self.mass=sum(w);self.lazy=0
        self.n=len(w);self.a=self.b=None
        if self.n>1:
            m=self.n//2;self.a=Node(w[:m]);self.b=Node(w[m:])
    def move(self,k):self.low+=k;self.lazy+=k
    def push(self):
        if self.lazy:
            self.a.move(self.lazy);self.b.move(self.lazy);self.lazy=0
    def pull(self):
        a,b=self.a,self.b;self.low=min(a.low,b.low);u=a.low==self.low;v=b.low==self.low
        self.L=u and a.L;self.R=v and b.R
        self.runs=u*a.runs+v*b.runs-int(u and v and a.R and b.L)
        self.mass=u*a.mass+v*b.mass
    def add(self,l,r,k):
        if r<=l:return
        if l==0 and r==self.n:self.move(k);return
        self.push();m=self.a.n
        if l<m:self.a.add(l,min(r,m),k)
        if r>m:self.b.add(max(0,l-m),r-m,k)
        self.pull()
    def cyclic(self,l,r,k):
        if l<r:self.add(l,r,k)
        elif l>r:self.add(l,self.n,k);self.add(0,r,k)
    def count(self):
        if self.low>0:return 0
        assert self.low==0
        return self.runs-int(self.L and self.R and self.runs>1)
    def volume(self):return self.mass if self.low==0 else 0
def brute_count(x):
    return int(all(z==0 for z in x))+sum(z==0 and x[i-1]>0 for i,z in enumerate(x))
def update_arc(T,U,i,j,k,m):
    # open arc interior from endpoint i to j; atom index 2*i+1 through 2*j-1
    T.cyclic((2*i+1)%(2*m),2*j,k)
    U.cyclic(i,j,k)
rng=Random(3434);checks=0;singles=0
for m in range(2,35):
 for _ in range(25):
    w=[rng.randrange(1,10) for i in range(m)]
    T=Node([v for x in w for v in (0,x)]);U=Node(w)
    ac=[0]*(2*m);uc=[0]*m;arcs=[]
    for j in range(42):
        if arcs and rng.randrange(4)==0:
            idx=rng.randrange(len(arcs));i,j=arcs.pop(idx);k=-1
        else:
            i,j=rng.sample(range(m),2);arcs.append((i,j));k=1
        update_arc(T,U,i,j,k,m)
        p=(2*i+1)%(2*m)
        while p!=2*j:ac[p]+=k;p=(p+1)%(2*m)
        p=i
        while p!=j:uc[p]+=k;p=(p+1)%m
        assert all(a>=0 for a in ac+uc)
        assert T.count()==brute_count(ac)
        assert U.count()==brute_count(uc)
        assert T.volume()==U.volume()==sum(z for z,a in zip(w,uc) if a==0)
        assert T.count()>=U.count()
        singles+=T.count()-U.count();checks+=1
print(checks,'exact alternating atom range-add checks;',singles,'singleton observations')
# two touching danger arcs: all open cells bad, two uncovered boundary points.
T=Node([0,1,0,1]);U=Node([1,1]);update_arc(T,U,0,1,1,2);update_arc(T,U,1,0,1,2)
assert T.count()==2 and U.count()==0 and T.volume()==0
print('touching open semicircle example: 2 closed singleton survivors, half-open empty')
from fractions import Fraction as F
def combs(V,r):
    arcs=[((F(i)-r)/v%1,(F(i)+r)/v%1) for v in V for i in range(v)]
    Z=sorted({e for A in arcs for e in A});m=len(Z);I={e:i for i,e in enumerate(Z)}
    w=[Z[(i+1)%m]+(i==m-1)-Z[i] for i in range(m)]
    T=Node([v for z in w for v in (0,z)]);U=Node(w)
    for l,u in arcs:update_arc(T,U,I[l],I[u],1,m)
    return T.count(),U.count(),T.volume(),m
assert combs(list(range(1,14)),F(1,14))[:3]==(6,0,0)
print('AP exact',combs(list(range(1,14)),F(1,14)))
C=combs([300,406,511,652,862,963,1074],F(1,13));assert C[:3]==(1724,1724,F(12208485893419843,38882590600758450));print('source 7+6 prefix exact',C)

```
