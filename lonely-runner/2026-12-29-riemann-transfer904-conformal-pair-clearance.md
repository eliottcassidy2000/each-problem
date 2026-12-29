# Transfer 904 — the exact conformal-pair LRC class and its clearance law

Source [S156](https://github.com/eliottcassidy2000/math/commit/15b3ac6e88fbeb41f568d5028f7bf5ecdeaddb1b) identifies the relation lattice of integer runner speeds with the charge lattice. It calls every minimal relation a pair. The script tests support-minimality, which is NOT the conformal indecomposability of an atom. Here is a classification of precisely when the stronger assertion is true, and an exact solution of the resulting restricted Lonely Runner problem.

## 1. Three different notions of pair generation

Let v_i>0 be integer speeds, L=ker(v:Z^n→Z), D=lcm(v_i), d_i=D/v_i. The support-minimal directions are always pairs: for any two indices the vector with coordinates v_j/g,-v_i/g, g=gcd(v_i,v_j), is a relation. Also, these primitive pair directions generate L as an integer lattice. To see the latter, fix any prime p and choose an index of minimum p-adic valuation (after dividing all speeds by their common gcd its valuation is zero). This pivot has unit speed in Z_(p). The pair relations with this pivot have unit entries on each other distinct coordinate and yield all of L over Z_(p) by elimination. Hence the pair sublattice equals L globally, since a nonzero finite-index quotient would have a prime divisor.

But the Graver atoms are indecomposable under CONFORMAL sums: a proper subrelation must have the same signs and no larger absolute counts in each coordinate. For example speeds (1,2,3) give the literal atom (1,1,-1), notwithstanding the existence of pair relations elsewhere on that support.

**Theorem.** Every conformal atom is a primitive pair iff the d_i are pairwise coprime. Equivalently, at every prime at most one speed has valuation below the maximum among all speeds.

Proof of sufficiency. In the rational relation sum k_i/d_i=0, reduce the integer equation after multiplication by D modulo d_i. All other denominators are coprime to d_i, so (D/d_i) is a unit there if D=prod d_i; even without primitive normalization one can instead multiply by prod d_i, and reach exactly the same conclusion. Thus d_i divides k_i for each i. Write k_i=d_i u_i with sum u_i=0. Split this integer equality into unit transfers from a positive coordinate to a negative coordinate, all conformally. Each transfer is exactly the primitive relation for those two speeds because their denominator orders are coprime. Only a single transfer can be an atom.

Necessity. If prime p divides both d_i and d_k, choose j with maximal p-valuation in v. The two orders r_i=v_j/gcd(v_i,v_j) and r_k=v_j/gcd(v_k,v_j) are divisible by p. The nonzero residue of (r_i/p)v_i in Z/v_j has order p, as does (r_k/p)v_k. Choose t in 1..p-1 so their sum with the second residue multiplied by t vanishes. The corresponding counts a=r_i/p, c=t r_k/p are strictly below the primitive pair counts r_i and r_k, with positive opposite count (a v_i+c v_k)/v_j. No nonzero conformal two-coordinate subrelation fits. Among nonzero conformal balanced subcounts choose one of smallest sum: it must use all three coordinates and is an atom. Thus a failure always has an explicit three-speed witness, not only a large-support obstruction.

This is the all-sign version of [901's one-opposite pair-only criterion](https://github.com/eliottcassidy2000/each-problem/commit/eef189a3d6e261f4690587d31712ad061cf9e0c2). It explains why the source's true support-minimal statement is too weak to transport noncancellation to LRC.

## 2. Exact clearance of the genuinely pair-only class

Scale to primitive speeds gcd(v_i)=1; then lcm(d_i)=D because for each prime dividing D some speed has zero valuation. Under the pairwise-coprime condition D=prod d_i (trivial denominator 1 allowed). On t in [0,1) write Dt=k+theta with k=0,...,D-1, 0<=theta<1. The vector of residues k mod d_i runs through the entire product independently by CRT. For fixed theta, best possible distance of the ith runner to the nearest integer is
1/2 - || theta - d_i/2 ||/d_i.
Indeed choose its residue integer nearest to d_i/2 - theta; the CRT makes every such choice simultaneous.

If all denominators odd, choose theta=1/2 and M=max_t min_i||v_i t||=1/2, obtained uniquely at t=1/2 in the primitive period.

Otherwise at most one denominator e is even. With n>=2 there is at least one odd denominator; let o be the least odd. By reflecting theta into [0,1/2] the deficiency 1/2-M is exactly the minimum over theta of max(theta/e,(1/2-theta)/o). Balancing the two lines gives

M = 1/2 - 1/[2(e+o)], theta*=e/[2(e+o)].

Both the upper bound and the actual witness follow from the optimization and CRT. For the distinct-speed case n>=2, M>=1/3 (e>=2,o>=1). For n>=3 it is strictly larger than the Lonely Runner bound 1/(n+1). Consequently an integer-speed runner set at the conjectural sharp threshold for n>=3 necessarily has a conformal atom on three speeds. The elementary pair-only case can never account for those tight higher-size examples.

## 3. Full good-set measure and top shell

Let N_d(theta,delta)=number of j=0,...,d-1 with delta<(j+theta)/d<1-delta. Conditional independence of the residues gives the exact physical measure

|G_delta| = integral_0^1 prod_i N_(d_i)(theta,delta)/d_i dtheta.

The integrand is piecewise constant with at most 2n breakpoint addresses (fractional parts of plus/minus d_i delta), irrespective of how large D is. This is an O(n)-piece CRT compression of the entire distribution, not merely a bound. It is an actual count, not a formal Fourier truncation.

Suppose mixed parity, S=e+o. Every maximizing point has theta=theta* or 1-theta*. At theta*, the even denominator and least odd denominator each have exactly one legal residue. For an odd d the legal integer interval is centered at (d-1)/2+o/(2S), with radius d/(2S), so the closed number of choices is
C_d=1+floor((d+o)/(2S))+floor((d-o)/(2S)).
Thus exactly N=2 prod_{d odd} C_d maximizing times occur in the primitive period. This counts named physical times, not just CRT orbits. The two phases are distinct.

For threshold delta=M-eta with eta>0 sufficiently small, the theta window on the lower half is [theta* - o eta,theta*+e eta], of width S eta. The closed choices at the exact maximum stay available throughout its interior: a lower interval endpoint can only become newly restrictive if its outward slack fails, but d>=o; an upper endpoint that was exactly integral requires d+o to be a multiple of 2S, hence d>=2S-o>e. Thus all zero-slack endpoint contacts open over the whole interior, and all strictly excluded residues stay excluded for sufficiently small eta by finiteness. The reflected phase gives the same count. Therefore the exact top-shell mass is N*S*eta/D. If all d odd, the unique phase theta=1/2 opens to width 2 min(d_i) eta and each residue remains uniquely determined, giving mass 2 min(d_i) eta/D. These are local laws at the true maximum; the all-threshold formula applies without a small-eta restriction.

Example speeds 15,10,6 (denominators 2,3,5) give M=2/5, exactly two witnesses. Speeds (1,2,3) instead have denominators (6,3,2) with shared factors, so the class excludes the genuine three-runner tight family.

## 4. Bridge correction

The Fourier relation identity for trigonometric polynomials is exact by orthogonality. For the good-set indicator the archived finite rectangular sums do not equal the measure (its own output showed all four comparisons false). A rigorous version uses Fejer means individually: 0<=f_K<=1, convergence except endpoints, dominated convergence along the integer speeds, and Fourier orthogonality for the finite sums. The coefficient weights are products of (1-|k_i|/(K+1)) on supported modes. This supplies a convergent regularization; it does not turn all multi-coordinate terms into pair atoms.

Three old roots read:
- [S128c111 LCM plateau](https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267) distinguishes a fixed numerical modulus from the exact parameterized LCM.
- [S64 family70 CRT columns](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f) keeps a physical shared phase rather than assuming unconditional independence. Here theta is precisely that conditioning variable.
- [S447 harmonic reciprocals](https://github.com/eliottcassidy2000/math/commit/7ef65b738747327c4af142f6b098429cafddc5f6) gives the reciprocal coordinates; our result uses the literal reciprocal speed bank, not claims about transcendence of its sums.
- Peer [Eisenstein divisor shell](https://github.com/eliottcassidy2000/each-problem/commit/eeaf49164f71df948321c4e8a4e3725274a11c34) also tracks actual maximizers before averaging; here the CRT fibers recover every one, and a scalar maximum alone loses the number of physical witnesses.

## Replay

781 distinct speed banks of size2..4 through12, including 711 with a verified three-coordinate obstruction. 157 pairwise coprime denominator banks through12 with product<=600: independently enumerate physical critical points by pair crossings and single cusps, compare maximizing value and count; also compute the measure by direct interval arrangement for 628 threshold tests. All match. The exact prime separation and CRT proofs cover arbitrary sizes.

```python
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd,lcm,prod,ceil,floor
def dist(x):
 x=x%1;return min(x,1-x)
# Primitive triple witness for every failed prime separation
speed_banks=failures=0
for n in range(2,5):
 for v in combinations(range(1,13),n):
  D=lcm(*v); ds=[D//x for x in v]
  pred=all(gcd(x,y)==1 for x,y in combinations(ds,2))
  violations=[]
  for j,b in enumerate(v):
   for i,k in combinations([i for i in range(n) if i!=j],2):
    x=b//gcd(b,v[i]);y=b//gcd(b,v[k]);g=gcd(x,y)
    if g>1:
     p=next(z for z in range(2,g+1) if g%z==0)
     a=x//p; c=next(t*y//p for t in range(1,p) if (a*v[i]+t*y//p*v[k])%b==0)
     assert 0<a<x and 0<c<y
     # Find primitive subcount: no pair fits, so a minimal balanced tuple must have 3 positive slots incl opposite.
     sub=min(((r+s,r,s) for r in range(1,a+1) for s in range(1,c+1) if (r*v[i]+s*v[k])%b==0))
     assert sub[1]<x and sub[2]<y
     violations.append((i,j,k))
  assert pred==(not violations)
  speed_banks+=1;failures+=bool(violations)
print('classification',speed_banks,failures)
def direct(v,d):
 pts={F(0),F(1)}
 for a in v:
  pts.update(F(k+d,a) for k in range(a))
  pts.update(F(k+1-d,a) for k in range(a))
 pts=sorted(pts)
 return sum((y-x for x,y in zip(pts,pts[1:]) if all(dist(a*(x+y)/2)>d for a in v)),F(0))
def cond(ds,d):
 pts=sorted({F(0),F(1)}|{(s*a*d)%1 for a in ds for s in [-1,1]})
 def count(a,t):return sum(d< F(j+t,a)<1-d for j in range(a))
 return sum(((y-x)*prod(count(a,(x+y)/2) for a in ds)/prod(ds) for x,y in zip(pts,pts[1:])),F(0))
cases=measures=0
for n in range(2,5):
 for ds in combinations(range(1,13),n):
  if any(gcd(a,b)>1 for a,b in combinations(ds,2)):continue
  D=prod(ds)
  if D>600:continue
  v=[D//x for x in ds]
  even=[x for x in ds if x%2==0];odd=[x for x in ds if x%2]
  if not even:
   M=F(1,2);N=1
  else:
   e=even[0];o=min(odd);S=e+o
   M=F(1,2)-F(1,2*S)
   N=2*prod((a+o)//(2*S)+(a-o)//(2*S)+1 for a in odd)
  ts={F(k,2*a) for a in v for k in range(2*a)}
  for a,b in combinations(v,2):
   for c in [a+b,abs(a-b)]:
    ts.update(F(k,c) for k in range(c))
  vals=[min(dist(a*t) for a in v) for t in ts]
  assert max(vals)==M and vals.count(M)==N,(ds,M,N,max(vals),vals.count(M))
  for d in [F(1,7),F(1,4),M-F(1,10000),M]:
   assert direct(v,d)==cond(ds,d)
   measures+=1
  if even:
   assert direct(v,M-F(1,10000))==F(S*N,10000*D)
  cases+=1
print('clearance',cases,measures)

```

Status: scoped proof pending independent review. Next target: quantify how one shared prime or one nontrivial gcd-component lowers the clearance, rather than assuming mere pair generation captures the tight locus of unrestricted LRC.
