# Transfer 292 — opus S316: staircase locker, integral Jordan clocks and the reflected modular defect

Source [opus S316](https://github.com/eliottcassidy2000/math/commit/0e734925d35cd80a46442e091d0a8f6e896d7d73). Its staircase locker Z sends the all-ones tiling to gaps 2,3 mod4; it is a bijection but not class-functional. We compute its full marked dynamics over every finite modulus, and the sharp difference between reflection-fixed and reflection-quotient lattices in characteristic two. No statement about unmarked tournament classes follows from this linear conjugacy.

The separate no-holes score-axis question of S316 already has an all-order solution via the tied-score exchange walk (see [transfer 281](https://github.com/eliottcassidy2000/each-problem/commit/72947ea99b7d18cadd835773a92eaa5c1b4d65c6)). Start regular (odd n) or near-regular (even n), reverse any arc between tied ordinary outdegrees. The endpoints move from s,s to s−1,s+1, so centered-square sum increases by exactly 8. Until transitive there is a tied pair: distinct scores must be 0,...,n−1, forcing a transitive tournament inductively. Hence no missing levels throughout, odd or even. This is separate from the higher 2-adic Hamilton count; OCF layer necessity is not a PH noncollapse theorem.

## 1. Integral normal form of the marked zeta transform

For a marked Hamilton path on n vertices number them 0,...,n−1, free tile [i,j] has j−i≥2. Set a=i, b=n−1−j, m=n−3; the free tiles are the triangular set a,b≥0,a+b≤m. Define the integer Z by summing all subtiles: Z sends the input coordinate vector at (a,b) to the sum of all coordinates (i,j) with 0≤i≤a,0≤j≤b. The original binary locker reduces modulo 2.

On the dual lattice identify (a,b) with x^a y^b in R=Z[x,y]/(x,y)^(m+1). The transpose Z^t acts by multiplication by (1−x)^(-1)(1−y)^(-1). Put u=(1−x)^(-1)(1−y)^(-1)−1, v=x. This is an integral formal coordinate change: inverse x=v, y=1−[(1−v)(1+u)]^(-1), all understood in the truncated ring. It preserves the degree filtration and induces an invertible linear map on degree one. Thus u^i v^j, i+j≤m, is an integral basis. Multiplication by u is a single chain for each j, of size m−j+1.

Consequently Z itself (transpose each chain and reverse its basis) is integrally similar to the direct sum of unipotent Jordan blocks of lengths **1,2,...,m+1=n−2**, once each. In particular
rank((Z−I)^r)=binom(m−r+2,2) for 0≤r≤m, zero thereafter, over every field; all its nonzero Smith factors are 1. No modulus-dependent pivot is required.

For m≥1 modulo p^e, where p is prime, put d=ceil(log_p(m+1)). Then the exact order is p^(d+e−1). Indeed (I+J)^k=Σ binom(k,i)J^i; for k=p^s and i≤p^s, v_p binom(p^s,i)=s−v_p(i) by binom(p^s−1,i−1) prime to p. If s<d, the allowed i=p^s≤m has coefficient 1. For s≥d all coefficients through m vanish mod p^e precisely when s≥d+e−1. The order is a p-power, since that power works and the next smaller p-power fails. At m=0 the order is 1. CRT gives the exact order for any positive composite modulus (lcm of its prime-power orders). This explains the full discrete clock of the triangular carrier rather than a coincidence of the all-one pattern.

Over F2, for R=2^j, fixed space dimension is F(R)=Σ_{s=1}^{m+1}min(R,s). This gives number of fixed tilings 2^F(R), and number of cycles of exact length R>1 equals (2^F(R)−2^F(R/2))/R. At R=1 fixed words are 2^(m+1). Entire orbit histogram, not just period of a favorite tiling.

## 2. Local boundary register and Rule-90-like stencil

On physical functions let S_a t(a,b)=t(a+1,b), S_b similarly, zero outside the triangle. Z=(I−S_a)^(-1)(I−S_b)^(-1). For R=2^j in F2,
Z^R=(I+S_a^R)^(-1)(I+S_b^R)^(-1),
and Z^R t=t iff
t(a+R,b)+t(a,b+R)+t(a+R,b+R)=0
at every tile. Thus each residue subtriangle mod R has a three-neighbor Pascal/XOR stencil, retaining its boundary. An exact and minimal register is all physical coordinates b<R. For b≥R, compute rows successively with a descending within the row:
t(a,b)=t(a+R,b−R)+t(a+R,b).
Every free boundary assignment extends uniquely; this is the number of tiles in the first R rows, namely F(R). The same fixed space applies to any iterate with 2-adic valuation j: the odd exponent's residual polynomial factor is a unit. This is a finite triangular automaton, not the unbounded native Collatz or Gilbreath evolution.

For an individual input tile basis vector at (a,b), its image under Z^R is the rectangle of coordinatewise smaller tiles offset by multiples of R; its period is the least power of two at least max(a,b)+1. In the dual multiplication matrix the analogous individual monomial period is the least power of two at least m−a−b+1. They are different physical marks.

The whole all-ones trajectory has a shorter clock. At a gap g=j−i tile, Z^k(1)(g) over integers equals binom(2k+g−2,g−2): sum over nonnegative i,j with i+j≤g−2 of binom(k+i−1,i)binom(k+j−1,j), or multiply the geometric series (and include k=0 separately). Thus modulo 2 the tile remains lit iff (g−2) bitwise-AND (2k)=0. For k=1 this gives exactly gaps 2,3 mod4. Its exact period is 2^max(0,ceil(log2(m+1))−1), half the full clock whenever m≥1: all bits permitted for g−2 range from 0 to m, and all survive iff 2k is divisible by the least power of two greater than m. A single prominent initial word cannot read the complete dynamical order.

## 3. Reflection fixed and reflection coinvariant are different

Let σ interchange a,b (physical label reflection of the interval, with arc reversal if both operations preserve the marked Hamilton path). Z commutes with this coordinate permutation. In characteristic two put s=x+y, t=xy; the symmetric polynomial ring is A=F2[s,t] with weights 1,2, truncated above total weight m. In the multiplication model R, every polynomial is uniquely f(s,t)+x g(s,t), where f has weight≤m, g≤m−1. This is the free rank-two decomposition over symmetric polynomials, e.g. eliminate y=s+x and divide by x²+s x+t. Degree truncation respects the homogeneous basis. Swapping x and y sends x g to (x+s)g, so σ−1 has image s A_{≤m−1} and kernel the symmetric A_{≤m}. The symmetric change u=(s+t)/(1+s+t), t=t preserves the weighted degree truncation (inverse s=u/(1+u)+t).

Hence (Z^t−I) on σ-fixed dual coordinates has Jordan sizes m+1,m−1,m−3,…, positive. On dual coordinate COINVARIANTS R/(σ−1)R, the direct description is
A_{≤m}/s A_{≤m−1} ⊕ x A_{≤m−1}.
The first piece is F2[t] truncated at floor(m/2), with u=t/(1+t), a single Jordan chain of size floor(m/2)+1. The second uses u,t with weighted cutoff m−1 and gives sizes m,m−2,m−4,…, positive. Fixed original vectors are dual to these coinvariants, not to the fixed dual vectors: invariance means annihilating (σ−1)R. Therefore the **physical reflection-fixed locker** has block sizes
[floor(m/2)+1] union [m,m−2,m−4,… positive].
The physical reflection-coinvariant locker has the other list [m+1,m−1,… positive]. At n=5 (m=2) both dimensions are 4 but block profiles (2,2) and (3,1) differ. At m≥1 physical reflection-fixed order is the least power of two≥m, whereas the quotient and full order use m+1; the fixed clock drops a rung exactly when m is a power of two. The orbit histogram formula above generalizes by replacing the full block list with the desired list. In odd characteristic the averaging projection splits reflection and the difference disappears between invariants and coinvariants; it is a genuinely characteristic-two obstruction. This sharply distinguishes a Boolean XOR microcosm from a change merely in its quotient labels. No unlabeled self-converse tournament classification is being assumed.

## Verification

Exact GF2 column eliminations through m=28: 1,364 matrix-power rank profiles (full, physical reflection-fixed and dual reflection-fixed), 22,382 literal column/boundary checks over 119 matrix powers. Prime-power clock checked for m=1..24, p=2,3,5,7,11, e=1..4 (480); 77,268 literal coordinates of the all-ones orbit through m=29. Proof above is all-order, these are independent checks. No Lean formalization claimed.

```python
from math import comb
def C(n,k):return comb(n,k) if n>=k>=0 else 0
def rank(cols):
 piv={}
 for x in cols:
  while x:
   k=x.bit_length()-1
   if k in piv:x^=piv[k]
   else:piv[k]=x;break
 return len(piv)
def image(v,cols):
 x=0
 while v:
  q=(v&-v).bit_length()-1
  x^=cols[q];v &= v-1
 return x
def ranks(cols,blocks):
 D=len(cols);x=cols[:]
 for r in range(1,max(blocks,default=0)+2):
  assert rank(x)==sum(max(0,b-r) for b in blocks),(D,r,blocks,rank(x))
  x=[image(y,cols) for y in x]
 return max(blocks,default=0)+1
total=0;literal=0;powers=0
for m in range(0,29):
 P=[(a,b) for a in range(m+1) for b in range(m-a+1)];idx={v:i for i,v in enumerate(P)};D=len(P)
 # Z sends input to all coordinatewise smaller points
 Z=[sum(1<<idx[(i,j)] for i in range(a+1) for j in range(b+1)) for a,b in P]
 N=[z^(1<<i) for i,z in enumerate(Z)]
 total+=ranks(N,list(range(1,m+2)))
 # Z^T multiplication
 NT=[sum(((N[j]>>i)&1)<<j for j in range(D)) for i in range(D)]
 # fixed coordinate-swap subspace, each orbit-sum basis
 reps=[(a,b) for a,b in P if a<=b]
 U=[(1<<idx[(a,b)]) | (1<<idx[(b,a)]) for a,b in reps]
 def compress(v):
  assert all(((v>>idx[(a,b)])&1)==((v>>idx[(b,a)])&1) for a,b in reps)
  return sum(((v>>idx[t])&1)<<i for i,t in enumerate(reps))
 W=[compress(image(x,N)) for x in U]
 WT=[compress(image(x,NT)) for x in U]
 blocks=[m//2+1]+list(range(m,0,-2))
 total+=ranks(W,blocks)
 total+=ranks(WT,list(range(m+1,0,-2)))
 for r in (1,2,4,8,16,32):
  if r>m+1:break
  # one column at a time, literal power by repeated squaring
  z=Z[:];k=r
  while k>1:z=[image(x,z) for x in z];k//=2
  for j,(a,b) in enumerate(P):
   # direct spatial down-shift rule
   expected=sum(1<<idx[(a-i*r,b-l*r)] for i in range(a//r+1) for l in range(b//r+1))
   assert z[j]==expected
   assert (z[j]==1<<j)==(max(a,b)<r)
   literal+=1
  powers+=1
 # each physical fixed vector free row reconstruction, check rank only; test small vectors literal
 if m<=4:
  r=2
  free=[t for t in P if t[1]<r]
  for mask in range(1<<len(free)):
   T={t:((mask>>i)&1) for i,t in enumerate(free)}
   for b in range(r,m+1):
    for a in reversed(range(m-b+1)):
     T[a,b]=T.get((a+r,b-r),0)^T.get((a+r,b),0)
   t=sum(v<<idx[k] for k,v in T.items())
   assert image(image(t,Z),Z)==t
   literal+=1
print('rank profiles',total,'literal column and boundary checks',literal,'matrix powers',powers)
# integral order check via binomial coefficients of (1+x)^-k(1+y)^-k
mod_checks=0
for m in range(1,25):
 for p in (2,3,5,7,11):
  for e in range(1,5):
   r=0
   while p**r<m+1:r+=1
   k=p**(r+e-1);mod=p**e
   assert all(comb(k+j-1,j)%mod==0 for j in range(1,m+1))
   assert any(comb(k//p+j-1,j)%mod for j in range(1,m+1))
   mod_checks+=1
print('integer clock checks',mod_checks)
ones_checks=0
for m in range(30):
 P=[(a,b) for a in range(m+1) for b in range(m-a+1)]; idx={v:i for i,v in enumerate(P)};D=len(P)
 Z=[sum(1<<idx[(i,j)] for i in range(a+1) for j in range(b+1)) for a,b in P]
 v=(1<<D)-1;w=v
 order=1<<max(0,(m).bit_length()-1)
 for k in range(order+1):
  expect=sum((not((m-a-b)&(2*k)))<<j for j,(a,b) in enumerate(P))
  assert w==expect;ones_checks+=D
  if k>0:assert (w==v)==(k==order)
  w=image(w,Z)
print('all-ones trajectory coordinate checks',ones_checks)

```

## Active cross-archive lenses

- [Two-Jordan Witt Pascal Smith budget](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/shannon-witt-two-jordan-pascal-smith-20261220.md): commuting shifts on a marked rectangle encode binomial multiplicities. The current triangle has a genuine coordinate automorphism, explaining a complete integral unit Jordan basis; the reflection quotient has its own modular obstruction. This is a finite model, not an absolute shtuka construction.
- [Kernel-125 typed attachment observers](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/kernel125_closed_carriers_20261028/THEORY.md): absolute and relative phases can differ despite the same inherited attachment. Here invariants and coinvariants have the same dimension but different period scales; the two channels of the observation must be kept distinct.
- [Matching boundary and ternary clone returns](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/boundary_carry_returns_20261103/PROOFS.md): the exact growth exponent is a named matching, not total degree. Here exact period is determined by the largest actual Jordan chain or the largest coordinate on the tile; coarser dimension loses it. No growth-count equivalence.
- The peer's [near-regular neutral metric](https://github.com/eliottcassidy2000/each-problem/commit/366b584edfdcb04fe240391baa3b3d63177e2ac3) keeps real physical single-arc flips and a fixed-score boundary. Our invertible zeta lens does not respect H or score by default, so its conjugated flip support has to be audited, not used as a free metric-preserving move. The [Paley7 ramified action](https://github.com/eliottcassidy2000/each-problem/commit/b6769db43510e099c6d97f12f9ad00330e1a4871) likewise distinguishes Jordan from diagonal behavior modulo a prime, but is a separate group-ring homology.
- [Abstract structures T02](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) requires the reference path before doing matrix operations. [Numerology 8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md) records square-triangular Pell and clock orders as different kinds of 8; here the parity stencil and dyadic clock are proved directly. [Translations small positive orbit register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-positive-small-orbit-register.md) distinguishes the character span from a free orbit; our small boundary register exactly decodes fixed words but is not a substitute for arithmetic cancellation. No RH implication.

Next: can the Z-conjugated physical arc walk preserve any nontrivial named cycle-count residue jointly with a reflection-fixed clock? Test the actual OCF layers, not only unmarked binary ranks. This is not P vs NP or Chan–Pak proof.

Rotation receipt: 292/5047, manifest index 3856, opus:2026-07-15:S316; next index 3857.