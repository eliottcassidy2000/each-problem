# Transfer 665 — apex-19 debt splits by valuation, with an exact hidden third-order clock

Source [boxeph S125](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2126) observes the rank identity and Fourier zero at multiples of19 for h=3/38. The identity is exact, but the proposed AP spreading principle is not established. We turn the Fourier hole into a literal conditional sheet law, prove a density floor for separated valuation layers, and exhibit a nonzero third-order resonance invisible to the entire cross-layer pair covariance bank.

Let D_v={t mod1: ||vt||<=h}, I_v its indicator (boundary values irrelevant for measures), alpha=2h=3/19, f_v=I_v−alpha. For a finite set A, define rho(A)=measure{||vt||>h for every v in A}. The cover-debt is integral(max(sum I_v−1,0))=|A|alpha−1+rho(A). At twelve speeds, if M<=3/38 then rho=0, debt exactly17/19.

## 1. An exact 19-adic spatial-sheet reduction

For v prime to19 and for almost every tau, exactly three j in Z/19 satisfy
    I_v((tau+j)/19)=1.
Indeed multiplication by v permutes the 19 shifts, and an interval of length3/19 contains exactly three sites of the translated uniform grid unless an endpoint coincides. Thus E[I_v(t)|19t mod1]=3/19. For speeds divisible19 their indicators are constant on each such fiber.

Group speeds by increasing 19-adic valuation; omit empty layers, write their sizes m_1,...,m_s. Divide all by their common initial 19-power (this does not change the distribution in uniform t). Peel the lowest layer: for each good point tau of the higher-speed projected core, at most 3m_1 of its 19 lifts are blocked by the lower layer, even if the different runners' three-site sets overlap. Hence
    rho(A) >= max(0,1−3m_1/19)*rho(A_higher/19).
Iterate (dividing again across empty valuation levels) to obtain
    rho(A) >= product_i (1−3m_i/19)
if every m_i<=6. This statement does not need any lower-order LRC theorem. It also gives the measure inequality with the product only over the lower layers and the true highest-layer good measure instead of its union bound.

At each singleton lowest layer the reduction is an exact distributional factorization, because exactly three lifts are bad and sixteen good. In particular if all valuations differ, the full joint indicator distribution is independent Bernoulli(3/19), not just pairwise independent. More generally any centered mixed moment with a UNIQUE term at the least valuation vanishes; condition on the upper projection to see that centered term average zero. Equal-minimum terms cannot be removed this way.

For a general prime P and threshold k/(2P) the same proof uses k marked sites, provided k<P. It yields a product bound when k m_i<P. No probabilistic independence assumption is necessary for the bound.

For twelve speeds with every layer <=6, the naive product bound is at least1/361, by merging/moving mass into two layers of size6. It can be improved using the following sharp pair-overlap constants and a graph argument.

## 2. Sharp pair constants and the six-speed tree improvement

The standard Bernoulli pair-overlap identity (also the archived sawtooth/fold formula) specializes as follows. Divide a,b by gcd to coprime a',b'. With B2(x)=x^2−x+1/6 extended periodically,
    E[f_a f_b] = [B2({h(a'−b')})−B2({h(a'+b')})]/(a'b').
Derivation: Fourier coefficient of f_1 at k≠0 is sin(2 pi hk)/(pi k). Match a*k+b*l=0 and apply the absolutely convergent Bernoulli Fourier series. In folded coordinates x=||h a'||, y=||h b'||, the numerator is +/- 2 min(x,y)(1−2 max(x,y)), with sign the product of the signs of sin(2 pi ha'), sin(2 pi hb'). This makes the 19-adic zero exact when one reduced speed is divisible19; otherwise the covariance is nonzero. In particular different valuations give pair independence on the entire circle.

Since B2 ranges over an interval of length1/4, pairs a'b'>30 have absolute covariance <=1/124. The finite product bank <=30 gives three smallest distinct covariance values:
  -42/3971 at {1,11};
  -33/3610 at {1,10};
  -65/7942 at {2,11}.
