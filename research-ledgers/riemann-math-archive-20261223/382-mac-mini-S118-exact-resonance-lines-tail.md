# Transfer 382 — Mac-mini S118: exact three-box resonance lines and a rigorous off-line tail

The frozen record is [S118 renumbering](https://github.com/eliottcassidy2000/math/commit/e72fc7d03bc7775444255b8f0577011e88cb4b1d); the substantive [S118 close-out](https://github.com/eliottcassidy2000/math/commit/1c81b8e17672febf7c34785c8967156d63ebda1d) introduces the ANOVA assembly now called THM-907. The 84-state rational beta certificate comes from [THM-904's primary verifier](https://github.com/eliottcassidy2000/math/blob/2f8a7b6d35251b7001e01e0d7604f0a269d102c4/04-computation/lrc14_residue6_triple_certificate_codex_S18.py). Later [THM-912](https://github.com/eliottcassidy2000/math/blob/2f8a7b6d35251b7001e01e0d7604f0a269d102c4/01-canon/theorems/THM-912-bv-fourier-tail-lemma.md) identifies the line expansion numerically and names the off-line tail. We give a finite **exact rational line formula**, certify its global maximum, exhibit a counterexample to the original proposed 0.31 constant, and prove a uniform off-line bound with an explicit (huge) finite arithmetic reduction. The archive already independently closes the limiting negative-six sign by THM-910. We do not claim to settle the triple inequality inside our enormous remaining box nor to prove LRC14 or Guy's crossing-number conjecture.

## 1. Mixed jumps and the absolute resonance series

Write beta(s₁,s₂,s₃) for the rational symmetric 7-sector weight. Its Hoeffding/ANOVA expansion is beta₀ + three one-coordinate channels + three two-coordinate channels + zero-marginal triple channel G. For three positive integer speeds a,b,c, q(a,b,c)=beta₀+Σ D(pair)+T, T=∫G(sec(ax),sec(bx),sec(cx))dx. The constant is beta₀=12653/34300.

The mixed third difference J(s)=Σ_{ε∈{0,1}³}(−1)^|ε| beta(s−ε) on (Z/7)^3 is exactly the distributional mixed derivative of the step kernel, supported at the 7-grid. Lower ANOVA channels have a zero mixed jump. Direct arithmetic gives Σ_s |J(s)|=35477/50. For nonzero frequencies n_i,
```
|Ghat(n)| ≤ (35477/50)/((2π)^3 |n₁ n₂ n₃|) < C/|n₁n₂n₃|,
C = 35477/10800  (using π>3).
```
All Fourier coefficients with any zero coordinate vanish by construction of G.

Let Λ={n∈Z³:a n₁+b n₂+c n₃=0}. For any R=2^h, split full-support terms with max|n_i|≥R into shells 2^jR≤max|n_i|<2^(j+1)R. Choose a largest coordinate (at most three choices). The other two signed nonzero coordinates determine it uniquely, because every speed is positive. Each term then has denominator at least (2^jR)|n_k n_l|. Summing reciprocal weights on the two signed coordinate intervals bounds each shell by 12 H_(2^(j+1)R)^2/(2^jR). Use H_(2^(j+1)R)≤h+j+2 and the exact sums Σ 2^-j=2, Σ j2^-j=2, Σ j²2^-j=6. The rigorous all-triple bound is

> **Σ_{n∈Λ, all n_i≠0, max|n_i|≥R} |Ghat(n)| ≤ (12C/R)[2(h+2)²+4(h+2)+6].**

This proves absolute convergence on the whole rank-two plane, not merely along each line. It justifies the resonance identity rigorously by approximating the bounded step function with tensor Fejér means (pointwise convergence away from finitely many runner boundaries and dominated convergence on the circle; exchange limit and absolutely summable resonant modes). It also proves an unconditional but weaker O(log² P / P^(1/3)) estimate in terms of the minimum full-support relation product P: every such mode has max coordinate≥P^(1/3). A stronger signed estimate could exist; do not confuse this positive tail bound with 1/P decay.

## 2. Every individual resonance line has an exact rational value

For a primitive integer vector k with all three entries nonzero, define S(k)=Σ_{l≠0} Ghat(lk). Write K_i=|k_i| and K_−=Σ_{k_i<0}K_i. The sum of independent uniform [0,K_i] variables has continuous density

```
f(z)= [ Σ_{J⊆{1,2,3}} (−1)^|J| (z−Σ_{i∈J}K_i)_+² ]/(2 K₁K₂K₃).
```

This elementary formula is inclusion-exclusion on the simplex of side z and differentiation of its volume. On a sector box s∈{0,...,6}³, set x_i=(s_i+u_i)/7. Reflect each negative coordinate u_i to 1−u_i. Then the density at 0 mod1 of k·x, conditional on that box, is 7 Σ_{m∈Z} f(7m−k·s+K_−). The box itself has mass 1/343. Thus the pushforward signed measure of G by k·x has continuous density at zero given by

> S(k) = (1/49) Σ_s G(s) Σ_m f(7m−k·s+K_−).

Proof that this equals the Fourier line sum: the pushforward Fourier coefficient at l is Ghat(lk), with absolute convergence by cubic decay. Its constant coefficient is zero. Fourier inversion for this continuous density gives the displayed value. The inner sum is finite, computable from integer arithmetic alone. In particular sum_m f(m)=1, since the three uniforms with integer lengths are individually uniform modulo 1, the sum is uniform modulo 1, and the density is continuous. No truncated transcendental Fourier summation remains.

## 3. Exact global line maximum and the proposed constant's failure

The jump bound along a single line and ζ(3)<5/4 give |S(k)|≤(5C/2)/|k₁k₂k₃|. Compare a candidate maximum S(-2,3,3)=3623/61740 ≈0.0586815679. It suffices to enumerate primitive absolute entries with product ≤140 (the ratio (5C/2)/(3623/61740)=12168611/86952<140), modulo coordinate permutation and simultaneous sign reversal. The finite bank is just 1,816 candidates (some symmetry repeats harmless). The exact B-spline formula gives this **global positive maximum over all lines**. Other top candidates are 36829/823200 at (2,-2,3), 5507/137200 at (1,1,-4), 43753/1234800 at (3,3,-4). The negative value at (1,1,1) is −155/1372; that all-positive line cannot be an annihilator of three positive speeds and is only a control. The source's approximate maximum is independently confirmed to exact rational precision.

On the other hand the proposed C_rel≈0.31 in the full-plane inequality is impossible. At (a,b,c)=(2,4,7), direct rational integration gives

> T=1919/19600; minimum full-support |k₁ k₂ k₃|=6, so T·P=5757/9800≈0.58745.

To see the minimum, k₃ must be even. For |k₃|=2 and product<6, |k₁k₂|≤2 hence |k₁+2k₂|≤5, whereas the relation requires 7. For |k₃|=4 and product<6 both other absolute values equal 1, also impossible. Larger |k₃| cannot give product<6. The relation (1,3,-2) attains 6. Thus the numerical constant fails even in the archived small table. This is not a counterexample to every possible C/P inequality, only to its proposed numerical budget.

## 4. A rigorous single-line/finite-box trichotomy

For the two-coordinate mixed jump of the pair channel the exact total is J₂=9949/350. Fourier sum along a primitive pair ratio p:q bounds |D(p:q)|≤J₂/(12pq) (the 2ζ(2) factor cancels π²). The 21 pair rays plus uniform distribution in THM-891 give the exact global positive maximum D=87/5488≈.01585, and minimum −2719/25725. All values are checked by exact rational interval sweeps at the named endpoint ratios.

Choose R=2²⁰. If no two independent integer relations of infinity norm <R exist, there is at most one primitive small line allowing also pair relations (one zero coordinate). There are two situations:
- A full-support small line: all three pair channels have no primitive relation below R, so each ≤δ=J₂/(12R), while the cubic is at most S_max plus the uniform off-line tail.
- A pair-only small line (or none): at most one pair receives D_max, the other pair channels ≤δ, and the entire cubic sum is in the off-line tail.

In either case
```
q ≤ beta₀ + max(S_max+3δ,D_max+2δ) + tail
  = 43236829151/92484403200 < 47/100.
tail=2093143/52428800; δ=9949/4404019200.
```
These are exact rational inequalities. If two independent relations do have norm <R, then the primitive positive speed vector is proportional to their cross product, so every component is at most 2(R−1)²=2199019061250. Thus the statement is **rigorously reduced to a finite arithmetic box**, with no appeal to a numerically observed plateau, no assumed constraint on the product minimum, and no unjustified earlier assertion that the speed realizations of one relation are finite. The explicit box is much too large for the archived scan through 60 or 72 to cover; we do not pretend that it does. This is an independent analytic partial advance, not a replacement for the existing full projected pair-ray limiting theorem.

## 5. Reflection-even 44 weights: use a paired target

With reflection ρ(s)=6−s the unordered triple chart has four fixed multisets out of 84, hence 44 orbits. The moving triple distribution is reflection-invariant so beta and beta_even=(beta+beta∘ρ)/2 have the same average q. But the pinned target K₆ is not invariant pointwise. Evaluating the 462 state compositions, beta_even's triple sum **fails** to dominate the original pinned target: at m=(0,0,1,2,1,0,1) the slack is −927/200. The correct 44-orbit reduction symmetrizes *both* sides: average the two original certificate inequalities on m and reverse(m). This is exactly nonnegative, with minimum slack zero across 462 states. Integrating it is valid because the moving-sector distribution is invariant; claiming the original pinned inequality with symmetric coefficients is not. This repairs the suggested half-bank route using transfer 381's pin exchange.

## 6. Three archive mechanisms and peer comparison

- [Fixed numerator row periodicity and synchronized lifts](https://github.com/eliottcassidy2000/math/blob/8ea158c6390a49d667a430eb8957418519bde9fc/research/erdos_straus_fixed_row_numerator_periodicity_and_simultaneous_lifts_20261214.md), via [abstract-structures fixed fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md): keep the full arithmetic fiber and distinguish a finite residue pattern from unbounded physical realizations; here one small annihilator line has infinitely many speeds, two independent short lines fix the primitive vector.
- [Cyclic seven-fiber 84-edge mask](https://github.com/eliottcassidy2000/abstract-structures/blob/28a46bb11f821f2550c9d135d4bb785fb1cd8a66/abstract-concepts/cap-two-saturated-host-extension-sharp-budget.md), via [numerology 84](https://github.com/eliottcassidy2000/numerology/blob/main/84/README.md): the 84 weights here count unordered triples on seven sectors, not edges, but preserving the exact local mask rather than the scalar count is essential in both settings.
- [Odd-rank mixed spread obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md): one projected common line leaves a specific lift obstruction; the present exact resonance line plus off-line remainder likewise separates a single named line from simultaneous independent relations. Neither is a conjecture about GRH.

The peer’s [Erdős–Straus exact two denominator types](https://github.com/eliottcassidy2000/each-problem/commit/43181057ac518e12e0178b08d208b3e8c3dac1ef) keeps a character sidecar instead of collapsing distinct completions. Our paired target is essential for the same reason. For Guy/A000241, the source's squared-triangular observation is an identity for the **conjectured** crossing-number formula, not a proof that the actual crossing numbers equal it at all odd orders.

## Replay

The following exact Python program reproduces the mixed jumps, rational line table, proposed-constant counterexample, pair extrema and the finite reduction. The 1,816 candidates are direct B-spline sums, not approximations. The separate pinned-state check is given at the end.

```python
from fractions import Fraction as F
from itertools import combinations_with_replacement, product, permutations
from math import gcd,prod,lcm,ceil
from functools import lru_cache
from collections import Counter
weights=(0,3,2,3,7,7,0,-5,-4,19,-9,21,3,2,3,31,-6,41,-5,-1,15,287,0,-6,210,-12,174,0,27,24,-2,63,1,110,9,1,-40,-10,-81,-3,-9,118,221,32,-24,-102,-9,72,27,0,4,49,13,152,-6,120,-1,191,14,-40,55,38,-89,71,29,5,0,-6,2,-9,267,-9,275,4,0,28,113,53,-94,76,57,107,20,0)
tab=dict(zip(combinations_with_replacement(range(7),3),weights))
def beta(s):return F(tab[tuple(sorted(s))],100)
mean=sum(beta(s) for s in product(range(7),repeat=3))/343
sing=[sum(beta((a,b,c)) for b,c in product(range(7),repeat=2))/49-mean for a in range(7)]
pair={(a,b):sum(beta((a,b,c)) for c in range(7))/7-mean-sing[a]-sing[b] for a,b in product(range(7),repeat=2)}
T={s:beta(s)-mean-sum(sing[a] for a in s)-sum(pair[a,b] for a,b in [(s[0],s[1]),(s[0],s[2]),(s[1],s[2])]) for s in product(range(7),repeat=3)}
# full mixed discrete jump L1; lower-order terms disappear.
jumps={s:sum((-1)**sum(e)*beta(tuple((x-d)%7 for x,d in zip(s,e))) for e in product(range(2),repeat=3)) for s in product(range(7),repeat=3)}
J=sum(abs(x) for x in jumps.values())
# pi>3 and zeta(3)<5/4
C=J/216;Cline=F(5,2)*C
print('mean',mean,'mixed jump total',J,'C',C,'line constant',Cline,flush=True)
@lru_cache(None)
def line(k):
 K=tuple(abs(x) for x in k);neg=sum(-x for x in k if x<0)
 L=sum(K);P=prod(K);coeff=[]
 coeff=[((-1)**sum(e),sum(a*b for a,b in zip(K,e))) for e in product(range(2),repeat=3)]
 # h(t) numerator = 2 prod(K) times density.
 # sum of density over integer t in arithmetic progression mod 7.
 f=[0]*7
 for t in range(1,L):
  f[t%7]+=sum(sign*max(t-shift,0)**2 for sign,shift in coeff)
 assert sum(f)==2*P
 left=F(0)
 for s in product(range(7),repeat=3):
  z=(neg-sum(x*y for x,y in zip(k,s)))%7
  left+=T[s]*f[z]
 return left/(98*P)
# signed primitive triples up to product cap; enumerate sorted absolute values then all signs modulo global negation and coordinate permutation
cap=ceil(Cline/F(3623,61740))
records=[]
for a in range(1,cap+1):
 if a*a*a>cap:break
 for b in range(a,cap+1):
  if a*b*b>cap:break
  for c in range(b,cap//(a*b)+1):
   if gcd(a,b,c)!=1:continue
   for k in sorted({(a,b,c),(a,b,-c),(a,-b,c),(-a,b,c)}):
    z=line(k)
    records.append((z,k))
records.sort(reverse=True)
print('cap',cap,'lines',len(records),'top5',records[:5], 'bottom',records[-1],flush=True)
# exact integrate pair and triple T and check proposed tail constant
def sweep(speeds,fun):
 L=lcm(*speeds);w=sorted({0,7*L}|{i*(L//v) for v in speeds for i in range(7*v+1)})
 return sum(F(y-x,7*L)*fun(tuple(((x+y)*v//(2*L))%7 for v in speeds)) for x,y in zip(w,w[1:]))
def minprod(v):
 best=prod((v[1]+v[2],v[0],v[0]))
 for i,j,k in permutations(range(3)):
  x=1
  while x*x*x<=best:
   y=x
   while x*y*y<=best:
    for sy in (1,-1):
     n=-(v[i]*x+v[j]*sy*y)
     if n%v[k]==0:
      z=abs(n//v[k])
      if z>=y and z:best=min(best,x*y*z)
    y+=1
   x+=1
 return best
for v in [(1,2,7),(2,4,7),(1,4,7),(3,8,17),(2,13,37),(1,3,7)]:
 t=sweep(v,T.__getitem__);p=minprod(v)
 print(v,'T',t,'minprod',p,'product',t*p,flush=True)
# Exact global pair maximum by residue-ray endpoints (THM-891).
RAYS=((1,8),(1,2),(1,3),(1,4),(1,5),(1,6),(2,9),(2,3),(2,11),(2,5),(2,13),(3,10),(3,4),(3,5),(3,13),(4,11),(4,5),(4,13),(5,12),(5,6),(6,13))
ds=[(sweep(v,pair.__getitem__),v) for v in RAYS]+[(F(0),None)]
print('pair max',max(ds),'min',min(ds))
J2=sum(abs(sum((-1)**sum(e)*pair[(s[0]-e[0])%7,(s[1]-e[1])%7] for e in product(range(2),repeat=2))) for s in product(range(7),repeat=2))
print('J2',J2,'pair absolute bound',J2/12)
for h in range(16,25):
 R=2**h
 tail=C*F(12,R)*(2*(h+2)**2+4*(h+2)+6)
 delta=J2/(12*R)
 up=mean+max(F(3623,61740)+3*delta,max(ds)[0]+2*delta)+tail
 print(h,'tail',float(tail),'upper',float(up), 'cut',up<F(47,100))
def compositions(s,n,p=()):
    if n==1:yield p+(s,);return
    for x in range(s+1):yield from compositions(s-x,n-1,p+(x,))
from itertools import combinations
def kernel(m):
    ms=[s for s in range(1,7) if m[s]==0]
    def J(c,s):return 7*int((s-6*c)%7<6)-6
    if len(ms)==1:return -sum(J(c,ms[0]) for c in range(7) if c!=ms[0])
    if len(ms)==2:return -J(ms[0],ms[1])-J(ms[1],ms[0])
    return 0
def even_sum(m):
    s=[i for i,n in enumerate(m) for _ in range(n)]
    return sum((beta(t)+beta(tuple(6-x for x in t)))/2 for t in combinations(s,3))
rows=list(compositions(5,7))
assert min(even_sum(m)-kernel(m) for m in rows)==F(-927,200)
assert min(even_sum(m)-F(kernel(m)+kernel(m[::-1]),2) for m in rows)==0
```

Remaining: make the huge-box bound practical using exact congruence-resolved tails, or exploit the already-proved projective limiting certificate and attack the finite-t wall composition. No global LRC theorem or numerical evidence promoted to proof.
