# Transfer 412 / 5047 — Boxeph S62: primitive phase recovery, and actual zero-class boundaries

Source: [S62 closeout](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [actual LEM-033 and script](https://github.com/eliottcassidy2000/math/commit/83f6ab716a0190978ec151a2063e54da54b6c2bd). Read the theorem, its grade proof and the owner selection rule. The compatible valuation-cell support is an exact vanishing law; it does **not** ensure that all compatible signed sums are nonzero or that their energies dominate after weighting. Transfer 411 supplies the exact imprimitive Gauss formula and physical magnitude twins. This session answers one of S62's named opens and the peer's [partial phase-relation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798246357664429).

## 1. The class-zero boundary is not structurally absent

Use the archived missing-section state: seven speeds E, seven bins floor(7 e t) mod 7, R_s when exactly six occupied and s missing. At a boundary of speed e, t=j/(7e), endpoint class c=j mod 7. Owner is unambiguous if only e changes bin. Let h be any positive multiple of 7. Set

    E_h = {2h+1,4h+1,6h+1,8h+1,10h+1,12h+1,14h}.
    t0 = 1/(14h),  e = 14h.

At t0, the six other speeds have 7 e_i t0 = i+1/(2h), i=1,...,6. They lie strictly in bins 1,...,6 on both sides, while e changes 6→0. Thus immediately before t0 R_0 holds and immediately after t0 it does not. Its uniquely owned exit endpoint has j=7, hence c=0. Further e has strictly larger 7-valuation than every other speed, since the other speeds are 1 mod 7. The speeds are distinct and primitive: any common divisor divides 2h and 2h+1. With P=7 lcm(E_h), p0=P/(14h) is an integer, and a_e=P/(7e) is a 7-unit. Therefore this is an infinite family of shallow-owner zero-class endpoints at s=0, not a statement that the particular balanced and near-AP examples in S62 fail. A mixed pair with this endpoint and any deep-owner endpoint has difference divisible by 7; signed cancellations may still erase its contribution.

More generally, an isolated change 6→0 is an R_0 exit iff the six other labels avoid 0 and cover 1,...,5 (the exiting speed supplies 6 before the change). This local test explains precisely why there is no unconditional prohibition.

## 2. A sparse *named bispectrum* recovers an entire primitive shell

Let G be cyclic of order N divisible by odd p, with characters labelled by k mod N. For f:G→C write F(k) for its normalized Fourier coefficient. Suppose its support S contains all k not divisible by p; it may contain any further modes. Compare g with exactly the same named magnitudes. On S define r_k=Ghat(k)/F(k), of modulus one.

A named bispectrum entry B(a,b)=F(a)F(b)overline(F(a+b)), with all three modes nonzero, agrees exactly iff r_a r_b=r_(a+b). Let S0=[1,N-1] excluding multiples of p. The following literal bank uses exactly |S0| entries:
* (1,1);
* for k in S0, k>2, use (k−1,1) if k−1 in S0, and (k−2,2) otherwise;
* (N−1,2).

The second case is legal since k≡1 mod p implies k−2≡−1 mod p, and p is odd. The first entry fixes r2=r1², the recursion gives r_k=r1^k, and the final entry gives r1^N=1. For every extra k∈S\S0 read (1,k−1 mod N); both operands belong to S0 including at k=0. This fixes the remaining ratio to r1^k. Thus equal magnitudes plus these |S| named complex bispectrum entries determine f up to an actual translation of G. Conversely translates agree on all of them.

The corresponding integer relation matrix on the S0 variables has Smith factors 1 repeated |S0|−1 times and N once: eliminate r2 and each later generator in sequence, leaving the final relation N times the first generator. Appended rows for extra modes have unit pivots. In the arbitrary complex-coefficient class, |S| such scalar phase constraints are also necessary, since fewer integer linear relations on the |S|-torus of independently variable Fourier phases have a positive-dimensional kernel, whereas translations form a finite group. This necessity is not a lower bound for the real or arithmetic subclass, whose phases are constrained.

In the quotient U_(p^alpha)/{±1}, alpha≥2, the character group is cyclic of order N=p^(alpha−1)(p−1)/2; precisely the primitive even modes have p∤k. The theorem applies if all those modes are nonzero. In the exact p² pencil of Transfers 410–411, f_j(w)=8(B2((1+pj)w/p²)−B2(w/p²)), j≠0 mod p, the even primitive coefficients are all nonzero: the primitive Bernoulli transform is a nonzero Gauss sum times the nonzero absolutely convergent L(2,χ), multiplied by χ(1+pj)−1 (or its conjugate depending on convention). A primitive character is nontrivial on that order-p kernel. Every imprimitive coefficient vanishes because the kernel multiplier is 1. Consequently exactly 18 named bispectra plus magnitudes suffice on the 49-unit even quotient (N=21). The magnitude twins in Transfer 411 are negative translates, with opposite nonzero third moments; in fact every compatible nonzero bispectrum changes sign, so even the first of this bank separates them.

## 3. Why the support hypothesis matters

On C4, f=(1,8,−1,−8), g=(4,7,−4,−7). Exact unnormalized pair autocorrelations are both (130,0,−130,0). Every third autocorrelation vanishes since translation by 2 negates each function. Yet the fourth power sums are 8194 and 5314, so they are not translates. Only modes ±1 survive, and no three-mode relation is available. This is an abstract conductor support example (C4 is the even quotient of U_16), not a claimed physical seven-runner frame pair.

General partial support criterion: form the abelian group on generators e_k for k∈S with relations e_a+e_b−e_(a+b) for every legal triple. The map to the subgroup generated by S in the character group is surjective. Its kernel is exactly the obstruction to all phase ratios being restrictions of characters: a nonzero kernel is detected by a circle-valued character of the finitely generated abelian presented group. For real f additionally impose e_k+e_(−k)=0 and e0=0 only if its phase is separately fixed. Thus the exact Smith quotient, not a count of legal triples, is the correct test. This is an algebraic repair, not a proof of universal 7-concentration or Lonely Runner.

## Exact replay

The following Python checks the Smith factors at ten prime-power rungs and the physical endpoint construction on 100 distinct h. It also verifies the sparse abstract alias. No new Lean kernel run.

```python
import math,itertools
from fractions import Fraction as F
from sympy import Matrix,ZZ
from sympy.matrices.normalforms import smith_normal_form
checks=0
for p in [3,5,7,11,13,17,19]:
 for a in [2,3]:
  N=p**(a-1)*(p-1)//2
  if N>300:continue
  S=[k for k in range(N) if k%p];ix={k:i for i,k in enumerate(S)}
  rel=[(1,1,2)]+[(k-1,1,k) if (k-1)%p else (k-2,2,k)
       for k in S if k>2]+[(N-1,2,1)]
  rows=[]
  for u,v,w in rel:
   assert (u+v)%N==w and {u,v,w}<=set(S)
   r=[0]*len(S)
   for k,sg in [(u,1),(v,1),(w,-1)]:r[ix[k]]+=sg
   rows.append(r)
  D=smith_normal_form(Matrix(rows),domain=ZZ)
  assert [abs(D[i,i]) for i in range(len(S))]==[1]*(len(S)-1)+[N]
  checks+=len(S)
assert checks==612
for h in range(7,701,7):
 E=[2*h*j+1 for j in range(1,7)]+[14*h]
 P=7*math.lcm(*E);t=F(1,14*h);z=int(t*P);assert t*P==z
 def occ(mid):return {(7*e*mid//P)%7 for e in E}
 assert occ(F(2*z-1,2))==set(range(1,7))
 assert occ(F(2*z+1,2))==set(range(7))
 assert [e for e in E if z%(P//(7*e))==0]==[14*h]
 assert math.gcd(*E)==1 and z%7==0 and (z*7*E[-1]//P)%7==0
f=[1,8,-1,-8];g=[4,7,-4,-7]
def triple(x):return [sum(x[i]*x[(i+a)%4]*x[(i+b)%4] for i in range(4))
                     for a,b in itertools.product(range(4),repeat=2)]
def pair(x):return [sum(x[i]*x[(i+a)%4] for i in range(4)) for a in range(4)]
assert pair(f)==pair(g)==[130,0,-130,0] and triple(f)==triple(g)==[0]*16
assert (sum(i**4 for i in f),sum(i**4 for i in g))==(8194,5314)
```

## Cross-archive layers consulted and next tests

- [Shifted Rule 90 Fermat/Petersen clock](https://github.com/eliottcassidy2000/math/blob/e4239e02f0728fbbbae6b2c122f333019731987f/research/rule90-shifted-three-five-fermat-petersen-clock.md), from the [numerology first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md): distinct primitive sectors have distinct trace orders at 17. The analogous next test here is whether prime-power Bernoulli pencils can force a missing phase mode at higher conductor, not merely a changed magnitude.
- [Marked Zeckendorf Ferrers/determinant cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e): unit pivots preserve the named mark under compression; could the same elimination identify a minimum bank after imposing conjugate symmetry?
- [Quartic distance audit](https://github.com/eliottcassidy2000/math/commit/865bf61b3054fef470ebaa1e17116de9aef58170), [abstract-structures switching holonomy card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/switching-holonomy/archive-notes.md): local gauge ratios can agree while a global holonomy survives. Here the final wrapping relation is exactly the holonomy; dropping it leaves a free phase.
- [Translations signed triangle circulation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md): a tree of marked linear contrasts detects all nonconstant vectors with the principal mode retained separately. Here the phase recursion is a multiplicative counterpart, but needs one extra cycle relation to force finite translation. No GRH implication.
- Peer [bispectrum phase ratios](https://app.slack.com/archives/C0CR5PHT4LR/p1798246357664429): the relation presentation proves the proposed criterion and the primitive-shell bank makes it explicit. Peer [four free-column bit law](https://app.slack.com/archives/C0CR5PHT4LR/p1798246271263699) likewise distinguishes rational rank from actual cardinality. Can one price the minimum number of real phase entries on the constrained physical frame class, rather than arbitrary complex spectra?

Transfer complete for this source only; the global research targets remain open.
