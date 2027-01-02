# S40: all odd composite cyclic cells — regular-block Burnside and stabilizer tariffs

Transfer 1104/5047. Read the actual pinned [S40 source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session40_marked_ports_square_sum_20261023): synthesis, marked endpoints and path transport, prime matching and regular cross-block formulas, five-cell repair, endpoint-only hostile, square-sum and Hopf incidence, and conditional Hessian. The prime formulas genuinely use prime order; here is an exact extension to every odd cell length.

## Theorem: all regular cross-block counts

For odd n≥3, take two cyclic interval tournaments R_n, each on Z/n with positive steps 1,...,(n−1)/2. Let B be their binary cross-matrix, every row and column of sum k, where 0≤k≤(n−1)/2. Scores distinguish the two cells. The short arc i→i+1 is intrinsic (it has (n−3)/2 common outneighbors), and so Aut(R_n)=C_n even for composite n. Hence the ordinary isomorphism action is independent cyclic translations of rows and columns. Converse followed by exchanging the cells and negating internal labels sends B_ij to B_(-j,-i). Every nonuniform layer is strong (both shores strong and both cross directions); uniform layer contributes one to each count.

Let s,t divide n, g=gcd(s,t), R=n/s, C=n/t. Write [x^k y^k] for the coefficient with exponent k on EVERY variable, and define

A(s,t) = [x^k y^k] ∏_(i=1..R,j=1..C) (1+x_i^(t/g)y_j^(s/g))^g.

For d|n and c=n/d, define

S(d) = [x^k] ∏_(i=1..c)(1+x_i)(1+x_i²)^((d−1)/2) ∏_(i<j)(1+x_i x_j)^d.

Then ordinary isomorphism count N, self-converse ordinary count F, converse-merged count M are exactly

N = n^(−2) Σ_(s,t|n) φ(s)φ(t) A(s,t);
F = n^(−1) Σ_(d|n) φ(d) S(d);
M = (N+F)/2.

Proof of ordinary formula. A translation (a,b) whose row and column shifts have orders s,t partitions rows and columns into their own orbits. In one such row/column rectangle there are g cell orbits of length lcm(s,t); choosing one contributes t/g to each row degree and s/g to each column degree. Thus the indicated coefficient counts the fixed matrices, with no implicit independence between margins. There are φ(s)φ(t) translation pairs with those orders. Burnside gives N.

Proof of converse formula. The coset fixed equation B_ij=B_(-j-b,-i-a), after relabeling column j'=-j-b, becomes invariance under τ(i,j)=(j,i+h), h=a-b. Its square is simultaneous translation by (h,h). If h has order d, quotient the actual labels into c cosets of <h>; choose coordinates z mod d so each step h adds one. The simultaneous-translation orbits in each ordered coset pair (r,s) are labeled by relative displacement w=z_j-z_i. In these actual quotient labels τ exchanges (r,s,w) with (s,r,1−w). For r≠s each paired orbit costs one at both corresponding row degrees; there are d such independent choices. For r=s exactly one displacement solves 2w=1 mod d (d odd), contributing one unit if chosen; the other (d−1)/2 pairs cost two. Thus S(d) counts the fixed matrices. There are nφ(d) coset elements with h of order d, and the average of converse-coset fixed counts equals the number of self-converse ordinary orbits. This can be seen by Burnside on the extended group of size 2n². The prime formula is recovered at d=1 and d=n, and the mixed-order terms are essential at composite sizes.

## Matching specialization, exact automorphism denominator

For k=1 the formulas simplify further. Write C_d=d^(n/d)(n/d)! (centralizer size of a permutation consisting of n/d d-cycles). Translating the matching permutation q by (a,b) fixes it iff q conjugates t_a to t_b. This is possible iff their orders agree, and then exactly C_d conjugators exist. Define

Q(d,c)=Σ_(j=0..floor(c/2)) c! d^j/[(c−2j)! 2^j j!].

N = Σ_(d|n) φ(d)^2 C_d/n²;
F = Σ_(d|n) φ(d) Q(d,n/d)/n.

Indeed a square root of translation of order d commutes with that translation, permutes its c cycles in an involution, and on every paired pair has d phase choices, with the other phase forced. Unpaired cycles have a unique square root since d odd. This is the literal marked phase count, not merely the number of pairings.

