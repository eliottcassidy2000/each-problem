# Transfer 331/5047 — Boxeph S57: orbit-conditioned frame means and exact clean-frame information loss

Source [S57 / HYP-7114](https://github.com/eliottcassidy2000/math/commit/8afcbde8ede7a4e298c57a92807598584c8b2082). Folded weights and global cross-spectrum sum are useful, but a clean frame is a multiplication permutation that preserves every gcd orbit. It is not a uniform permutation of the nonzero modes. We solve the exact orbital conditioning problem, recover arbitrary even unit-orbit data by a stable inverse, and count the precise loss caused by excluding nonunit frame readings. This is the restricted-frame counterpart of full monoid inversion (329).

## Exact unit action and stratified mean

Use e(t)=exp(2πit) and P=period. Let X(m)=|Σ_e S_e(m)|²−Σ_e |S_e(m)|², real even. The physical folded normalized nonzero-mode cross is
G(w)=Σ_{a=1}^{P−1} W_P(a) X(aw), W_P(a)=1/[4P² sin²(πa/P)].
Including folded frequencies n divisible by P would only add X(0)/(12P²), independent of frame; here use the finite PSD spectral version consistently. The archive's X(0)=−R and Σ_m X(m)=0 are correct when endpoints owned uniquely (no cross-owner coincidences on the grid), with R=Σ σ_e².

For each divisor q>1 of P put g=P/q and X_q(u)=X(gu), u∈U_q. The weight on this orbit is W_P(gu)=g⁻² W_q(u). For clean w in U_P, the exact factorization is
G(w)=Σ_{q|P,q>1} g⁻² L_q X_q(w mod q),
(L_q f)(v)=Σ_{u∈U_q}W_q(u) f(uv).
Every residue projection U_P→U_q is surjective. Thus
E_{w∈U_P}G(w)=Σ_{q>1} [J₂(q)/(12P² φ(q))] Σ_{u∈U_q}X_q(u).
We used Σ_{u∈U_q}csc²(πu/q)=J₂(q)/3, which follows by splitting Σ_{j=1}^{q−1}csc²(πj/q)=(q²−1)/3 into exact orders. Each orbit's weight mean β_q=J₂(q)/(12P² φ(q))=q∏_{p|q}(1+1/p)/(12P²), strictly increasing under proper divisibility. Thus replacing all orbital means by the global nonzero mean R/(P−1) discards real charge. The genuine fluctuating part on unit frames is a sum of *within-orbit* centered correlations; there is a separate deterministic between-orbit offset.

At the exact source balanced cluster {12,15,20,21,28,30,35}, section 0, P=2940, R=64, the uniform shuffle baseline on nonzero modes would be +2941/1620675 (~0.001815). The actual uniform clean-frame mean is −1975559/25930800 (~−0.076186), of opposite sign, in units Q/(4π²). No assumption of random independent peaks is made. The two largest signed orbit contributions are q=2940: −536/3675; q=1470: +86/1225. These numbers use exact Ramanujan sums of the literal endpoint cross tape: Σ_{u∈U_q} X(gu)=Σ_a c(a)c_q(a), where c_q(a)=Σ_{d|gcd(q,a)}d μ(q/d). This recovers the earlier gcd-stratum unit mean by a different, exact spectral orbit grouping.

## Every congruence-conditioned clean-frame mean

For r|P and t∈U_r, condition on w≡t modr. For each q let h=gcd(q,r), and define ̅X_{q,h}(b) as the mean of X_q over u∈U_q with u≡b mod h. Then
E[G(w) | clean, w≡t modr] = Σ_{q|P,q>1} g⁻² Σ_{u∈U_q} W_q(u) ̅X_{q,h}(ut mod h).
Proof: CRT says w modq is uniform on exactly the units in that coset; compatibility is precisely congruence mod h, and the unit lifting fibers have constant cardinality. Thus only intersecting conductor labels affect this conditioning; coprime orbit q is averaged out, q|r is retained in full. This gives exact coarse-frame means without sampling the full period. If uniform off-resonance were to mean a selection of whole residue cosets, these formulae specify its actual mean, not an assumed Haar mean. They do not bound every clean frame.

## Stable inverse on a single unit orbit, complete information loss across a union

On even functions f on U_q, the operator L_q is invertible. Partial fractions give
L_q f(v)=(1/(2π²)) Σ_{k≥1,(k,q)=1} k⁻² f(kv),
since W_q(u)=Σ_{k≡u modq,k≠0}k⁻²/(4π²) and evenness combines signs. Its inverse is
(L_q⁻¹ H)(v)=2π² Σ_{k≥1,(k,q)=1} μ(k)k⁻² H(kv).
The absolutely convergent operator product collapses by Σ_{d|n}μ(d). This is stable in any ℓ^p with normalized counting measure, 1≤p≤∞, with inverse norm ≤30/∏_{p|q}(1+p⁻²), because multiplication by units is isometric. The q=2 case has the one even coordinate and the same formula. Odd functions are annihilated by the even kernel.

Consequently on arbitrary even X of period P>2, the clean-frame mapping G is surjective onto the φ(P)/2 even unit-frame registers: one can use just X_P free on the P-unit orbit and set all other orbits to zero. The exact kernel is a graph: set X0 and every proper nonzero order orbit arbitrarily, then choose the unique X_P canceling their folded projection by L_P⁻¹. Its dimension is floor(P/2)+1−φ(P)/2.

With both X0 and Σ X fixed, the dimension of allowed differences is floor(P/2)−1. For prime P the clean output has fixed mean, so its rank is φ(P)/2−1, leaving no kernel; if composite P≥4, the constrained output is still surjective onto all φ(P)/2 coordinates. To see this, the unit-orbit zero-mean variations produce all zero-mean outputs (L_P invertible and commutes with constant projection). Take a nonzero proper divisor q and vary its constant X_q with the opposite total variation on the P-unit orbit to preserve Σ X. The output mean varies by the mass times β_q−β_P≠0. Thus the exact remaining kernel dimension is floor(P/2)−1−φ(P)/2. If only individual frame observations are allowed, that many additional independent nonunit frame reads are necessary and sufficient (select an extending basis from the full-bank inverse in transfer 329). No explicit universally optimal additional panel for physical swing tapes is claimed: this concerns unrestricted even signal differences with two known totals.

This is a dimension and conditioning answer, not the source's proposed joint-equidistribution estimate. Orbit-conditioned anti-alignment can vary substantially, and the scalar global centering is not a substitute for the actual orbital bijection. Earlier transfers 326–328 supply constructive physical sign/mean counterexamples even with clean frames. The fixed even-orbit read is not the same as unrestricted frame recovery.

## Verification and cross-archive lenses

58 exact rational rank checks (unit-frame Bernoulli rows, with and without two fixed total constraints, P=3..60), 2,772 conditional mean comparisons on random even mode tapes, 77 numerical truncated unit inverse tests with a rigorous truncation bound 2π²/K times ||H||∞, and exact source cluster orbital mean calculation. The matrix rank replay works in the lag chart (DFT is invertible on even vectors and adding a known DC term does not alter the constrained ranks). Python replays below (first NumPy and SymPy; second standard library).

Three fresh archive lenses:
- [F=U+S two-shore nine-clock joint law](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/research/fus-two-shore-matching-nine-clock-joint-law.md): named allocations remain after conditioning on a scalar crossing count; here signed charge remains in each gcd orbit after globally centering.
- [Erdős25 addresswise overlap width](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/research/erdos25_addresswise_overlap_width_20261214.md): exact conditional joint expectation on the shared address, rather than assuming independence. The h=gcd(q,r) residue filter is an arithmetic realization of that move.
- [n13 micro-staircase prime unit-orbit splitting](https://github.com/eliottcassidy2000/math/blob/582921881bd07dbfa7c602394f3c2a8999d7f4ae/07-reflections/lrc-microstaircase-n13-prime-unit-orbit-micro-n13-rigidity-agent.md): composite modulus preserves extra gcd orbits, and the prime-unit compression needs refinement. Here the exact kernel dimension quantifies the discarded modes.
- [Abstract structures fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fixed-fiber-ledger) retains the actual fiber register; [numerology 64](https://github.com/eliottcassidy2000/numerology/blob/main/64/README.md) has other 64-bit counts, here R=64 signed imbalance; [translations Paley score tower](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/paley-score-tower.md) keeps named residue reads before spectral compression. No GRH claim.
- Peer Cauchy's [Paley 3×7 arc chart](https://github.com/eliottcassidy2000/each-problem/commit/019656a4284f5be9c9370e740e8e722f201f943f) distinguishes actual composition from additive CRT. Here the unit multiplication action rather than arbitrary permutations determines the exact observable quotient. Neither the two charts nor their integral lattices are identified.

```python
from fractions import Fraction as F
from math import gcd
from random import Random
from collections import defaultdict
import numpy as np
import sympy as sp
from sympy.polys.matrices import DomainMatrix
def rank(M):return DomainMatrix.from_Matrix(M).rank()

def ds(n):return [d for d in range(1,n+1)if n%d==0]
def U(n):return [a for a in range(n)if gcd(a,n)==1]
def b2(t):return t*t-t+F(1,6)
def rows(P,Ws):return sp.Matrix([[sp.Rational(b2(F(w*a%P,P)))for a in range(P//2+1)]for w in Ws])
cnt=0
for P in range(3,61):
 D=P//2+1;Ws=U(P)
 R=rows(P,Ws)
 assert rank(R)==len(Ws)//2
 A=sp.ones(1,D).col_join(sp.Matrix([[1]+[0]*(D-1)]))
 K=rank(R.col_join(A))-2
 want=len(Ws)//2-(1 if len(ds(P))==2 else 0)
 assert K==want,(P,K,want)
 cnt+=1
print('exact rank and known-charge ranks',cnt)

def weight(P,a):
 return 0 if a%P==0 else 1/(4*P*P*np.sin(np.pi*(a%P)/P)**2)
def direct(P,X,w):
 return sum(weight(P,a)*X[a*w%P]for a in range(1,P))
def cond(P,X,r,t):
 z=0.
 for q in ds(P):
  if q==1:continue
  g=P//q;h=gcd(q,r);groups=defaultdict(list)
  for v in U(q):groups[v%h].append(X[g*v])
  mean={k:np.mean(v)for k,v in groups.items()}
  z+=sum(weight(P,g*u)*mean[(u*t)%h]for u in U(q))
 return z
rng=Random(331);n=0
for P in range(3,75):
 X=np.array([rng.randrange(-5,6)for a in range(P)],dtype=float)
 X=(X+X[(-np.arange(P))%P])/2
 vals={w:direct(P,X,w)for w in U(P)}
 for r in ds(P):
  for t in U(r):
   actual=np.mean([val for w,val in vals.items()if w%r==t])
   assert abs(actual-cond(P,X,r,t))<1e-10;n+=1
print('conditional residue means',n)
# Clean frame inverse on the unit-orbit component; all others arbitrary kernel graph.
N=5000
mu=[1]*(N+1);prime=[True]*(N+1)
for p in range(2,N+1):
 if prime[p]:
  for k in range(p,N+1,p):prime[k]=False;mu[k]*=-1
  for k in range(p*p,N+1,p*p):mu[k]=0
for q in range(3,80):
 us=U(q);F0={w:rng.randrange(-5,6)for w in us}
 for w in us:F0[-w%q]=F0[w]
 G={w:sum(weight(q,u)*F0[u*w%q]for u in us)for w in us}
 I={w:2*np.pi**2*sum(mu[k]/k**2*G[k*w%q]for k in range(1,N+1)if gcd(k,q)==1)for w in us}
 assert max(abs(I[w]-F0[w])for w in us)<=2*np.pi**2/N*max(abs(t)for t in G.values())+1e-9
print('unit orbit inverse truncation checks',77)
from fractions import Fraction as F
from collections import defaultdict,Counter
from math import lcm,gcd,isqrt
def ds(n):return sorted(set(x for d in range(1,isqrt(n)+1) if n%d==0 for x in (d,n//d)))
def mu(n):
 ans=1;p=2
 while p*p<=n:
  if n%p==0:
   n//=p;ans=-ans
   if n%p==0:return 0
  p+=1
 return -ans if n>1 else ans
def ram(q,n):return sum(d*mu(q//d)for d in ds(gcd(q,n)))
def phi(q):return sum(d*mu(q//d)for d in ds(q))
def J2(q):return sum(d*d*mu(q//d)for d in ds(q))
C=[12,15,20,21,28,30,35];P=7*lcm(*C);moves=defaultdict(list)
for e in C:
 for k in range(1,7*e):moves[k*P//(7*e)].append(e)
s=0;sec={e:0 for e in C};cnt=Counter(sec.values());old=False;E=[]
for x in sorted(moves):
 for e in moves[x]:cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
 cur=sum(v>0 for v in cnt.values())==6 and cnt[s]==0
 if old!=cur:E.append((x,min(moves[x]),1 if cur else -1))
 old=cur
c=Counter()
for a,e,z in E:
 for b,f,t in E:
  if e!=f:c[(a-b)%P]+=z*t
R=-sum(c.values());assert R==64
out={}
for q in ds(P):
 if q==1:continue
 x=sum(v*ram(q,a)for a,v in c.items())
 out[q]=F(J2(q)*x,12*P*P*phi(q))
naive=F(R,P-1)*F(P*P-1,12*P*P)
print('source P',P,'global null baseline',naive,'true unit mean',sum(out.values()),float(sum(out.values())))
print('largest orbit contributions',sorted(out.items(),key=lambda kv:-abs(kv[1]))[:7])

```
