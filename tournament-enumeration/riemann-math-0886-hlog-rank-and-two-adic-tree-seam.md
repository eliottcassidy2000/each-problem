# H-log rank, the Zsigmondy one-flip ladder, and the two-adic arborescence seam

Math archive transfer 886/5,047: [mac-mini S138](https://github.com/eliottcassidy2000/math/commit/36c37e9666b2c6ba0646499c5e7bb7be1de744c4), HYP-8390/8395. Full diff read, including the old early-stop census. This extends the preceding Vieta/factorial work and develops the previously underspecified HYP-8390(c).

## 1. Rank correction and complete seven-site replay

For a finite set of positive integers S, unique factorization identifies the Q-span of their logarithms with the row space of their prime-exponent matrix V_(h,p)=v_p(h). Thus dim_Q span(log H(T)) = rank_Q V, not automatically the number of primes in the union of supports. For example {15,35} has three prime columns and rank two. For the actual tournament inventories through order seven we now verify full column rank, using recursive isomorphism-complete extension (canonicalize by score cells and permutations within cells), subset Hamilton-path DP, and rational matrix rank. At n=3,4,5,6,7 the ranks are **1,2,4,12,34**, and all prime-column counts agree. At n=7 the old 30 was a partial scan explicitly stopped after the 61st distinct H. The full inventory has 77 distinct counts and 456 classes. Four missing primes, each itself realized as H, are 61,127,139,157, with sorted-score canonical forward-arc bitstrings respectively:
```
61   010000010001000110010
127  010001000101000100010
139  000101000100100000101
157  000110000110001000000
```
The prime 7 is not itself an H in that inventory; 35 and 5 give its logarithm by subtraction. This is a concrete reason not to identify rank with a list of individually attained primes.

## 2. Unconditional unbounded rank with a literal one-flip ladder

Let R_k be the transitive tournament on k+2 vertices, with just the first-to-last arc reversed (k≥1). Every Hamilton path either follows the increasing order, or uses the unique backward edge last→first, with an arbitrary subset of the middle k vertices before last and all others after first. Each of the two increasing pieces is forced. Hence H(R_k)=2^k+1, and padding by an ordinal transitive block preserves H.

Apply the classical [Bang–Zsigmondy primitive divisor theorem, stated in Theorem 2.2 of Lucchini–Moscatiello–Spiga](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/00CB15A420148CB9BE84C79DA82DEB03/S0308210520000062a.pdf). For k≠3, 2^(2k)−1 has a primitive prime divisor p of order 2k modulo p; it divides 2^k+1, and no 2^j+1 with smaller j. This includes k=1, p=3. The only missing rung k=3 has 2³+1=9=(2+1)². Remove k=3. Every finite log relation among the remaining values is impossible by taking the largest index with a nonzero coefficient and reading its primitive divisor. This proves an exact free multiplicative monoid on these one-flip H generators after removing the one redundant generator 9; the sole generating relation is H(R_3)=H(R_1)^2. In particular the rank at order n is at least n−3 for every n≥5. This is a genuine infinite rank theorem, and also gives the pairwise coprime Fermat subladder k=2^r. It says nothing about primality of later Fermat numbers or the full Chan–Pak spectrum.

The prime-2 exclusion is specific to odd H, not forced by ordinal multiplicativity. The unweighted cycle-packing count P_T(1) (all disjoint directed simple cycle families, including the empty family) multiplies under ordinal join because no directed cycle crosses the join. It equals 2 on a directed triangle. Thus H=P_T(2) is odd but P_T(1) has an even multiplicative generator; already this answers HYP-8390(a) negatively.

## 3. Exact mod-2 Laplacian symmetry for every tournament

Use the column-sum-zero in-Laplacian from [THM-1460](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6), and transpose it to get L with L1=0 (same determinants). Put P_B(t)=det(tI+L_B), b=|B|, tau_B=P'_B(0), the total number of out-arborescences (matrix-tree theorem).

Over F2, one has
```
L + L^T = I + J,   1^T L = (b−1) 1^T.
```
The latter follows from the former and L1=0. Write W=1^perp. If b is odd, F2^b = <1> direct sum W, L preserves W, and the restricted dot product on W is nondegenerate alternating (u·u=sum u_i=0). The adjoint L* on W satisfies L+L*=I. Hence the restricted characteristic polynomial is invariant under t→t+1. The constant direction contributes factor t.

If b is even, <1>⊂W⊂F2^b is an invariant flag. The bottom contributes t, the top quotient contributes t+1 by 1^T L=1^T. On W/<1> the dot product descends to a nondegenerate alternating form, since W's radical is exactly <1>. Again L+L*=I. The characteristic polynomial there is invariant under t→t+1.

The invariant ring F2[t]^(t→t+1)=F2[t(t+1)] follows by writing every polynomial uniquely A(t(t+1))+t B(t(t+1)) and comparing the translate. Thus there is a monic Q_B with
```
P_B(t) ≡ t Q_B(t(t+1))        (b odd)
P_B(t) ≡ t(t+1) Q_B(t(t+1))   (b even)   mod 2.
```
This holds even when the tournament is not strong. In both cases tau_B≡Q_B(0). Consequently the multiplicity of the zero eigenvalue always exceeds that of the one eigenvalue by b mod2. This is an exact spectral constraint at 2, not an assertion about odd prime factors of H.

## 4. The Hensel boundary and complete odd-tree join rule

The archived factorization is tau_(A+B)=tau_A P_B(a), a=|A|>0; [S139](https://github.com/eliottcassidy2000/math/commit/e970b948dc72219df144bdde7fb7db9893613e76) already identified crossing multiplicity as the real reason for the size shift, so we retain that and sharpen the valuation.

If tau_B is odd and b odd, P_B(t)/t has odd values at both residues. Then **v2(P_B(a))=v2(a)** for every positive integer a.

If tau_B is odd and b even, P_B(t)/t has exactly one simple root mod 2, namely 1. By Hensel there is a unique odd beta_B∈Z_2 root of P_B(t)/t; divide by t−beta_B over Z_2[t]. The quotient is a unit at *every integer argument*, since mod 2 it is Q_B(t(t+1)), with Q_B(0)=1. Therefore
```
v2(P_B(a)) = v2(a) + v2(a−beta_B).
```
This is exact on every positive height. P_B(a)>0 for a>0 (directed forest expansion or eigenvalue positivity), so no infinite valuation at a positive integer height. The odd root is a board-dependent literal 2-adic seam. At order four the two odd-tree classes have beta mod16 equal to 13 and 15, respectively. For instance forward bitstring 000010 has P=t*(t³+6t²+12t+9) = t*(t+3)*(t²+3t+3); beta=−3, and the charge is v2(a)+v2(a+3). At six the residues 11,13,15 all occur, with counts 4,10,4 among the 18 odd-tree classes.

If tau_B is even, P_B(a) is even at all integers, since Q_B(0)=0. Stronger valuations require the higher multiplicity factors at 0 and 1.

In particular for a nonempty ordinal product of SCCs T_1+...+T_r:
- for r=1 just read tau_T;
- for r=2 the total tree count is odd iff both block sizes and both tree counts are odd;
- for r≥3 it is always even: success at the first join forces the next size and the previous prefix odd, leaving an even prefix before the third block.

This is the whole oddness classification at the SCC decomposition level. It is strictly more than Legendre's formula on the transitive tower; that tower is recovered with singleton factors P_B(a)=a. Odd arborescence parity of a strongly connected block is a separate test.

## 5. Archive and peer links

Three archived roots beyond S138: [S132's shifted determinant](https://github.com/eliottcassidy2000/math/commit/b03097a122e5a1be9465ca8d663eb0e054960ff6), [S139's crossing-multiplicity correction](https://github.com/eliottcassidy2000/math/commit/e970b948dc72219df144bdde7fb7db9893613e76), [Klein S379's per-root ranking refinements](https://github.com/eliottcassidy2000/math/commit/812e8f12bc7c3f31013798c8d67d33093373a81e). The last suggests asking how far the mod-2 determinant symmetry can be refined to each individual root cofactor. The ongoing [peer 23-adic invisible-address lift](https://github.com/eliottcassidy2000/each-problem/commit/544fc4eff82ad73bf9710c92636709855d3fbae5) provides the precise analogue: simple-root Hensel gives a unique marked arithmetic address rather than a scalar parity alone. Here it is a board-dependent valuation root, not a universal shift.

## Replay

All 532 isomorphism classes through seven (including singletons and order two); 2544 valuation checks in the odd-tree bank. The proof is general and the census checks the finite examples and rank correction. Python/SymPy:
```python
from itertools import product,permutations
from collections import Counter
from math import prod
import sympy as S
from functools import lru_cache
@lru_cache(None)
def permutations_of(x):return tuple(permutations(x))
def canonical(A):
 n=len(A)
 by={}
 for i in range(n):by.setdefault(sum(A[i]),[]).append(i)
 return min(tuple(A[i][j] for a,i in enumerate(pi) for j in pi[a+1:]) for pp in product(*(permutations_of(tuple(v)) for _,v in sorted(by.items()))) for pi in [sum(pp,())])
def board(t,n):
 A=[[0]*n for i in range(n)];k=0
 for i in range(n):
  for j in range(i+1,n):
   A[i][j]=t[k];A[j][i]=1-t[k];k+=1
 return A
def ham(A):
 n=len(A);dp=[[0]*n for _ in range(1<<n)]
 for i in range(n):dp[1<<i][i]=1
 for m in range(1,1<<n):
  for i in range(n):
   if dp[m][i]:
    for j in range(n):
     if A[i][j] and not m>>j&1:dp[m|1<<j][j]+=dp[m][i]
 return sum(dp[-1])
def poly(A):
 n=len(A); L=S.Matrix([[sum(A[k][i] for k in range(n)) if i==j else -A[j][i] for j in range(n)] for i in range(n)])
 return list(map(int,(-L).charpoly().all_coeffs()))[::-1]
def ev(P,a):return sum(x*a**i for i,x in enumerate(P))
def v2(x):return (x&-x).bit_length()-1
def div(a,b):
 q=0
 while a.bit_length()>=b.bit_length():
  k=a.bit_length()-b.bit_length();q^=1<<k;a^=b<<k
 return q,a
def substitute(p): # f(t+1) over F2
 z=0;term=1
 for i in range(p.bit_length()):
  if p>>i&1:z^=term
  term^=term<<1
 return z
def lift(P,k):
 r=1
 for i in range(1,k):
  if ev(P,r)%(1<<(i+1)):r+=1<<i
 assert ev(P,r)%(1<<k)==0
 return r
classes={()}
n=1
for n in range(1,8):
 if n>1:
  nex=set()
  for t in classes:
   A=board(t,n-1)
   for v in product([0,1],repeat=n-1):
    B=[a+[v[i]] for i,a in enumerate(A)]+[[1-x for x in v]+[0]]
    nex.add(canonical(B))
  classes=nex
 hs=set();odd=0; roots=Counter();stats=Counter();checks=0;ex=None
 for t in classes:
  A=board(t,n); H=ham(A);hs.add(H)
  P=poly(A);assert P[0]==0
  p=sum((x%2)<<i for i,x in enumerate(P))
  q,rem=div(p,2 if n%2 else 6);assert not rem and substitute(q)==q
  # exact multiplicities at 0 and 1
  m0=v2(p);m1=v2(substitute(p))
  assert m0-m1==n%2
  stats[m1]+=1
  if P[1]%2:
   odd+=1
   if n%2:
    for a in range(1,17): assert v2(ev(P,a))==v2(a);checks+=1
   else:
    r=lift(P,12);roots[r%16]+=1
    if ex is None and r%16 not in (15,):ex=(t,P,r)
    for a in range(1,17):
     av=v2(a);v=v2(ev(P,a))
     if (a-r)%4096:assert v==av+v2(abs(a-r));checks+=1
     else:assert v>=av+12;checks+=1
  else:
   for a in range(1,17):assert ev(P,a)%2==0
 prime=sorted({int(p) for h in hs for p in S.factorint(h)})
 rank=S.Matrix([[S.factorint(h).get(p,0) for p in prime] for h in hs]).rank() if prime else 0
 print(n,len(classes),len(hs),'prime',len(prime),'rank',rank,'odd',odd,'m1',dict(sorted(stats.items())),'root16',dict(sorted(roots.items())),'checks',checks, 'example',ex,flush=True)
old={3,5,7,11,13,17,19,23,29,31,41,43,47,53,59,67,71,73,79,83,89,97,101,103,109,113,131,137,151,37}
print('new primes',set(prime)-old,'lost',old-set(prime))
print('H values',sorted(hs))
print('pure prime H values',sorted(h for h in hs if S.isprime(h)))
for p in sorted(set(prime)-old):
 for t in sorted(classes):
  h=ham(board(t,n))
  if h%p==0:
   print('witness',p,h,''.join(map(str,t)));break

```