For every matching q, its stabilizer in C_n×C_n projects injectively to both sides (a nontrivial translation cannot fix an individual matched image). Thus it is the graph of an isomorphism between the two unique subgroups of some order d. Let B_d=φ(d)C_d. B_d counts labeled permutations whose automorphism group has order divisible by d: choose the slope (φ(d) possibilities) and an equivariant bijection on the c orbits (c! choices, d independent shifts per orbit). The slope is unique for any such q. By divisor inversion, E_d=Σ_(d|e|n) μ(e/d) B_e counts those with exact order d. Their ordinary class count is d E_d/n². Each Hamiltonian-path presentation fibre has weight H(T)/d, because a tournament automorphism fixing an ordered Hamilton path is trivial. Converse sends the stabilizer slope u to u^(−1); a self-converse matching with full stabilizer therefore has slope u²=1 mod n, not just ±1 when n has several distinct prime divisors. In particular the affine full-stabilizer layer has 2^ω(n) self-converse classes. This explains why changing a field of prime order to a composite cyclic group materially changes the fibre ledger.

## Exact checks

For n=9, matching orbit counts by stabilizer order 1,3,9 are 4476,10,6; self-converse counts in those strata are 284,8,2 (actual quotient enumeration of all 40320 normalized permutations). Therefore N=4492, F=294, M=2393. For n=15 the full matching formula gives 5,811,886,656 ordinary classes, 689,996 self-converse, and automorphism strata (d=1,3,5,15) = (5,811,885,808,776,64,8). The n=15 numbers are formulas, not exhaustive enumeration.

Regular n=9:
|k|N|F|M|
|-:|-:|-:|-:|
|1|4492|294|2393|
|2|177755548|78714|88917131|
|3|148466434316|2693774|74234564045|
|4|3889276563668|14883290|1944645723479|

The coefficient recurrences recover every S40 prime layer at 3,5,7. Literal regular matrices n=3,5 were compared against every translation and twisted transpose (64,872 fixed tests); 35,360 literal orbit subsets at composite n=9 check representative translations and twist orders 3,9, including all degree layers. Independent permutation orbits at 3,5,7,9. Scope: these count two specified regular cyclic cells and do not settle native all-tournament metagraph wiring, Chan–Pak or Sierpiński number minimality.

## Other source lenses

