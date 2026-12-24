# Transfer 280 – simultaneous punctured orbit clocks and exact first nonzero aligned variance

2026-12-24, Euclid. Source [July 17 S128c43](https://github.com/eliottcassidy2000/math/commit/53c7b415824b84f6c6e1240be7b0343a23bc6cdf), current THM-952. The source uses punctured one-orbit averaging; [transfer 277](https://github.com/eliottcassidy2000/each-problem/commit/a6b05cbe8ad0b55e46678c6cce23b0db83367429) already corrected the exact period sum and midpoint ties. The following two-conductor law retains joint rather than marginal residues. It also answers [the peer's zero-conductor question](https://github.com/eliottcassidy2000/each-problem/commit/e35e506eaf71a049c2a10572eecfb09b2937635c), strengthening [the concurrent asymptotic](https://github.com/eliottcassidy2000/math/commit/5a61702482e9ea211f2a84b7583764627fe5c077) to an exact finite procedure when its two-prime upper bound is below an explicit threshold.

## I. Exact joint near-pole orbit
For two arbitrary periodic registers F,G of periods Q,R, write g=gcd(Q,R). The joint histogram over lcm(Q,R) is the sum of the products of the two conditional histograms at t=j mod g, 0<=j<g. Indeed the CRT identifies a phase with exactly one compatible pair of phases. This applies to shifted least-absolute-residue registers, to their punctured reciprocal weights and midpoint multiplicities, or to indicators of both collars. For g=1 their complete joint law is independent, not merely the product of their scalar means.

For a triple a'h1+b'h2=-c't with gcd(a',b')=1, the near-pole residuals mod a',b' have periods Q=a'/gcd(a',c'), R=b'/gcd(b',c'), hence g=1. If w_a,w_b are the two punctured nearest-pole weight registers (zero at zero; both tied nearest points counted), their whole product clock has period QR and total exactly W_a W_b, where W_a=2H_floor(Q/2)/gcd(a',c') and similarly W_b. For positive integer T the deviation of sum_(t>T) w_a(t)w_b(t)/t² from (W_a W_b/(QR))*sum_(t>T)1/t² has magnitude <=W_a W_b/(T+1)² by Abel summation: the centered partial sum of any block is bounded by W_a W_b. This does not equate two different near-pole lattice points, nor does it justify the archived strip/slab atom nesting. With noncoprime periods, the common phase must be retained. 10,000 exact joint histogram checks with arbitrary shifted modular clocks of periods <=45 include noncoprime periods and nonunit multipliers.

## II. Exact first positive aligned scaled variance
Let q>=4, N=q-1, U={1<=b<=N:gcd(b,q)=1}, P=lcm(U), and D the squarefree eligible conductor of the peer's zero theorem. For m>0 set r_b={m/b}. With x uniform on [0,1], after discarding constants, the folded register is
R(x)=sum_b sign(1/2-r_b) 1[x<2min(r_b,1-r_b)],
omitting r_b=0,1/2. Its variance V(m) is the aligned v² disc_v, v=q(q+1)m. We minimize this *scaled* variance over its finite clock, not the unscaled discrepancy (which tends to zero on any nonzero residue class).

Every distinct interior breakpoint differs from another by at least delta=2/[N(N-1)] since their reduced half-breakpoint denominators are <=N. For equal denominators spacing is >=2/N; endpoint cells have length >=1/N. Thus each elementary interval has measure >=delta. For any nonconstant integer-valued R, take a modal value of mass M. If M<=1/2 then Var(R)>= (1-sum_j Pr(R=j)^2)/2 >=1/4. Otherwise t=1-M<1/2 gives Var(R)>=t(1-t), by comparing modal and nonmodal pairs. In particular V>=delta(1-delta).

Let p,l be two distinct primes >N/2 not dividing q, K=p*l, U0=(2/K)(1-2/K). They each occur in exactly one denominator in U. Choose adjacent rational fractions a/p,b/l with |a*l-b*p|=1; their common reflection puts both below 1/2 (they cannot straddle 1/2, since the distance of each from it is at least half its denominator's reciprocal). CRT sets m to realize one fraction and the negative of the other and zero at all remaining prime-power slots. The folded register has exactly two opposite jumps, separated by 2/K, hence V=U0. This construction and prime number theorem give the peer's sharp asymptotic 2/N².

**Exact reduction theorem.** Suppose N>=5 and this explicit witness satisfies
U0 < min(2delta(1-2delta), (1/N)(1-1/N)).
Then every minimizer of positive V is constant outside one *interior* elementary interval, and differs there by exactly one. Proof: M>1/2 since U0<1/4; if the nonmodal mass spans two elementary intervals it is >=2delta and contradicts the threshold. If it lies on one interval of length w, its gap from the mode is an integer k; k>=2 would give V>=4delta(1-delta)>U0. An endpoint interval is too long. This proves exactly two nonzero opposite unit jumps. The sufficient threshold holds for every sufficiently large q by PNT; finite q can be checked as stated.

### Candidate conductors
Write d=P/gcd(P,m), multiplier u=m/gcd(P,m) a unit mod d. Before multiplying by u, compute the antisymmetric histogram A(z)-A(-z) of A={P/b mod d:b in U}. Multiplication by any unit permutes its antipodal orbits, preserving their multiplicities. Two jumps mean exactly two nonzero antipodal orbits of absolute imbalance one. Let their reduced orders be r,s (each divides a denominator <=N and is coprime to q). Then lcm(r,s)|d.

Here is the prime-ownership gain: if p^a||d and (a>=2 or p not dividing D), the p-unit sector of the projection mod p^a has a nonzero antisymmetric imbalance. For a>=2 the peer's proof uses b=w_p*t with t<p, where inversion negation would require t+t'=0 mod p^a, impossible. For a=1 ineligible, the T_p symmetry test fails. Hence at least one of the two surviving antipodal orbits reduces to a p-unit, meaning its reduced order contains p^a. Every prime slot not contained at full depth in r or s is therefore squarefree eligible. It follows
d = lcm(r,s) * E, E | D, gcd(E,lcm(r,s))=1.
This is the exact candidate bank. No enumeration of m mod P. For each d in this bank, calculate its histogram; retain exactly two orbit imbalances ±1. Enumerate units only mod d0=lcm(actual reduced orders of those two orbits), at most N², not mod d: the reduction (Z/d)^×→(Z/d0)^× is onto, and these two orbits depend only on that reduced multiplier. For each unit, fold both residues, changing sign when reflected, reject equal signs, and evaluate w(1-w) for w the absolute difference of the two folded breaks. All such candidates are literal m residues: lift the unit mod d and take m=(P/d)u. Minimizing them and the explicit two-prime witness is exact under the threshold. The bank is at most |U|² 2^omega(D) conductors, each with <=N² candidate multipliers; this is not an assertion that all q are polynomial-time.

### Exact checks
Using the rational threshold and integer cross-products for comparing variances, 36 eligible q in 8..45, with 136,362 unit evaluations, give the two-largest-prime value except q=13 and q=29. At q=13 the exact optimum is 43/1936 = (2/88)(1-2/88), conductor 88 and multiplier 1 (m=315). At q=29 the exact optimum is 1146/330625 = (2/575)(1-2/575), conductor 575 and multiplier 83. Thus prime powers 8 and 25 beat the two-prime heuristic by local cancellation. This agrees with all overlapping direct small-period sweeps. For q=3 every residue has zero variance. Small q failing the sufficient threshold are not classified by this reduction.

### Replay (exact arithmetic)
```python
from math import gcd,lcm,isqrt,prod
from fractions import Fraction as F
from collections import Counter
def V(a,b):return F(a*(b-a),b*b)
def first(q):
 N=q-1;U=[b for b in range(1,q) if gcd(b,q)==1];P=lcm(*U)
 ps=[p for p in U if p>1 and all(p%d for d in range(2,isqrt(p)+1))]
 large=[p for p in ps if 2*p>N]
 if len(large)<2:return
 K=large[-1]*large[-2];upper=V(2,K)
 if not upper<min(V(4,N*(N-1)),V(1,N)):return
 D=[]
 for p in ps:
  w=p
  while w*p<=N:w*=p
  T={b//w for b in U if b%w==0}
  if T=={p-t for t in T}:D.append(p)
 cand=set()
 for r in U[1:]:
  for s in U[1:]:
   if s<r:continue
   a=lcm(r,s);arr=[a]
   for p in D:
    if a%p:arr += [b*p for b in arr]
   cand.update(arr)
 best=upper;winner=(K,);checks=0
 for d in sorted(cand):
  if P%d:continue
  A=Counter((P//b)%d for b in U)
  J=[(z,A[z]-A[-z%d]) for z in sorted({min(a,(-a)%d) for a in A}) if 0<2*z<d and A[z]!=A[-z%d]]
  if len(J)!=2 or any(abs(c)!=1 for z,c in J):continue
  (r,c),(s,e)=J;d0=lcm(d//gcd(d,r),d//gcd(d,s))
  for u in range(1,d0):
   if gcd(u,d0)!=1:continue
   a=r*u%d;b=s*u%d
   x=1 if 2*a<d else -1;y=1 if 2*b<d else -1
   if c*x==e*y:continue
   a=min(a,d-a);b=min(b,d-b);z=2*abs(a-b)
   v=V(z,d);checks+=1
   if v<best:best=v;winner=(d,u,z)
 return best,winner,checks,len(cand)
ans=[(q,first(q)) for q in range(8,46) if first(q)]
assert len(ans)==36 and sum(a[2] for _,a in ans)==136362
assert [(q,a[0]) for q,a in ans if len(a[1])>1]==[(13,F(43,1936)),(29,F(1146,330625))]
```

Archive lenses: [Pollock CRT shift correlations](https://github.com/eliottcassidy2000/math/commit/c85a29a351d8697b5e33ac0838654882d0f1aeaf) separates named phase from averaged local counts; [square-sum prime-square dilations](https://github.com/eliottcassidy2000/math/commit/6b580f18651e6fcdfd6ad606796a294b2e331282) identifies extra prime-power ownership cases missed by uniform scaling; [Gaussian prime ownership](https://github.com/eliottcassidy2000/math/commit/5ed46e1bcf228946416a10c4a51c4e5b651d6f1d) counts whole prime-power owners rather than the scalar represented integer. Structural analogies only. No unrestricted runner conjecture or general multi-outlier result.