Maximum is 39/722 at {1,2}, screened in the same way (a'b'>4 cannot exceed1/20). Thus the minimum pair intersection is 3/209, attained exactly at dilation of {1,11}; after excluding ratios 10 and11 (or reciprocals), every pair intersection is at least 7/418. The finite comparisons are rational; 780 independent interval intersections through40 reproduce the formula.

For any tree T on r distinct speeds, the pointwise cover-debt is >= the number of tree edges whose two endpoints are both bad: a k-vertex induced subgraph of a tree has at most k−1 edges. Integration gives
    rho >= 1−r alpha + sum_{ab in T} measure(D_a intersect D_b).
Using any tree proves rho>=1−3r/19+(r−1)*3/209 for r<=6.

New six-speed strengthening: forbid edges of ratios 10 and11. On positive integers these forbidden edges form disjoint subgraphs of the square lattice with coordinates exponents of10 and11 in each multiplicative coset (injective by valuations at5 and11). Maximum forbidden degree4 and no K_{2,3}, since two sites have at most two common neighbors in a square lattice. Therefore their complement on ANY six distinct speeds is connected: a separating bipartition 1+5 would force degree5; any split with both sides>=2 would force K_{2,3}. Pick a spanning tree in that complement, giving
    rho(A_6) >= 1−18/19 + 5*(7/418) = 3/22.
This is a universal lower certificate, not asserted to be sharp over six-speed sets. It is stronger than simply summing the six worst-pair constants.

Now consider twelve speeds with all 19-adic layer sizes<=6. If the highest layer has size r, use the tree lower bound there and the exact conditional sheet budget below it. For given r the product of lower factors is minimized by packing as many size6 layers as possible and then the remainder, by concavity of log(1−alpha m) or direct pair exchange:
   r=1: 64/6859
   r=2: 1022/75449
   r=3: 1160/75449
   r=4: 1118/75449
   r=5: 896/75449
   r=6: (1/19)*(3/22)=3/418.
Thus the full theorem is **rho(A)>=3/418** in this stratum, and the archived debt exceeds its cover target by at least3/418. Any hypothetical twelve-speed set with M<=3/38 must put at least seven speeds in one 19-adic layer. No bound is claimed for that concentrated case, including the reduced-38 signatures of transfer 663 (their unit layer is already large).

## 3. A precise third-order mixed resonance despite cross-pair independence

Take speeds {1,k,19r}, 2<=k<=11, r>=1. Since (k+1)h<1, the intersection D_1 intersect D_k is exactly the centered interval ||t||<=h/k. Both pair intersections involving 19r are independent. It follows that the centered third moment is
    E[f_1 f_k f_(19r)]
      = measure(D_1 intersect D_k intersect D_(19r))−alpha*measure(D_1 intersect D_k).
Define the one-period primitive of the centered comb
    G(u)=min(u,h)+max(0,u+h−1)−alpha*u, 0<=u<=1.
It vanishes at 0,1/2,1, is strictly positive on(0,1/2) and negative on(1/2,1). Direct integration across the centered interval gives the exact formula
    E[f_1 f_k f_(19r)] = (2/(19r)) G({3r/(2k)}).
The scaled mixed moment r*E[...] is periodic with period 2k/gcd(3,2k); for k=3 it is identically zero, otherwise this period is minimal (two zero positions and the two half-periods have opposite signs). At k=2:
    r*E[f_1 f_2 f_(19r)] = (-3/722,0,+3/722,0) for r=1,2,3,0 mod4.
At r=1 the full histogram for bad count 0,1,2,3 is (467/722,87/361,75/722,3/361). It is NOT the histogram of independent lower-pair block and singleton high layer, despite all cross-layer pair covariance being zero. At r=19, the sign has reversed and the unscaled third moment is3/13718. The triple calculation was independently replayed for all 160 cases k=2..11,r=1..16 by exact intersections (no numerical quadrature). This is an actual period-four arithmetic resonance, not a period-eight/Bott conclusion by analogy.

