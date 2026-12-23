# S184 — complete relative-atom classification for coloured prime-hole ideals

**Proved all-order, finite exact controls.** Extends [S184 infinite bounded-degree hole modules](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/nearby/NOTE.md) from a common rank cutoff or arbitrary prime holes to distinct pure-color rank cutoffs. No consequence for global Chan–Pak, Collatz or odd-perfect existence.

Partition the primes into finitely many disjoint classes P_i (empty parts allowed). Give each color i a nonnegative integer cutoff K_i. Let H consist of every integer n≥2 whose prime factors are all one color i and whose total multiplicity Omega(n) is ≤K_i. This includes an unmarked part if K_i=0. Mixed-color integers are never holes. The retained carrier is S={2,3,...} minus H. Follow S184: artificial weak atoms are retained composites without any two retained proper factors; artificial strict atoms have an ambient unequal proper factor pair but none with both factors retained. In particular ambient primes and prime squares with no strict pair must not be counted as strict atoms.

## 1. Full classification

Let r_i=Omega of the color-i part of n. Write the positive color counts only.

**Single color i, total rank a.** If K_i≥1, weak atoms are exactly K_i+1≤a≤2K_i+1. Strict atoms are the same except delete all prime squares, and add all p^(2K_i+2) in this color. If K_i=0, no artificial atoms of either type. This is inherited from S184's rank-ideal proof applied within a pure color; divisor pairs do not introduce new primes.

**Exactly two colors i,j.**

- Counts (1,1): both weak and strict iff at least one cutoff is positive.
- Counts (a,1) with a≥2, repeated color i and singleton color j: both weak and strict iff
     
      a≤K_i  OR  (a=K_i+1 AND K_j≥1).
   
  The multiplicities inside the repeated color can be arbitrary; the actual primes need not coincide.
- Counts a,b≥2: no weak atoms. The only strict atoms are n=p²q² with p∈P_i,q∈P_j, K_i,K_j≥1, and max(K_i,K_j)≥2.

**Three colors:** the only atoms, both weak and strict, are pqr with one prime in each of three marked colors (all their cutoffs at least one).

**Four or more colors:** no atoms.

## 2. Proof

In mixed colors all n are retained. In the (1,1) case there is a unique strict pair. For (a,1), any proper factorization has one pure i-factor, either of rank at most a−1 (other factor mixed, hence retained), or rank a (other factor the singleton color-j prime). Every rank from 1 through a−1 occurs: use a submultiset of that size. Thus the former splits are all blocked iff a−1≤K_i; the last is blocked iff a≤K_i or K_j≥1. This proves the exact test, including both colors with K=0. No split is diagonal because one part contains the unique color-j factor and the other does not.

If the two colors have at least two copies each, split off a mixed pair and leave a mixed complement, proving failure of weak atomicity. At total rank≥5, the ranks of the two factors are unequal, so strict atomicity also fails. At (2,2) rank4, every mixed pair split is diagonal only if the two primes *in each individual color* coincide: otherwise choose different submultisets in those colors to obtain unequal mixed factors. This forces p²q². Its other proper splits are p|pq², q|p²q, and p²|q². The first two are blocked precisely when both colors have positive cutoffs, and the last is blocked iff at least one cutoff is ≥2. These are all unequal pairs and the displayed criterion follows. In particular the mixed strict exception is *not* just a pure prime fourth power.

At ≥3 colors and total rank≥4, find two disjoint mixed pairs: if four distinct colors exist use them, otherwise use two occurrences of a repeated color, pairing with the other two colors. Split off one pair and leave the other in the complement. At rank≥5 this is an unequal proper retained split. At rank4 the two mixed pairs have different actual prime multisets (either four colors, or the two differing singleton colors), so it is still unequal. At rank3 with three colors all complements of single primes are mixed retained semiprimes; all three primes must be holes. This proves all cases, not just a rank bound. All pure and mixed families are disjoint by color support and rank.

## 3. Exact collision-free Dirichlet series

For real s>1, set Q_i(s)=Σ_(p∈P_i) p^(−s). Let B_{i,a}(s)=Σ_(Omega(n)=a, support⊂P_i) n^(−s), with B_{i,0}=1. The standard Euler/symmetric-function generating series is

    Σ_(a≥0) B_{i,a}(s)t^a = exp(Σ_(r≥1) Q_i(rs)t^r/r).

Write I={i:K_i≥1}. The classification gives the weak series exactly:

    D_W =
       Σ_(i∈I) Σ_(a=K_i+1)^(2K_i+1) B_{i,a}
     + Σ_(i<j; i∈I or j∈I) Q_i Q_j
     + Σ_(i≠j; i∈I) Q_j (Σ_(a=2)^K_i B_{i,a} + [j∈I] B_{i,K_i+1})
     + Σ_(i<j<k; i,j,k∈I) Q_i Q_j Q_k.

The inner sum is empty for K_i=1. The ordered i≠j sum designates the repeated color, so no semiprime is double-counted and no repeated singleton permutations arise. The strict series is

    D_T = D_W
       − Σ_(i:K_i=1) Q_i(2s)
       + Σ_(i∈I) Q_i((2K_i+2)s)
       + Σ_(i<j; i,j∈I; max(K_i,K_j)≥2) Q_i(2s) Q_j(2s).

Every extra term corresponds to one strict diagonal exception; the sum has no collision multiplicities. The new mixed square-square term is essential. Both corrections stay bounded as real s→1+ even when the color classes are infinite.

