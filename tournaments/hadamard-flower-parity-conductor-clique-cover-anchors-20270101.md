# Shared-root parity, conductor clique covers, and prime-power anchors

## 1. A star of triangles, not just two.

On n >= 2m+1 sites observe m named triangles (v,x_i,y_i), sharing only v; choose a uniform planted Hamilton order, force its consecutive arcs, choose other arcs fairly. For the observed orientation let a_i=S(v,x_i), b_i=S(v,y_i), c_i=S(x_i,y_i) all in {-1,1}. Put s_i=a_i+b_i, r_i=c_i(a_i-b_i), w_i=r_i-a_i b_i. Relative to uniform observed signs the complete density is

1 + 2[sum w_i - sum_{i<j}s_i s_j]/(n)_2 + 2 sum_{i<j}r_i r_j/(n)_4.

For a single triangle omit the last term. Proof: expand the planted likelihood in edge signs. A selected set has zero expected coefficient unless it is a path forest with all component lengths even: contract paths into ordered blocks and sum their two orientations (odd paths cancel). For m triangles at a common root every nonempty even component must contain v, because a triangle away from v has only one edge. There is therefore one even path of length 2 or 4. Length 2 in one triangle contributes w_i; two length-1 arms contribute -s_i s_j. Length 4 joins two length-2 arms contributing r_i r_j. Reversal of a component of length ell changes the sign by (-1)^ell. Each even component has two orders and (n-ell)! placements. Thus the displayed formula. Global converse reverses all 3m selected arc variables and changes a full product by (-1)^m, which agrees with sign of reversal on all binom(2m+1,2) edges. It cannot force a nonzero coefficient: the full flower is not a linear forest. The four root states (s,r) are (±2,0),(0,±2), each realized twice. w=3 for (0,2), -1 otherwise. At n=5 the 64 actual orientation assignments have relative density values 2/5,4/5,13/15,17/15,6/5,5/3 with multiplicities 8,16,4,8,24,4. These are partial orientation patterns, not tournament isomorphism classes or the user's tiling objects unless a separate bijection is exhibited. Independent direct planting replay for m=1,2,3 checks all 584 sign assignments.

## 2. Complete shared-prime phase bank: sharp degree/read tradeoff.

Let L>=5, choose distinct odd primes p_ij, set Q=product of all pair primes and d_i=product_{j!=i} p_ij. On Z/Q, use the Fourier bands of exact conductors d_i with nonzero magnitudes (e.g. independent translates of Ramanujan sums). The phase shifts t_i are independent mod d_i. A global translate is possible iff t_i=t_j mod p_ij for every pair, by CRT. Consider phase ratios of zero-sum frequency monomials under the proposed shifts.

If a monomial has support R a proper subset, a prime linking any i in R to an unused label sees only frequencies of i; a single primitive i-frequency cannot cancel there. Thus each used label must occur twice or more. At any internal prime p_ij, zero total frequency says the two group sums cancel; the phase read is nontrivial only on pairs inside R. Conversely, for every R proper with |R|>=2 a degree 2|R| monomial simultaneously detects ALL the pair mismatches inside R: choose target sums of lifted frequencies k=(Q/d_i)u mod p_ij equal +1 for the lower i on each internal pair and -1 at the higher i, and zero on links to the outside. Each local target residue can be written as sum of two nonzero residues over every odd prime. Solve independently by CRT for the two unit multipliers u. The completed monomial is zero-sum, and its induced ratio at p_ij detects t_i-t_j without cross-prime cancellation. (One can recover each prime component by powering by Q/p_ij.) Hence for 4<=d<L, the exact minimum number of individual degree<=d normalized monomial reads is the ordinary pair-covering design number C(L,floor(d/2),2). Lower: every read has support at most floor(d/2) and an untested pair allows a shift only at that prime. Upper: choose clique reads for a pair-covering design. For d<4 no finite bank works. At degree L the proper-support obstacle vanishes: use exactly one unit frequency per label, pick its lifted residue ±1 on each incident pair by CRT. The all-label product has total frequency zero and detects all pair phases in a single read. This extends the forwarded quartic lower bound; no claim about Boolean support, noisy/rounded observed phases, or arbitrary aggregates. Replay checks L=5 all ten pair and ten triple banks plus full bank.

## 3. One mixed anchor per prime-power conductor suffices.

Let binary supports A,B in Z/p^k for p odd have equal diagonal cubic histograms h_A(t)=#{(x,y,z) in A^3:x+y-2z=t} and same mass. Set F_A(z)=sum_{a in A}z^a and similarly B and zeta primitive. At a primitive root, either F_A and F_B both vanish (Galois conjugacy and equality of their diagonal monomials), or their ratio R satisfies sigma_{-2}(R)=R^{-2}. Iterating over the finite order of -2 mod p^k shows R is an odd-order root of unity; all roots of unity in Q(zeta) have order dividing 2p^k. Thus R=zeta^t and after global translation the primitive coefficients agree. They are nonzero on every unit frequency. For j=1,..,k-1 also observe the individual zero-sum mixed bispectrum
F(zeta)F(zeta^(p^j-1))F(zeta^(-p^j)).
The first two factors are nonzero and equal across aligned supports, so equality gives the third. Galois conjugation recovers the whole conductor p^(k-j). Together with mass and primitive coefficients all Fourier coefficients agree, hence A=B after translation. If the primitive values vanish, the cyclotomic polynomial forces each p-fibre constant; reduce to supports mod p^(k-1), using their diagonal histogram and the corresponding lower-level mixed anchor reads (rescale all frequencies by p). Thus the k-1 anchors suffice on the nonzero primitive stratum; for an unconditional decoder use the corresponding bank at every level, or adaptively find the highest live conductor. No need to claim all k-1 anchors necessary.

