# Transfer 293 — opus S317: Vandermonde modes are literal Zeckendorf clusters; cyclic closure and density transition

Source [S317](https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144), the earlier [Vandermonde-tail draft](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/03-artifacts/drafts/vandermonde-tail-polygonal-polyhedral-2026-07-15-S313.md), and the [cake/bagel/Moser note](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/agents/broadcast/MSG-2716-from-boxeph-2026-07-21-boxeph-s207-cake-bagel-mose.md). The source already proves the Vandermonde formula, Moser row, Fibonacci skip sum, quartic quasi-polynomial, and the score-axis no-holes theorem (numbered THM-865/866 in different concurrent notes). We do not reclaim them. The new content is a literal run/Zeckendorf carrier, its cyclic counterpart, arbitrary stride and depth, and a sharp probabilistic depth threshold with explicit variance. The earlier draft's integer locker parity is not a proof of H(D_n) mod4.

## 1. The marked combinatorial object

Assign weight 1 to a monomer (0), weight w≥1 to a w-mer (1), and mark the number r of maximal adjacent runs of 1 in the resulting linear word. At total weight n and j ones the word has n−wj zeros. For j≥1, r≥1 the exact count is
C(j−1,r−1) C(n−wj+1,r),
by partitioning j ones into r positive runs, then putting the runs into distinct slots among the zeros. The all-zero word contributes r=0. Thus the archival Vandermonde layer i is precisely r=i+1: this is not a numerical analogy.

For w=1, n=i+j−1 is the original Pascal row; G(i,j)=polygonal iff we count at most two one-runs. For w=2 a physical length-n monomer–dimer tiling encodes a binary vector on its n−1 possible dimer starts, with no adjacent ones. Read those positions as Fibonacci digit indices 2,...,n. Every integer 0≤N<F_(n+1) has a unique such legal Zeckendorf vector, and every vector in that range is attained, by the ordinary greedy theorem (the maximal sum through F_n is F_(n+1)−1). Consecutive dimers in the tiling correspond to successive occupied indices separated by exactly two. Thus the polygonal skip sum at n equals **the number of actual integers in the Fibonacci prefix having at most two distance-two Zeckendorf clusters**. No rescaling of their values. The general cutoff d keeps at most d clusters. The first deleted linear word has weight (w+1)(d+1)−1, exactly one word (alternating w-mer and monomer, starts/ends in a w-mer). This proves both of the archived first deviation points from the same carrier: n=5 for w=1,d=2 and n=8 for w=2,d=2.

## 2. General run GF and exact tail

Put G(z)=z^(w+1)/[(1−z)(1−z^w)] (one positive run of each type). Linear run r≥1 has GF 
A_r(z)=z^((w+1)r−1)/[(1−z)^(r+1)(1−z^w)^r].
Indeed the first/last zero runs are optional, the r−1 interior zero runs positive, the r one-runs positive. A_0=1/(1−z). Mark r by u. Summing the geometric series gives
A(z,u)=[1+(u−1)z^w]/D(z,u),   D(z,u)=1−z−z^w+(1−u)z^(w+1).
For fixed cap d≥1 the linear depth shadow A_{≤d} is 1/(1−z)+Σ_{r=1}^d A_r. The entire omitted tail has exact GF
z^((w+1)(d+1)−1)/[(1−z)^(d+1)(1−z^w)^d (1−z−z^w)].
This includes the earlier w=2,d=2 formula, and gives a finite-difference law for EVERY subsequent truncation: apply (1−E)^(d+1)(1−E^w)^d to the shifted tail (E=backshift); the result is the full w-bonacci sequence, not an unexplained new numerical series.

At z=1 the shadow has a pole of order 2d+1 with leading coefficient w^(-d). At primitive wth roots ζ≠1 the top term has a pole of exact order d, no smaller run term can cancel it. All poles are roots of unity, and the rational function is proper. Hence the shadow is exactly a quasi-polynomial of degree 2d, with minimal quasiperiod w for every w≥2,d≥1. Leading coefficient is 1/((2d)! w^d). For w=1, row sum equals Σ_{j=0}^d C(n+1,2j)=Σ_{j=0}^{2d} C(n,j) by counting transitions including the exterior 0s, recovering Moser/generic even truncations.