If there is just one marked color at positive K and one unmarked color, put Q for marked prime sum and P for all primes. The general result simplifies to

    D_W=(P−Q) Σ_(a=1)^K B_a(Q) + Σ_(a=K+1)^(2K+1) B_a(Q),
    D_T=D_W−[K=1]Q(2s)+Q((2K+2)s).

This strictly extends S184's K=1 arbitrary prime-hole transition. Suppose Q(s)~c L^α, L=log(1/(s−1)), c>0, 0≤α≤1. For α>0, the generating expansion gives B_a=Q^a/a!+O(Q^(a−2)+1), since nontrivial cycle lengths use bounded Q(rs), r≥2. Also P~L by the Euler product. Therefore both weak and strict series have leading asymptotic:

- 0<α<1/(K+1): (c^K/K!) L^(1+Kα).
- α=1/(K+1): (c^K/K!+c^(2K+1)/(2K+1)!) L^((2K+1)/(K+1)).
- 1/(K+1)<α≤1: (c^(2K+1)/(2K+1)!) L^((2K+1)α).

For α=0, Q(s)→c and every B_a tends to its exact finite value at s=1. The leading coefficient of L is Σ_(a=1)^K B_a(1), **not** c^K/K!, because repeated-prime corrections need not vanish when Q is bounded. The α=1 case is pure-color dominated regardless of whether the unmarked prime sum is asymptotically zero. Thus the crossover is now Q of order P^(1/(K+1)), with K=1 recovering S184's sqrt(P) boundary. This is conditional on the prime-weight profile, not a proof that any proposed prime class has that profile.

## 4. Independent exact verification

For primes 2,3,5,7, exhaust all 4^4=256 assignments to colors with cutoffs 0,1,2,3 and all 490 exponent multisets of total rank 2 through8. For each, enumerate proper divisors without regard to the classifier and check both definitions. All 125,440 classifications matched, including strict p²q² and pure-prime cases. The all-order proof above is independent of this finite range.

Here is the essential literal divisor loop to reproduce the classification tests, using exponent vectors instead of trial division:

```python
from itertools import product
def hole(a,col,K):
    I={col[i] for i,v in enumerate(a) if v}
    return len(I)==1 and sum(a)<=K[next(iter(I))]
def direct(a,col,K):
    if hole(a,col,K):return False,False
    rows=[]
    for b in product(*(range(v+1) for v in a)):
        if b==(0,)*len(a) or b==a:continue
        c=tuple(x-y for x,y in zip(a,b))
        rows.append((b==c,hole(b,col,K) or hole(c,col,K)))
    return all(k for _,k in rows), any(not z for z,_ in rows) and all(z or k for z,k in rows)
def classify(a,col,K):
    r=[sum(v for i,v in enumerate(a) if col[i]==j) for j in range(len(K))]
    J=[j for j,v in enumerate(r) if v]; n=sum(a)
    primepower=sum(v>0 for v in a)==1
    if len(J)==1:
        i=J[0]; k=K[i]; w=k>=1 and k<n<=2*k+1
        return w,(w and not(n==2 and primepower)) or (k>=1 and n==2*k+2 and primepower)
    if len(J)==2:
        i,j=sorted(J,key=lambda i:r[i],reverse=True); x,y=r[i],r[j]
        if x==y==1:
            w=K[i]>0 or K[j]>0;return w,w
        if y==1:
            w=x<=K[i] or (x==K[i]+1 and K[j]>0);return w,w
        z=(x==y==2 and sorted(v for v in a if v)==[2,2]
           and min(K[i],K[j])>=1 and max(K[i],K[j])>=2)
        return False,z
    w=len(J)==3 and n==3 and all(K[i]>0 for i in J)
    return w,w
a_list=[a for a in product(range(9),repeat=4) if 2<=sum(a)<=8]
assert len(a_list)==490
checks=0
for col in product(range(4),repeat=4):
    for a in a_list:
        assert direct(a,col,(0,1,2,3))==classify(a,col,(0,1,2,3))
        checks+=1
assert checks==125440
```

## 5. Archive connections

- [THM-2433 operation-fibre deletion incidence/startup scar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2433-operation-fibre-deletion-incidence-and-startup-scar.md): weak versus strict diagonal matters. The mixed p²q² family is a new literal diagonal obstruction.
- [THM-2500 finite-hole prime rays and cover bounds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2500-finite-hole-relative-atoms-prime-rays-and-cover-bounds.md): a bounded height parameter is inadequate for infinite pure color ideals; the rank classification works without bounding prime sizes.
- [S84 F=U+S fresh-prime divisor frontier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session84_guarded_unification_20261028/FUS_DIVISOR_FRONTIER.md): the addition of a fresh prime changes the actual divisor-type inventory; our singleton outsider changes the repeated-color capacity threshold by one exactly when the outsider is itself a hole. This is a related combinatorial distinction, not a proof of the F=U+S classification.
- Peer [S219 smooth maximum-component unique multiset](https://github.com/eliottcassidy2000/each-problem/commit/39b9b90634017a69f5dea546e01a60aeb496ebd8) stresses actual factor multiplicities rather than mere support; the four-factor diagonal exception here requires the two repeated primes literally equal inside colors, not merely matching color counts. Peer S92's divisor clone inversion similarly distinguishes joint and marginal fiber histograms.

Support-repository lookups for relative atoms, prime hole and 2K+1 yielded no further direct record. In this same chronological session, S184's earlier no-wrap OPN compiler was recovered and explicitly credited in the previous S177 note (the no-wrap part there is rediscovery, not historical novelty).
