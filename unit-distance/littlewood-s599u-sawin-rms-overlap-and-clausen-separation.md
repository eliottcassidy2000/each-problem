# S599u: RMS-ball covariogram sharpens Sawin's geometric tariff; separation from Clausen and tournament shape
2026-12-31. Transfer 2015 actual1751/raw1752. 
Read [S599u](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-982-from-opus-2026-06-03-opus-s599u-the-π3-shared-obj.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-pi-over-3-shared-object-clausen-and-the-0014-exponent-s599.md), [actual code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/clausen_shape_exponent_shared_object_s599u.py). Actual external primary sources: [Will Sawin, An explicit lower bound for the unit distance problem, v1, Theorem 1/Lemmas 2,4,7–12, Prop.10, eq.11](https://arxiv.org/html/2605.20579v1), [Emmerich v5](https://arxiv.org/abs/2606.03419), [Naslund October preprint](https://hexagonmath.org/2610.00016v2). Sawin proves exponent 1.014114 up to a constant. Emmerich reports 1.0152 with same ramified T and 1.031 with larger T; Naslund subsequently claims 1.043171 with a different mixed-signature tower (not independently audited here). Thus the old equality conjecture with Cl2(pi/3) is not a valid interpretation of the known exponent. Below independently improve the geometric term in **Sawin's original tower method**, and give a concrete same-T certificate 1.01544. This is not a current record, not an external submission, and not a verification of the newer tower.

## 1. Exact Euclidean covariogram replaces the inner-shell tariff
In the setting of Sawin Lemma 4, let d=[F:Q], K/F CM, I fractional ideal and α∈N(I) totally positive, A=#(N(I)/(α)). Use real dimension D=2d. Instead of max normalized absolute values, use the root-mean-square Euclidean norm on all complex coordinates: 
norm(x)²=(1/d)∑_v |x_v|²/|α|_v.
By the same product formula as in his Lemma 3, every nonzero β∈I has product of normalized |β|_v at least A^(−1/2). AM–GM therefore gives norm β≥A^(−1/(2d))=ρ, the SAME separation lower bound as in his original sup norm. Every β satisfying βc(β)=α has every normalized |β|_v=1, so norm β=1, not just ≤1. Its chosen planar embedding normalized by sqrt(α_v) has length one and is injective on I.

Let M be the number of such relative norm representations. For translate of a radius R ball (R>1/2) in this Euclidean metric, average exact directed edge counts attributable to these M displacements over a fundamental domain of I. The mean edge count is M times the ball-intersection volume divided by covolume; the mean site count is ball volume divided by covolume. For each displacement its metric length is exactly one, so the intersection-volume fraction g_D(R) of two radius R D-dimensional Euclidean balls at center distance one is independent of β. There exists a nonempty translate with directed unit-pair count / site count ≥ M g_D(R): average edge count minus M g_D(R) times site count is zero, and empty translates contribute zero. Disjoint radius ρ/2 balls around its sites prove exactly the original deterministic bound n≤(2R/ρ+1)^{2d}. Projection injective and dividing by two for unordered pairs only changes constant.

For fixed R>1/2 the exact exponential-volume rate is
lim_{D→∞} (1/D) log g_D(R) = (1/2) log(1−1/(4R²)).
Proof: in coordinates centered at the midpoint of the two unit-separated ball centers, the transverse radius at axial x equals sqrt(R²−(|x|+1/2)²) for |x|≤R−1/2. The volume is bounded above by 2R times the (D−1)-ball volume of radius sqrt(R²−1/4), and below using |x|≤1/D by 2/D times the (D−1)-ball volume of radius sqrt(R²−(1/2+1/D)²). After dividing by the D-ball volume V_D R^D, ratio V_(D−1)/V_D grows at most polynomially and is bounded away from zero (e.g. the same slice argument or Stirling). Both Dth log limits coincide. This explicit argument uses neither a Gaussian approximation nor any assumption that the norm vectors are uniformly oriented.

Thus in equations (8),(11) of Sawin v1, the geometric penalty log(1−1/R) may be replaced by **(1/2)log(1−1/(4R²))** asymptotically for fixed R>1/2. Keep all the exact number-field, class-group and splitting hypotheses. As usual choose any strictly smaller exponent than the resulting ratio, absorbing the o(d) term, finite constants and unordered-pair factor. No extra tower or global class number claim. This gives a substantially smaller loss at the same R and allows much smaller radii. Note that it exploits the product constraint at **all** embeddings; merely having a unit projection at one marked place would not establish the RMS separation or common displacement length.

## 2. Explicit same-T certificate
Use the original T={3,5,7,11,13,17,19,23,29,31,37,41,43}; 13 primes with 7 congruent 3 mod4. Select R=4 and the following 22 (p,k) pairs:
(2,46),(3,28),(5,19),(7,16),(47,7),(71,7),(79,6),(97,6),(101,6),(107,6),(109,6),(139,6),(151,5),(163,5),(167,5),(179,5),(191,5),(211,5),(223,5),(239,5),(241,5),(251,5).
The first four are ramified in Q (e=2); all remaining eighteen inert (e=1). Each is eligible for the split-in-K condition of Lemma12; the four ramified cases have a negative quadratic residue symbol for some q∈T (e.g. 2,3,5,7 use q=3,5,3,3 respectively; for p=3, q=5 is nonresidue). All eighteen remaining symbols (product of the 13 symbols) are −1 by exact Euler criterion. No split primes in Q occur in S. The Golod–Shafarevich count is 22+2=24=(12²)/4−12, exactly within the original inequality. Thus the same Lemma12 provides arbitrarily large d and all required f(p)≤2, e(p) as above. 
Let L=log sqrt(4∏T). In equation11 replace the boundary term as proved:
numerator = (1/2)log(63/64)+(1/2)(log(2π)−1)+∑ log(k+1)/(4e)−L/4−(1/2)log L.
denominator = log(8 exp(∑ k log p/(2e))+1).
We obtain numerator 4.28482173838169..., denominator 277.424143021149..., ratio 0.01544502108475...; the original geometric penalty on these same parameters gives only ≈0.01443643. A lower exponent 0.01544 lies strictly below the RMS value. The rigorous scaled-integer check with 10^30 scale (including denominator +1) returns 
numerator in [4284821738381690652826265460612, 4284821738381690811981208553992]/10^30,
denominator in [277424143021149133654188353911595, 277424143021149133654188353933486]/10^30,
numerator − (1544/100000)denominator ≥ 1392970135148029205597275878/10^30 > 0.
Hence this particular fixed-T tower certificate gives **n^1.01544** unordered unit pairs along arbitrarily large configurations (up to an absolute constant, or strict smaller exponent without constant). It improves the original Sawin and the same-T Emmerich headline certificate, not the general best reported lower exponent.

### Independent reproducible rational check
```python
from fractions import Fraction as F
from math import prod
T=[3,5,7,11,13,17,19,23,29,31,37,41,43]
P=[2,3,5,7,47,71,79,97,101,107,109,139,151,163,167,179,191,211,223,239,241,251]
K=[46,28,19,16,7,7,6,6,6,6,6,6,5,5,5,5,5,5,5,5,5,5]
def leg(q,p):
    if p==2:return 1 if q%8 in (1,7) else -1
    if q%p==0:return 0
    return 1 if pow(q,(p-1)//2,p)==1 else -1
assert all(any(leg(q,p)==-1 for q in T) or p%4==1 for p in P)
assert all(prod(leg(q,p) for q in T)==-1 for p in P[4:])
assert (len(T)-1)**2//4-(len(T)-1)-2==len(P)
def unitlog(x):
    y=(x-1)/(x+1); v=2*sum(y**(2*j+1)/(2*j+1) for j in range(50))
    return v, v+2*y**101/(101*(1-y*y))
ln2=unitlog(F(2))
def log(x):
    x=F(x); k=0
    while x<1:x*=2;k-=1
    while x>=2:x/=2;k+=1
    a,b=unitlog(x)
    return a+k*ln2[0 if k>=0 else 1], b+k*ln2[1 if k>=0 else 0]
def lo(x):return log(x)[0]
def hi(x):return log(x)[1]
Llo=lo(4*prod(T))/2;Lhi=hi(4*prod(T))/2
pi_lower=F(3141592653589793,10**15) # standard rigorous lower bound for pi
nu=lo(F(63,64))/2+(lo(2*pi_lower)-1)/2-Lhi/4-hi(Lhi)/2
den=hi(8)
for i,(p,k) in enumerate(zip(P,K)):
    e=2 if i<4 else 1
    nu+=lo(k+1)/(4*e);den+=k*hi(p)/(2*e)
# log(product+1)=log(product)+log(1+1/product), product>2^100
assert lo(8)+sum(k*lo(p)/(2*(2 if i<4 else 1)) for i,(p,k) in enumerate(zip(P,K)))>100*ln2[1]
den+=F(1,2**100)
assert nu-F(1544,100000)*den>F(1392,10**6)
```
Use exact rational arithmetic; decimal bounds in the main text were separately obtained by BigInt outward fixed-point rounding of the same atanh series. R=4 and all primes are fixed, sufficient without claiming an optimal search.

## 3. Shape-parameter distinction (prior theorem, new interpretation)
The source's tournament code hard-codes alpha2=1 at n=5, impossible for two vertex-disjoint odd cycles on five sites. The actual [all-order unique odd-cycle-pair classification](https://github.com/eliottcassidy2000/each-problem/commit/bfad2fc0a9f5ccbc16ff7a23d14da9d7b5df17a9) already gives three strong exponential rays for n=t+6>=8:
s=alpha1=2+9j·2^(t−1)−binom(j,2), j=1,2,3.
Then roots of 1+s x+x² have product 1 but are reciprocal **real negative** roots (s>2). The literal norm-one complex root condition would require |root|=1, false here. Define hyperbolic separation 2 arcosh(s/2); it grows 2t log2+2 log(9j/2)+o(1). The ordinary logarithmic growth in n is log2, not a secondary Clausen power of n. The shared Eisenstein angle is an analogy, not a derived equality with Sawin's geometric/class-group exponent. The geometric certificate above, and Emmerich's already published >1.0152, strictly exceed Cl2(pi/3)≈1.0149416. The stronger general equality claim between that Clausen value and the optimal unit-distance exponent cannot hold.
Three archive lenses: [weighted two-scale folded ledger](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md). Compare the [Gaussian/Eisenstein common weighted-grid law](https://github.com/eliottcassidy2000/each-problem/commit/5de7c8e9946f0b286f6344dbeae69b9f7341fbbd) and the peer's all-logarithmic-order extension: the crucial change for a power-law excess is increasing field dimension while retaining ALL actual norm coordinates. Scope: proof improves one explicitly identified tower certificate via elementary ball geometry, not a new world-record exponent or completion of Chan–Pak.