- [Released rational witnesses](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12345): as with the exact unit residues at a released denominator, the order of actual translation determines the available fibre, not merely whether it is nonzero.
- [Odd/even covering-min split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34567): oddness is substantive (2w=1 has unique solution); primality is not necessary for the new count.
- [Balanced augmentation lattice and rooted perspective](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57001): retaining the marked relative displacement instead of undifferentiated support is the exact analogue here.
- [Shared height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md): both row and column capacities on the same cell orbit; independent basis/slot transformations would lose the incidence tariff.
- [Cauchy's exact gap equality](https://github.com/eliottcassidy2000/each-problem/commit/e8753586bd6730063d66fcbef680dfbe655cc569) likewise needs unit classes at a named denominator. Here composite orders separate stabilizer strata; this is not a gap theorem.

Next: classify stabilizers for degree≥2 regular blocks (projections need not inject, since repeated incidence rows can occur); a pair of marginal order distributions will not recover correlated stabilizer subgroups in C_n².

## Reproducible exact Python

```python
from itertools import permutations
from math import gcd,factorial
from collections import Counter
def div(n): return [d for d in range(1,n+1) if n%d==0]
def phi(d):return sum(gcd(i,d)==1 for i in range(d))
def Q(d,c):return sum(factorial(c)*d**j//(factorial(c-2*j)*2**j*factorial(j)) for j in range(c//2+1))
def formula(n):
 D=div(n)
 B={d:phi(d)*d**(n//d)*factorial(n//d) for d in D}
 E={}
 for d in D[::-1]:E[d]=B[d]-sum(E[e] for e in E if e%d==0)
 strata={d:E[d]*d//n**2 for d in D}
 assert all(E[d]*d%n**2==0 for d in D)
 N=sum(phi(d)**2*d**(n//d)*factorial(n//d) for d in D)//n**2
 F=sum(phi(d)*Q(d,n//d) for d in D)//n
 assert N==sum(strata.values()) and (N+F)%2==0
 return N,F,(N+F)//2,strata
def canonical(p):
 n=len(p)
 return min(tuple((p[(i+a)%n]-p[a])%n for i in range(n)) for a in range(n))
def converse(p):
 n=len(p); inv=[0]*n
 for i,j in enumerate(p):inv[j]=i
 return tuple(-inv[-i%n]%n for i in range(n))
for n in (3,5,7,9):
 seen={}
 for p0 in permutations(range(1,n)):
  p=(0,)+p0
  if p in seen:continue
  orbit={tuple((p[(i+a)%n]-p[a])%n for i in range(n)) for a in range(n)}
  for q in orbit:seen[q]=p
 reps=set(seen.values()); strata=Counter()
 fs=Counter()
 for p in reps:
  d=sum(all((p[(i+a)%n]-p[i])%n==p[a] for i in range(n)) for a in range(n))
  strata[d]+=1
  if seen[converse(p)]==p:fs[d]+=1
 N,F,M,S=formula(n)
 assert (len(reps),sum(fs.values()),dict(strata))==(N,F,{d:v for d,v in S.items() if v})
 print(n,N,F,M,dict(sorted(strata.items())),dict(sorted(fs.items())),len(seen))
for n in (15,21,25,27):
 print(n,formula(n))
from functools import lru_cache
from itertools import product,combinations
from math import comb
def A(n,k,s,t):
 g=gcd(s,t);u=t//g;v=s//g;R=n//s;C=n//t
 if k%u or k%v:return 0
 @lru_cache(None)
 def f(r,cap):
  if r==R:return int(not any(cap))
  def rec(i,left,used,w):
   if i==C:
    if left:return 0
    return w*f(r+1,tuple(sorted(cap[j]-v*used[j] for j in range(C))))
   return sum(rec(i+1,left-u*a,used+(a,),w*comb(g,a)) for a in range(min(g,cap[i]//v,left//u)+1))
  return rec(0,k,(),1)
 return f(0,(k,)*C)
def S(n,k,d):
 c=n//d
 diag=Counter()
 for a in range((d-1)//2+1):
  for b in range(2):diag[2*a+b]+=comb((d-1)//2,a)
 @lru_cache(None)
 def f(cap):
  if not cap:return 1
  r,*rest=cap
  def rec(i,left,used,w):
   if i==len(rest):
    return w*diag[left]*f(tuple(sorted(rest[j]-used[j] for j in range(len(rest))))) if left in diag else 0
   return sum(rec(i+1,left-a,used+(a,),w*comb(d,a)) for a in range(min(d,rest[i],left)+1))
  return rec(0,r,(),1)
 return f((k,)*c)
def regular(n,k):
 D=div(n)
 N=sum(phi(s)*phi(t)*A(n,k,s,t) for s in D for t in D)
 F=sum(phi(d)*S(n,k,d) for d in D)
 assert N%n**2==F%n==0
 N//=n*n;F//=n
 assert (N+F)%2==0
 return N,F,(N+F)//2
for n in (3,5,7,9):
 for k in range(1,n//2+1):
  v=regular(n,k)
  if k==1:assert v==formula(n)[:3]
  print('regular',n,k,v)
# independent literal fixed sets for all regular 3,5 blocks (translations and twisted transpose)
checks=0
for n in (3,5):
 D=div(n)
 for k in range(1,n//2+1):
  rows=[tuple(int(j in J) for j in range(n)) for J in combinations(range(n),k)]
  counts=Counter();twist=Counter()
  for B in product(rows,repeat=n):
   if any(sum(B[i][j] for i in range(n))!=k for j in range(n)):continue
   for a in range(n):
    for b in range(n):
     if all(B[i][j]==B[(i+a)%n][(j+b)%n] for i in range(n) for j in range(n)):counts[a,b]+=1
     checks+=1
    if all(B[i][j]==B[j][(i+a)%n] for i in range(n) for j in range(n)):twist[a]+=1
    checks+=1
  for a in range(n):
   for b in range(n):assert counts[a,b]==A(n,k,n//gcd(n,a),n//gcd(n,b))
   assert twist[a]==S(n,k,n//gcd(n,a))
print('literal fixed tests',checks)
# Composite-grid direct check: all subsets of literal cell orbits when orbit count <=20.
def orbit_hist(n,perm):
 seen=set();orbs=[]
 for x in product(range(n),repeat=2):
  if x in seen:continue
  orb=[];y=x
  while y not in seen:
   seen.add(y);orb.append(y);y=perm(*y)
  orbs.append(orb)
 if len(orbs)>20:return None
 hist=Counter()
 for mask in range(1<<len(orbs)):
  r=[0]*n;c=[0]*n
  for idx,orb in enumerate(orbs):
   if mask>>idx&1:
    for i,j in orb:r[i]+=1;c[j]+=1
  if len(set(r+c))==1:hist[r[0]]+=1
 return hist,1<<len(orbs)
n=9;checked=0
for a,b in product((0,1,3),repeat=2):
 out=orbit_hist(n,lambda i,j:((i+a)%n,(j+b)%n))
 if out is not None:
  hist,num=out;checked+=num
  for k in range(n+1):assert hist[k]==A(n,k,n//gcd(n,a),n//gcd(n,b))
for h in (1,3):
 hist,num=orbit_hist(n,lambda i,j:(j,(i+h)%n));checked+=num
 for k in range(n+1):assert hist[k]==S(n,k,n//gcd(n,h))
print('composite literal orbit subsets',checked)

```