## 4. Archive and peer connections

- [Death-star S59m split coverage kernel](https://github.com/eliottcassidy2000/math/commit/0ff637044e1b145f19f9bdb59acd01a2a911903f) distinguishes individual cached constraints from their assembly. The 19-shift budget is itself an exact per-layer constraint; singleton assembly is exact but repeated minimum valuations require the new mixed term.
- [Monad S1 Cartesian cube crossover](https://github.com/eliottcassidy2000/math/commit/24dec2148f50e1c28c0ded428ba0650d5cde0abb) gives a genuinely additive product invariant; here the square-lattice forbidden-ratio graph is a literal multiplicative coset chart (10^i 11^j), while the layer products fail to be exact when the minimum sector has more than one mark.
- [Boxeph S88 AP-core bridge and Opus correlated fold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4641-L4652) motivate separating a structural reduction from a certified pair bound. The new concentration restriction is proved at 3/38 but does not turn the AP-core inverse statement into a theorem.
- [Hardy hidden-plane walk/Gram collision](https://github.com/eliottcassidy2000/each-problem/commit/4e240e7615b0df306bb726a04927fa741bb2166c) keeps the invisible third direction after exact lower-order data. Here every cross-layer pair is exactly independent, yet one triple can carry a signed hidden clock.

Manifest index4229; source boxeph:2026-07-19:S125; transfer665/5047. No general LRC proof or global 3/38 exclusion claimed.

## Exact independent replay
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
h=F(3,38);alpha=2*h
def B(x):
 x%=1;return x*x-x+F(1,6)
def cov(a,b):
 g=gcd(a,b);a//=g;b//=g
 return (B(h*(a-b))-B(h*(a+b)))/(a*b)
def mass(V):
 # exact intersection, no quadrature.
 G=[(F(0),F(1))]
 for v in V:
  Q=[]
  for a,b in G:
   for j in range(max(0,int(a*v)-1),min(v,int(b*v)+1)+1):
    l=max(a,(j-h)/v);r=min(b,(j+h)/v)
    if l<r:Q.append((l,r))
  G=Q
 return sum((b-a for a,b in G),F(0))
def prim(s):
 s%=1
 return min(s,h)+max(F(0),s+h-1)-alpha*s
pc=0
for a in range(1,41):
 for b in range(a+1,41):
  assert mass([a,b])==alpha**2+cov(a,b),(a,b)
  pc+=1
print('pairs',pc)
C=[(cov(a,b),a,b) for a in range(1,31) for b in range(a+1,31) if a*b<=30 and gcd(a,b)==1]
print('finite three least and max',sorted(C)[:3],max(C),'min overlap',alpha**2+min(C)[0])
tc=0
for k in range(2,12):
 for r in range(1,17):
  w=19*r
  val=mass([1,k,w])-alpha*mass([1,k])
  assert mass([1,w])==alpha**2 and mass([k,w])==alpha**2
  assert val==F(2,w)*prim(F(3*r,2*k)),(k,r,val)
  tc+=1
 print('k',k,'clock',2*k//gcd(3,2*k),'r times cumulants',[F(2,19)*prim(F(3*r,2*k)) for r in range(1,2*k//gcd(3,2*k)+1)])
print('triples',tc)
# exact lower bound over ordered valuation compositions with layer sizes <=6.
def comps(n):
 if n==0:yield ()
 else:
  for k in range(1,min(n,6)+1):
   for tail in comps(n-k):yield (k,)+tail
def prod(A):
 z=F(1)
 for a in A:z*=a
 return z
vals=[(prod([1-alpha*m for m in x[:-1]])*(F(3,22) if x[-1]==6 else 1-alpha*x[-1]+(x[-1]-1)*F(3,209)),x) for x in comps(12)]
print('layer min',min(vals),len(vals))
```
