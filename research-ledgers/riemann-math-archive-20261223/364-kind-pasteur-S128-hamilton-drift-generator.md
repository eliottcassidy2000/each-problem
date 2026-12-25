# Transfer 364 — all-order Hamilton drift and the cover-polynomial flip generator

Source [kind-pasteur S128 cont.30, HYP-6985](https://github.com/eliottcassidy2000/math/commit/035e094a7474ee51a65411c4e0319c68bce95f13). S128 conjectured the single-arc flip drift affine in H and individual odd-cycle counts. We prove the exact all-order drift, its whole polynomial generator, and show where the proposed coordinate fails.

## 1. Literal drift by two ordered path slots

For tournament T on n>0 vertices write H for its directed Hamilton-path count, N=binom(n,2), and define Delta F(T)=sum over all N physical arcs e of (F(T^e)-F(T)). Thus E[dH|T]=Delta H/N for the uniform physical flip. P_q is the number of ordered q-tuples of vertex-disjoint directed paths whose union is all vertices, allowing empty slots. P_1=H and P_0=0 for n>0.

Every valid Hamilton path is destroyed by exactly n-1 flips. The creations are orders with exactly one wrong adjacent contact; splitting there gives an ordered cover by two nonempty directed paths. Of all P_2-2H such covers, exactly (n-1)H join correctly, with a marked cut of a Hamilton path. Hence
    Delta H = P_2 - 2n H.
No cycle conjecture, isomorphism weighting, or conditioning is required. Quotient metagraph walks that weight distinct neighbors rather than physical arcs are different.

## 2. Full generator closes on P_q

For a valid q-cover the number of internal adjacent contacts is n minus the number of nonempty slots. Summing over all covers gives L_q=(n-q)P_q+qP_(q-1). For a creation, split its unique wrong contact into two nonempty adjacent named slots; there are q ways to choose the original slot, and for each, P_(q+1)-2P_q+P_(q-1) split covers. The ones with correct join are exactly L_q marked valid cuts. Destruction also costs L_q. Thus, for every integer q>=1,
    Delta P_q = q(P_(q+1)-P_(q-1))-2n P_q.
This is a full linear closure of first moments for the entire ordered-cover polynomial, not just H. It is compatible with the earlier E strongification reader P_q(E(T))=qP_(q+1)+q^2 P_q-qP_(q-1), so Delta P_q=P_q(E(T))-(q^2+2n)P_q. The present proof of the drift does not need that separate reader.

## 3. Why the odd-cycle *pack* grading, not odd-cycle totals, is exact

Work in the commutative squarefree ring Q[x_1,...,x_n]/(x_i^2), X diagonal, A the 0/1 adjacency. The generating function for one directed path including empty is R=1+1^t X(I-AX)^(-1)1. All non-simple walks vanish, so [x_all]R^q=P_q. By the rank-one determinant lemma and A+A^t+I=J,
    R=det(I-AX+JX)/det(I-AX)
     =prod_i(1+x_i) det(I+AX)/det(I-AX).
Indeed factor I+X from I+(A^t+I)X, use X(I+X)^(-1)=X, then transpose/cyclic determinant. The trace log expansion leaves twice the sum of simple odd directed cycle monomials (trace/k counts each cyclic order once). Exponentiation therefore selects vertex-disjoint odd-cycle collections. For collection C of r cycles of total length l,
    P_q = sum_C 2^r q^(n-l+r).
In particular H=sum_C 2^r, and
    Delta H = sum_C 2^r (2^(n-l+r)-2n).
Thus length-minus-component grade survives; total number of odd cycles alone, or H, does not. No assumption about protected music or external data; all are combinatorial counts.

Let c3,c5,c7 denote numbers of individual cycles and d33,d35 numbers of unordered vertex-disjoint triangle pairs and triangle-pentagon pairs. The exact small-order formulas in physical generator normalization are:
n=4: Delta H=12-4H.
n=5: Delta H=24-2H-12c5 (i.e. 5 E[dH]=12-H-6c5).
n=6: Delta H=48+4H-24c5-48d33.
n=7: Delta H=96+18H-48c5-60c7-96d33.
The conjectured affine (H,c5) rule already fails at n=6. With lexicographic edge bits e=(i,j), i<j, bit 0 means i→j and bit 1 reverses it, masks 0,2,8 have (H,c5,Delta H)=(1,0,52),(3,0,60),(9,1,60); these pin the candidate 48+4H-24c5. Mask 80 has (27,6,-36), d33=1, whereas the affine candidate gives +12. The extra term -48 is exactly the disjoint triangle-pair grade. There is no same-(H,c5) drift collision at n=6 nor same-(H,c5,c7) collision at n=7 in the full labeled census, but that is weaker than affine dependence.

At n=8 the individual odd-cycle counts AND H together fail to determine drift. Two strong masks 24837889,18711195 both have (H,c3,c5,c7)=(165,10,24,22); the first has (d33,d35)=(10,3), the second (9,4). Their P2 values are 3168,3120 and Delta H values 528,480. The shift of one pack from total length 6 to total length 8 changes the drift by 48 while leaving H and all odd-simple-cycle counts fixed. Found at trial 106 of a seeded uniform mask scan; both boards then replayed independently via Hamilton subset DP, direct physical flips, simple cycle permutations, and reachability. No claim of all n=8 census.

## 4. Exact polynomial eigenbasis and time-dependent drift

The squarefree identity shows P_q is a monic polynomial of degree n with parity n. The flip equation is q(P(q+1)-P(q-1))-2nP(q). Define monic polynomials E_k(z) by
    sum_{k>=0} E_k(z)t^k/k! = ((1+t/2)/(1-t/2))^z.
(The letter E_k here is a polynomial basis, not the strongification operation.) If A(t)=2 atanh(t/2), then tA'(t)=sinh A(t). Apply z(F(z+1)-F(z-1)) to the generating function exp(z A(t)): it gives 2z sinh(A)exp(z A)=2t∂_t exp(z A), hence z(E_k(z+1)-E_k(z-1))=2k E_k(z). This gives exact eigenpolynomials by degree, e.g. E0=1,E1=z,E2=z²,E3=z³+z/2. Expand P_q(T)=sum_{r=0}^{floor((n-1)/2)} b_r(T) E_(n-2r)(q); b_0=1. For even n>0 the lowest available power is degree 2, since no collection covers every vertex with zero remaining power. Each b_r is an eigenfunction of the physical arc-flip sum with eigenvalue -4r. Thus after t uniform flips (integer t>=0),
    E[H(T_t)|T_0=T]=sum_r b_r(T) E_(n-2r)(1) (1-4r/N)^t.
At n>=3 all nonconstant listed eigenvalues have absolute value <1 (n=3 gives -1/3). The mean tends to E_n(1)=n!/2^(n-1), matching the uniform tournament law although the full cube walk is periodic. The same finite expansion gives every first moment E[P_q(T_t)]. This does not give the whole law of H or imply that the projected process is Markov.

## 5. Replay and audit

2,131,008 labeled boards for n=4,5,6,7 checked by exact Boolean Fourier transform using all signs of path and cycle words. In the Walsh cube the physical flip sum multiplies the degree-k coefficient by -2k, independently of the cover counting proof. Verified every stated drift identity and no collision of the specified keys at n=6,7. 1,564 random/exhaustive sampled boards checked their direct disjoint triangle-pair counts against the H expansion. Independent 180 tests of the full q-slot generator for n=3..6 and q=1..n, using exact Hamilton subset DP on every single flip. Code for direct verification of the n=8 witnesses and general q equation:
```python
from itertools import combinations,permutations
from functools import lru_cache
from random import Random
def counts(n,mask):
 E={e:i for i,e in enumerate(combinations(range(n),2))}
 def arc(a,b):
  return (not bool(mask>>E[a,b]&1)) if a<b else bool(mask>>E[b,a]&1)
 @lru_cache(None)
 def end(M,i):
  T=M^(1<<i)
  if not T:return 1
  return sum(end(T,j) for j in range(n) if T>>j&1 and arc(j,i))
 H=[1]+[sum(end(M,i) for i in range(n) if M>>i&1) for M in range(1,1<<n)]
 P=[0]*(n+2);D=H[:];P[1]=H[-1]
 for q in range(2,n+2):
  A=[]
  for M in range(1<<n):
   s=0;U=M
   while True:
    s+=D[U]*H[M^U]
    if U==0:break
    U=(U-1)&M
   A.append(s)
  D=A;P[q]=D[-1]
 return P
for n,m,h,p,d in [(6,80,27,288,-36),(8,24837889,165,3168,528),(8,18711195,165,3120,480)]:
 P=counts(n,m);N=n*(n-1)//2
 assert (P[1],P[2],sum(counts(n,m^(1<<i))[1] for i in range(N))-N*P[1])==(h,p,d)
rng=Random(364);tests=0
for n in range(3,7):
 for _ in range(10):
  N=n*(n-1)//2;m=rng.randrange(1<<N);P=counts(n,m)
  Q=[counts(n,m^(1<<i)) for i in range(N)]
  for q in range(1,n+1):
   assert sum(row[q] for row in Q)-N*P[q]==q*(P[q+1]-P[q-1])-2*n*P[q];tests+=1
assert tests==180
```

Exact Fourier census kernel:
```python
import numpy as np
from itertools import permutations,combinations
def fwt(a):
 b=a.copy();m=1
 while m<len(b):
  v=b.reshape(-1,2*m);x=v[:,:m].copy();y=v[:,m:].copy()
  v[:,:m]=x+y;v[:,m:]=x-y;m*=2
 return b
def expand(n,cycle=0):
 E={e:i for i,e in enumerate(combinations(range(n),2))};a=np.zeros(1<<len(E),dtype=np.int64)
 if cycle:
  paths=(p for S in combinations(range(n),cycle) for q in permutations(S[1:]) for p in [(S[0],)+q+(S[0],)])
 else:paths=permutations(range(n))
 for p in paths:
  A=[(0,1)]
  for u,v in zip(p,p[1:]):
   bit=1<<E[tuple(sorted((u,v)))];s=1 if u<v else -1
   A +=[(m|bit,c*s) for m,c in A]
  for m,c in A:a[m]+=c
 return a
for n in range(4,8):
 a=expand(n);H=fwt(a)//(2**(n-1))
 D=fwt(np.array([-2*int(i).bit_count()*c for i,c in enumerate(a)],dtype=np.int64))//(2**(n-1))
 c3=fwt(expand(n,3))//8
 c5=fwt(expand(n,5))//32 if n>=5 else np.zeros_like(H)
 c7=fwt(expand(n,7))//128 if n>=7 else np.zeros_like(H)
 d33=(H-1-2*(c3+c5+c7))//4
 pred={4:12-4*H,5:24-2*H-12*c5,6:48+4*H-24*c5-48*d33,7:96+18*H-48*c5-60*c7-96*d33}[n]
 assert np.all(D==pred)
 seen={}
 for h,b,c,d in zip(H,c5,c7,D):
  key=(int(h),int(b),int(c))
  assert key not in seen or seen[key]==int(d)
  seen[key]=int(d)
```

## 6. Three archive lenses and peer links

- [Von Staudt and corrected E[H²] overlap](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15): literal shared/conflicting arcs matter. Our result is the first-moment generator; higher moments need their paired path constraints rather than squaring the drift.
- [Lean LRC n=3 residual](https://github.com/eliottcassidy2000/math/commit/3cda80a5adae245d3229626b1b2bd6b2c63cc9dd): a witness can close one residual family without closing the general case. Likewise the n=8 witness closes the insufficiency question without classifying full drift fibers.
- [RatIntervals normalization-free intersection](https://github.com/eliottcassidy2000/math/commit/960f3ed729d1c0a7f6467744eafcb43b1ed29fad): first use a representation with exact composition, then compress. The squarefree multiplication is a literal disjointness test, not an unmarked scalar series.
- [Peer two-key interpolation collision](https://github.com/eliottcassidy2000/each-problem/commit/acc77b758b1c07e5aeeee42cbfc0a328031bcbd8) separates pack counts that keys can merge; [peer invisible-triangle scalar lower bound](https://github.com/eliottcassidy2000/each-problem/commit/2aefac25ff1070b1858c55bc301c9149e20e07c3) keeps the named flip, not just average. Our drift needs exactly the P2 read alongside H, but it is not an efficient oracle for P2 or the scalar lower bound.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), [translations](https://github.com/eliottcassidy2000/translations). The complete P_q polynomial and its eigenbasis coordinates are invertible over Q; evaluation H alone loses the higher grades. The 48 at the n=8 collision is the exact difference of powers 64 and 16 in the two-slot pack weights, not a numerological inference about the Platonic numbers.

Next: characterize which two boards with the same full P_q have different conditional second moments, and test the finite-dimensional eigenbasis as an optimal read for mean trajectories. No Hamilton extremal or exact-count universality result.
