# Transfer 319 / 5,047 — boxeph S45: K6 convention resolved from the microcell formula, and its exact fifth-order obstruction

Source: [S45](https://github.com/eliottcassidy2000/math/commit/a8340cd042e8e6257502d16f8fa4e55c5a0bccb8). The archived request for codex's definition is already answerable in [THM-891 §1 and §4](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-891-resonant-peel-cross-section-cancellation.md). Its microcell formula supplies the missing normalization directly. The failed search among pair DFTs is not the definition: K6 is a miss-pattern observable. We also prove the genuinely fifth-order information loss of lower occupation marginals, including an exact Smith lattice for all six residue functionals. This is about the abstract sector-count relaxation; the indistinguishable distributions below are not claimed to arise on a single arithmetic phase line.

## 1. Convention and the -12

There are five moving phases and pinned sector 0. M denotes the inner missed set, a nonempty subset of {1,...,6}. Let r=a mod7, r in 1..6. The one-microcell integral has 49 a J_a(c,s) = 7 delta_r(c,s)-r, with delta_r(c,s)=1 iff (s-rc) mod7 < r. Define K_r(M) = 0 for |M| other than 1 or 2, and

    K_r({s}) = r-7 delta_r(s,s),
    K_r({s,c}) = 7[delta_r(c,s)+delta_r(s,c)]-2r.

The singleton formula follows because exactly r source sectors c contain s in their r-long image (multiplication by nonzero r permutes starts), and a single miss contributes all source sectors except s. A double miss contributes exactly the two cross-terms. Therefore 49 a C_a(E)=E_x K_r(M_E(x)) and 49 F_r=E K_r in the source convention.

For residue 6 the image interval contains every target sector except 6-c, so delta_6(c,s)=1-[s+c=6 mod7]. For inner distinct positive sectors this implies

    K6({s}) = -1+7[s=3],
    K6({s,c}) = 2-14[s+c=6 mod7].

Exactly {1,5} and {2,4} give -12, the pair convention gap. It is independent of the raw pair DFT normalizations. This also explains the sign in [THM-905](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-905-residue-six-box-certificate-reduction.md) without confusing its occupation-bound certificate with a pair mass. On the 462 weak compositions of five movers, the K6 value census is -12:10, -1:5, 0:381, 2:65, 6:1. These are counts of combinatorial states, not the arithmetic probabilities.

## 2. The exact degree and an explicit invisible marginal pair

Use inner occupancy counts n_1,...,n_6 >=0 with sum <=5, and n0=5-sum. For each r, K_r as a function on this simplex is uniquely represented by a polynomial of total degree <=5 in the inner counts, via the integer binomial Newton basis. Its degree is exactly five for every nonzero residue.

For each omitted inner sector s, let the five selected sites be {1,...,6}\{s}. The mixed fifth difference along those distinct inner axes, at the all-zero inner vector, is

    D_r(s) = K_r({s}) - sum_{c != s} K_r({s,c}).

All subsets of size <=3 select at most three distinct inner sectors and give zero. For r=1..6, the six five-distinct differences are respectively

    (4,4,4,4,4,4)
    (1,-6,1,-6,-6,1)
    (-2,5,-2,-2,-9,-2)
    (2,2,2,-5,-5,-5)
    (6,-1,-1,-1,-1,-8)
    (3,3,-4,3,3,-11)

Every row is nonzero. Consequently no polynomial of degree <=4 in sector counts equals K_r on all states. Degree-five representation follows from the unit triangular Newton evaluation on all 462 states.

Even all LABELED four-mover marginals can fail to identify K6, with a uniform four-coordinate law and the physical time-reflection symmetry preserved. Assign the five named movers the distinct target sectors 1,2,3,4,5, with each binary alternative being sector 0. Let a signed tensor nu put sign (-1)^(5-num_selected) on each of its 32 words. Every proper marginal of nu is zero, as summing out any unused bit cancels. Its K6 integral is the omitted-six difference -11. Reflect all moving labels by s->6-s (pinned stationary sector 0 remains pinned). The reflected tensor also integrates K6 to -11: all selected misses 6; four selected with the remaining mover in 6 misses one sector c among 1..5; three selected misses two from 1..5. The relevant sums are -1, 2, -8, giving -1-2-8=-11. Let nu_bar be the mean of the two signed tensors. It has absolute weights <=1, zero proper marginals, and is invariant under the physical reflection.

Set P_+=U+nu_bar/7^5 and P_-=U-nu_bar/7^5, where U is the uniform law on all 7^5 labeled words. They are nonnegative, sum to 1, and all four-coordinate marginals are exactly U_4. Their K6 expectations are 829/16807 and 851/16807, difference -22/16807. This is a literal finite fifth-order obstruction even under reflection and uniform lower marginals. It is not an arithmetic counterexample to the bound in THM-910.

## 3. Full integral ambiguity lattice, six residues at once

Take integer signed measures on the 462 compositions with zero moments for every polynomial of degree <=4. The binomial Newton evaluation indexed by multi-indices |alpha|<=5 is integral unit triangular (evaluation at n=alpha is 1, and n<alpha in any coordinate gives zero). Thus the dual fifth differences at n=0 form an integral basis of that zero-lower-moment lattice. Their K-vector values span a sublattice L of Z^6.

Only two column types survive. If alpha of total degree five has support <=3, its K-vector is zero. If its support is four, exactly one coordinate is doubled; the missed pair T is the complement. Only the terms with all four occupied contribute, with one doubled count 2 versus 1, so the column is -K_r(T), independent of which coordinate doubled. If the support is five, its column is D_r(s) above. Hence the entire lattice is generated by just a 6-by-21 integer matrix: the 15 columns -K_r(T) in lexicographic pair order followed by the six columns D_r(s).

Every column is a multiple of (1,2,3,4,5,6) mod7 (pair columns have value 2r mod7; D columns have value 11r mod7) and its first coordinate is even. Therefore L lies in the lattice

    L0={v in Z^6: v_r=r t mod7 for a common t in Z/7, v_1 even},

whose index is 2*7^5. Conversely the six zero-indexed columns (0,3,4,5,8,15) have determinant -33614 = -2*7^5, so they already generate a lattice of precisely the index of L0. Hence L=L0. The Smith factors are

    1, 7, 7, 7, 7, 14.

This is the *whole integral ambiguity* of the six K evaluations under matching lower occupation moments in the abstract signed-count model. No nonzero real linear combination of the six residue functionals is determined by those moments. The index proof is independent of computing Smith form. The script also verifies the Smith form directly and checks every degree-five Newton column reduces to one of the 21 generator types or zero.

## Cross-archive connections

* [Absolute-shtuka full lower marginal parity-height gap](https://github.com/eliottcassidy2000/math/blob/main/research/absolute-shtuka-gaussian-full-lower-marginals-parity-height-gap.md): the same full-product signed correction is invisible to every proper marginal, now exhibited for the literal miss kernel rather than a Gaussian maximum. This is not a new shtuka construction.
* [Gilbreath Newton wheel duality](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/kaczynski_gilbreath_newton_wheel_duality_20261214.md): the integer-valued Newton basis stays unit triangular through small primes. Our top finite-difference basis likewise avoids dividing by factorials.
* [Folded Smith four-moment collision](https://github.com/eliottcassidy2000/math/blob/main/research/folded-smith-four-moments-beyond-two-periods.md): literal integer displacement restores the missing lattice; here the 21 Newton columns restore the full residue-functional ambiguity.
* [462 six-return multisets](https://github.com/eliottcassidy2000/numerology/blob/main/462/20261212-six-return-multisets-and-n9-cycle-coefficient.md): both the six S3-return multiset census (six types, six slots) and the sector census (seven types, five slots) equal binom(11,5)=462. There is an exact stars-and-bars transposition bijection (exchange 5 stars and 6 bars), although it does not make the K6 weights a tournament cycle statistic.
* [Common borrow register](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-terminal-cut-common-borrow-register.md): invert first shore before quotienting genuinely new columns; the unit Newton dual similarly exposes the exact top residual. [Marked Witt unit action to pivot flag](https://github.com/eliottcassidy2000/translations/blob/main/witt-marked-unit-action-to-filtered-pivot-flag.md) distinguishes full ranks from filtered coordinates.
* Peer [same-H odd-cycle difference lattice](https://github.com/eliottcassidy2000/each-problem/commit/5846b7bd29ea6b09535a5f478fffa6b20ff36863) likewise has an exact Smith classification of remaining linear reads (in their physical model only parity survives). Our six-residue lattice has both a parity constraint and five mod-seven constraints. The physical realization burden in our setting is still open.

## Exact replay

Python integers/Fractions, and exact SymPy Smith form and determinants. The key minor and congruence constraints suffice without Smith software.
```python
from itertools import product,combinations
from fractions import Fraction as F
from collections import Counter,defaultdict
def delta(r,c,s):return (s-r*c)%7<r
def K(r,M):
 M=set(M)
 if len(M)==1:
  s=next(iter(M));return r-7*delta(r,s,s) # check sign! sum_{c != s} aJ(c,s)=-aJ(s,s) if r invertible mod7
 if len(M)==2:
  s,c=sorted(M);return 7*(delta(r,c,s)+delta(r,s,c))-2*r
 return 0
def kval(z):return K(6,set(range(1,7))-set(z))
# compare with formula in all 462 states
cnt=0;hist=Counter()
for z in combinations_with_replacement(range(7),5) if False else []:pass
from itertools import combinations_with_replacement
for z in combinations_with_replacement(range(7),5):
 M=set(range(1,7))-set(z)
 a=kval(z)
 if len(M)==1:
  s=next(iter(M));b=-1+7*(s==3)
 elif len(M)==2:
  b=2-14*(sum(M)==6)
 else:b=0
 assert a==b,(z,M,a,b)
 hist[a]+=1;cnt+=1
print('composition',cnt,hist)
# Möbius coefficients in Boolean missing set
for r in range(1,7):
 coef={}
 for k in range(7):
  for S in combinations(range(1,7),k):
   coef[S]=sum((-1)**(k-j)*K(r,T) for j in range(k+1) for T in combinations(S,j))
 print(r,'top',coef[tuple(range(1,7))], 'degree',max(len(S) for S in coef if coef[S]))
# polynomial in occupancy counts: mixed difference for 5 distinct targets 
for s in range(1,7):
 S=tuple(c for c in range(1,7) if c!=s)
 def delta5(base,targets):
  return sum((-1)**(5-sum(b))*kval(tuple(x if bit else base for x,bit in zip(targets,b))) for b in product(range(2),repeat=5))
 print('missing',s,'D5',delta5(0,S),'reflected',delta5(6,tuple(6-x for x in S)))
# create signed tensor, then average with reflection of movers
D=defaultdict(F);S=(1,2,3,4,5)
for bits in product(range(2),repeat=5):
 z=tuple(s if b else 0 for s,b in zip(S,bits));sgn=(-1)**(5-sum(bits))
 D[z]+=F(sgn,2)
 D[tuple(6-i for i in z)]+=F(sgn,2)
assert sum(D.values())==0 and max(abs(x) for x in D.values())<=1
assert sum(kval(z)*v for z,v in D.items())==-11
for ids in combinations(range(5),4):
 hist=defaultdict(F)
 for z,v in D.items():hist[tuple(z[i] for i in ids)]+=v
 assert all(x==0 for x in hist.values())
print('support',len(D),'kernel contrast',sum(kval(z)*v for z,v in D.items()))
# two reflection-invariant distributions with uniform four marginals
epsilon=F(1,7**5)
A={z:epsilon*(1+D[z]) for z in product(range(7),repeat=5)}
B={z:epsilon*(1-D[z]) for z in product(range(7),repeat=5)}
for P in [A,B]:
 assert sum(P.values())==1 and min(P.values())>=0
 assert all(P[z]==P[tuple(6-i for i in z)] for z in P)
 for ids in combinations(range(5),4):
  h=defaultdict(F)
  for z,v in P.items():h[tuple(z[i] for i in ids)]+=v
  assert set(h.values())=={F(1,7**4)}
print('K6 means',sum(kval(z)*v for z,v in A.items()),sum(kval(z)*v for z,v in B.items()))
for r in range(1,7):
 a=[]
 for s in range(1,7):
  a.append(K(r,{s})-sum(K(r,{s,c}) for c in range(1,7) if c!=s))
 print('r',r,'top mixed difference',a)
import sympy as sp
M=sp.Matrix([[K(r,{s})-sum(K(r,{s,c}) for c in range(1,7) if c!=s) for s in range(1,7)] for r in range(1,7)])
print('det',M.det(),'rank',M.rank(),'left null',M.T.nullspace())
# all degree-5 coefficients (compositions of 5 into 6 n variables):
def comp(n,k):
 if k==1:yield (n,);return
 for i in range(n+1):
  for tail in comp(n-i,k-1):yield (i,)+tail
from math import comb
def diff(r,a):
 total=0
 for b in product(*(range(i+1) for i in a)):
  z=[]
  for j,v in enumerate(b,1):z += [j]*v
  z += [0]*(5-len(z))
  fac=(-1)**(sum(a)-sum(b))
  for i,j in zip(a,b):fac*=comb(i,j)
  total+=fac*K(r,set(range(1,7))-set(z))
 return total
A=list(comp(5,6))
big=sp.Matrix([[diff(r,a) for a in A] for r in range(1,7)])
print('all top rank',big.rank(),'null',big.T.nullspace())
from sympy.matrices.normalforms import smith_normal_form
print('Smith top',smith_normal_form(big,domain=sp.ZZ)[:,:6])
pairs=list(combinations(range(1,7),2))
cl=sp.Matrix([[-K(r,T) for T in pairs]+[K(r,{s})-sum(K(r,{s,c}) for c in range(1,7) if c!=s) for s in range(1,7)] for r in range(1,7)])
print('compact matrix',cl)
print('compact Smith',smith_normal_form(cl,domain=sp.ZZ)[:,:6])
assert {tuple(big[:,j]) for j in range(big.cols)}=={tuple(cl[:,j]) for j in range(cl.cols)}|{(0,)*6}
# Find one full minor equal to index, prefer simple columns. The mod7 rank is 1, row1 even.
target=2*7**5
for js in combinations(range(21),6):
 det=cl[:,list(js)].det()
 if abs(det)==target:
  print('unit index minor',js,det);break
else:raise AssertionError('no minor')
assert all(cl[0,j]%2==0 for j in range(21))

```