## 3. The cyclic Lucas counterpart (new exact boundary)

Use a genuinely named cycle of n sites, cyclically tiled by monomers and oriented length-w tiles; boundaries of w-mers are part of the data. For n>0 count r positive 0-runs paired with r positive 1-runs around the circle; equivalently r is the number of gaps strictly greater than w between successive starts of w-mers when both types present. Pure all-monomer and all-w-mer tilings carry r=0. Pure all-w-mer tilings number w when w|n (the w possible marked tile offsets), and zero otherwise. For j positive w-mers and positive monomers, r≥1:
CyclicCount(n,w,j,r)= (n/r) C(j−1,r−1) C(n−wj−1,r−1).
Count ordered lists of r positive runs of each type, choose the first marked boundary at any of n labels, then divide by r because each cyclic tiling has exactly r such boundary marks; this is valid even for rotationally periodic tilings. For w=2 these are circular hard-core binary words and total is Lucas L_n (n≥1). For w=1 this counts ordinary labeled binary words on a circle.

The r≥1 coefficient GF is z d/dz [G(z)^r/r]. The pure cases contribute z/(1−z)+w z^w/(1−z^w). Consequently
C(z,u)=−z D_z(z,u)/D(z,u),
with the SAME denominator as the linear problem and a genuine log-derivative boundary. Coefficients n≥1. This is the exact cyclic sibling of the row/diagonal shadow, keeping the all-alternating exceptional phase separate. The first omitted cyclic weight is (w+1)(d+1) (one more than the line) and there are exactly w+1 omitted labeled words at that weight. For w=2,d=2 the first Lucas defect is n=9 and equals 3, instead of the linear n=8 defect 1. The fixed-depth cyclic shadow is also an exact quasi-polynomial, minimal quasiperiod w for w≥2,d≥1: top term at 1 has leading pole coefficient 2/w^d and order 2d+1; at primitive nontrivial wth roots it has order d+1. Thus the leading coefficient is literally twice the linear one. This explains closure before taking an unlabeled or rotational quotient.

## 4. Quantitative depth transition of both shadows

Let R_n be the marked run count on a uniformly chosen weight-n word (linear or cyclic). More generally tilt by u^{R_n} for any fixed real u>0. There is a unique root z=z(u)∈(0,1) of u G(z)=1, since G is strictly increasing from zero to infinity. It is simple and the only pole at its modulus: G's positive coefficient support contains consecutive integers (the monomer run can grow by one), so equality in the triangle inequality and phase agreement force the positive root. The other poles are separated locally uniformly about each fixed positive u. The numerator of A is nonzero there (1+(u−1)z^w>0), and the cyclic log derivative also has a simple nonzero residue. Hence both coefficient sums equal a nonzero analytic amplitude times z(u)^(-n) with exponentially small relative error, locally for complex u near a fixed positive u. This follows directly from subtracting the simple pole and bounding coefficients on a strictly larger circle.

Write u=e^θ. The first two log-MGF derivatives per site are obtained from −log z(e^θ). Implicitly
u=(1−z)(1−z^w)/z^(w+1).
The tilted mean density and variance density are
c(u)=1/[w+1+z/(1−z)+w z^w/(1−z^w)],
v(u)=c(u)^3 [ z/(1−z)^2 + w² z^w/(1−z^w)^2 ]>0.
They are exact positive densities, with c increasing from 0 to 1/(w+1). At u=1 let z0 be the positive root of 1−z−z^w. Then both linear/cyclic R_n have mean n c(1)+O(1), variance n v(1)+O(1), and a Gaussian limit after centering by n c(1) and scaling by sqrt(n v(1)): substitute θ=t/sqrt(n v(1)) in the analytic coefficient ratio, Taylor expand the log through its quadratic term, and the analytic amplitude tends to 1. In the Zeckendorf (w=2) case these evaluate to 
c(1)=(3 sqrt(5)−5)/10=0.1708203932…,
v(1)=(34 sqrt(5)−75)/25=0.0410524494….
This is the typical cluster count, not the ordinary number of nonzero Fibonacci digits.

