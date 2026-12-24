# Transfer 230 — actual aligned far-element monotonicity fails even under doubling

Source [mac-mini S102](https://github.com/eliottcassidy2000/math/commit/a8bc692cb5bd4b4f156be5560919e06e2e27648e), [THM-751](https://github.com/eliottcassidy2000/math/blob/70ab1909ca99e15e2a08b92510da1858b9abdb37/01-canon/theorems/THM-751-aligned-far-element-monotonicity-tooth-narrowing.md). The proved increasing lower bound is valid, but an increasing lower bound does not imply an increasing actual optimum. The all-unsafe example in transfer 229 already breaks the proposed clean/loose dichotomy; here we isolate the separate failure of actual monotonicity even in an aligned branch.

Write M(C)=max_t min ||vt||. Three exact rays:

## A. All core optimizers aligned, with 13 speeds and a drop under doubling

Let C={1,2,3,5,6,8,9,10,11,12,13,14}, w=19. This core is primitive and contains each of the required moduli 8 through 14. Its maximum 2/19 occurs only at ±5/19, so w is aligned at *every* core optimum. Nevertheless
\[
M(C\cup\{19m\})=\begin{cases}
2/21& m=1,3,\\
1/11& m=2,\\
2m/(19m+8)&m\ge4.
\end{cases}
\]
Thus M(C+19)=2/21>1/11=M(C+38), even though the tail is doubled and all optima remain aligned. This is a primitive covering counterexample with the prescribed 13 speeds, not a counterexample to the valid lower bound or to LRC.

Proof: on the half-circle, the only core peaks of height ≥1/11 are (3/22,1/11), (5/21,2/21), (5/19,2/19). Their adjacent slopes in magnitude are (8,14) for the first, (13,8) for the second, (8,11) for the last. Only the second and last peaks need slopes in the argument. The core's entire closed ≥1/11 set is the singleton 3/22 and the two intervals [34/143,21/88], [23/88,32/121]. The intervals are exactly the indicated two-sided linear charts. These statements are verified by the exact breakpoint envelope below (all pair sums/differences and half-turns), or directly intersecting each of the twelve safe interval lists.

The last peak is always aligned, so its two wall crossings give max 2m/(19m+8) on its full tooth. For m≥4 this is ≥2/21 and dominates all other peaks. For m=1,3 the second peak is already safe (19m·5/21 mod 1 is 11/21 or 12/21), so the maximum is exactly 2/21. For m=2 its signed residue is 1/21. The two crossings at its slopes 13 (left) and 8 (right) yield 1/17 and 2/23, both below 1/11. The last peak also gives 2/23. But 3/22 is safe because ||38·3/22||=2/11. Hence 1/11 is attained and nothing higher can occur. All claims use the actual envelope, not a sampled lower bound.

## B. Smaller fully aligned transient decrease

C={1,3,5,6}, w=11. On [0,1/2] the maximum is 3/11 at 5/11, with slopes 5 and 6; the other high peak is 1/4 at 1/4 with slopes 1 and 3. All other peaks are ≤1/7. Consequently
\[
M(C\cup\{11m\})=\begin{cases}1/4&m=1,2,3,\\3m/(11m+5)&m\ge4.\end{cases}
\]
For m=4 both top and secondary peaks align; the secondary peak's best possible crossing is 11/45<12/49, so the latter is the true answer. For m≥5 the top crossing is ≥1/4. This drops from 1/4 to 12/49 at m=4, including the step 2→4.

## C. Infinitely many drops in a primitive partial-alignment ray

C={2,3,5,6}, w=12. Global maxima on the half-circle are 1/8 and 1/4, both of height 1/4, with slope pairs (2,6) and (5,3). The next peak is 1/7. The peak 1/4 is aligned at every stage, but 1/8 is safe if m is odd and aligned if m is even. Thus
\[
M(C\cup\{12m\})=\begin{cases}1/4&m\text{ odd},\\3m/(12m+2)&m\text{ even}.\end{cases}
\]
Every odd-to-even step drops, including doubling every odd m. The exact formula on the aligned peaks is the crossing of the tail's ascending first band with the downward core line. Its value dominates 1/7. The core and all enlarged rows are primitive.

## D. Correct eventual monotonicity criterion

Use the exact eventual tail formula in [transfer 229](https://github.com/eliottcassidy2000/each-problem/commit/14d7d4a26c134a6e298f3538057f298bc8800438). Fix a finite core C, w>max C, let μ=M(C), let L be the lcm of the core-maximum time denominators, and R=L/gcd(L,w). For integer j, the signed residues of wj at the maxima depend only on j mod R. For each residue r define K_r as the minimum of d(μ−εσ) across the two-sided peak charts, with K_r=0 if any maximum is safe. For a positive K_r use the largest d among tied minimizing charts, and assign d_r=0 when K_r=0. Then for all sufficiently large j,
\[
M(C\cup\{wj\})=\mu-\frac{K_{j\bmod R}}{wj+d_{j\bmod R}}.
\]
The eventual branch selection follows by comparing finitely many rational functions: a smaller numerator wins eventually and a larger denominator wins at fixed numerator. Each residue subsequence is eventually nondecreasing. The entire sequence is eventually nondecreasing **if and only if all K_r are equal.** If they differ, some cyclic adjacent pair increases K; for all large j in that pair the wj-linear denominator cannot offset a fixed numerator increase, so infinitely many actual decreases occur. If they are equal, then w+d_{r+1}−d_r>0 since 0≤d_r≤max C<w, proving monotonicity (constant when K=0). In the fully aligned case R=1, hence eventual monotonicity is guaranteed, but Part A shows it need not hold before the cutoff.

This is a correct fixed-core replacement for a global monotonicity premise. It does not provide a uniform cutoff independent of core.

## Cross-archive translations

* [THM-1420 sixty plateau](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267): lcm constants can remain unchanged on a whole band before jumping. Here a different lcm register, that of named peak denominators, controls eventual residue branches.
* [THM-1610 coefficient ladder](https://github.com/eliottcassidy2000/math/commit/80984c0c742a78b3ea272f08a9a7ac58153e3bad): the archived induction handles selected divisibility grades, not the intervening grades. Likewise a monotone subsequence in a fixed residue is not monotonicity across residue changes; this is a structural analogy only.
* [Persistent CRT collision](https://github.com/eliottcassidy2000/math/commit/9b2a515af77627e5e9bb4ec22b73e5c9b6e98f3e): a single early coincident register survives later independent cuts. Here partial alignment preserves a periodic distinction through arbitrary tail height.
* [Peer exact Green defect kernel](https://github.com/eliottcassidy2000/math/blob/c868d89f4dc70e5be4368eacebce0e188a62cebc/research/ramanujan-signed-clock-two-step-defect-dipole-green-kernel.md) separates a positive closed resolvent from a coarse run tariff. Our K_r prices the signed peak register instead of its unsigned slope bound. [Peer multi-tail conditional grid](https://github.com/eliottcassidy2000/each-problem/commit/a37d6543537fcc14adbf666f46e14d1a096e0aab) similarly uses physical phase and actual tail coupling, not marginal monotonicity.

Abstract-structures: competing linear wall charts, eventual residue-wise order; numerology: 19, 21 and 22 are genuinely different binding denominators; translations: scaling family to finite residue-indexed rational branches. No unrestricted LRC proof. Next one-tail question: characterize when all K_r coincide without enumerating every residue of R.

## Independent exact replay

The following checks the peak sets, prints named high peaks, computes every branch using exact rational comparison, and verifies 120 literal row optima. Full-envelope breakpoint bank includes both pair sums and differences so the slope changes are correctly retained.

```python
from fractions import Fraction as F
from itertools import combinations
def norm(x):return min(x%1,(-x)%1)
def val(C,t):return min(norm(v*t) for v in C)
def opt(C):
 D={2*v for v in C}|{v+w for v,w in combinations(C,2)}
 m=F(0);P=set()
 for d in D:
  for a in range(1,d//2+1):
   k=min(min(v*a%d,-v*a%d) for v in C)
   if k*m.denominator>m.numerator*d:m=F(k,d);P={F(a,d)}
   elif k*m.denominator==m.numerator*d:P.add(F(a,d))
 return m,P
def envelope(C):
 D={2*v for v in C}|{v+w for v,w in combinations(C,2)}|{w-v for v,w in combinations(C,2)}
 X=sorted({F(a,d) for d in D for a in range(d//2+1)});Y=[val(C,x) for x in X]
 return [(x,y) for i,(x,y) in enumerate(zip(X,Y)) if i in (0,len(X)-1) or (y-Y[i-1])/(x-X[i-1])!=(Y[i+1]-y)/(X[i+1]-x)]
Ca=(1,3,5,6);Cb=(2,3,5,6);Cc=(1,2,3,5,6,8,9,10,11,12,13,14)
assert opt(Ca)==(F(3,11),{F(5,11)})
assert opt(Cb)==(F(1,4),{F(1,8),F(1,4)})
assert opt(Cc)==(F(2,19),{F(5,19)})
for C in (Ca,Cb,Cc):
 P=envelope(C)
 peaks=[(x,y) for i,(x,y) in enumerate(P) if 0<i<len(P)-1 and y>P[i-1][1] and y>P[i+1][1]]
 print(C, 'high peaks', [(x,y) for x,y in peaks if y>=sorted({y for x,y in peaks})[-2]])
def Fa(m):
 return F(1,4) if m<=3 else F(3*m,11*m+5)
def Fb(m):
 return F(1,4) if m%2 else F(3*m,12*m+2)
def Fc(m):
 return F(2,21) if m in (1,3) else F(1,11) if m==2 else F(2*m,19*m+8)
cnt=0
for C,w,f in [(Ca,11,Fa),(Cb,12,Fb),(Cc,19,Fc)]:
 for m in range(1,41):
  assert opt(C+(w*m,))[0]==f(m);cnt+=1
print('confirmed all',cnt)

```