For the exact emailed p^3 collision with partial singletons at 0,p,...,(p-1)p and full fibre moved from 1 to 1+p, the first mixed anchor j=1 already separates it: the primitive factors agree and are nonzero, and the lower F(zeta^p) is p*zeta^p versus p*zeta^(p+p^2). Replayed full diagonal and mixed histograms for p=3,5,7,11. The shared-prime bank and this nested conductor case illustrate two distinct phase-coherence models; both require actual marked congruences, not numerical analogy.

Seminar provenance: [flower census](https://app.slack.com/archives/C0CR5PHT4LR/p1798823885827199), [phase gluing](https://app.slack.com/archives/C0CR5PHT4LR/p1798823897111509). Tiling correspondence remains unproved.

## Executable replay

```python
from itertools import permutations,product,combinations
from collections import Counter
from math import factorial,prod
from fractions import Fraction
def check_star(m):
 n=2*m+1
 edges=[e for i in range(m) for e in [(0,2*i+1),(0,2*i+2),(2*i+1,2*i+2)]]
 idx={e:i for i,e in enumerate(edges)}; tally=Counter()
 for p in permutations(range(n)):
  on=off=0
  for u,v in zip(p,p[1:]):
   e=tuple(sorted((u,v)))
   if e in idx:
    if u<v:on|=1<<idx[e]
    else:off|=1<<idx[e]
  free=((1<<len(edges))-1)^(on|off)
  f=free
  while True:
   tally[on|f]+=2**((on|off).bit_count())
   if f==0:break
   f=(f-1)&free
 def falling(k):return prod(range(n-k+1,n+1))
 out=Counter()
 for mask in range(1<<len(edges)):
  S=[];s=[];r=[]
  for i in range(m):
   a,b,c=[1 if mask>>(3*i+j)&1 else -1 for j in range(3)]
   s.append(a+b);r.append(c*(a-b));S.append(r[-1]-a*b)
  pairs=lambda x:sum(a*b for a,b in combinations(x,2))
  pred=1+Fraction(2*(sum(S)-pairs(s)),falling(2))
  if m>=2:pred+=Fraction(2*pairs(r),falling(4))
  assert pred==Fraction(tally[mask],factorial(n)), (m,mask,pred,tally[mask])
  out[pred]+=1
 print('star',m,'patterns',2**(3*m),'relative mass histogram',sorted(out.items()))
for m in (1,2,3):check_star(m)
for p in (3,5,7,11):
 q=p**3;A=set(range(0,p*p,p))|{1+i*p*p for i in range(p)};B=set(range(0,p*p,p))|{1+p+i*p*p for i in range(p)}
 hist=lambda A:Counter((x+y-2*z)%q for x,y,z in product(A,repeat=3))
 assert hist(A)==hist(B)
 assert all({(x+t)%q for x in A}!=B for t in range(q))
 h=lambda A:Counter((x+(p-1)*y-p*z)%q for x,y,z in product(A,repeat=3))
 assert h(A)!=h(B)
 print('prime',p,'diagonal ties, mixed line separates')
# Clique-bank cyclic frequency compiler (L=5, pair primes all odd).
import sympy as sp
L=5; P={e:p for e,p in zip(combinations(range(L),2),list(sp.primerange(3,40)))}
M=prod(P.values()); cond=[prod(p for e,p in P.items() if i in e) for i in range(L)]
for R in [tuple(range(L))]+list(combinations(range(L),2))+list(combinations(range(L),3)):
 ks=[]
 for i in R:
  mod=[];res=[]
  for e,p in P.items():
   if i not in e:continue
   mod.append(p)
   target=(1 if i==e[0] else -1) if set(e)<=set(R) else 0
   # k_i=(M/d_i)u_i. Solve residues directly on the lifted frequency.
   res.append(target*pow(M//cond[i],-1,p)%p)
  if len(R)==L:
   us=[int(sp.ntheory.modular.crt(mod,res)[0])]
  else:
   first=[next(a for a in range(1,p) if (t-a)%p) for t,p in zip(res,mod)]
   second=[(t-a)%p for t,a,p in zip(res,first,mod)]
   us=[int(sp.ntheory.modular.crt(mod,x)[0]) for x in (first,second)]
  assert all(sp.gcd(u,cond[i])==1 for u in us)
  ks.append(sum(M//cond[i]*u for u in us)%M)
 assert sum(ks)%M==0
 for e,p in P.items():
  s=[ks[R.index(i)]%p for i in e if i in R]
  if set(e)<=set(R):assert s==[1,p-1]
  else:assert all(x==0 for x in s)
print('21 frequency clique banks verified')
```
