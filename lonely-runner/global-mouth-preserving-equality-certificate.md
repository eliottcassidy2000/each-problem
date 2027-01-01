# Global equality conditional on preserving the four drop-6 mouths

Source: [THM-542](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-542-lrc14-one-tail-mouth-retention.md), codex S35. The one-tail theorem identified one harmless additional pocket. Here we allow every positive integer speed, no AP-tail assumption, and classify exact equality *conditional on preserving the entire known mouth*. This closes neither arbitrary-core mouth retention nor the unrestricted Lonely Runner problem.

Let I be the union of four open intervals

    (29/182, 9/56), (29/168, 27/154),
    (127/154, 139/168), (47/56, 153/182).

Write G_S={t mod1: ||vt||>1/14 for every v in finite S⊂positive integers}.

**Theorem.** If I⊂G_S and |S|≤12, then |G_S|=|I|=7/858 if and only if S=[1,13] minus {6}. Every other such set has strictly extra mass (at least 1/1156176 by the atomic wall certificate below). This includes arbitrary non-AP speed sets and does not require primitivity.

## Proof

Each speed r must keep both positive-side intervals entirely in a single good tooth; reflection covers the other two. The longer interval has length 5/1848, and any good tooth has length 6/(7r). Thus r<=floor((6/7)/(5/1848))=316, regardless of the other speeds. For each of the two intervals (a/b,c/d), the precise test uses k=floor(ra/b):

    14(ra-kb)>=b,   14(rc-kd)<=13d.

Equality at an outer endpoint is harmless because the intervals are open. This gives exactly 104 admissible speeds. The original twelve are among them.

Sweep all rational left and right walls (14j±1)/(14r) of those 104 speeds, including the circle endpoints. Every open atomic interval has a literal mask B of admissible speeds that are bad there. Empty masks form exactly I up to endpoints: all admissible speeds preserve I, and the original twelve already cover every open interval outside I by THM-541 (also directly verifiable by the same sweep). A subset S with |S|<=12 has no extra mass precisely when it hits every nonempty B. If mask A is a subset of mask B, hitting A already hits B, so keep only inclusion-minimal masks. There are 9,691 distinct nonempty masks and 2,146 inclusion-minimal masks.

The following finite exact branching certificate shows there is a unique hitting set of size at most twelve. At each node delete forbidden speeds from each remaining clause, and fail if a clause becomes empty. A greedy packing of disjoint clauses bounds below the required remaining number of speeds. Branch on the smallest clause. Order options by the number of currently covered clauses; in branch j select its j-th option and forbid all earlier ones. This exhausts every cover because it must contain a first selected option from that clause. After choosing an option delete all satisfied clauses. Stop when no clauses remain, and reject any unsatisfied node at depth twelve. The replay explores 8,069 nodes (stable order below) and returns only the original collar. Thus there is no smaller cover or other equality set of size twelve.

The shortest positive atomic length outside I is 1/1156176; any non-cover leaves at least one such whole open atom safe. This gives the stated strict extra mass gap. Isolated endpoints do not influence the measure.

## Exact reproducible certificate

```python
from fractions import Fraction as F

S=[]
for r in range(1,317):
    ok=True
    for a,b,c,d in [(29,182,9,56),(29,168,27,154)]:
        k=r*a//b
        ok &= 14*(r*a-k*b)>=b and 14*(r*c-k*d)<=13*d
    if ok: S.append(r)
assert len(S)==104

ev=[]
for i,r in enumerate(S):
    for j in range(r):
        ev.append((F(14*j+1,14*r),i,-1))
        ev.append((F(14*(j+1)-1,14*r),i,1))
ev.sort(key=lambda row:row[0])
act=(1<<len(S))-1; last=F(0); E={}; min_gap=F(1); empty=F(0)
i=0
while i<len(ev):
    t=ev[i][0]
    if t>last:
        if act:
            E.setdefault(act,None)
            min_gap=min(min_gap,t-last)
        else: empty+=t-last
    while i<len(ev) and ev[i][0]==t:
        _,j,d=ev[i]; i+=1
        if d<0: act &= ~(1<<j)
        else: act |= 1<<j
    last=t
if last<1:
    if act:
        E.setdefault(act,None)
        min_gap=min(min_gap,1-last)
    else: empty+=1-last
assert empty==F(7,858)
assert len(E)==9691 and min_gap==F(1,1156176)
C=[]
for b in sorted(E,key=int.bit_count):
    if not any(a&b==a for a in C): C.append(b)
assert len(C)==2146
B=[1<<i for i in range(len(S))]
nodes=0; solutions=[]
def dfs(C,sel,forbid,depth):
    global nodes
    nodes+=1
    if not C:
        solutions.append([s for s,b in zip(S,B) if sel&b])
        return
    if depth==12: return
    D=[]; m=len(S)+1; best=0; union=0; pack=0
    for b in C:
        a=b&~forbid
        if not a: return
        k=a.bit_count()
        if k<m: m,best=k,a
        D.append(a)
        if not a&union:
            union|=a; pack+=1
            if pack>12-depth: return
    opts=sorted((b for b in B if b&best),
                key=lambda b:-sum(bool(a&b) for a in D))
    for b in opts:
        dfs([a for a in D if not a&b],sel|b,forbid,depth+1)
        forbid|=b

dfs(C,0,0,0)
assert nodes==8069
assert solutions==[[1,2,3,4,5,7,8,9,10,11,12,13]]
```

The exact mask certificate is considerably more restrictive than the endpoint-owner requirements alone (the necessary singletons/pairs include {13}, {11,12}, {12,180}, {11,165}, {5,12}). This is an explicit finite reduction of the previously conditional equality problem after mouth retention, and it would apply to any arbitrary twelve-speed core satisfying that geometric hypothesis. Without I⊂G_S, this argument cannot bound |G_S|.
