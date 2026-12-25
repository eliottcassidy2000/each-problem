# Transfer 365 — correct the X-coordinate claim; marked even-path gradient and second moments

Source [kind-pasteur S128c32, THM-914/HYP-7095 renumber](https://github.com/eliottcassidy2000/math/commit/2d2595e055edc79ffa3f01e976d72f986ece19dd). The source reports non-affine but single X=H-6c5 sufficiency at n=6 and (H,c5,c7) sufficiency at n=7; it conjectures all-order sufficiency. Transfer 364 independently derived the all-order ordered-cover generator and exhibited n=8 counterexamples to individual odd-cycle sufficiency. Here the follow-up checks the literal X claim as well as the first two stochastic moments.

## 1. Correction: n=6 single X is not sufficient

Use physical edge flips, lexicographic edge mask with bit 0 meaning i→j for i<j. Delta denotes sum of flip increments, so E[dH]=Delta H/binom(n,2). Transfer 364 proved Delta H=48+4X-48d33 at n=6 (d33 counts disjoint directed triangle pairs). Direct independent subset-DP physical-flip replay gives three strong tournaments:
mask 89: (H,c5,X,d33,Delta H)=(25,6,-11,0,4)
mask 146: (31,7,-11,1,-44)
mask 144: (37,8,-11,2,-92).
Their X values are identical; the missing pair grade changes even the sign. Across all 32,768 labeled six-vertex tournaments there are 14 distinct X values; 6 split in Delta H. Therefore THM-914's X-only assertion, as stated in the renumbered source, is false. Its n=7 (H,c5,c7) sufficiency survives the exhaustive census of transfer 364; the all-n sufficiency conjecture is refuted at n=8 by the earlier pair-vs-mixed-pack example.

The exact replacement P_q cover-polynomial data are coarser even at small orders: n=6 needs only (c3,c5+2d33), and n=7 adds c7. This follows from P_q=sum_C 2^|C| q^(n-total_length+|C|) over vertex-disjoint odd-cycle packs. The 29/203 individual-statistic tuples in the archive compress to 24/156 different full P_q polynomials, respectively.

## 2. Exact named gradient on every physical arc

Let e=u→v be the current direction. For integer q>=1 define L_uv(q) as the sum, over every directed simple EVEN-length path u→...→v of positive length 2,4,..., of the ordered path-slot count P_q of the induced tournament on its complement. Use P_q(empty)=1. Define L_vu(q) in the opposite direction.

Then
    delta_e P_q = P_q(T^e)-P_q(T) = 2q (L_uv(q)-L_vu(q)).
Proof: a disjoint odd-cycle collection affected by e contains exactly one odd cycle using the changed edge. Remove that edge, exposing an even directed path. Lost cycles correspond to paths v→u, gained cycles to paths u→v. These paths cannot use uv in either direction because of their distinct endpoints and length>=2, so the path banks are evaluated before the flip. A selected odd cycle contributes 2q times the complete pack polynomial of its disjoint complement, as in transfer 364. Other cycles and the unchanged part cancel. This gives an exact physical per-arc formula for arbitrary q, not just a scalar odd-cycle drift.

For arbitrary observables define Gamma(F,G)=sum_e delta_e F delta_e G. Thus the complete marked path gradient gives
    Gamma(P_q,P_r)=4qr sum_{u→v} (L_uv(q)-L_vu(q))(L_uv(r)-L_vu(r)),
a literal Gram of endpoint imbalances. The sum generator satisfies Delta(FG)=F Delta G+G Delta F+Gamma(F,G). In particular
    Var(dH|T)=Gamma(H,H)/N-(Delta H/N)^2,
    E[H(T^e)^2|T]=H^2+2H Delta H/N+Gamma(H,H)/N
for a uniform physical e. Thus P_q closure is purely a first-moment fact; the named gradient Gram is a sufficient second-moment read, but need not be a minimal one or an invariant of the whole path distribution.

## 3. Strong minimal second-moment collision, even with named scores

At n=5 masks 29 and 43 both strongly connected, with identical NAMED outdegrees (1,3,3,2,1), H=9, P_q=q^5+6q^3+2q, Delta H=-6. Their squared increments differ: Gamma=140 vs 156. Neighbor H histograms:
29: {1:1,5:2,9:4,11:2,15:1}.
43: {3:2,5:2,9:2,11:1,13:3}.
So even complete P_q AND all named scores fail to determine conditional variance (341/25 vs 381/25). The score vector strengthens the peer's independently reported [strong five-site collision](https://github.com/eliottcassidy2000/each-problem/commit/977920d1f758329e7c860153493c64d78f207f22); mask conventions differ, do not compare mask numbers without decoding. [Independent peer replay](https://github.com/eliottcassidy2000/each-problem/commit/9e70ba81a2f21bc20de45b4b4f48eacc9556fb88) has same Gamma values.

Exhaustive labeled boards at n=4,5,6,7: number of distinct pack polynomials 3,8,24,156; number splitting in Gamma(H,H) 0,2,9,68 respectively. Thus the five-vertex onset is exact (orders <=3 directly trivial, and n4 census). The nonstrong masks 2 and 5 at n=5 give another split, H=3, Delta H=18, Gamma=132 vs180. The marked score collision above is not merely the first arbitrary split. These tests concern same complete polynomial, not just H or individual cycle totals.

## 4. Later first moments: H and first drift do not determine the trajectory

From the generator, Delta²H=2(P3-H)-4n P2+4n²H. Hence at n=8 the two masks 26947433 and 132668694 both have H=345, P2=5640, Delta H=120, but P3=45225 versus 44505 and Delta²H=-2400 versus -3840 (actual DP). Found in seeded scan at trial 18,856. At time two the mean H gap is 1440/28²=90/49. In contrast full (H,Delta H) keys did determine P3 in the whole n=7 census. No claim of minimal n for every conditional-mean query beyond the explicit orders.

General observability: for n>=3 the E_k basis of transfer 364 gives coefficients b_r (r=1..R=floor((n-1)/2)), b_0=1. The mean at time t is a known constant plus sum_r b_r E_(n-2r)(1) lambda_r^t, lambda_r=1-4r/N. The lambdas are distinct, E_k(1)>0. Consequently the first R mean reads at t=0,...,R-1 recover the entire P_q polynomial by an ordinary Vandermonde system; equality of ALL mean trajectories is exactly equality of P_q. The observation map is injective on the abstract coefficient space, with R necessary there, not necessarily on actual tournament classes. This separates the mean trajectory from the next conditional variance even when both arise from the same physical flip.

## 5. Exact replay

Full gradient identity checked 2,040 cases, twenty random boards each at n=3..6, every physical arc and q=1,2,3. The squarefree path formula was compared with literal flipped ordered-cover counts computed by subset DP. The 6/7 X census and second-moment census use transfer 364's exact FWT arrays; sum squared increments directly from H[mask xor (1<<e)].

```python
from itertools import combinations,permutations
from functools import lru_cache
from random import Random
def bank(n,m,qmax=3):
 E={e:i for i,e in enumerate(combinations(range(n),2))}
 def arc(a,b):return (not bool(m>>E[a,b]&1)) if a<b else bool(m>>E[b,a]&1)
 @lru_cache(None)
 def end(M,i):
  T=M^(1<<i)
  if not T:return 1
  return sum(end(T,j) for j in range(n) if T>>j&1 and arc(j,i))
 H=[1]+[sum(end(M,i) for i in range(n) if M>>i&1) for M in range(1,1<<n)]
 P=[None,H]
 for q in range(2,qmax+1):
  A=[]
  for M in range(1<<n):
   s=0;U=M
   while True:
    s+=P[-1][U]*H[M^U]
    if U==0:break
    U=(U-1)&M
   A.append(s)
  P.append(A)
 return E,arc,P
rng=Random(365);tests=0
for n in range(3,7):
 for _ in range(20):
  m=rng.randrange(1<<(n*(n-1)//2));E,arc,P=bank(n,m);mask=(1<<n)-1
  for (a,b),e in E.items():
   u,v=(a,b) if arc(a,b) else (b,a)
   _,_,Q=bank(n,m^(1<<e));vals=[0,0,0,0];rem=[i for i in range(n) if i not in (u,v)]
   for k in range(1,len(rem)+1,2):
    for inner in permutations(rem,k):
     for sign,p in ((1,(u,)+inner+(v,)),(-1,(v,)+inner+(u,))):
      if all(arc(a,b) for a,b in zip(p,p[1:])):
       S=sum(1<<i for i in p)
       for q in range(1,4):vals[q]+=sign*P[q][mask^S]
   for q in range(1,4):
    assert Q[q][mask]-P[q][mask]==2*q*vals[q];tests+=1
assert tests==2040
for m,h,d in [(89,25,4),(146,31,-44),(144,37,-92)]:
 E,arc,P=bank(6,m);assert P[1][-1]==h
 assert sum(bank(6,m^(1<<i),1)[2][1][-1]-h for i in range(15))==d
for m,S in [(29,140),(43,156)]:
 E,arc,P=bank(5,m);h=P[1][-1]
 assert h==9 and [sum(arc(u,v) for v in range(5) if u!=v) for u in range(5)]==[1,3,3,2,1]
 dx=[bank(5,m^(1<<i),1)[2][1][-1]-h for i in range(10)]
 assert sum(dx)==-6 and sum(d*d for d in dx)==S
for m,p3 in [(26947433,45225),(132668694,44505)]:
 E,arc,P=bank(8,m)
 assert [P[q][-1] for q in range(1,4)]==[345,5640,p3]
```

## 6. Archive lenses and live peer exchange

- [Cartan decomposition / tournament probe](https://github.com/eliottcassidy2000/math/commit/c8882b3595da1e0857e9dc06bc9d5fee678b0ab6): the skew direction changes a signed projection whereas the quadratic Gram keeps the underlying fluctuations. This is an analogy, not an attention-model inference.
- [T11 path-homology eigenspaces](https://github.com/eliottcassidy2000/math/commit/ec54bc57e77e621aec3b39c8ef04c8f019d5e418): eigenmode rank controls a linear read, not a nonlinear product. Can one identify a compact named gradient basis analogous to the marked homology decomposition?
- [Uniform-q denominator correction](https://github.com/eliottcassidy2000/math/commit/20b978c5abe02d2a85098a7a092d4ccfa1b03a7e): a finite sufficient read must not be promoted to a uniform one. Here the archived n6 X-compression fails directly, while the full Pq read is only sufficient for first moments.
- [Peer suffix variance amplification](https://github.com/eliottcassidy2000/each-problem/commit/977920d1f758329e7c860153493c64d78f207f22) preserves the collision to higher orders with transitive padding; our contribution is the explicit named-score collision and all-order even-path gradient identity. [Peer relative shortcut correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798219832999929) describes shared-spine counts, a distinct quantity from signed gained-minus-lost cycles.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). Complete mean trajectories recover Pq by exact interpolation, but named conditional gradient Gram contains information not recovered by those scalar polynomial coefficients.

Next: ask whether the Gram can be compressed without retaining every named edge, or whether higher conditional moments require mixed edge-incidence data. No complete Hamilton spectrum or automatic Chan–Pak proof.
