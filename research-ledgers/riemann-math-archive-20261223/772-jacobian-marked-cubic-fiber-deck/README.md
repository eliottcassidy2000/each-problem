# Transfer 772 / 5047 — the Alpöge map's complete marked cubic fiber deck

Source: chronological index 4336, [opus:2026-07-19:S413](https://github.com/eliottcassidy2000/math/commit/08228155c4c11f7057a84a9874894a4c754cfaaf). The archived determinant and collision really do check. However two triple fibers alone cannot establish generic degree or a covering of all affine space. Here we give the complete simple-root decoder and an exact conditional finite-field histogram with Frobenius cycle types. The original counterexample is Alpöge's, not a new discovery in this transfer. Compare the independent [Isabelle verification](https://devel.isa-afp.org/entries/Jacobian_Counterexample.html), [van den Essen's construction](https://arxiv.org/abs/2609.17795), [binary cubic geometric explanation and higher-degree counterexamples](https://arxiv.org/abs/2608.00222), and [independent audit](https://github.com/shadybrook/jacobian-counterexample-audit/blob/main/paper/main.md), which also studies the generic degree and finite-field statistics. The conditional formulas below are self-contained; no claim of literature priority.

## 1. Exact decoder

Write u=1+xy and
```
a = u³z + y²u(4+3xy)
b = y+3xu²z+3xy²(4+3xy)
c = 2x-3x²y-x³z.
```
Symbolically the determinant is -2. For example (0,0,-1/4) and (±1,∓3/2,13/2) all map to (-1/4,0,0). Work over a field of characteristic unequal to 2. Define the homogeneous cubic
```
P(T,S)=2aT³-bT²S+2TS²-cS³.
```
The geometric/rational fiber corresponds bijectively to the simple geometric/rational roots in P¹, NOT the roots counted with multiplicity. In the finite chart t=x/u, b=y+3at, and D=1-bt+3at²=1-ty=1/u. Elimination gives c=2at³-bt²+2t, whose derivative is 2D. Conversely for every finite simple root,
```
y=b-3at, x=t/D, z=aD³-y²D(4-ty).
```
Substitution gives the three output coordinates and 1+xy=1/D. At u=0, xy=-1, a=0, b=-2y≠0, x=2/b, z=(5x-c)/x³. This is exactly the simple projective root S=0, and occurs iff a=0,b≠0. The two chart identities exhaust the domain since x=u=0 is impossible.

In characteristic zero the fiber counts are therefore 3 for three simple roots, 1 for a double and a simple root, and 0 at a triple root. The discriminant (including roots at infinity) is -4(27a²c²-18abc+16a+b³c-b²). The triple-root locus is parameterized by t≠0, a=1/(3t²), b=2/t, c=2t/3 (coefficient comparison against 2a(T-tS)³). In particular the map is generically three-to-one étale, NOT a three-sheeted covering of all A³, and not surjective over C. The point (a,b,c)=(1/3,2,2/3) is missed altogether. On the fixed axis b=c=0, a≠0 gives t=0 and t²=-1/a; if a=0 only t=0 is simple. This strengthens the archive's parity argument to an exact all-axis classification (over C).

The archived Dixmier deduction is valid: [Belov-Kanel–Kontsevich](https://arxiv.org/abs/math/0512171) and [the same-rank implication, Remark 1.1](https://arxiv.org/pdf/1412.6836) give DC_n ⇒ JC_n and JC_{2n} ⇒ DC_n. Thus JC_n and DC_n fail for n≥3; the dimension-two JC and rank-one/two DC are not resolved by this argument. There is also a direct lift: put Q_i=F_i(x) and P_i=Σ_j (JF^{-1})_{ji}(x) ∂_j, where JF^{-1} here denotes the inverse *matrix* of the Jacobian at x, not a global inverse function. The coefficients are polynomial by the constant determinant. These derivations commute because their bracket kills each F_i and JF is invertible. They satisfy [P_i,Q_j]=δ_ij. The resulting Weyl endomorphism cannot be onto: its action on the polynomial representation has the filtration by differential order, and the associated graded map sends ξ through invertible JF^{-T} at x. No leading symbol cancels because F is dominant and hence algebraically independent. So if a coordinate multiplication operator is in the image it has order-zero preimage, making that coordinate a polynomial in F, contradicted by the collision. Stabilization pads by identities.

## 2. Exact conditional histogram over F_q, char > 3

Fix (a,b), vary c uniformly over F_q. Let N_i count c with i distinct rational preimages. Always N_2=0. Put ε=χ_q(-3), where χ is the quadratic character extended by χ(0)=0. For a≠0 let d=b²-12a.

* d≠0, put r=1+χ(d) (zero or two rational critical points). Then
  N_3=(q-ε-3r)/6, N_1=(q+ε+r)/2, N_0=(q-ε)/3.
  Notice **the zero-fiber count is independent of the critical-point splitting bit**, with a,b fixed.
* d=0: N_3=(q-1)(1+ε)/6, N_1=(q-1)(1-ε)/2, N_0=1+(q-1)(1+ε)/3.
* a=0,b≠0: N_3=(q-1)/2, N_1=(q+1)/2, N_0=0.
* a=b=0: N_1=q.

Proof, a≠0: translating t=s+b/(6a) gives P=2a(s³-Ks)+constant-c, K=(b²-12a)/(12a²). Equal-output ordered distinct pairs v,w satisfy v²+vw+w²=K. If K≠0, the conic has q-ε points (diagonalize to a norm: in the split case xy=nonzero has q-1, in the nonsplit case each nonzero norm has q+1). Exactly r diagonal solutions are critical. For each rational critical v its distinct partner is w=-2v and is noncritical; each yields two ordered pairs. Removing these 3r points leaves q-ε-3r ordered pairs of two simple distinct roots. In degree 3 those force a third simple rational root: every N_3 contributes exactly six. Counting all allowed finite roots over c gives q-r=N_1+3N_3; subtract to get N_0. If K=0 the conic consists of two lines when ε=1 and just the origin on rational points when ε=-1, hence (q-1)(1+ε) distinct ordered pairs, all simple. The only excluded root is 0. If a=0,b≠0 the infinity sheet survives for every c, while the quadratic has two simple roots for (q-1)/2 values of c. For a=b=0 the finite linear root survives and infinity is double.

### The marked Frobenius deck, not just its mean

For d≠0 the r rational critical values are distinct (their difference is a nonzero scalar times v³ for critical v²=K/3). They contribute singleton geometric fibers. Every other c has three geometric simple roots. The three Frobenius conjugacy classes on these roots have counts:
```
identity        (q-ε-3r)/6
transposition   (q+ε-r)/2
3-cycle         (q-ε)/3.
```
The third line is the irreducible cubic count. For d=0 the unique triple-root value has empty geometric fiber; the remaining cubic has identity vs 3-cycle when ε=+1 and transposition when ε=-1 (because the two nontrivial cube roots of unity are swapped). Thus for a fixed (a,b) over F_q, replacing q by q^k and each nonzero character by its kth power gives the complete conditional histogram over *every* extension. For d≠0 this determines the rational generating functions Σ_{k≥1} N_i(q^k)T^k explicitly as linear combinations of qT/(1-qT), T/(1-T), εT/(1-εT), χ(d)T/(1-χ(d)T). In particular the named critical-point bit can be invisible to the zero-fiber statistic but visible to one- and three-fiber statistics. The conditional deck is a stronger observation than the aggregate counts or generic degree.

## 3. Three fresh archive lenses and peer

* [Abstract structures: fixed-point obstruction on elliptic Berggren twists](https://github.com/eliottcassidy2000/abstract-structures/commit/d9e9d0dcf37d384f460b2df497af0e688e1b5957) uses all four named involutions, not merely count parity. Here a prime-order linear group action with a one-dimensional fixed locus makes fixed fibers congruent to 1 mod p automatically: equivariance of a Keller map makes the restriction's derivative invertible on invariant tangent vectors, hence that one-dimensional restriction is affine in characteristic zero. For a cyclic group of composite order whose every nonidentity element has the same fixed line, all off-line orbits are free, so the congruence is 1 modulo the whole order. This is a restriction on fixed target values only. Could fixed-locus ranks be used to constrain possible equivariant Keller maps of dimension two?
* [Numerology 761 affine discriminant repair](https://github.com/eliottcassidy2000/numerology/commit/d10c73e78537c58e4a780dcfe0bce9d7b5c6d771) distinguishes a repeated eigenvalue from a failed physical word. Here d=0 is a slice degeneration distinct from the full discriminant wall; reconstructing the projective root at infinity prevents falsely declaring a missing fiber. Could the same marked discriminant/escape distinction help with the exceptional affine transport primes?
* [Translations: gated sign cumulant versus path-swap seam](https://github.com/eliottcassidy2000/translations/commit/1f8941def0ab9f2e6aabe7d30982ef99e876b4f6) separates a projected cancellation from the mixed physical sign. Here summing over c removes χ(d) from N_0 but not from the full deck; the extension-field law retains the missing order-two character. Can marked projection be chosen to preserve the residual character in the sign cumulant problem?
* [Peer's score-assisted angle-critical window](https://github.com/eliottcassidy2000/each-problem/commit/983ef570188e4a88c42d70e7124197cdb9046c2a) shows why the physical directed cycle, not an unmarked graph cycle, controls ambiguity. Our explicit simple-root condition likewise removes the repeated-root multiplicities before reading recovery. The exact counts here are arithmetic fiber statistics, not an angle-recovery threshold. The common next question is how many low-degree character reads suffice to recover the full marked deck.

## 4. Exact replay

The following independently checks the determinant, both inverse charts, the discriminant, and every target over primes 5–43 in the listed bank: 8,244 slices and 281,196 fibers by direct evaluation of the original polynomial map vs simple-root count. The proof covers all finite extensions of characteristic >3. All arithmetic is exact.

```python
import sympy as s
from collections import Counter
from itertools import product
x,y,z,a,b,c,t=s.symbols("x y z a b c t")
def F(x,y,z):
 u=1+x*y
 return (u**3*z+y*y*u*(4+3*x*y), y+3*x*u*u*z+3*x*y*y*(4+3*x*y),2*x-3*x*x*y-x**3*z)
assert s.expand(s.Matrix(F(x,y,z)).jacobian([x,y,z]).det())==-2
D=1-b*t+3*a*t*t
Y=b-3*a*t
X=t/D
Z=a*D**3-Y**2*D*(4-t*Y)
check=[s.factor(k-v) for k,v in zip(F(X,Y,Z),(a,b,2*a*t**3-b*t*t+2*t))]
assert check==[0,0,0]
assert s.factor(1+X*Y-1/D)==0
assert all(s.factor(k-v)==0 for k,v in zip(F(2/b,-b/2,(10/b-c)/(2/b)**3),(0,b,c)))
P=2*a*t**3-b*t*t+2*t-c
print("discriminant:",s.factor(s.discriminant(P,t)))
def chi(i,p):
 return 0 if i%p==0 else 1 if pow(i%p,(p-1)//2,p)==1 else -1
def predicted(a,b,p):
 if not a:
  return (0,p,0,0) if not b else (0,(p+1)//2,0,(p-1)//2)
 d=(b*b-12*a)%p;e=chi(-3,p)
 if d:
  r=1+chi(d,p)
  k=(p-e-3*r)//6
 else:
  r=1;k=(p-1)*(1+e)//6
 j=p-r-3*k
 return p-j-k,j,0,k
tests=0;fibers=0
for p in [5,7,11,13,17,19,23,29,31,37,41,43]:
 direct=Counter(tuple(k%p for k in F(*xyz)) for xyz in product(range(p),repeat=3))
 for A,B in product(range(p),repeat=2):
  bank=Counter(direct[A,B,C] for C in range(p))
  got=tuple(bank[i] for i in range(4))
  assert max(bank)<=3 and got==predicted(A,B,p),(p,A,B,got,predicted(A,B,p))
  for C in range(p):
   n=sum((2*A*T**3-B*T*T+2*T-C)%p==0 and (1-B*T+3*A*T*T)%p!=0 for T in range(p))
   n+=int(A==0 and B!=0)
   assert n==direct[A,B,C]
   fibers+=1
  tests+=1
 print(p,tests,fibers)
print("All exact slice and fiber checks:",tests,fibers)

```