For a growing cap floor(c n), c strictly between 0 and c(1), take the unique u_c<1 with c(u_c)=c. The exact exponential survival rate, in BOTH line and circle, is
lim (1/n) log Pr(R_n≤cn) = log(z0/z(u_c)) − c log u_c.
Upper bound by E(u_c^{R_n})u_c^(−cn). For the lower bound tilt by u_{c'} with c'<c, restrict to |R_n/n−c'|<ε within the target, and use tilted variance O(n): the event has probability tending to 1; changing measure costs the displayed exponent with c' and an O(ε) adjustment. Let ε→0 then c'→c. If c>c(1), survival tends to 1 by the same variance bound; at c=c(1), it tends to 1/2 by the stated CLT with floor rounding. Thus the finite-depth analogue is polynomial when the cap is fixed, exponentially small in intermediate subcritical density, and eventually retains half/full mass near/above the true depth threshold. The coarse Moser/Fibonacci resemblance alone does not determine this threshold.

## Independent replay

Exact 35,053 linear words; 163,830 circular masks (including rejected ones), w=1..5 through n=14; 605 exact full coefficient polynomials through n=60, 4,179 actual Zeckendorf integer representations; first-defect claims for every w=1..5,d=1..7. Exact moment polynomials at n=100,500 in each convention confirm the coefficients; asymptotic proof is independent. 
```python
from math import comb
from collections import Counter
def C(n,k):return comb(n,k) if n>=k>=0 else 0
def linear(n,w):
 if n==0:yield ();return
 if n>=1:
  for t in linear(n-1,w):yield (0,)+t
 if n>=w:
  for t in linear(n-w,w):yield (1,)+t
def runs(word):return sum(v and (i==0 or not word[i-1]) for i,v in enumerate(word))
def expected(n,w):
 z=Counter({0:1})
 for j in range(1,n//w+1):
  for r in range(1,j+1):
   z[r]+=C(j-1,r-1)*C(n-w*j+1,r)
 return +z
def circ(n,w):
 counts=Counter()
 for mask in range(1<<n):
  if mask==0:counts[0]+=1;continue
  if w>n:continue
  pos=[i for i in range(n) if mask>>i&1]
  gaps=[(pos[(j+1)%len(pos)]-pos[j])%n or n for j in range(len(pos))]
  if min(gaps)>=w:counts[sum(g>w for g in gaps)]+=1
 return counts
def ecirc(n,w):
 z=Counter({0:1+(w if n%w==0 else 0)})
 for j in range(1,n//w+1):
  for r in range(1,j+1):
   num=n*C(j-1,r-1)*C(n-w*j-1,r-1)
   assert num%r==0
   z[r]+=num//r
 return +z
def poly_add(P,Q,k):
 R=P.copy()
 for r,c in Q.items():R[r+k]+=c
 return +R
# GF coefficient recursion; use signed intermediate, normalize only at end
def polynomials(w,N,circle=False):
 out=[]
 for n in range(N+1):
  r=Counter()
  if not circle:
   if n==0:r[0]+=1
   if n==w:r[1]+=1;r[0]-=1
  else:
   if n==1:r[0]+=1
   if n==w:r[0]+=w
   if n==w+1:r[1]+=w+1;r[0]-=w+1
  for lag,k,s in [(1,0,1),(w,0,1),(w+1,0,-1),(w+1,1,1)]:
   if n>=lag:
    for j,c in out[n-lag].items():r[j+k]+=s*c
  assert all(v>=0 for v in r.values())
  out.append(+r)
 return out
lc=cc=gc=0
for w in range(1,6):
 A=polynomials(w,60);B=polynomials(w,60,True)
 for n in range(0,61):
  assert A[n]==expected(n,w);gc+=1
  if n:assert B[n]==ecirc(n,w);gc+=1
  if n<=14:
   lit=Counter(runs(t) for t in linear(n,w));assert lit==A[n];lc+=sum(lit.values())
   if n:
    lit=circ(n,w);assert lit==B[n];cc+=1<<n
 for d in range(1,8):
  j=(w+1)*(d+1)-1
  assert all(not any(r>d for r in A[n]) for n in range(j))
  assert A[j][d+1]==1
  assert all(not any(r>d for r in B[n]) for n in range(j+1))
  assert B[j+1][d+1]==w+1
print('literal linear words',lc,'circular masks',cc,'GF polynomial checks',gc)
# Verify actual integer Zeckendorf prefix with digit weight and distance-two cluster count.
F=[0,1]
for k in range(20):F.append(F[-1]+F[-2])
count=0
for n in range(1,17):
 z=Counter()
 for i in range(F[n+1]):
  rem=i;digits=[]
  for k in range(n,1,-1):
   if F[k]<=rem:rem-=F[k];digits.append(k)
  assert rem==0
  z[sum(j==0 or digits[j-1]-a>2 for j,a in enumerate(digits))]+=1
  count+=1
 assert z==expected(n,2),(n,z,expected(n,2))
print('literal Zeckendorf integer checks',count)
# moments on linear and circular w=2 large exact polynomials:
from fractions import Fraction as F
from math import sqrt
mu=(3*sqrt(5)-5)/10;var=(34*sqrt(5)-75)/25
for cir in (False,True):
 for n in (100,500):
  a=polynomials(2,n,cir)[n];N=sum(a.values())
  M=F(sum(j*v for j,v in a.items()),N)
  V=F(sum(j*j*v for j,v in a.items()),N)-M*M
  assert abs(float(M/n)-mu)<1/n
  assert abs(float(V/n)-var)<1/n
  print('circle',cir,'n',n,'mean/n',float(M/n),'var/n',float(V/n))

```

## Active archive lenses

- [Tournament cube and Zeckendorf–Ferrers pyramid](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md): equal lower-dimensional volume and actual orthogonal gluing differ; the present named word construction supplies a literal bijection of integer sets where only a numerical coincidence was previously visible, not a proof that the geometric dissection has equivalent gluing.
- [Carry prime axes, simplex/polygonal](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/carry_prime_axes_simplex_polygonal_local_global_pollock_20261208.md): the leading-binomial gate is reversible locally but not a real-height bound. Here the combinatorial mode cutoff is exactly a cluster cutoff and yields a real density bound for Fibonacci representations, not a proof of Pollock's conjectures.
- [A5/Petersen marked relay](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/a5_tournament_relay_petersen_20261208/README.md): the composite permutation's path closes only under the actual named wiring. The cyclic GF's log derivative similarly needs the named boundary (division by r); using rotational classes instead of labeled sites would change the count. Distinct relay and tiling objects.
- Peer [odd-orbit two-color caps](https://github.com/eliottcassidy2000/each-problem/commit/3850fe8474056275e5562fcb719419f79c64f25b) keeps the central reflected run and circular run separately. The new Lucas shadow keeps the exceptional all-w-mer cyclic phase explicitly; our restriction is on number of runs, not run length or odd-conditioned parity.
- [Abstract structures period vs cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/structural-backfill.md): the exact quasiperiod and the cluster density are separate observables. [Numerology 3](https://github.com/eliottcassidy2000/numerology/blob/main/3/README.md) has many different 3-clocks; here the first cyclic discrepancy is 3 because three choices of physical start phase survive the minimal cluster cycle, not because of an unrelated trefoil or degree-three fit. [Translation triangle degree to book-cap](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) retains named spoke multiplicities before aggregating; here the joint (j,r) word bank is the exact multiplicity needed before taking run moments. No Erdős conclusion.

Next: for each cap d, characterize the maximum gap in the resulting ordered set of actual Zeckendorf integers (not merely its cardinality). The count law supplies the exact prefix density but not its local distribution. Can the same cluster mark carry a usable certified Collatz first-drop condition, rather than assuming independent words? No Collatz, Pollock, or P-vs-NP proof.

Rotation receipt: 293/5047, manifest index 3857, opus:2026-07-15:S317; next index 3858.