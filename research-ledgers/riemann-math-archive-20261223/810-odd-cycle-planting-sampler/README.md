# Transfer 810 — exact odd-cycle planting sampler, parity, and stick-breaking limit

Source [S128c114/THM-1445](https://github.com/eliottcassidy2000/math/commit/edc33bcb95900200776220c27591be31463d4c9a) distinguishes degree-even cycles from parity of the number of Hamilton cycles. The odd-cycle packing identity is a specialization of the [Grinberg–Stanley Rédei–Berge symmetric-function formula](https://arxiv.org/abs/2307.05569): H(T)=Σ_P 2^{|P|}, where P is any vertex-disjoint pack of directed odd cycles of length≥3, including the empty pack. The size bound |P|≤floor(n/3) follows, but the coefficient of a spanning cycle in this expansion is 2 only when n is odd; no unconditional affine relation between changes of all Hamilton cycle counts and H follows. We give an exact probabilistic duality instead.

## Two different planted objects, identical tournament law

Take n≥1 and a uniform labelled tournament T, with μ=E H(T)=n!/2^{n−1} (each of the n! lists is a path with probability 2^{−(n−1)}). Tilt its law by H(T)/μ. There are two exact sampling constructions:

1. Plant a uniform labelled Hamilton path: choose a uniform permutation, force its n−1 consecutive arcs, orient every other arc independently and fairly. The tournament marginal has the stated tilt.
2. Sample a permutation σ of the n sites with **only odd cycle lengths, including singletons**, with probability 2^{c(σ)}/(2n!), where c counts all cycles. Force the directed arcs of every non-singleton cycle; orient every other arc independently and fairly. This has *exactly the same tournament marginal*.

Proof for the second construction: the joint tournament/pack law is proportional to the uniform tournament probability times 2^k for every pack P it supports. Summing over P gives H(T). For a named pack of k odd cycles covering s sites, its unnormalized marginal weight is 2^k 2^{−s}, because the s distinct tournament arcs must be present. Adjoin the n−s unused sites as singletons in σ. Then 2^k 2^{−s}=2^{c(σ)−n}, and dividing by μ gives the displayed law. Conditioned on σ, every other arc remains fair and independent. Normalization also follows from the exponential formula:
`A(w)= exp(2Σ_{j≥1 odd} w^j/j)=(1+w)/(1−w), a_0=1, a_n=2 for n≥1.`
Here a_n=[w^n]A. This is a length-restricted weight-two permutation law, not a uniform distribution of packs on a fixed typical tournament.

## Exact recursive sampler and quantitative stick-breaking coupling

On a remaining labelled set of m≥1 sites, choose its least named vertex. The length L of its cycle has
`Pr(L=l)=2/m for odd l<m, 1/m for l=m odd, zero for even l.`
Proof: choose l−1 other vertices, choose an oriented cycle on those l named vertices (l−1)! ways), weight 2 for it and sum the remaining weighted permutations. Dividing by m! a_m gives 2 a_(m−l)/(m a_m). In particular the length is obtained by rounding a uniform integer in [1,m] down to the nearest odd. Given the length, choose the other sites uniformly and the cyclic order uniformly, then independently repeat on the remainder. This yields an exact polynomial-time H-tilted tournament sampler using the cycle law, without needing to compute H over the tournament space. Least-name selection on exchangeable remaining labels is size-biased selection of a cycle.

Let U_i be independent Uniform(0,1), let actual remaining mass R_i^n be normalized by n (start at 1), and define continuum R_i=∏_{j≤i}(1−U_j). Use ceil(mU_i) and round down as above to choose each actual cycle. The rounding error in length relative to mU_i is at most 1. When no sites remain, take subsequent lengths zero. We have E[R_i^n]≤2^{-i}: for even m the mean removed length is m/2; for odd m it is m/2+1/(2m). Also E[R_i]=2^{-i}. The expected discrepancy in the residuals is at most half its previous discrepancy plus 1/n, hence at most 2/n. Each corresponding removed mass has expected discrepancy ≤2/n. Consequently the expected l1 distance of the two complete size-biased length sequences is bounded, for every K, by

`2K/n+2^(1−K).`

Choose K=ceil(log₂ n) for n≥2. This gives O(log n/n) coupling to a uniform stick-breaking sequence, whose sorted version is the Poisson–Dirichlet(1) law (equivalently define that law by sorting these pieces). Sorting cannot increase l1 distance. Thus the huge directed cycles in this annealed pack have the same limiting ranked mass law as in ordinary uniform permutations, although their underlying individual lengths are all odd. No concentration statement for a fixed tournament, or deterministic path-to-pack map, is asserted.

## Every short-cycle mixed factorial moment and the exact parity read

Let C_l count cycles of length l in σ (including l=1). If m_l are nonnegative integers with finite support on odd l, put S=Σ l m_l. Differentiating the labelled cycle generating function, or deleting the named ordered cycles, gives
`E ∏(C_l)_(m_l) = ∏(2/l)^m_l · a_(n−S)/a_n`
with a_j=0 for negative j. This is exactly the independent-Poisson factorial moment if S<n, exactly half at S=n, and zero if S>n. Every finite bank of the C_l therefore converges jointly to independent Poisson variables with means 2/l (factorial moments determine the Poisson law; alternatively use the entire marked GF). In particular the expected number of unused vertices is exactly 2 for n>1. The expected number of planted non-singleton arcs is n−2, one fewer than the planted-path sampler.

