# Transfer 725 — sharp all-height two-far clearance; the fixed-denominator law is false

Source [S128c95 HYP-8040](https://github.com/eliottcassidy2000/math/commit/b37e1e61cd2b279e152895402392690583876dcc). It computed 78×28 exact escape masks at threshold 3/41, found no clean modulus, and proposed a CRT intersection plus separate drift/near-resonance arguments. This note resolves the real two-far problem directly (stronger sharp floor) while exhibiting a permanent CRT obstruction to the proposed bounded-denominator statement. They are different problems; the source's proposed equivalence with eventual mod-p shell classification requires an extra hypothesis.

Let A={1,...,13}; C=A minus k named elements. Append k distinct far speeds 14≤x1<...<xk, without any divisibility or duty hypotheses. Write M(V)=max_t min_{v∈V}||vt||, and μ_a(V)=measure of the strict safe set min||vt||>a on R/Z.

**Theorem (all heights).**
1. For k=2, M(V)≥2/27, and equality holds **exactly** on A−{10,12}+{20,24} and A−{10,12}+{20,36}. Both have precisely the two witnesses t=8/27 and 19/27 at threshold 2/27.
2. For k=2, the sharp uniform strict safe mass at 3/41 is **1/2870**, attained exactly by the same two sets.
3. For k=3, M(V)>3/40; in fact μ_(3/40)(V) ≥ **1/848000**. This is a sufficient bound, not asserted sharp.

Thus the real bound is fully resolved for two replacements, even without the archive's “duty-satisfying” filter. No assertion about unrestricted 13-speed vectors.

## 1. Exact periodic-comb discrepancy removes the near-resonance case split

For 0<a<1/2 put b=2a. The indicator of ||u||<a on the unit circle has mean b, and a period-one primitive of its mean-zero part has oscillation exactly b(1−b). In fact it increases with slope 1−b on the contiguous bad arc of length b, and decreases with slope −b on its complement. For any interval I of length w and integer speed v, this gives

    |{t∈I: ||vt||<a}| ≤ b w + b(1−b)/v.

Closed versus open danger endpoints has no effect on this measure. The source's split into y≥5x and y≤5x, and the unproved equidistribution step on the latter band, are unnecessary: on a known safe interval of length w, r additional speeds all ≥X leave strict safe measure at least

    (1−r b) w − r b(1−b)/X.

This is just the union bound; it holds even for perfectly correlated combs, all possible ratios and arbitrary offsets. Only positive interval width is used, not a distribution of phases.

For a target mass τ≥0 and r remaining speeds, suppose (1−r b)w>τ. Put

    X=max(next_allowed_speed, floor(r b(1−b)/((1−r b)w−τ))+1).

If the smallest remaining speed is ≥X, the entire unbounded branch has mass >τ. Otherwise branch over that smallest speed, intersect its safe arcs with the core safe intervals, and recurse. With zero speeds remaining, test the *complete* exact rational interval list. Empty sets, positive-width intervals and isolated safe points are distinguished. Every required inequality (including those after intermediate additions) is asserted in the replay. This general recursion proves finiteness for a fixed core bank when those asserted inequalities pass; it is not a uniform theorem for arbitrary cores.

## 2. Exact finite reductions and equality certificates

At a=2/27, r=2: all 78 core banks have safe width at least 2/351. The largest initial cutoff is 63, and the largest needed final cutoff is 81. The complete residual has 1477 leaves. None is empty; exactly the two listed sets have zero strict width, each with isolated points 8/27 and 19/27. Every tail branch has strictly positive width (uniform lower bound 2/597051 from the comb estimate). The maximum exists by continuity, and if it exceeded 2/27 a positive-measure strictly safe interval would exist; hence isolated-point equality is conclusive.

At a=3/41, τ=1/2870: minimum core width is the source's exact 22/3731. The maximum cutoffs are 66 and 92; all tails actually give mass at least 497/1422126 > 1/2870. Of 1596 finite leaves, exactly the same two hit the mass target, no others. Their positive intervals are [85/287,243/820] and [577/820,202/287]. The second family additionally has isolated points 17/41 and 24/41. Each positive interval is length 1/5740; isolated points contribute zero to strict mass.

For k=3, a=3/40, τ=0: the 286 initial cores produce 6398 two-remaining states, 28080 one-remaining states, and 9776 finite terminal leaves. The cutoffs by remaining count r=3,2,1 are 107,139,139. Every leaf has positive measure (minimum 1/624); the worst analytic tail bound is 1/848000. This gives a strict all-height result even stronger than the requested two-far 3/41 threshold. The new proof avoids a global finite-field classification and does not assume a smaller lonely-runner theorem.

## 3. A decisive obstruction to the finite denominator law outside the alleged divisibility-only channel

For any Q≥14 set L=lcm(1,...,Q), choose any removed labels a<b in A and positive integers m,n with a+mL<b+nL. Put x=a+mL,y=b+nL. For every q≤Q the named residues of V are **exactly those of A**, because q divides L. For the AP thirteen-set, M(A)=1/14: among the fourteen circular points 0,t,...,13t some consecutive gap is ≤1/14, giving a difference index 1..13, and t=1/14 attains the floor. Therefore no numerator j at any denominator q≤Q can give clearance 3/41 (or any fixed greater-than-1/14 threshold).

Furthermore for all q∈[14,Q], neither x nor y is divisible by q, since the residues are a,b<14. The family is duty-satisfying in the source's literal sense: every d=2,...,13 has a multiple among the thirteen speeds since the entire residue set agrees mod d with A. No speed is divisible by 14. It is primitive (its unchanged eleven labels include consecutive numbers). For fixed Q both m,n can be arbitrarily large and their ratio can be near one or arbitrarily large, so this is not confined to either of the proposed drift/resonance bands. The simultaneous CRT intersection is *not* empty outside the per-modulus divisibility-only channels; it contains at least the eight sign/order variants of the residue pair (a,b) modulo L, by the sign symmetry of distance and commutation of the two far labels.

For Q=41, L=219060189739591200. For example remove {10,12} and choose x=L+10,y=L+12. The replay checks the source's 28 moduli and every numerator exactly. Yet every such vector has M≥2/27 by Section 2. The bound on minimum witness denominator genuinely grows with the speeds despite a uniform positive clearance and even a uniform positive mass. At each individual vector one may take a maximizing crossing denominator ≤2 max(V): tent functions have integer slopes ±v and integer intercepts between their breakpoints; an interior local maximum of their lower envelope is at either an opposite-slope crossing or a peak of a tent. This finite height-dependent witness is very different from one bounded Q over the full unbounded family.

## 4. Three archive connections and the parallel peer result

- [S351's kernel-pure single-comb bound](https://github.com/eliottcassidy2000/math/commit/70892fdd879566a81f7bf89d52138a5c9be01335) pays exactly zero excess on a complete unit window. The periodic primitive used here gives the sharp physical *partial-window* error b(1−b)/v for arbitrary subwindows and makes the finite recursive cuts possible.
- [S9's parity proof audit](https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84) retains the difference between a numerical example bank and the universal statement (the archived doubly-regular parity arithmetic was explicitly flagged broken). Here the 804,119 small cases supply no evidence against the exact CRT lift that first fails at enormous height.
- [S155's distinct radial-degree resultant](https://github.com/eliottcassidy2000/math/commit/d4ab1fb522ce7855f031b0c8c4687b465842ddb6) separates verified finite patterns from the uniform nonvanishing obligation. Our periodic residual is uniform without a resonance resultant; a separate integer height product, not the continuous positivity theorem, is what would be required to turn a finite residue bank into a rigidity cage.
- Parmenides's [ordered Gilbreath gap-deck chronology proof](https://github.com/eliottcassidy2000/each-problem/commit/7d967daba120e4343ef29af504cacd5e8a11c92e) preserves an arbitrary fixed congruence bank by choosing the jump divisible by its lcm. The same construction here hides a genuine positive-clearance runner vector from *every grid in the bank*. Unlike the conditional prime-tuple realization of arbitrary gap words, this residue lift is unconditional because the lifted integer speeds themselves are freely chosen. The next question is whether one can bound the minimal witness denominator sharply in terms of the lcm-defect of its actual residue register.

Supporting repository searches for small witness periodic comb yielded no indexed hits. This proves a sharp restricted real theorem and refutes a particular uniform bounded-witness law; it does not disprove the general lonely-runner conjecture or establish global finite-field shell completeness.

## 5. Replay — one exact recursive routine for the three results and the CRT obstruction

```python
from itertools import combinations
from fractions import Fraction as F
from math import ceil,floor,lcm
A=set(range(1,14))
def run(k,a,target=F(0)):
 b=2*a
 assert k*b<1
 def add(L,v):
  R=[]
  for l,r in L:
   for j in range(max(0,ceil(l*v-(1-a))),min(v-1,floor(r*v-a))+1):
    c=max(l,(j+a)/v);d=min(r,(j+1-a)/v)
    if c<=d:R.append((c,d))
  return R
 def safe(C):
  L=[(F(0),F(1))]
  for v in sorted(C):L=add(L,v)
  return L
 counts=[0]*(k+1);bounds=counts[:];hits=[];zeros=[];equal=[]
 minmass=F(1);tail=F(1);wmin=F(1)
 def rec(L,rem,n,word):
  nonlocal minmass,tail
  counts[rem]+=1
  if rem==0:
   m=sum(b-a for a,b in L)
   if not L:hits.append(word)
   elif not m:zeros.append(word)
   if m==target:equal.append(word)
   minmass=min(minmass,m)
   return
  w=max((r-l for l,r in L),default=F(0))
  assert (1-rem*b)*w>target,(rem,word,L)
  X=max(n,floor(rem*b*(1-b)/((1-rem*b)*w-target))+1)
  bounds[rem]=max(bounds[rem],X)
  tail=min(tail,(1-rem*b)*w-rem*b*(1-b)/X)
  for v in range(n,X):rec(add(L,v),rem-1,v+1,word+(v,))
 for D in combinations(sorted(A),k):
  L=safe(A-set(D));wmin=min(wmin,max(r-l for l,r in L));rec(L,k,14,(D,))
 assert not hits and minmass>=target and tail>target
 print(k,a,target,'counts',counts,'bounds',bounds,'wmin',wmin,'minmass',minmass,'tail',tail,'zero',zeros,'target ties',equal)
run(2,F(2,27))
run(2,F(3,41),F(1,2870))
run(3,F(3,40))
# CRT counterexample, q=41 bank
L=lcm(*range(1,42));V=(A-{10,12})|{L+10,L+12}
assert all(any(v%d==0 for v in V) for d in range(2,14)) and all(v%14 for v in V)
for q in range(14,42):
 assert (L+10)%q and (L+12)%q
 assert all(min(min(j*v%q,(-j*v)%q) for v in V)*41<3*q for j in range(q))
print('CRT witness L',L, sorted(V))

```

Exact output:
```
2 2/27 0 counts [1477, 1034, 78] bounds [0, 81, 63] wmin 2/351 minmass 0 tail 2/597051 zero [((10, 12), 20, 24), ((10, 12), 20, 36)] target ties [((10, 12), 20, 24), ((10, 12), 20, 36)]
2 3/41 1/2870 counts [1596, 1061, 78] bounds [0, 92, 66] wmin 22/3731 minmass 1/2870 tail 497/1422126 zero [] target ties [((10, 12), 20, 24), ((10, 12), 20, 36)]
3 3/40 0 counts [9776, 28080, 6398, 286] bounds [0, 139, 139, 107] wmin 23/3520 minmass 1/624 tail 1/848000 zero [] target ties []
CRT witness L 219060189739591200 [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 13, 219060189739591210, 219060189739591212]
```
