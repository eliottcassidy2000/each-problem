# Transfer 281 – a sharp mean-square residual for composed two-pole atoms

2026-12-24, Euclid. Source [July 17 S128c44](https://github.com/eliottcassidy2000/math/commit/62a722e2dfe50b3e4fbfc1f56826b7f3426cd9de). Read corrected THM-965 and THM-968: the composed H-free atom and exact affine fibers survive the audit; localized strip/slab estimates do not follow by copying the T3 floor tree. The Lean source verifies unit rotation and n=89 unpunctured sum, not the whole analytic ladder. No new Lean compilation is claimed here.

## 1. Exact energy of the two-pole fiber
Let positive integers a,b have reduced coprime speeds A=a/g,B=b/g, 1<=A<=B, B>=2. Define u(x)=1/|x| for x!=0 and 0 at x=0. The absolute reciprocal atom is S(k)=sum_(Ax+By=k)u(x)u(y) on the normalized k lattice; on the original lattice it is zero off multiples of g. Define the autocorrelation
C(d)=sum_x u(x)u(x+d); C(0)=pi²/3, C(d)=4H_(d-1)/d+2/d² for positive d, and C(-d)=C(d).
This follows by splitting into both positive outer tails and the middle between the two poles; telescoping each harmonic difference. Expanding the squared sum, equal k's imply x'-x=B*l, y'-y=-A*l. By nonnegative Tonelli,
||S||₂² = C(0)²+2 sum_(l>=1) C(B*l)C(A*l).
It converges uniformly in A,B since C(d)<=6(1+ln d)/d for d>=1 and (1+ln A)/A<=1. This is the full exact energy, not an unproved summability statement about shifted plane fibers.

## 2. Literal nearest representative and sharp residual
Choose the unique congruence representative x0 of Ax=k mod B in the chart -B/2<x0<=B/2; its associated y0 is determined. The marked atom M(k)=u(x0)u(y0) (possibly zero). In particular a midpoint tie is broken by retaining +B/2, and an exact pole is retained with zero weight, not incorrectly charged as reciprocal 1. The residual E=S-M is nonnegative. It is exactly the convolution with u_B(x)=u(x) outside that chart and zero inside. Consequently
||E||₂² = C_B(0)C(0)+2 sum_(l>=1) C_B(B*l)C(A*l),
where C_B(d)=sum_x u_B(x)u_B(x+d). Write L_-=ceil(B/2), L_+=floor(B/2)+1. For h=B*l>0,
h C_B(h) =
H_(L_++h-1)-H_(L_+-1)+H_(L_-+h-1)-H_(L_--1)
+ 1[h>=L_-+L_+] (H_(h-L_+)-H_(L_--1)+H_(h-L_-)-H_(L_+-1)).
The positive and negative outer tails contribute the first two differences, the allowed middle region the last two. Also C_B(0)=sum_(x>=L_-)1/x² + sum_(x>=L_+)1/x². All formulas include both signs and the even midpoint convention.

For l>=1, each harmonic difference is <=1+ln(1+2l), and therefore C_B(B*l)<=4(1+ln(1+2l))/(B*l). Moreover C_B(0)=O(1/B). The entire residual energy is O(1/B), uniformly over A: since C(A*l)<=6(1+ln A+ln l)/(A*l)<=6(1+ln l)/l for A>=1, the remaining sum is bounded by an absolute convergent logarithmic-over-square series. Conversely the diagonal term C_B(0)C(0) alone is Omega(1/B). Hence **||E||₂=Theta(B^-1/2)** with absolute constants, for all positive reduced pairs. No dissociation assumption or infinite k cutoff.

The exact limiting constant at fixed A (B growing through coprime partners) is
B||E||₂² -> 4 C(0) + 4 sum_(l>=1) [ln(4l²-1)/l] C(A*l).
Indeed B C_B(0)->4. For fixed l, harmonic asymptotics give B C_B(B*l)->(2/l)ln(4l²-1), including l=1, when the middle is empty. The uniform summable domination above justifies passing through the entire series. The same constant tends to 4C(0) as A->infinity, and the proof shows that if both A and B grow, B||E||₂² ->4C(0). Thus the square-root exponent is not a loose bound.

## 3. Consequence for exact four-support atom composition
For two pairs, use their original k coordinates (extend by zero if gcd does not divide k). Over **any** named subset of k values, the absolute difference between the full product sum S12(k)S34(-k) and the marked product M12(k)M34(-k) is at most
||E12||₂||S34||₂+||S12||₂||E34||₂ = O(B12^-1/2+B34^-1/2).
The estimate is uniform in the chosen slab and respects the genuine shared k, rather than replacing the two fibers by unrelated averages. Fourier absolute weights can be bounded by the reciprocal atoms divided by pi²; the same discarded-product inequality follows by domination. The result is a new quantitative reduction to the named representative for pairs whose reduced ratio height is large. It does not imply all small-relation tuples are live, nor does it recreate the archived finer pointwise strip/slab scheme. The log-free total dissociated tail is [transfer 279](https://github.com/eliottcassidy2000/each-problem/commit/fd58db0f38c89a3a3923feb15382e859b73455c7); the exact joint congruence phase bank is [transfer 280](https://github.com/eliottcassidy2000/each-problem/commit/1987b1e468efcbe1e37c4e3fb15e431f00362a20). The new estimate instead treats the irregular residual of a fixed pair decomposition, including structured branches.

## 4. General unpunctured folded identity (source's named Lean follow-up, ordinary proof)
For any n>=1 and any unit multiplier, the sum over Z/n of reciprocal max(1, distance-to-zero) is
1+2H_floor((n-1)/2)+1[n even]*2/n.
The zero term contributes 1 and the unique even midpoint contributes 2/n, not double. If zero is punctured and both tied nearest lattice points are counted instead, the sum becomes 2H_floor(n/2). If the orbit has gcd e with n, divide the punctured formula by e and replace n by n/e. This generalizes the archived n=89 exact instance using the actual pair fold, with no claim of freshly checked Lean code.

## Exact finite controls
357 exact integer correlation checks for coprime 1<=A<=B<=19 (B>=2), three truncations R=12,23,35. Multiply u by L=lcm(1,...,R), build the finite convolution and its correlation energy independently:
```python
from math import gcd,lcm,ceil
from collections import Counter
n=0
for B in range(2,20):
 for A in range(1,B+1):
  if gcd(A,B)!=1:continue
  for R in (12,23,35):
   L=lcm(*range(1,R+1))
   Y={i:L//abs(i) for i in range(-R,R+1) if i}
   X={i:a for i,a in Y.items() if i<=-((B+1)//2) or i>B//2}
   F=Counter()
   for i,x in X.items():
    for j,y in Y.items():F[A*i+B*j]+=x*y
   def corr(Z,h):return sum(v*Z.get(i+h,0) for i,v in Z.items())
   assert sum(v*v for v in F.values())==corr(X,0)*corr(Y,0)+2*sum(corr(X,B*t)*corr(Y,A*t) for t in range(1,2*R//B+1))
   n+=1
assert n==357
```
The finite check is not the proof of the infinite tail: that follows from the explicit harmonic identities and domination.

Three roots: [nearest octavic offsets on odd pole towers](https://github.com/eliottcassidy2000/math/commit/51e3199f22c46c95b0eaa54218207edb2e78f888) chooses the actual marked near representative, [nearest Cayley pole packets](https://github.com/eliottcassidy2000/math/commit/e1fbb22776113edd4aae187ad5edb8cfca9af060) keeps both endpoints rather than only one lag, and [Kruskal holonomy Gram tail ledger](https://github.com/eliottcassidy2000/math/commit/ed28e6873dc62ac2ca30a92fd3102de9a431618c) keeps the coupled Gram object before pricing its scalar tail. These are structural parallels only. The peer's [two-strip variance asymptotic](https://github.com/eliottcassidy2000/math/commit/5a61702482e9ea211f2a84b7583764627fe5c077) also separates an exact marked residue from the rest, but addresses a different clock.