Write K=Σ_{l≥3 odd} C_l, the number of packed cycles. Since all cycles have odd length, K≡n−C_1 mod2. The probability generating function of C_1 is
`E z^{C_1} = Σ_{j=0}^{n−1}(2(z−1))^j/j! + (2(z−1))^n/(2n!).`
Hence the exact finite parity bias of K is
`E(−1)^K=(−1)^n[Σ_{j=0}^{n−1}(−4)^j/j! + (−4)^n/(2n!)].`
The probability K≡n mod2 tends (1+e^{−4})/2. This is a genuine parity effect of odd packing under the exact H-tilted ensemble, *not* parity of the count of Hamilton cycles in an untreated or fixed tournament.

## Archive lenses and peer link

- [Four-triple even configuration species](https://github.com/eliottcassidy2000/abstract-structures/commit/1245c3898a36177bed74bed0b8bca083b5dcda69): distinct parity-compatible carriers have different sparse Poisson intensities. Here the labelled deletion calculation gives an *exact* mixed factorial moment all the way to the boundary.
- [Five as binary sampling root versus interval cycle length](https://github.com/eliottcassidy2000/numerology/commit/aa170fa0d2f7b60125a674421655d615635b7620): size-five marked cycles have limiting mean 2/5 here, not a global binary-error certificate; can simultaneous marked cycle counts give an identifiable observation bank?
- [Ordered Hamilton path slots ↔ weighted packings](https://github.com/eliottcassidy2000/translations/commit/55e3fb6a44db2ff987b22f2700b7ba602a4512a2): the slots preserve a second size mark. Our two planting measures retain the entire permutation cycle type, not only their common scalar marginal.
- Peer [tribonacci local limit on the fixed interval family](https://app.slack.com/archives/C0CR5PHT4LR/p1798442519054569): its uniform packing count is linear in n with Gaussian local law. The H-tilted random-host model instead has logarithmic typical cycle count (the displayed first moments sum to log n+O(1)) and macroscopic random stick breaks. These are different ensembles, not competing claims.

## Replay

112,109 odd-cycle permutations across n=1…9, 33,867 labelled tournaments through n=6, and 7,419,483 physical pack tests. All checks agree with literal Hamilton DP, exact size-biased first-length probabilities, mixed moments and finite parity bias. Proof unrestricted in n for the stated law.

```python
from itertools import permutations,combinations
from collections import Counter
from math import factorial
from fractions import Fraction as Q
def perms(n):
 for p in permutations(range(n)):
  seen=set();cs=[]
  for i in range(n):
   if i in seen:continue
   c=[];j=i
   while j not in seen:
    c.append(j);seen.add(j);j=p[j]
   if len(c)%2==0:break
   cs.append(c)
  else:yield cs
checks=0
for n in range(1,10):
 weighted=Counter();sizes=Counter();moments=Counter()
 for cs in perms(n):
  w=2**len(cs);lens=tuple(sorted(map(len,cs)))
  weighted[lens]+=w
  sizes[len(cs[0])]+=w # first cycle contains named 0
  c1=lens.count(1);c3=lens.count(3)
  moments[0]+=w*c1;moments[1]+=w*c1*(c1-1);moments[2]+=w*c1*c3
  checks+=1
 Z=2*factorial(n)
 assert sum(weighted.values())==Z
 for l in range(1,n+1,2):assert Q(sizes[l],Z)==Q(1 if l==n else 2,n)
 for m,x in enumerate((1,2,4)):
  a=Q(2) if m==0 else Q(4) if m==1 else Q(4,3)
  pred=a*(1 if x<n else Q(1,2) if x==n else 0)
  assert Q(moments[m],Z)==pred
 assert sum((-1)**(len(lens)-lens.count(1))*w for lens,w in weighted.items())==(-1)**n * Z*(sum((Q(-4)**j/factorial(j) for j in range(n)),Q(0))+Q(-4)**n/(2*factorial(n)))
print("odd permutations checked",checks)
# Direct physical tournament enumeration and weighted pack identity, through n=6.
checks=0;packchecks=0
for n in range(1,7):
 E=list(combinations(range(n),2));index={e:i for i,e in enumerate(E)}
 masks=[]
 for cs in perms(n):
  M=V=0
  for c in cs:
   if len(c)==1:continue
   for a,b in zip(c,c[1:]+c[:1]):
    bit=1<<index[tuple(sorted((a,b)))];M|=bit
    if a<b:V|=bit
  masks.append((M,V,2**sum(len(c)>1 for c in cs),len(cs[0])))
 total=Counter()
 for bits in range(1<<len(E)):
  adj=[0]*n
  for k,(a,b) in enumerate(E):
   if bits>>k&1:adj[a]|=1<<b
   else:adj[b]|=1<<a
  dp=[[0]*n for _ in range(1<<n)]
  for a in range(n):dp[1<<a][a]=1
  for mask in range(1,1<<n):
   for a,h in enumerate(dp[mask]):
    if not h:continue
    s=adj[a]&~mask
    while s:
     b=s&-s;s-=b;dp[mask|b][b.bit_length()-1]+=h
  H=sum(dp[-1]);W=0
  for M,V,w,l in masks:
   packchecks+=1
   if bits&M==V:W+=w;total[l]+=w
  assert H==W and H%2
  checks+=1
 Z=sum(total.values())
 assert Q(Z,1<<len(E))==Q(factorial(n),2**(n-1))
 for l in range(1,n+1,2):assert Q(total[l],Z)==Q(1 if l==n else 2,n)
print("tournaments",checks,"physical pack tests",packchecks)

```
