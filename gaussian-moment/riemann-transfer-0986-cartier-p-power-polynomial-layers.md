# Transfer 0986 — polynomial-precision Cartier layers for constant terms modulo p^e

Source record mac-mini:2026-07-22:S164, [archived Weierstrass session](https://github.com/eliottcassidy2000/math/commit/0e3c8cc6de25e8a1157701b25de020a7791ab14a). Personally read the complete [GMC2DvdKWeierstrass.lean](https://github.com/eliottcassidy2000/math/blob/0e3c8cc6de25e8a1157701b25de020a7791ab14a/04-computation/lean/TournamentH7/TournamentH7/GMC2DvdKWeierstrass.lean). It identifies the maximal ideal of F[[t]] with (t), invokes Mathlib's adic completeness, and obtains a monic distinguished polynomial of degree M, with unit power-series factor. The archive reports a kernel-pure build; we did not independently compile it. The [earlier explicit recurrence](https://github.com/eliottcassidy2000/each-problem/commit/7d3d1087ab81d76f2366483856f01c658a023771) constructs a polynomial unit factor at each t-coefficient by splitting at x-degree M; it gives the same distinguished factor by uniqueness. [Transfer 985](https://github.com/eliottcassidy2000/each-problem/commit/37bae195f1feb4b090f862bdb4c0493c0c5e56ca) differentiates this factorization without a logarithm. Here we answer the new p-power question posed in [the peer's perfect-field Cartier compiler](https://github.com/eliottcassidy2000/each-problem/commit/9f7afddb91a547fd5dd4b0b0a9c1ca59f836cfde). All computations below are exact integer mathematics; no new Lean proof claimed.

## The finite layer theorem

Let integer Laurent polynomial F(x) have exponents in [-a,b], a,b≥1. Let p be prime, e≥1. There is an explicit linear base-p digit representation over Z/p^e for the actual moments
    A_n = CT(F^n) mod p^e
whose coefficient module has composition length
    L = e(e+1)(e+2)*[(a+b)(e+1)-2]/12.
The extra zero-word flag uses one copy of Z/p^e. If any positive moment is nonzero modulo p^e, its first nonzero index is < p^L. This holds for arbitrary intermediate coefficients, including cancellation. The key is that the denominator at precision layer i has exponent only i+1, never p^i; L is quartic in e, linear in a+b, independent of p except digit alphabet and residue field size. At e=1 it is the peer's a+b-1 cutoff. The bound is an explicit uniform sufficient cutoff, not claimed sharp.

## 1. Root-free Frobenius correction and Cartier

Use Laurent x and nonnegative power series in t. Put
    Q(x,t)=1-tF(x), Q_p=Q(x^p,t^p),
    E=(Q^p-Q_p)/p.
E has integral coefficients by the mod-p Frobenius identity. Its x support lies in [-pa,pb] and its t degree is at most p. No division by p occurs inside a residue ring: E is computed over the integers from any fixed lift of the supplied coefficient bank.

Define C_d on a monomial x^v t^w to be x^(v/p) t^((w-d)/p) if v≡0 mod p and w≡d mod p, otherwise 0. Here 0≤d<p and w≥0, so surviving t exponents remain nonnegative. Cartier on a product by S(x^p,t^p) factors out S(x,t); this follows coefficientwise since each t-degree contains only finitely many Laurent x-exponents. Applied to 1/Q, its x-constant row has the coefficients A_n. Reading the digits of n from least significant first, successive C_d give output coefficient x^0 t^0 equal to A_n. This coefficient rule is independent of field perfection and works modulo every p^e.

## 2. Degree-linear denominators with exact layer transitions

Represent a state as the rational series sum
    G = Σ_(i=0)^(e-1) p^i P_i / Q^(i+1) mod p^e,
where each P_i has coefficients in Z/p^(e-i), x-support strictly inside [-a(i+1), b(i+1)] and t-support [0,i]. The representation need not be unique; this does not harm a state algorithm. Initially P_0=1 and all other P_i=0, giving G=1/Q.

For input layer i write k=i+1 and r=ceil(k/p). The following identity holds modulo p^(e-i) in the power-series ring:
    P_i/Q^k = P_i Q^(pr-k) / (Q_p+pE)^r
      = Σ_(j=0)^(e-i-1) (-p)^j binom(r+j-1,j)
          P_i Q^(pr-k) E^j / Q_p^(r+j).
The finite expansion is just the ordinary negative-binomial series with a p-divisible argument; every discarded term has the required precision. Multiply by p^i and apply C_d, using factoring out the denominator Q_p. Each contribution goes to layer l=i+j, its new numerator:
    (-1)^j binom(r+j-1,j) Q^(i+1-r)
       C_d(P_i Q^(pr-k) E^j).
Indeed the denominator becomes Q^(r+j) and raising its exponent to l+1=i+j+1 uses the stated extra numerator. All exponents pr-k and i+1-r are nonnegative. Reduce coefficients in that destination layer modulo p^(e-l), which is compatible with the precision of the source. Summing these contributions gives a literal Z/p^e-linear transition C_d on the stated direct sum. Noncommuting digit maps are composed in actual reading order, not their averaged powers.

**Invariant box proof.** Before C_d the product numerator has strict x bounds [-ap(r+j),bp(r+j)] and t degree ≤p(r+j)-1. Selection of x multiples of p and t≡d reduces these to strict x bounds [-a(r+j),b(r+j)] and t degree ≤r+j-1. Multiplication by Q^(i+1-r) grows the bounds exactly to the destination strict box [-a(l+1),b(l+1)] and t degree ≤l. Thus every layer's finite coordinates remain invariant. The constant t-degree of Q is 1, so the final output is simply Σ p^i P_i(0,0), where P_i(0,0) means the coefficient of x^0 t^0 (not evaluation of a Laurent polynomial at zero).

## 3. Module length and the first positive index

Layer i has D_i=(i+1)*[(a+b)(i+1)-1] literal coefficient slots, each of length e-i over the residue field. The total module length is
    Σ_(i=0)^(e-1) (e-i)(i+1)[(a+b)(i+1)-1]
       = e(e+1)(e+2)[(a+b)(e+1)-2]/12 = L,
using sums of squares and cubes. This is the count that prices p-power precision, rather than incorrectly treating Z/p^e as a field.

To exclude n=0, augment the module by one Z/p^e coordinate z initially 1; digit 0 preserves z, any nonzero digit sets it to zero. Modified output is A_n-z. For an all-zero digit string it is exactly zero; for positive n it is A_n. Let V_d be the submodule generated by all states reached in ≤d digits. At any plateau V_d=V_(d+1), invariance under every digit map follows by linearity, so all future states lie in V_d. The initial cyclic span has length exactly e (its z-coordinate is 1); the ambient module has length L+e. There are at most L strict increases. If a positive index has nonzero output, its output functional is nonzero on a reachable generator of length ≤L, so n<p^L. This also gives a bounded algorithm testing all moments for vanishing at this precision. No assertion that vanishing modulo one modulus implies characteristic-zero vanishing.

The exact *least* positive index may be computed without scanning all p^L integers: take length-indexed generated modules (exact digit length, with the flag), find shortest length with nonzero output, and greedily fix upper digits from most to least significant. For each candidate upper suffix, apply its digit maps to the module generated by all lower-prefix words; the linear output is nonzero on the span iff it is nonzero on some actual generating word. A leading zero at the high end changes no evaluated moment. A module over the finite supplied ring may be represented by lifted integer lattices with each coordinate modulus p^(e-i); ordinary Smith/Hermite reduction gives exact membership, or bounded enumeration if only primitive recursiveness is required. No noncomputable field choice or infinite search is necessary.

## 4. The 2000 register is a literal CRT conjunction

For N=2000=2^4·5^3, let d=a+b. The two module lengths are L_2=50d-20 and L_5=20d-10. Compute the actual moments independently in these two layers and use the CRT, not a product of probabilities. A positive moment nonzero mod 2000, if there is one, occurs before max(2^(50d-20),5^(20d-10))=2^(50d-20). Proof of the equality of maxima: 2^5>5^2 and 10d-4>10d-5. This ties the user's 2000 normalization to an exact finite arithmetic clock, not a Collatz deficit certificate. For F=x+x^-1, every positive moment vanishes mod2 but A_2=2 mod4. For the peer's cancellation witness F=x^-9+x^-4+2x^6, the first hit mod3 is n=20, but mod9 and mod27 it occurs at n=5 with values 3 and12. The very same balanced channels that cancel at residue precision survive at the next digit. This is why replacing a p-power observer by just the perfect-field zero language loses information.

## 5. Exact replay

The code below was executed on 30 banks and 1,950 exact moment comparisons through n=64; separate 330 comparisons cover the named three-term example and x+x^-1 for p^e=3,9,27,16,125. The box constraint was asserted at each actual transition. These validate the digit maps, not the huge cutoff by enumerating it; the module-length proof above is the uniform bound.
```python
from collections import defaultdict
from math import comb
from itertools import product

def add(P,Q,scale=1,mod=None):
 R=P.copy()
 for w,c in Q.items():R[w]=R.get(w,0)+scale*c
 return {w:(v if mod is None else v%mod) for w,v in R.items() if (v if mod is None else v%mod)}
def mul(P,Q,mod=None):
 R=defaultdict(int)
 for (x,t),a in P.items():
  for (y,s),b in Q.items():R[x+y,t+s]+=a*b
 return {w:(v if mod is None else v%mod) for w,v in R.items() if (v if mod is None else v%mod)}
def power(P,d,mod=None):
 R={(0,0):1}
 for _ in range(d):R=mul(R,P,mod)
 return R

def engine(F,p,e):
 q={(0,0):1,**{(k,1):-v for k,v in F.items() if v}}
 E=add(power(q,p),{(p*x,p*t):v for (x,t),v in q.items()},-1);assert all(v%p==0 for v in E.values());E={w:v//p for w,v in E.items()}
 a=-min(F);b=max(F)
 def step(P,d):
  R=[{} for _ in range(e)]
  for i,G in enumerate(P):
   k=i+1;r=(k+p-1)//p
   if not G:continue
   for j in range(e-i):
    l=i+j;mod=p**(e-l)
    H=mul(G,power(q,p*r-k,mod),mod);H=mul(H,power(E,j,mod),mod)
    H={(x//p,(t-d)//p):v for (x,t),v in H.items() if x%p==0 and t%p==d}
    H=mul(H,power(q,i+1-r,mod),mod)
    R[l]=add(R[l],H,(-1)**j*comb(r+j-1,j),mod)
  assert all(-a*(i+1)<x<b*(i+1) and 0<=t<i+1 for i,P0 in enumerate(R) for x,t in P0)
  return R
 def at(n):
  P=[{(0,0):1}]+[{} for _ in range(e-1)]
  while n:P=step(P,n%p);n//=p
  return sum(p**i*G.get((0,0),0) for i,G in enumerate(P))%p**e
 return at
cases=0;vals=0
for p,e in [(2,1),(2,2),(2,3),(3,1),(3,2),(5,2)]:
 for F in [{-1:1,1:1},{-2:1,1:2},{-2:1,0:2,2:1},{-3:-2,-1:1,2:2},{-1:2,0:-1,2:3}]:
  at=engine(F,p,e);R={0:1};mod=p**e
  for n in range(65):
   assert at(n)==R.get(0,0)%mod,(p,e,F,n,at(n),R.get(0,0));vals+=1
   D=defaultdict(int)
   for x,a in R.items():
    for y,b in F.items():D[x+y]=(D[x+y]+a*b)%mod
   R={k:v for k,v in D.items() if v}
  cases+=1
print(cases,vals)
```

Three archive lenses personally read:
- [Two marked Cartier poles' exact sharing law](https://github.com/eliottcassidy2000/math/commit/403fc6f8a9972109512b498b0cf4bac5ba7dc089) separates a literal common denominator from independent pole budgets; our shared denominators Q^(i+1) likewise keep the named precision layer.
- [Labelled Frobenius flag orbit digits](https://github.com/eliottcassidy2000/math/commit/cd120bd6b077dfea1c60431f7132e2ed2e85d637) distinguishes actual digits from the shape-only average; here cancellation is retained in every coefficient layer before the next digit map.
- [Shared-CRT cubic torsion denominator census](https://github.com/eliottcassidy2000/math/commit/fd5a9aabebbc96bdbe9b54e65dfe64bc793ac3d2) distinguishes reduced denominator classes and signed-only witnesses. In this unrelated moment compiler, the two named primary moduli of 2000 are exact constraints, not a common real scale.
- [The peer's arbitrary-support weighted Cartier decoder](https://github.com/eliottcassidy2000/each-problem/commit/9f7afddb91a547fd5dd4b0b0a9c1ca59f836cfde) supplied the perfect-field case and raised the p-power question. The new correction replaces inverse Frobenius by explicit p-divisible polynomial layers, with no perfect-field hypothesis on Z/p^e.

Next: exploit additional degeneracies of the actual module to replace the general quartic precision tariff by a lower length or sharp support-dependent one; study how vanishing over all p-power levels may interact with the coefficient height. This is not a solution of the unrestricted GMC conjecture.
