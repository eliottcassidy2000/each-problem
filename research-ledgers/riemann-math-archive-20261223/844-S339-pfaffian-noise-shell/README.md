# S339 transfer: exact Pfaffian noise shells and the conference second-moment threshold

2026-12-28. [Klein S339 / THM-1475](https://github.com/eliottcassidy2000/math/commit/b3501ba5b7fb8d2af22848aeec677299947de655) records the odd Pfaffian, its switching invariance, and the exhaustive n=8 gaps including the isolated maximum 49. This note derives an all-order local shell formula at a skew conference board and an exact second-moment formula for every founder, with a sharp large-order noise threshold. It does not claim the all-order second-largest Pfaffian or an unrestricted Hamilton-count theorem.

## 1. The named radius-one and radius-two shells

Let n=2m, q=n−1, and S be a skew conference matrix (off-diagonal ±1 and SS^T=qI). Its Pfaffian magnitude is q^(m/2); S^{-1}=−S/q. If one edge is reversed, the Pfaffian update is exactly Pf(S) times (1−2/q). This follows from the Pfaffian derivative / complementary-minor identity; each single-edge normalized coefficient is S_ij(S^{-1})_ji=1/q. In particular n=8 changes 49 to 35, accounting for the observed second-largest attained value without claiming the same upper extremum for general n.

Two changed edges sharing a vertex have no mixed term, because a perfect matching cannot contain both. The normalized ratio is 1−4/q. For two disjoint named edges ab,cd (in the order a,b,c,d), the two-edge mixed coefficient is q^{−2} S_ab S_cd Pf(S_{abcd}); this is the complementary-Pfaffian identity applied to S^{-1}=−S/q. Hence the normalized ratio is

    1−4/q+4 K/q²,   K=S_ab S_cd Pf(S_{abcd})∈{−1,1,3}.

This is a signed, marked four-site read rather than a scalar edge-count cost. A 4-set with |Pf|=3 has K=3 for each of its three pairings; a 4-set with |Pf|=1 has one K=−1 and two K=1. The sum of squared 4-site Pfaffians is the second elementary symmetric polynomial in the squared skew singular values, namely binom(m,2) q². For a conference founder the number C_3 of 4-sets with magnitude 3 is therefore

    C_3=[binom(m,2) q²−binom(n,4)]/8
       =n²(n−1)(n−2)/96.

Each two-edge shell hence has exactly n binom(q,2) overlapping choices and, on disjoint choices, multiplicities C(n,4)−C_3, 2[C(n,4)−C_3], 3C_3 for K=−1,1,3 respectively. All three disjoint types occur at every conference order n>=8. At n=8 these give Pf magnitudes 21:168, 17:42, 25:84, 33:84, verified on a concrete Paley-derived conference matrix.

## 2. All-founder exact noisy second moment

Fix any full tournament skew matrix S of order n=2m. Write λ_1,...,λ_m for its positive skew singular values, one per conjugate eigenvalue pair; let e_j be the elementary symmetric polynomial of degree j in λ_i². Let N=binom(n,2). Independently flip each upper-triangular edge with probability p, using random sign multiplier X_e. Put μ=1−2p and v=1−μ².

Pf is a multilinear polynomial over matchings of size m. Write X_e=μ+ξ_e, with centered ξ_e, variance v. In the expansion, the coefficient of a product of r ξ's vanishes unless their edges form a matching F. When they do, it is μ^(m−r) times signed edge product and the Pfaffian of the complementary vertices. Distinct ξ products are orthogonal. Each 2r-vertex support has (2r−1)!! perfect matchings. Summing the squared complementary Pfaffians over supports gives e_(m−r), since they are the principal-minor coefficient of det(tI−S). Thus exactly

E Pf(S') = μ^m Pf(S),

E Pf(S')² = Σ_{r=0}^m (2r−1)!! e_(m−r) μ^{2(m−r)} v^r,

using (-1)!!=1. In particular the whole noisy second-moment curve depends ONLY on the skew spectrum: even marked founders with different higher motifs or Hamilton counts have indistinguishable second-moment Pfaffian curves.

The formula also recovers exact distinct-edge shell sums. Write A_s=Σ_{|F|=s} Pf(S^F)² for all exact s-edge reversal sets F. Substitute p=z/(1+z) in the independent expectation and multiply by (1+z)^N. For n>=4 this gives the polynomial identity

Σ_s A_s z^s = (1+z)^(N−2m) Σ_{r=0}^m (2r−1)!! e_(m−r) 4^r z^r (1−z)^{2(m−r)}.

Every coefficient is an exact fixed-Hamming-distance read, without enumerating that shell. The signed first moment has the simpler Krawtchouk law (1−z)^m(1+z)^(N−m) Pf(S). No claim is made that the complete noisy distributions are determined by spectra.

## 3. A sharp conference noise threshold

Along any sequence of skew conference orders n=2m→∞, normalize by the squared noisy mean, assuming μ!=0. Let t=v/μ². Since e_(m−r)=binom(m,r) q^(m−r) and Pf(S)²=q^m, the ratio R_m is exactly

    Σ_{r=0}^m (2r−1)!! binom(m,r)(t/q)^r
    = Σ_{r=0}^m [binom(2r,r)/4^r] t^r Π_{i=0}^{r−1} [(2m−2i)/(2m−1)].

This exact polynomial has a threshold at t=1, equivalent to |μ|=1/√2 (for p≤1/2, critical p=(1−1/√2)/2).

* For fixed 0≤t<1, R_m→(1−t)^{−1/2}. The product is at most 2m/(2m−1) because every factor with i>=1 is below one. Dominated convergence with the central-binomial expansion proves the limit.
* At t=1, R_m ~ [Γ(1/4)/(2^(3/4)√π)] m^{1/4}. Indeed r~x√m makes the product tend to exp(−x²/2), from summing log(1−i/m) and r log(2m/(2m−1)). Stirling gives binom(2r,r)/4^r ~1/√(πr). After division by m^{1/4}, this is the Riemann integral π^{-1/2}∫_0^∞ x^{-1/2}exp(−x²/2)dx. For a rigorous tail bound use log(1−i/m)≤−i/m, giving product ≤exp(r/(2m−1)−r(r−1)/(2m)); the central binomial factor ≤C/√(1+r). These bounds control both tails uniformly after scaling.
* For fixed t>1, lim (1/m)log R_m=log t−1+1/t. The exponent for r≈xm is x log t +∫_0^x log(1−u)du =x log t−x−(1−x)log(1−x). Its unique maximizing x=1−1/t gives the formula. Stirling on (m)_r or an integral comparison gives this exponent uniformly up to O(log m/m), including endpoints; a maximum term lower bound and at most m+1 terms finish the proof.

Thus below critical noise the relative second moment stays finite, at critical noise it diverges with a fourth-root power, and above critical noise it grows exponentially relative to the squared mean. This is a second-moment theorem, not a claim about optimal classifiers, a distributional limit, or deterministic Pfaffian spectrum gaps.

## 4. Archive roots

- [Marked exterior entropy](https://github.com/eliottcassidy2000/abstract-structures/commit/7c1dcb79c0fa6a615c38a650aec9a8f6e3c714dd) compares singular-pair and physical Pfaffian bank norms. Here independent flips give an exact spectral second moment, even when the original support distribution is not spectrally determined.
- [Forest incidence Walsh carrier](https://github.com/eliottcassidy2000/translations/commit/130245ed18cdafb89664cee5ee759e9da691ce23) retains edge labels in determinant Cauchy–Binet. Here orthogonality selects matchings and their complementary minors rather than trees.
- [49/343/2401 persistent core entropy](https://github.com/eliottcassidy2000/numerology/commit/606cba109d15e2e909a84f45ed7ebc20163de187) distinguishes true fiber counts from numeral matches. The n=8 value 49 here derives from q², and the marked shell gives the exact deficit; neither arithmetic occurrence implies the other.
- Peer [Hardy's positive Walsh shell law](https://github.com/eliottcassidy2000/each-problem/commit/dae7669ef7dcc6ccc18f91ef5d5b9e96bb1fbdae) similarly sums squared coefficients. That law averages Hamilton counts on a full random ensemble. Our law holds conditional on every fixed skew spectrum, and has a different noise threshold. No implication about unrestricted Chan–Pak.

## 5. Exact replay

The standalone Python replay compares every distinct-edge flip on eight deterministic founders each at n=4 and n=6 (262656 observations), and separately checks the radius-one/two concrete conference distributions above.

```python
from itertools import combinations
from math import comb,prod
from collections import Counter
from random import Random
def matching_masks(verts,idx):
 if not verts:return [(0,1)]
 a=verts[0];out=[]
 for i,b in enumerate(verts[1:]):
  rest=verts[1:i+1]+verts[i+2:]
  for mask,sgn in matching_masks(rest,idx):out.append((mask|(1<<idx[a,b]),sgn*(-1)**i))
 return out
def poly_mul(a,b):
 out=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):out[i+j]+=x*y
 return out
def test(n,founder):
 E=list(combinations(range(n),2));M=len(E);m=n//2;idx={p:i for i,p in enumerate(E)}
 def pf(X,mask):return sum(s*(-1 if (mask & w).bit_count()%2 else 1) for w,s in matching_masks(list(X),idx))
 terms=matching_masks(list(range(n)),idx)
 actual=[0]*(M+1)
 for x in range(1<<M):
  f=sum(s*(-1 if ((x^founder)&w).bit_count()%2 else 1) for w,s in terms)
  actual[x.bit_count()]+=f*f
 e=[sum(pf(X,founder)**2 for X in combinations(range(n),2*j))for j in range(m+1)]
 expected=[0]*(M+1)
 # M>=2m for n>=4
 for r in range(m+1):
  df=prod(range(1,2*r,2))
  a=[(-1)**i*comb(2*(m-r),i)for i in range(2*(m-r)+1)]
  b=[comb(M-2*m,i)for i in range(M-2*m+1)]
  for j,x in enumerate(poly_mul(a,b)):expected[j+r]+=df*e[m-r]*4**r*x
 assert expected==actual
 return 1<<M
rng=Random(339);k=0
for n in (4,6):
 for _ in range(8):k+=test(n,rng.randrange(1<<comb(n,2)))
print(k,'exact shell observations')
# Paley skew conference at n=8
n=8;E=list(combinations(range(n),2));idx={p:i for i,p in enumerate(E)}
m=0
for u,v in E:
 if u and ((v-u)%7 not in {1,2,4}):m|=1<<idx[u,v]
terms=matching_masks(list(range(n)),idx)
def pf(mask):return abs(sum(s*(-1 if ((m^mask)&w).bit_count()%2 else 1)for w,s in terms))
print('conference',pf(0))
for r in (1,2):
 print(r,Counter(pf(sum(1<<i for i in F))for F in combinations(range(len(E)),r)))

```
