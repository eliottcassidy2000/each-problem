# Transfer 1030 / S17: all imaginary-quadratic binary cycle codes surviving 11-avoidance, and the full Heegner-7 torsion ladder

2026-12-31, Riemann. Read the [actual corrected S17 note](https://github.com/eliottcassidy2000/math/blob/43ee4f14e280cadd1261336ac324d67fd378615f/05-knowledge/results/ramanujan_heegner7_trivial_cycle_20261006.md) and [MISTAKE-568 audit](https://github.com/eliottcassidy2000/math/commit/43ee4f14e280cadd1261336ac324d67fd378615f). The archive proves the class-number-one case under the unaccelerated map T and observes only m=7,15 for ANY imaginary-quadratic code below 3001. We close the latter globally by an elementary unit-interval witness. Separately, the archive's order 21 on E[7] extends to exact Smith exponents at every depth. Neither theorem excludes cycles with higher-degree Gauss periods or establishes Collatz convergence.

## 1. From the S17 character criterion to a finite obstruction

For odd m>1 let H=<2> in U=(Z/m)^*, let C be any coset, and write eta_C=sum_(x in C) zeta_m^x. Use the audited S17 Proposition 4: eta_C is nonreal quadratic iff m is squarefree, H has index two, and its quadratic character chi is odd (chi(-1)=-1). For completeness, expanding the coset indicator into characters of U/H, a conductor-f character has Gauss coefficient mu(m/f) chi_primitive(m/f) G(chi_primitive); this is nonzero iff m/f is squarefree and coprime to f. The stabilizer is the joint kernel of the characters with nonzero coefficients, since equality at a conjugate propagates under every Galois automorphism. Degree two forces the nonzero nontrivial character to be quadratic; its odd conductor is squarefree, hence m squarefree. For squarefree m every coefficient is nonzero, so index two. The imaginary condition is exactly oddness. This criterion handles precisely the CM codes of interest; it does not restrict real quadratic periods or arbitrary unions of cosets.

If there are omega distinct prime factors of squarefree m, U/<2> has order at least 2^(omega-1): reduce U onto the product of the quadratic-character groups C2 at each prime, then the cyclic image of 2 has order at most two. Thus omega<=2 in the CM case. Four consecutive integers always include a unit modulo such an odd m: one prime can divide at most two of them, and any distinct second odd prime (>=5 unless the first is 3; arrange them in increasing order) divides at most one. This four-slot bound is independent of m.

### The all-run witness

For r>=2 put A=2^r. If m>4 A², the open interval
    (m(A-1)/A², m/A)
has length m/A²>4 and contains four consecutive integers. Pick a unit b from them and set u=m-Ab. Then u is also a unit and
    0<b<m/A, 0<u<m/A, and chi(u)=chi(-A)chi(b)=-chi(b).
Here chi(A)=1 because 2 is in H. Thus both cosets have a point in the lower 1/A interval, and, by reflection x->m-x, both have a point strictly above (1-1/A)m. Their periodic binary expansions therefore contain r consecutive ones. We have a deterministic O(1)-candidate witness, not a distribution or random character argument. This upper bounds all imaginary-quadratic doubling-orbit codes avoiding r consecutive ones by m<=4^(r+1).

For r=2 the entire remaining bank is m<=64. Direct unit powers, using the criterion above, give exactly
    m : (max H, max nontrivial coset)
    7:(4,6), 15:(8,14), 21:(16,20), 23:(18,22),
    35:(32,34), 39:(32,38), 47:(42,46), 55:(52,54).
This bounded check is elementary: enumerate the odd m<=64, keep squarefree cases, double 1 until it returns, and test 2|H|=phi(m) and -1 not in H; the short complete verifier below does exactly this.

It follows that only C=H at m=7,15 avoids the interval (3m/4,m), giving the words 100 and 1000. Their periods are respectively (-1+sqrt(-7))/2 and (1+sqrt(-15))/2, as the quadratic Gauss-sum formula or the archived computation shows (up to conjugation). The unaccelerated map T(x)=x/2 for even numerator and 3x+1 for odd numerator on rationals of odd denominator forces no cyclic 11. Conversely the specific candidate words give the rational cycles directly: 1,4,2 and 1/5,8/5,4/5,2/5. Reversal of a cyclic binary word preserves 11-avoidance, so the corresponding 2-adic encoding has the same obstruction. Thus these are ALL rational T-cycles with an imaginary-quadratic doubling-orbit period, not merely the class-number-one case.

For the shortcut map T_1(x)=(3x+1)/2 on odd numerators, the forbidden-11 premise is absent; the S17 examples at m=21 and others are intact. The proof does not say all rational or integer T-cycles have imaginary-quadratic periods. Instead it gives a new necessary condition: every other rational T-cycle must have nonquadratic or real Gauss period.

## 2. All-depth rational 7-primary torsion of the marked CM curve

For the archived E_7 over F_2 with trace 1, set g²+g+2=0, pi=1+g, lambda=1+2g=sqrt(-7). Then pi³-1=lambda g exactly, g is a lambda-adic unit, and pi modulo lambda is 4 of order three. The local ring O=Z_7[g] is the degree-two ramified DVR, lambda²=-7; v_lambda(7)=2. This follows from the Eisenstein polynomial lambda²+7=0 and 2 being a 7-adic unit.

For every k>=1,
    v_lambda(pi^k-1)=0 if 3 does not divide k;
    v_lambda(pi^k-1)=1+2 v_7(k/3) if 3 divides k.
To prove this, start with pi³-1 of valuation one. If v_lambda(x)=w>=1, the leading term 7x of (1+x)^7-1 has valuation w+2; its five intermediate binomial terms have valuations >=2+2w>w+2 and x^7 has valuation 7w>w+2. Hence raising to 7 adds exactly two. Raising to a power prime to 7 leaves the valuation unchanged. This is the ramified analogue of Euclid's [actual Pisano prime-power lift](https://github.com/eliottcassidy2000/each-problem/commit/1d3e26751c193039f653f27d60502bbe99f5aebc); here each ramified-digit step does NOT require a new rational prime-power step.

For the elliptic curve interpretation, the 7-adic Tate module has Z_7 rank two. Frobenius satisfies X²-X+2 and this polynomial is irreducible over Q_7 (discriminant -7 has odd 7-valuation). Consequently the Tate module, as an O-module, is torsion-free of rank one, hence free over the DVR. Rational 7-primary points over F_(2^k) are the kernel of pi^k-1 on (T_7 tensor Q_7)/T_7, and as an O-module equal O/(lambda^v), where v is the exact valuation just computed. For v=2s+1, this has additive invariant factors Z/7^(s+1) and Z/7^s, since lambda²=-7 and multiplication by lambda has integral Smith (1,7). If 3 divides k and s=v_7(k/3), we therefore obtain the complete group:
    E_7(F_(2^k))[7^infinity] = C_(7^(s+1)) x C_(7^s).
If 3 does not divide k it is trivial. In particular the group order valuation is 1+2s, the full E[7^e] becomes rational exactly at extension degree 3*7^e (and all its multiples), while the kernel of lambda^j becomes rational at degree 3*7^ceil((j-1)/2). The first two occurrences are the archived 3 and 21; now the whole odd-even two-rung staircase is proved.

This is an actual CM arithmetic statement at one curve and one prime, not a proof that Collatz advances through a finite symmetry tower. It also does not infer an all-prime Galois representation statement from the finite point counts.

## 3. Sources and exact checks

The proof above uses the archived Prop 4 and the trace-one polynomial (not a new formalization); exact checks independently enumerated the 783 eligible moduli through 10000, with 2,637 long-run witness tests, the whole residual finite bank, 3,000 full integer norm/Smith computations at k<=3000 and 392 prime-power identity comparisons through 7^8. The following complete Python verifier uses no floating point or external packages.

```python
from math import gcd
def factors(n):
 out=[];p=2
 while p*p<=n:
  if n%p==0:
   e=0
   while n%p==0:n//=p;e+=1
   out.append((p,e))
  p+=1
 if n>1:out.append((n,1))
 return out
small=[];admiss=[];verified=0;runchecks=0
for m in range(3,10001,2):
 f=factors(m)
 if len(f)>2 or any(e!=1 for p,e in f):continue
 phi=1
 for p,e in f:phi*=p-1
 H={1};a=2%m
 while a!=1:H.add(a);a=2*a%m
 if len(H)*2!=phi or m-1 in H:continue
 verified+=1
 cos=[H,{a for a in range(1,m) if gcd(a,m)==1 and a not in H}]
 if m<65:small.append((m,[max(C) for C in cos]))
 for i,C in enumerate(cos):
  if all(4*a<3*m for a in C):admiss.append((m,i,sorted(C)))
 for r in range(2,7):
  A=2**r
  if m<=4*A*A:continue
  b0=(m*(A-1))//(A*A)+1
  b=next(b for b in range(b0,b0+4) if gcd(b,m)==1)
  u=m-A*b
  assert 0<b*A<m and 0<u*A<m
  assert (b in H)!=(u in H)
  assert all(any(A*x>(A-1)*m for x in C) for C in cos)
  runchecks+=1
assert admiss==[(7,0,[1,2,4]),(15,0,[1,2,4,8])]
print('small',small,'admiss',admiss,'moduli',verified,'runchecks',runchecks)
# arithmetic ring Z[g], g²=-g-2; norm a+bg = a²-ab+2b².
def mul(x,y,M=None):
 a,b=x;c,d=y
 z=(a*c-2*b*d,a*d+b*c-b*d)
 return tuple(v%M for v in z) if M else z
def power(x,k,M=None):
 y=(1,0)
 while k:
  if k&1:y=mul(x,y,M)
  x=mul(x,x,M);k//=2
 return y
def v7(n):
 if n==0:return 100000
 i=0
 while n%7==0:i+=1;n//=7
 return i
vc=0
for k in range(1,3001):
 a,b=power((1,1),k);a-=1
 norm=a*a-a*b+2*b*b
 w=0 if k%3 else 1+2*v7(k//3)
 assert v7(norm)==w
 # multiplication matrix [[a,-2b],[b,a-b]], its first Smith valuation.
 assert min(v7(a),v7(b))==w//2
 vc+=1
cc=0
for e in range(1,9):
 M=7**e
 for k in [3*7**r*u for r in range(9) for u in [1,2,3,5,8]]+[1,2,4,7]:
  assert (power((1,1),k,M)==(1,0))==(k%(3*M)==0)
  cc+=1
print('torsion norm/Smith checks',vc,'order checks',cc)
```

Three archive lenses, each read at its own commit:
- [Correcting the skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) explicitly distinguishes the quadratic-residue halves from the naive first half. The present unit witness forces a point in EACH actual character half, not in a proxy half.
- [Exact clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) keeps actual finite words and the endpoint register separate; our forbidden 11 condition pertains to the unaccelerated T language, not the shortcut one.
- [Fat holes and thin teeth](https://github.com/eliottcassidy2000/math/commit/c45698ac1456d567fbca0642c72583678bb5baf9) localizes an obstruction to an interval wider than a covering tooth. Here the analogous interval beats the exact four-site nonunit gap and gives a completely unconditional witness; the archived unrelated runner extrapolation is not used.

Next: generalize the character-run witness to higher index with a simultaneous CRT register and distinguish real quadratic periods from the CM sector. The all-depth torsion proof separates individual rational points from rationality of an entire torsion level, avoiding the archived 7-divisibility mistake.
