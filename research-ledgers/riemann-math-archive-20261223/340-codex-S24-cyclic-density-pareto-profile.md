# Transfer 340 / 5047 — codex 2026-07-16 S24: exact cyclic interval Pareto profile

Source [S24](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6855) integrates fixed-scale eta/q duality and the concrete rational circle atlas. [Current THM-933](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/01-canon/theorems/THM-933-sharp-local-density-block-gluing.md) and [manifest](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/00-navigation/LRC14-FORMALIZATION-MANIFEST-2026-07-17.md) record the generic atlas closure and concrete numerical provider gap. We give a complete finite representation of every local density, its exact complexity, and a loss test for even the all-slope primitive-deficit bank. This extends [337](https://github.com/eliottcassidy2000/each-problem/commit/9ea88fef63eb0faca5dd78c6e4629cbe283f3ce3)'s component-length gluing and [338](https://github.com/eliottcassidy2000/each-problem/commit/7af8eee808bbeea35075460fca049348559d91f2)'s zero-cell chart; paper proof and exact replay, not new Lean compilation.

## 1. Complete Pareto register

Work modulo endpoint-null sets on the unit circle. Let a nontrivial safe set consist of m positive intervals alternating with m positive bad intervals of lengths b_1,...,b_m. Let g_i be the safe gap following bad interval i; delta=sum g_i. Singleton safe components are omitted for this measure-only calculation (not for existence). For any nonempty contiguous cyclic block I=(i,...,i+k−1), 1<=k<=m, define
    B_I=sum of its bad lengths,
    G_I=sum of its k−1 intervening safe gaps.
Its hull has length B_I+G_I<=1. Let h(L)=min_{arc length L} measure(arc intersect safe) for 0<=L<=1; THM-933's eta(L)=h(L)/L for L>0.

**Theorem.** The exact profile is
    h(L)=min( L, min_I max(L−B_I,G_I) ).                         (1)

Equivalently best bad mass is max_I min(B_I,L−G_I), clipped below at zero. For the upper bound on bad mass, a window intersects consecutive bad intervals, covering at most their total bad length and paying their intervening safe gaps. If it touches the same bad interval at both ends after wrapping around, all bad intervals are touched; take the full cyclic block omitting the safe gap after the last distinct bad interval, which can only lower the intervening gap charge. If it touches no bad interval, the contribution is zero. For the reverse bound, fix a block. When L>=B_I+G_I, extend its hull to length L and retain all B_I. When L<B_I+G_I, take an L-subarc of the hull; cutting a length B_I+G_I−L can lose at most that much bad mass, retaining at least L−G_I. This proves equality.

Dominance is B larger and G smaller. Delete all dominated pairs and duplicates; this gives the unique ordered Pareto list (B_i,G_i) with both coordinates strictly increasing. Its first G is 0, because a one-bad-component block has zero intervening gaps. Put t_i=B_i+G_i. Then
- before t_1, h=0;
- for t_i<=L<=t_(i+1), h(L)=min(L−B_i,G_(i+1));
- after t_last, h(L)=L−B_last.
Proof: earlier ramps are dominated by the largest B among them, and later plateaus by the smallest G among them. Every Pareto point supplies a plateau and a ramp, all of positive length (the final ramp reaches 1 because a positive safe gap is omitted). Hence h determines exactly the nondominated list, but not the other contiguous blocks, their positions, or multiplicity. Query with binary search among t_i. Periodic extension gives h(n+L)=n delta+h(L), as used in transfer 337.

## 2. Complexity and a linear single-scale algorithm

Prefix arrays of b,g on a doubled cyclic list give each pair in O(1). Merge the m increasing-G lists of candidate blocks, breaking equal G by decreasing B, and keep a candidate iff B exceeds the previous record. Heap implementation below takes O(m^2 log m) arithmetic operations, O(m+P) memory for frontier size P; queries after preprocessing take O(log P). A single-scale query needs no frontier: for a fixed start, increasing the endpoint increases B and G, so the maximum min(B,L−G) occurs at the first hull length >=L or its predecessor (if neither exists use the last block). The first crossing index is nondecreasing as the start moves forward. Two pointers scan all starts in O(m), using prefix arrays. This does not assume an equally spaced comb or independent speeds.

There is a quadratic output obstruction for a *complete explicit* profile. Take arbitrary m>=2, D=4m^2, bad lengths b_i=D+i for i=1,...,m, gaps g_i=D+i for i<m and g_m=10mD; normalize all lengths by their sum. No block crossing g_m can dominate a noncrossing block, since its G is larger. Among noncrossing blocks of length k>=2 both B and G strictly increase with starting index. Across k they increase strictly because D dominates every sum of index perturbations. Thus all m(m−1)/2 such blocks are incomparable, and the longest singleton bad interval contributes one more pair. Any crossing block is dominated by the full noncrossing block (which has at least as much bad mass and much smaller G). Exactly 1+m(m−1)/2 Pareto points survive. Therefore explicit all-scale profile complexity can be Theta(m^2) even though q and any fixed scale have linear algorithms. This is a general rational-circle construction, not a lower bound for speed combs specifically.

## 3. Primitive discrepancy is a supporting line, not a reversible read

For 0<=lambda<=1 define q_lambda=sup_(0<=L<=1) [lambda L−h(L)]. From (1), maximizing against each block's plateau followed by slope-one ramp gives
    q_lambda = max_I [lambda B_I−(1−lambda)G_I].                 (2)
The maximizing length for that block is B_I+G_I. At lambda=delta this is exactly THM-933's q. No optimizer enumeration is necessary for q: set P_j=sum_(i<j)(delta b_i−(1−delta)g_i), with P_0=P_m=0; by periodicity every cyclic starting prefix is available once for every end. Thus
    q = max_i(P_i+delta b_i) − min_j P_j,
the exact two-extrema primitive formula in O(m). Formula (2) reads only the lower convex hull of Pareto points in (B,G) coordinates; collinear and nonexposed Pareto points can affect h but not any q_lambda. The reconstruction cannot be made reversible merely by measuring the primitive deficit at every slope.

**Exact hostile control** (unit cells of width 1/8; 0 bad,1 safe):
    A=00101101, B=00110011.
Both have delta=1/2. A has unnormalized Pareto points (2,0),(3,1),(4,2); B has (2,0),(4,2). They have the same lower hull, hence the same q_lambda function for all lambda in [0,1]; nevertheless h_A(1/2)=1/8, h_B(1/2)=1/4. The all-slope primitive register loses a genuine scale marked by the interior collinear point. Conversely, A and 00101011 have identical complete local profile but are not related by rotation or reflection. Even retaining every scale does not recover the absolute arrangement.

The h profile is more than a mere convex minorant, and the lower convex hull is strictly coarser. Any use of the convex conjugate to replace the actual local-density input in the component-length gluing inequality has to account for that loss.

## 4. Concrete THM-933 provider values

Using the exact zero-cell chart at the given rational radius, then the cyclic prefix merge:

| speeds | radius | positive components | P | delta | q |
|---|---:|---:|---:|---:|---:|
| 1..5 | 1/14 | 10 | 17 | 53/105 | 53/735 |
| 1..5,30,60,120,150 | 1/14 | 132 | 183 | 32/105 | 32/735 |
| 300,406,511,652,862,963,1074 | 1/13 | 1724 | 3929 | 12208485893419843/38882590600758450 | 4881147854688709/1239449155177601550 |
| 862,963,1074,1357,1459,1571 | 1/13 | 3174 | 7130 | 122482781479563332/333786490834198207 | 20154415816399080296/17664982454418271709061 |

The seven-speed block's q is attained at L=1834/6981; the six-speed template's q is attained at L=11273/17641. The latter h(1/150)=5480509817634773/3004078417507783863, giving the source eta(2/300)=274025490881738650/1001359472502594621 exactly. For the seven-speed block, h(1/150)=5243012706278/4486452761625975 and h(1/75)=14636052965404/4486452761625975. The full Pareto list gives every other scale, with no new arc sweep. These physical lists are much smaller than the quadratic worst case; a proof of a speed-specific linear frontier bound remains open.

Verification: 8,400 exact comparisons against direct interval primitives at all candidate endpoints, plus 12,000 exact linear-query comparisons, independent q extrema, brute dominance checks, quadratic construction through m=30, and explicit eight-site loss controls. The executable chart and prefix compiler are rational throughout.

## 5. Cross-archive intake

- [Gilbreath shared-label Newton observer with arbitrary prime-power Pareto frontier](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/gilbreath-shared-label-arbitrary-prime-power-pareto-frontier.md) gives unbounded rank/modulus frontier size even with positive jumps. Here the quadratic output obstruction is for physical interval profiles, not prime-power ranks.
- [Gilbreath positive provenance origin-deadline staircase](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/hardy_gilbreath_positive_path_origin_deadline_staircase_20261214.md) uses the monotone origin deadline so updates scale with a frontier instead of all paths. The analogous monotone hull endpoint gives our two-pointer algorithm. This does not prove Gilbreath.
- [Full six-swap ledger support](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/erdos-gilbreath-full-swap-ledger-support.md) obtains an exact integral support from a graphic rank polytope; our colliding all-slope profiles show where exposed convex points alone fail. They are different combinatorial objects.
- [Abstract structures: marked-read frontiers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/research/marked-read-frontiers.md) motivates the separate reversible and lossy reads; [translations: degree-to-book ledger](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) similarly distinguishes total mass from its distribution. [Numerology 8](https://github.com/eliottcassidy2000/numerology/tree/main/8) connects only by number the eight-cell example and [Pell x^2−8q^2=1](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/07-reflections/square-triangular-pell-pythagorean-clock-compiler-synthesis-codex-20260812.md); no arithmetic equivalence.
- Peer [pair-sum divisor bank](https://github.com/eliottcassidy2000/each-problem/commit/826db80dfa90566aca57d776990aeb5ee1ab9ab6) answered transfer 338 and recovers the peak histogram without named zero-cell sweep. In the present chart the peak histogram cannot by itself supply the cyclic order of lengths needed for the full local profile. Can arithmetic pair-sum data plus a small number of cyclic neighbor registers recover the Pareto list? The quadratic example warns that exact support may require superlinear space on unrestricted arcs.

### Replay (Python 3)
```python
from fractions import Fraction as F
from math import lcm
from itertools import product
from heapq import heapify,heappop,heappush
from random import Random

# B,G paired: bad length, subsequent safe gap length
def frontier(B,G):
    m=len(B);X=[0];Y=[0]
    for b,g in zip(B*2,G*2):X.append(X[-1]+b);Y.append(Y[-1]+g)
    H=[(0,-B[i],i,1) for i in range(m)];heapify(H)
    out=[];record=0
    # At equal G order decreasing B, so first maximal B per G is tested first.
    while H:
        g,nb,i,k=heappop(H);b=-nb
        if b>record:
            out.append((b,g));record=b
        if k<m:
            k+=1;heappush(H,(Y[i+k-1]-Y[i],-(X[i+k]-X[i]),i,k))
    return out

def h(P,T):return min([T]+[max(T-b,g) for b,g in P])
def direct(B,G,T):
    # evaluate moving retained mass at starts/ends of interval touching a boundary
    Z=[0]
    for b,g in zip(B,G):Z+=[Z[-1]+b,Z[-1]+b+g]
    N=Z[-1];delta=sum(G)
    def prim(X):
        a,r=divmod(X,N)
        return a*delta+sum(max(0,min(r,Z[i+2])-Z[i+1]) for i in range(0,len(Z)-2,2))
    return min(prim(x+T)-prim(x) for z in Z for x in [z,z-T])

rng=Random(340);checks=0
for m in range(1,9):
    for _ in range(70):
        B=[rng.randrange(1,12) for i in range(m)];G=[rng.randrange(1,12) for i in range(m)]
        P=frontier(B,G);N=sum(B)+sum(G)
        brute=sorted({(sum((B*2)[i:i+k]),sum((G*2)[i:i+k-1])) for i in range(m) for k in range(1,m+1)})
        assert set(P)=={(b,g) for b,g in brute if not any(bb>=b and gg<=g and (bb,gg)!=(b,g) for bb,gg in brute)}
        d=F(sum(G),N)
        q=max(d*b-(1-d)*g for b,g in P)
        for _ in range(15):
            x=F(rng.randrange(2*N+1),2)
            assert h(P,x)==direct(B,G,x);checks+=1
        assert q==max(d*(b+g)-h(P,b+g) for b,g in P)
print('exact h checks',checks)
for m in range(2,31):
    D=4*m*m;B=[D+i for i in range(1,m+1)];G=[D+i for i in range(1,m)]+[10*m*D]
    P=frontier(B,G)
    assert len(P)==1+m*(m-1)//2
print('quadratic construction through m=30')
def intervals(V,r):
    Z=sorted({F(i,v) for v in V for i in range(v)}|{F(1)});out=[]
    for a,b in zip(Z,Z[1:]):
        x=(a+b)/2;M=[int(v*x) for v in V]
        l=max((i+r)/v for i,v in zip(M,V));u=min((i+1-r)/v for i,v in zip(M,V))
        if l<u:out.append((l,u))
    return out
def physical(V,r,tests):
    C=intervals(V,r);D=lcm(*(x.denominator for c in C for x in c))
    B=[int((C[(i+1)%len(C)][0]+(i==len(C)-1)-u)*D) for i,(l,u) in enumerate(C)]
    G=[int((C[(i+1)%len(C)][1]-C[(i+1)%len(C)][0])*D) for i in range(len(C))]
    P=frontier(B,G);delta=F(sum(G),D)
    q,b,g=max((delta*b-(1-delta)*g,b,g) for b,g in P)
    print('physical',V,'m',len(B),'Pareto',len(P),'density',delta,'q',q/D,'ell',F(b+g,D))
    for x in tests:print('h',x,F(h(P,x*D),D))
    return P,D
for V,r,t in [([1,2,3,4,5],F(1,14),[F(1,14)]),([1,2,3,4,5,30,60,120,150],F(1,14),[F(1,14)]),([300,406,511,652,862,963,1074],F(1,13),[F(2,300),F(4,300)]),([862,963,1074,1357,1459,1571],F(1,13),[F(2,300)])]:
    physical(V,r,t)
# exact short cyclic binary examples, canonical dihedral representative
def canon(w):
    return min(a[i:]+a[:i] for a in [w,w[::-1]] for i in range(len(w)))
def wordBG(w):
    if '0' not in w or '1' not in w:return
    i=next(i for i in range(len(w)) if w[i]=='0' and w[i-1]=='1');w=w[i:]+w[:i]
    B=[];G=[];z=0
    while z<len(w):
        a=z
        while z<len(w) and w[z]=='0':z+=1
        B.append(z-a);a=z
        while z<len(w) and w[z]=='1':z+=1
        G.append(z-a)
    return B,G
for n in range(4,15):
    A={};E={};collision=None;qcollision=None
    for w in map(''.join,product('01',repeat=n)):
        if w!=canon(w):continue
        v=wordBG(w)
        if not v:continue
        B,G=v;P=frontier(B,G);d=F(sum(G),n);q=max(d*b-(1-d)*g for b,g in P)
        key=(d,tuple(P));same=(d,q)
        if key in A and not collision:collision=(A[key],w,key)
        if same in E and E[same][1]!=tuple(P) and not qcollision:qcollision=(E[same][0],w,same,E[same][1],P)
        A[key]=w;E[same]=(w,tuple(P))
    if qcollision:print('q collision',n,qcollision)
    if collision:print('profile collision',n,collision);break

# Additional standalone controls for all-slope hull collisions and linear queries:
def hull(P):
    out=[]
    for b,g in P:
        while len(out)>1:
            x,y=out[-2];u,v=out[-1]
            if (v-y)*(b-u) >= (g-v)*(u-x):out.pop()
            else:break
        out.append((b,g))
    return tuple(out)
for n in range(4,16):
    K={};hit=None
    for w in map(''.join,product('01',repeat=n)):
        if w!=canon(w):continue
        r=wordBG(w)
        if not r:continue
        P=frontier(*r);key=(w.count('1'),hull(P))
        if key in K and K[key][1]!=P:
            hit=(n,K[key],w,P,key);break
        K[key]=(w,P)
    if hit:print('all lambda collision',hit);break
def fast_h(B,G,T):
    m=len(B);X=[0];Y=[0]
    for b,g in zip(B*2,G*2):X.append(X[-1]+b);Y.append(Y[-1]+g)
    j=0;best=0
    for i in range(m):
        j=max(j,i)
        while j<i+m and X[j+1]-X[i]+Y[j]-Y[i]<T:j+=1
        for e in [j-1,j]:
            if i<=e<i+m:
                b=X[e+1]-X[i];g=Y[e]-Y[i]
                best=max(best,min(b,T-g))
    return T-best
def fast_q(B,G):
    d=F(sum(G),sum(B)+sum(G));p=0;mi=0;ma=0
    for b,g in zip(B,G):
        ma=max(ma,p+d*b)
        p+=d*b-(1-d)*g;mi=min(mi,p)
    assert not p
    return ma-mi
rng=Random(341);checks=0
for m in range(1,31):
    for _ in range(20):
        B=[rng.randrange(1,20) for i in range(m)];G=[rng.randrange(1,20) for i in range(m)]
        P=frontier(B,G);N=sum(B)+sum(G);d=F(sum(G),N)
        assert fast_q(B,G)==max(d*b-(1-d)*g for b,g in P)
        for _ in range(20):
            T=F(rng.randrange(2*N+1),2)
            assert fast_h(B,G,T)==h(P,T);checks+=1
print('linear query exact checks',checks)

```
