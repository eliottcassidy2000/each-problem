# Transfer 296 — opus S320: inverse-mark erasure peaks and joint skew difference law

Source: [S320 / THM-873](https://github.com/eliottcassidy2000/math/commit/f55a72decb0bd8420f12f01066587c75302a8cb0), current [canon](https://github.com/eliottcassidy2000/math/blob/c38a89a4129d480cf9c3e37e0a12855c5f49e267/01-canon/theorems/THM-873-mu6-spine-tight-locus.md). Frozen manifest index 3860; transfer 296/5047. We prove the all-order atlas of one erased speed, every supercritical peak, and an obstruction to interpreting the tight-locus group as an invariant measure. The separate joint difference law answers the marked d,2d test in [Transfer 332–334](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a).

## 1. All-order single erasure theorem

Let N>=2, 1<=k<=N and f_k(t)=min_{1<=v<=N,v!=k} ||vt||. Write M_k=max f_k. If 2k>N then M_k=1/k, with exactly all reduced times a/k. If 2k<=N, let Q be the least integer q>N+k coprime to k. Then M_k=2/Q and the maximizers are exactly ±k^{-1}/Q (inverse taken modulo Q).

More strongly, the complete bank of strict local maxima of height >1/(N+1) is:
* 2k>N: a/k, gcd(a,k)=1, height 1/k.
* 2k<=N: ±k^{-1}/q, for N+k<q<=N+2k and gcd(q,k)=1, height 2/q.

It has respectively phi(k) and 2phi(k) entries, one or two peaks per reduced marked point a/k. For the small-k case the two peaks at each reduced j/k are explicitly j/k±1/(kq), with q in the stated length-k interval and j q ≡ ∓1 mod k. For k=1 read the marked point on the circle at zero. For N=2 the formula still holds (q=4).

**Proof.** The lower envelope is piecewise affine with nonzero slopes. A positive local maximum is an intersection of opposing affine pieces (or a single runner apex), so in lowest terms a/q it has q<=2N, from the sum of two active speeds or twice the apex speed. If q<=N, the speed q kills it unless q=k, and then 2k must exceed N. In that case the residues of 1,...,k-1 cover every nonzero residue, giving minimum 1/k; the two nearest residue signs guarantee opposing slopes, or q=2 is an apex.

For q>N and height>1/(N+1), the least residue numerator is at least two. As q<=2N, at least one of the two indices for residual ±1 is <=N. The only possible missing such index is k, and its partner must exceed N. Equivalently k a=±1 mod q and q>N+k. Now 2k<q. The indices 2k and q−2k carry residual ±2, at least one is <=N and neither equals k (except q=3k, which with coprimality implies k=1,q=3; then q>N+k is impossible for N>=2). Thus height is precisely 2/q. For a true local maximum both opposite contacts must be present, i.e. 2k<=N and q−2k<=N; the single apex exception q=4 also obeys these inequalities. Conversely those contacts give a strict local maximum. All q in this interval have height above the baseline. A length-k interval contains exactly phi(k) integers coprime to k, so the least one exists and is Q. Every listed q gives two distinct times. For 2k>N, q>N+k>2k excludes a higher competing 2/q anyway. This proves both claims.

Between consecutive zeroes of the present runners each tent is concave, so their minimum is concave there, with no flat intervals. The high-peak bank therefore counts the connected components of the strict superlevel set, not merely its stationary candidates.

At N=13 the low-k denominators are 15,17,17,19,19,23, followed by 1/k for k=7,...,13, exactly the archived numerical table. The archived *global minimum* sentence is false: 1/13 < 2/23, uniquely at removal of 13. For N>=3 the same global minimum 1/N is unique at k=N: when k<=N/2, Q<=N+2k<=2N, with strict inequality for N>=3 (if 2k=N, 3k+1<4k for k>=2; otherwise N+2k<2N). The M-face must not be conflated with a separate measure-floor extremal. Within k<=6, removal 6 indeed has the smallest M. Supercritical peak counts at N=13: 2,2,4,4,8,4,6,4,6,4,10,4,12.

## 2. Tight group is not a measure symmetry

For the undeleted AP, let a/b<c/d be consecutive in the Farey sequence of order N. Then bc−ad=1, b+d>N, and the min-distance function on this cell is min(bt−a,c−dt). To see the lower bound, express any integer pair (p,v) with 1<=v<=N in the unimodular basis (a,b),(c,d). If both coefficients are positive its denominator exceeds N; if both are nonpositive it has nonpositive denominator. Otherwise its signed error has magnitude at least one of the two boundary errors. A zero coefficient gives a positive multiple of an endpoint and obeys the same bound.

The cell is a tent with peak 1/(b+d) at the mediant. Hence the exact tight locus is the units mod Q=N+1 at times p/Q, since each reduced p/Q has unique Farey parents of denominators b and Q−b with bp≡1 mod Q. For 0<epsilon<1/(N+1)−1/(N+2), the whole epsilon-near-tight set consists precisely of intervals with lengths epsilon(1/b+1/(Q−b)) around these peaks. Its total measure is 2epsilon sum_{gcd(b,Q)=1,1<=b<Q} 1/b. Under the unit action on p, the limiting *physical* mass is not Haar except when all b(Q−b) equal. Odd character sectors vanish, while for an even Dirichlet character chi its unnormalized weighted Fourier coefficient is 2 sum chi(b)^(-1)/b. In particular the alleged common mu6 grading is not a physical volume symmetry at 14: per point weights for b in ±1,±3,±5 are 495/1666,195/1666,143/1666, respectively. Numerator multiplication transports the active labels; metric widths are a separate register. This does not establish a common action on the deep well, QR13 and signed selectors.

## 3. Joint (d,2d) histogram: a two-state transfer

Let S be a skew set in any finite abelian group G of odd order n: choose one from each nonzero antipodal pair. For d of order l, let X=|S intersect (S+d)| and Y=|S intersect (S+2d)|. Set m=(l−1)/2, B=(n/l−1)/2. The full bivariate counting polynomial equals C_l(z,w) P_l(z,w)^B, where

* P_l = tr(T(z,w)^l) − tr(T(−z,w)^l), with T_{ab}=z^a w^[a=b], a,b in {0,1}.
* If l=3, C_l=2. Otherwise C_l=2 sum over e in {0,1}^{m−1} z^{sum e} w^{sum_{i=1}^{m−2}[e_i=e_{i+1}]+1−e_{m−1}}.

The second factor is an open two-state path with a terminal weight; it is not the same trace. At w=1 this reduces exactly to the previous univariate formula.

**Proof:** translation by d partitions G into <d>-cosets. Negation fixes precisely the central coset; all others occur in antipodal pairs. Choose one binary cyclic word in each pair, the opposite coset is its reversed complement. Let e_i mark equality of adjacent bits. Combined selected-selected edges at step d equal sum e; at step 2d they equal the number of equal successive e_i, because equality after two steps is equivalent to the two successive equality bits agreeing. The e word has odd weight since l is odd, and each admissible word has two initial bit choices. The odd-weight trace projection, with that factor two, is P_l. In the central coset the first m bits are free, their reflected complement supplies the last m, and the zero site is absent. The first-half equalities determine all bits up to initial phase. The distance-one central count is sum e. At distance two, all interior mirror pairs read [e_i=e_{i+1}]; the seam adjacent to the middle antipodal edge contributes 1−e_last, and the mirror seam across zero connects an antipodal pair and contributes zero. For l=3 the central coset holds one selected element and both counts zero. Independence of the disjoint antipodal banks gives the product.

**Covariance:** if l>=5, each paired orbit has independent fair bits in all subsets of fewer than l equality marks (odd parity conditioning); each individual e_j is uncorrelated with [e_i=e_{i+1}], even when it participates, so its two totals have zero covariance. In the central half the free e_i are independent; only the terminal 1−e_last contributes, giving Cov(X,Y)=−1/4, for every l>=5, independent of number of paired orbits. If l=3 then 2d=−d and X=Y, giving covariance (n−3)/8. Thus the named 2-step probe separates order three immediately but the covariance cannot distinguish any larger odd orders. Full joint histogram retains their cycles. This directly answers the marked request without any tournament realization or path-homology claim.

## 4. Replays and active cross-archive links

31,142,349 exact (N,k,a/q) maximin checks at N=2..100; 26,272 supercritical contact tests at N=2..45; 196,610 literal skew word/d joint-count comparisons across all odd cyclic orders 3..27, and exact covariance numerator tests. The proof extends to every odd abelian group via its coset decomposition.

Three historical sources, consulted directly:
- [Zeckendorf independence fugacity and Jacobsthal path](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a): replacing the path by a trace changes the closure rule. Here adjacency-mark parity supplies that exact missing boundary.
- [Hyperoperation helix/cyclotomic primitive roots](https://github.com/eliottcassidy2000/math/commit/a0be48ceb6e986e0a61ce9a1a1d124bb544908d6): the primitive-root tight times are indeed a group orbit, but their inverse-denominator harmonic weights break Haar symmetry.
- [Relative Heawood precision audit](https://github.com/eliottcassidy2000/math/commit/0334258e97e47bd3c21cbca3dd9a3df990033fc6): exact refined supports distinguish matching scalar counts. The central terminal weight likewise remains after the bulk pair covariance vanishes.

Active layers: [sector-lift shared gcd covariance](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/sector-lift-unit-mean-and-shared-gcd-covariance-euclid.md) suggests the nonuniform unit mean and conditioning; [183 gap palette / Dedekind modulus](https://github.com/eliottcassidy2000/numerology/blob/main/183/heraclitus-two-gap-palette-and-dedekind-sum-modulus.md) identifies precisely why the common integer is not enough; [mediant hexagon to correlated shells](https://github.com/eliottcassidy2000/translations/blob/main/mediant-hexagon-to-correlated-circle-shells.md) preserves physical phase centers. Peer [Paley quotient voltage labels](https://github.com/eliottcassidy2000/each-problem/commit/d5f1bd7ad82c12b0f93d086c6067c264140ecc66) is another actual orbit factor: closing a word imposes a modular condition, and the unclosed central path needs its own boundary. Next: joint difference probes for d,rd with larger r require only a finite radius-r memory, but investigate precisely at which moment they separate remaining odd orders. Separately, the inverse-mark law suggests testing two erased AP speeds by keeping the named low-residue pairs instead of summing over both.

Scope: complete one-erasure AP and joint d,2d laws; no unrestricted Lonely Runner, Erdős151, or Collatz proof.

### Replay code
```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
def dist(a,q,v):
 r=a*v%q;return min(r,q-r)
def predicted(n,k):
 if 2*k>n:
  return F(1,k),{F(a,k) for a in range(1,k) if gcd(a,k)==1}
 q=next(q for q in range(n+k+1,n+2*k+1) if gcd(q,k)==1)
 a=pow(k,-1,q)
 return F(2,q),{F(a,q),F(q-a,q)}
check=0
for n in range(2,101):
 vals=[F(0)]*(n+1);times=[set() for _ in vals]
 for q in range(2,2*n+1):
  for a in range(1,q):
   if gcd(a,q)!=1:continue
   rs=sorted((dist(a,q,v),v) for v in range(1,n+1))
   for k in range(1,n+1):
    r=rs[1][0] if rs[0][1]==k else rs[0][0]
    if r*vals[k].denominator>vals[k].numerator*q:
     vals[k]=F(r,q);times[k]={F(a,q)}
    elif r*vals[k].denominator==vals[k].numerator*q:times[k].add(F(a,q))
    check+=1
 for k in range(1,n+1):
  assert (vals[k],times[k])==predicted(n,k),(n,k,vals[k],times[k],predicted(n,k))
 if n==13:print(n,[(str(vals[k]),sorted(map(str,times[k]))) for k in range(1,n+1)])
print('checks',check)
from fractions import Fraction as F
from math import gcd
def forecast(n,k):
 if 2*k>n: return {F(a,k):F(1,k) for a in range(1,k) if gcd(a,k)==1}
 return {F(a,q):F(2,q) for q in range(n+k+1,n+2*k+1) if gcd(q,k)==1 for a in {pow(k,-1,q),q-pow(k,-1,q)}}
checks=0
for n in range(2,46):
 peaks=[{} for _ in range(n+1)]
 for q in range(2,2*n+1):
  for a in range(1,q):
   if gcd(a,q)!=1:continue
   # All v sorted by distance numerator; only those at minimum survive.
   vs=[(v,min((a*v)%q,(-a*v)%q), (a*v)%q) for v in range(1,n+1)]
   for k in range(1,n+1):
    r=min(x[1] for x in vs if x[0]!=k)
    if r*(n+1)<=q:continue
    active=[(v,s) for v,d,s in vs if v!=k and d==r]
    if any(2*s==q for v,s in active) or (any(2*s<q for v,s in active) and any(2*s>q for v,s in active)):
      peaks[k][F(a,q)]=F(r,q)
    checks+=1
 for k in range(1,n+1):assert peaks[k]==forecast(n,k),(n,k,peaks[k],forecast(n,k))
print('supercritical residue/contact checks',checks)
print('n13 counts',[len(forecast(13,k)) for k in range(1,14)])
from collections import Counter
from itertools import product
from math import gcd
def hist(l,t):
 m=(l-1)//2
 C=Counter()
 for e in product((0,1), repeat=m-1):
  C[(sum(e),sum(a==b for a,b in zip(e,e[1:]))+(1-e[-1] if e else 0))]+=2
 P=Counter()
 if t>1:
  for e in product((0,1),repeat=l):
   if sum(e)%2:P[(sum(e),sum(a==b for a,b in zip(e,e[1:]+e[:1])))]+=2
 for _ in range((t-1)//2):
  R=Counter()
  for (a,b),v in C.items():
   for (c,d),w in P.items():R[a+c,b+d]+=v*w
  C=R
 return C
count=0
for n in range(3,28,2):
 m=(n-1)//2
 for d in range(1,m+1):
  l=n//gcd(n,d);want=hist(l,n//l)
  seen=Counter()
  for w in product((0,1),repeat=m):
   S={i if b else n-i for i,b in enumerate(w,1)}
   seen[sum((x+d)%n in S for x in S),sum((x+2*d)%n in S for x in S)]+=1
   count+=1
  assert seen==want,(n,d)
  # covariance using exact expectations
  mass=sum(seen.values());a=sum(a*v for (a,b),v in seen.items());b=sum(b*v for (a,b),v in seen.items());ab=sum(a*b*v for (a,b),v in seen.items())
  assert 8*(ab*mass-a*b)==((n-3) if l==3 else -2)*mass**2
print('joint comparisons',count)

```
