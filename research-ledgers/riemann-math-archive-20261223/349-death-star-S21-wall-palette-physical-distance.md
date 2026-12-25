# Transfer 349 — physical wall palettes, winding quotient and saturation of incoherent movies

Source [death-star S21](https://github.com/eliottcassidy2000/math/commit/f3528a7bba2e36094dafbb88a4723d1063d980da) and [wall movie/Kikuchi reflection](https://github.com/eliottcassidy2000/math/blob/5c9ce40740d34fd7534b33acb3b862b01ed566ae/07-reflections/even-covers-kikuchi-slices-and-the-wall-movie-deathstar-S21.md). The cited [Hypergraph Moore Bound](https://arxiv.org/abs/2607.14068) is revised July 17 in v2 to treat all uniformities k>=3, not only the even case discussed by S21. We do not use the paper's quantitative hypergraph bound, nor propose a cryptographic construction. The later [HYP-7036](https://github.com/eliottcassidy2000/math/blob/5c9ce40740d34fd7534b33acb3b862b01ed566ae/05-knowledge/hypotheses/HYP-7036-movie-palette-code-census.md) correctly identified the event-coordinate cycle code and refuted its distance/coherence conjecture. Here we separate actual wall coordinates from merged event coordinates, give the physical code distance and exact decoder, and show the asymptotic rate and minimum words saturate even for growing short-relation-incoherent primitive cores.

## 1. The physical and event codes are not metrically identical

Fix odd q>=3, k moving positive distinct speeds v_i. The state on an open cell of the time circle is (floor(q {v_i x})) in (Z/q)^k. At each wall crossing event a nonempty runner set I_e increments; simultaneous walls merge into one edge e joining before/after states. Let N be events, V visited states, and W=q sum v_i actual named walls. The movie multigraph is connected because it is one walk covering every edge.

The event-coordinate cycle code C has dimension N-V+1 over F2. For the physical wall palette, map each edge to the disjoint block of its |I_e| named walls. This is injective and is exactly a repetition expansion by nonuniform block lengths. Therefore the physical palette has

    length W, dimension N-V+1, minimum distance min_Cycle sum_{e in Cycle}|I_e|.

In particular HYP-7036's unweighted girth is the **event** distance, not always the wall distance. An arbitrary nonzero even-edge set splits into graph circuits and weights are positive, so the minimal nonzero weighted cycle is a simple multigraph circuit. There are no loops, since any nonempty increment set changes a coordinate mod q. At q>=3, two different forward increments cannot be the reverse of each other, so every physical weight-two codeword is a pair of parallel singleton edges, and conversely.

The direct exact nearest-codeword decoder under arbitrary wall errors is elementary. In an edge block of size r, count z received ones; preferred bit is 1 if z>r/2 (any tie convention). Its unavoidable cost is min(z,r-z); changing the preferred bit costs |r-2z|. The preferred edge set has odd-degree syndrome T. The additional changed-edge set must have boundary T; hence minimum-weight T-join on the movie graph, with edge costs |r-2z|, solves physical nearest-codeword decoding exactly. This is a conventional finite coding observation, not a security system.

The exact weight enumerator also reads the whole metric distinction: sum over vertex signs sigma in {+-1}^V of product_e (1+sigma_u sigma_v z^{|I_e|}), divided by 2^V. Expanding annihilates all subsets with any odd-degree vertex; the surviving terms are exactly the physical palette weights.

## 2. The winding quotient and a chronological basis

On an oriented cycle of the movie, the signed crossing count of runner i is divisible by q because the initial and final section coincide. Modulo two its quotient by q equals the parity of the unsigned number of crossed walls (q odd). Thus forgetting wall indices gives a separate coarse map C -> F2^k; denote its image rank by r_wind.

A direct basis avoids graph cycle enumeration. In the unquotiented chronological N-cycle, every repeated occurrence of a state contributes the interval from that state's first occurrence to that visit, and include the full chronological circle. Their images form a basis of C. Proof: the boundary before quotienting has kernel spanned by the full circle. It maps C onto the subspace of occurrence-vectors having even sum separately in each state fiber, of dimension N-V. Pairing a first occurrence with each later visit is a basis of that subspace, and the named chronological intervals realize these pairs. Thus the N-V intervals plus full circle give exactly the required independent basis.

Consequently the winding rank is computed by XORing the runner parity prefix at each new occurrence with the prefix at its state's first occurrence, and recording the full-period parity v mod2. Gaussian rank on these k-bit vectors gives r_wind, and the coarse silent kernel has dimension N-V+1-r_wind. The source's “no silent cycles” is correct for physical wall labels (injectivity), but is false after forgetting the particular wall names. In fact a pair of parallel singleton edges is always coarse silent.

For [0,1,...,6] at q=7 the physical parameters are [147,1,147], whereas event coordinates give [84,1,84]. On the S21 four cores, the exact event N, states V, wall W, dimension, winding rank, A2 (#weight-two words), wall distance are:

- [50,...,55]: 2114,1113,2205,1002,2,658,2.
- [50,69,96,142,207,294]: 5432,5215,6006,218,3,35,2.
- [48,69,96,144,207,294]: 4746,1582,6006,3165,1,3906,2.
- [1,2,3,4,5,50]: 378,336,455,43,2,28,2.

At [20,...,25], event distance 37 changes to physical wall distance 42. The distinction is numerically realized.

## 3. Universal saturation and an asymptotic theorem for dissociated cores

Let N_i(s) count singleton event edges with source state s and runner i. Then exactly

    A2=sum_i sum_s binom(N_i(s),2).

Pigeonhole lower bound: for N_i=sum_s N_i(s)=q^k a_i+r_i, 0<=r_i<q^k, the ith contribution is at least q^k binom(a_i,2)+r_i a_i, by convexity. The total singleton count is at least q sum v_i - 2q sum_{i<j} gcd(v_i,v_j), since a multiple event of size j>=2 accounts for j physical walls and j<=2 binom(j,2), while shared boundary counts are q gcd. More than k q^k singleton events force physical distance two. This applies without any spectral estimate.

The alphabet is finite, V<=q^k, so event-code rate =1-(V-1)/N tends to one for *every* diverging family at fixed q,k (N>=q max v). This universal saturation cannot itself measure arithmetic coherence globally. There is a stronger result in the other direction: suppose v_i are comparable, Vmax=min/max ratio bounded away from zero, and the shortest integer homogeneous relation supnorm tends to infinity. Then

    N_i(s) = v_i/q^(k-1) + o(v_i) uniformly in s,i;
    N=W-o(W), V=q^k eventually, r_wind=k eventually,
    A2 ~ (q^(2-k)/2) sum_i v_i².

Proof of distribution: at the i-owner's j-th wall put j=r+q u, u modulo v_i. The i-source section is r-1 mod q; the other coordinates are shifted finite rotations (v_f u/v_i + v_f r/(q v_i)). For a bandwidth H product Jackson kernel, a nonzero Fourier vector h on the other k-1 coordinates has zero average unless v_i divides sum h_f v_f. Such a congruence with supnorm<=H supplies a homogeneous relation of supnorm <= max(H,(k-1)H max(v)/v_i). Thus for H→∞ slowly compared to relation height and comparability, the smoothed q-box probability equals Haar exactly. Positivity as in Transfer 347 bounds the error between the actual and smoothed box: each other coordinate's finite marginal is a uniform shifted grid of spacing 1/d_f with d_f=v_i/gcd(v_i,v_f)>H (otherwise a one-leg relation exists). A shift z crosses one of q walls on at most q(||z||+1/d_f) of this grid. Averaging the Jackson kernel gives error <= sum_{f≠i} q(3/(4m)+1/d_f), H=2m-2. The actual full singleton count differs from the all-wall test only at shared walls, <=q sum_{f≠i} gcd(v_i,v_f)=o(v_i). This proves each frequency, with an explicit O(1/H) relative discrepancy. Since each of q^k*k source/direction pairs has positive mass, all states occur and all elementary directed torus edges occur eventually. A q-cycle around each coordinate gives a winding vector supported just on that runner, so r_wind=k. The singleton estimate also yields N/W→1 and the A2 formula. In particular the physical code rate tends to one and its minimum distance to two even in this highly short-relation-incoherent regime.

There are literal primitive families: for even R→∞ take v_i=R^k+R^i, i=0,...,k-1, k>=2. A relation with max coefficient <=(R-1)/2 first forces the coefficient of R^k to vanish; reduction modulo R successively forces all coefficients zero. They are comparable and primitive: gcd(v0,v1) divides gcd(R-1,R^k+1)=1 since R is even. Thus relation height unbounded while the weighted code distance and rate saturate. The proof does not identify coherence in a stronger metric “near dilate” sense. It rules out distance and high rate as scale-uniform invariants of the exact homogeneous relation height.

## 4. An exact small model and the dilation identity

For k=2, coprime e,f and odd prime q, write e=q m+h, 0<=h<q. At each fixed residue r mod q the other phase is a shifted uniform grid of e points; its q section-bin counts are m or m+1. There are q shared walls over the full circle. If h>0 (so e is unit mod q), one collision occurs for each r; on its left bin there are ceil(e/q)=m+1 points before excluding that one wall. Hence the ith singleton multiplicities have q(q-h+1) bins of size m and q(h-1) of size m+1. If h=0, all q shared walls have the same r=0 and traverse all q other bins (f is unit), so q bins have size m-1 and q(q-1) size m. Accordingly the exact number of weight-two words is A(e)+A(f), where

    A(e)=q[(q-h+1)binom(m,2)+(h-1)binom(m+1,2)]  if h>0,
    A(e)=q[binom(m-1,2)+(q-1)binom(m,2)]          if h=0.

For e=c,f=c+1 the shortest arithmetic relation grows, while A2/(c²+(c+1)²) tends to 1/2 exactly as predicted by the theorem. If c>=2q all source states and singleton directions occur, so winding rank two and V=q². The finite bank confirms 831 coprime q=3,5,7 panels.

Under integer dilation d the base event movie repeats d times, so N'=dN, V'=V, W'=dW. The winding image is unchanged: a return in a different copy adds a multiple of the base period vector, already in the old image. Every base singleton-edge multiplicity m becomes d m, giving

    A2(dv)=d² A2(v)+binom(d,2)*N_single(v).

For d>=2 the physical minimum is 2: there exists a singleton edge (e.g. time 1/(q max v) hits only the largest runner), and its copies form a parallel pair. This extends the event-coordinate [THM-901](https://github.com/eliottcassidy2000/math/blob/5c9ce40740d34fd7534b33acb3b862b01ed566ae/01-canon/theorems/THM-901-dilate-rate-law-palette-code.md) by keeping the real wall count, winding quotient, and full multiplicity of weight-two words.

## Three archive lenses and workflow bridge

- [Isothermal braid/pentagon marked tensor](https://github.com/eliottcassidy2000/math/blob/de921378893786754370da50a858db6497a649c0/research/nemenyi-isothermal-braid-pentagon-marked-tournament-tensor.md): a crossing is not just a rebracketing. Here forgetting named walls introduces a winding kernel. Can a marked braid recovery retain the physical edge weights without making each collision a distinct generator?
- [Collatz virtual clock first invisible Ferrers seam](https://github.com/eliottcassidy2000/math/blob/de921378893786754370da50a858db6497a649c0/research/lagrange-collatz-virtual-clock-and-first-invisible-ferrers-seam.md): a zero discrepancy of the coarse clock can hide a change in route. Here the silent winding kernel contains genuine physical cycles. Can the chronological-basis prefix read classify the first invisible Collatz route change in an analogous finite graph without claiming descent?
- [Pointed six bidirected P4 cocycle](https://github.com/eliottcassidy2000/math/blob/de921378893786754370da50a858db6497a649c0/07-reflections/lrc-pointed-six-bidirected-p4-cocycle-and-h1-closure-gate-codex-20260816.md): oriented chain factors cannot be conflated with unmarked cycles. This motivates the signed winding division by the odd section modulus. What additional integral winding data survives beyond parity in the graph's cycle lattice?

The [abstract-structures observation/gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) asks what survives each projection; here event count, physical walls, and winding are three distinct reads. The [translations marked triangle/book-mass bridge](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) retains extra deficits to reconstruct total mass; the present repeated-edge multiplicities yield A2 exactly while rate alone cannot. [Numerology 2](https://github.com/eliottcassidy2000/numerology/blob/main/2/README.md) is the literal first nonzero physical code distance here, not a universal arithmetic period. The peer's [named angle cut code](https://github.com/eliottcassidy2000/each-problem/commit/63abfa59cba8b57bb8dd5b3909e15ce4427700ae) and [minimal sparse correcting bank](https://github.com/eliottcassidy2000/each-problem/commit/80d45a11dc632ac806d8cceab9d7115e0e127b84) are the complementary graphic-code direction: here cycle-code decoding uses T-joins, whereas their cut code uses connectivity. The next meaningful coherence read may be the distribution of projected winding vectors *below a normalized time/size threshold*, rather than an unconstrained minimum circuit.

## Replay

Nine six-runner banks with exact weighted girth and winding rank, 149 consecutive two-runner banks, four additional large two-runner runs, and 831 distinct coprime pair/q exact weight-two panels. Python standard library. The spectral saturation theorem is symbolic, not extrapolation from these small cases.

```python
from collections import defaultdict,Counter
from itertools import combinations
from math import lcm,gcd,comb
import heapq

def gf2rank(vals):
    rows={}
    for x in vals:
        while x:
            k=x.bit_length()-1
            if k in rows:x^=rows[k]
            else:rows[k]=x;break
    return len(rows)
def movie(v,q=7):
    k=len(v);D=q*lcm(*v);ev=defaultdict(int)
    for i,a in enumerate(v):
        for p in range(q*a):ev[p*(D//(q*a))]|=1<<i
    st=(0,)*k;where={st:0};prefix=0;wind=[];ed=[];single=Counter()
    for p,mask in sorted(ev.items())[1:]+[(D,ev[0])]:
        nxt=tuple((x+(mask>>i&1))%q for i,x in enumerate(st))
        ed.append((st,nxt,mask))
        if mask.bit_count()==1:single[st,mask.bit_length()-1]+=1
        prefix^=mask
        if nxt in where:wind.append(prefix^where[nxt])
        else:where[nxt]=prefix
        st=nxt
    assert st==(0,)*k
    N=len(ed);V=len(where);W=q*sum(v)
    assert sum(a[2].bit_count() for a in ed)==W
    assert len(wind)==N-V+1
    r=gf2rank(wind);A2=sum(comb(x,2) for x in single.values())
    return ed,single,(N,V,W,N-V+1,r,A2)

def girth(ed):
    adj=defaultdict(list)
    for j,(a,b,m) in enumerate(ed):
        w=m.bit_count();adj[a].append((b,j,w));adj[b].append((a,j,w))
    best=sum(m.bit_count() for a,b,m in ed)
    pp=defaultdict(list)
    for a,b,m in ed:pp[tuple(sorted((a,b)))].append(m.bit_count())
    for x in pp.values():
        if len(x)>1:best=min(best,sum(sorted(x)[:2]))
    if best==2:return 2
    for j,(a,b,m) in enumerate(ed):
        w=m.bit_count();d={a:0};Q=[(0,a)]
        while Q:
            x,u=heapq.heappop(Q)
            if x+w>=best:break
            if x!=d[u]:continue
            if u==b:best=x+w;break
            for z,i,c in adj[u]:
                if i==j or x+c+w>=best:continue
                if x+c<d.get(z,best):d[z]=x+c;heapq.heappush(Q,(x+c,z))
    return best

for v in [(1,2,3,4,5,6),(10,11,12,13,14,15),(20,21,22,23,24,25),(50,51,52,53,54,55),(50,69,96,142,207,294),(48,69,96,144,207,294),(1,2,3,4,5,50),(2,3,5,7,11,13),(10,15,25,35,55,65)]:
    ed,si,z=movie(v)
    print(v,'N,V,W,K,wind,A2',z,'d_wall',girth(ed))
for c in range(2,151):
    ed,si,z=movie((c,c+1))
    if c>=14: assert len(si)==2*7**2 and z[4]==2 and z[1]==49
    assert z[5]==sum(comb(x,2) for x in si.values())
print('149 two-runner banks')
# Exact formula on two runners for c>=14: count in each state differs from c/7 or (c+1)/7 by <=2.
for c in [20,100,1000,10000]:
    ed,si,z=movie((c,c+1));print('2-runner',c,z,'A2/sumsq',z[-1]/(c*c+(c+1)**2))
    for (s,i),count in si.items():assert abs(count*7-(c+i))<=14
def exact_A(e,q):
    m,h=divmod(e,q)
    if h:return q*((q-h+1)*comb(m,2)+(h-1)*comb(m+1,2))
    return q*(comb(m-1,2)+(q-1)*comb(m,2))
C=0
for q in (3,5,7):
    for a in range(1,31):
        for b in range(a+1,31):
            if gcd(a,b)!=1:continue
            ed,si,z=movie((a,b),q)
            assert z[5]==exact_A(a,q)+exact_A(b,q),(q,a,b,z[5],exact_A(a,q)+exact_A(b,q))
            C+=1
print(C,'coprime two-runner exact A2 panels')

```
