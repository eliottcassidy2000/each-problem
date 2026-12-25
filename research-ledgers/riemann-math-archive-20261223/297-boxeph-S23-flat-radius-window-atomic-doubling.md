# Transfer 297 — Boxeph S23: complete radius-window flat sets, exceptional point spectrum, and exact doubling defect

Source [S23 close-out](https://github.com/eliottcassidy2000/math/commit/66a0e1ba1573b50048e3dcfff2a44e247258eafa); [current THM-882 including the subsequent doubling addendum](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/01-canon/theorems/THM-882-flat-equals-twice-good-law.md), [HYP-7013](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/05-knowledge/hypotheses/HYP-7013-doubling-map-realizes-flat-2x-law.md). Frozen index 3861. The archived measure identity is sound. Its literal *set* equality loses a second family of isolated points. We price all points and extend the continuum law to a full radius window.

## Definitions and exact all-radius theorem

For N>=4, set K0=2/(N+1), K1=2/N, K in [K0,K1],
E(t)=sum_{v=1}^{N−1}(N−v)(K−||vt||)_+,
F={t:E(t)=NK−1}, G={t:||vt||>=K/2 for every 1<=v<N}. Work modulo 1.
Use Farey_{N−1} cells (a/i,b/j), with i+j>=N and bi−aj=1. Reflect to i<j; include their mirror images.

**Complete flat-set formula:**
1. Every two-gap cell (i+j=N) contributes precisely the closed interval
   [a/i+K/(2i), a/i+(1−iK)/(i(j−i))].
   At K=K1 this contracts to one point.
2. An interior point of a three-gap cell is flat exactly at alpha+beta=K, alpha=it−a,beta=b−jt, and either
   (a) K=K0 and i+j=N+1, or
   (b) N=2m is even and i=m (m<j<N).
   Its location is a/i+(1−iK)/(i(j−i)), provided it is in the open cell. At K=K1 the even exceptional points move onto the Farey boundary.
3. On the Farey boundaries, the only flat times are primitive p/q with q=1/K an integer and N/2<=q<N. They happen at K=K0 for N odd, q=(N+1)/2; or K=K1 for N even, q=N/2.

For K0<K<K1, F has phi(N) interval pieces, and only in even N it also has 2phi(N/2) isolated points. At K=K0 define I_Q = {p/Q:gcd(p,Q)=1, p != ±1 mod Q}, Q=N+1. For odd N, q=Q/2>=3, F consists of the phi(N) intervals plus disjoint isolated families I_Q and I_q. Thus it has phi(Q)+phi(q)−4 isolated points. For even N=2m, F consists of phi(N) intervals plus I_Q and the 2phi(m) points of type (b), with precisely two common points (j=m+1 and mirror); total phi(Q)+2phi(m)−4 isolated points. At K1 all pieces are singletons: primitive N-ths, plus primitive m-ths for even N.

**Proof.** List the N cyclic gaps with multiplicity (including zero gaps at coincident points). The energy counts unordered pairs and bounds their N cyclic-neighbor contributions below by sum(K−gap)=NK−1. Equality forces every gap<=K; then its directed distance is its circle distance because K<=1/2. All non-neighbor pairs contribute zero exactly when every adjacent sum of two gaps>=K. This works for named duplicate points as well; N>=4 ensures two-step neighbors are not adjacent. On a Farey cell the right-neighbor rule in the orbit 0,t,...,(N−1)t is m→m+i if m<=N−1−i, m→m−j if m>=j, otherwise m→m+i−j. The respective gaps are alpha,beta,gamma=alpha+beta; multiplicities N−i,N−j,i+j−N. This is the standard Farey successor calculation from THM-882. In particular alpha-beta occurs via m=max(0,j−i), whereas alpha-alpha occurs iff 2i<=N−1, and beta-beta iff 2j<=N−1.

Two-gap i+j=N with i<j always has alpha-alpha and never beta-beta. On j alpha+i beta=1 the conditions become alpha>=K/2, alpha<=(1−iK)/(j−i), alpha>= (1−iK)/j, alpha<=K. The last two conditions are redundant since K>=2/(N+1), i>=1 and j> N/2. The first formula follows.

With three gaps, the gamma cap and alpha-beta constraint force alpha+beta=K. For alpha,beta>0 and i<j this entails i<1/K<j. If 2i<=N−1 then alpha-alpha exists, forcing alpha>=K/2, or K(i+j)<=2. Since i+j>=N+1 and K>=K0, this is exactly (a). Otherwise i=N/2 for even N, because i<1/K<= (N+1)/2. Neither repeated alpha nor repeated beta exists, and any contact involving gamma automatically clears K. This is precisely (b). For given m<j<2m, coprimality gcd(m,j)=1 is equivalent to gcd(m,j−m)=1, yielding phi(m) choices and their reflections. Each such ordered denominator pair determines a unique Farey cell. At K0 the j=m+1 cell also has sum N+1, yielding the two overlaps.

If t=p/q is a Farey breakpoint then q<N: the orbit contains zero gaps. Any cluster with >=3 points gives two adjacent zero gaps, impossible. Hence q>=N/2, and at least one zero-gap has a neighboring nonzero gap 1/q; flatness requires both 1/q>=K (two-gap sum) and <=K (single gap). This gives exactly (3); conversely every such rational has at most doubles, so the conditions hold. For odd N at q=Q/2, only p=±1 are endpoints of two-gap intervals: a two-gap neighbor must have denominator q−1, and determinant one then forces p=±1. For q=Q, all primitive times other than ±1 have both Farey parents at most N−1, whose denominators sum Q; the ±1 parents have denominator N and the times lie in the extreme intervals. This proves the atom census.

## Radius-constant measure ratio (including even orders)

For K<K1, the width of each F-piece is (2−NK)/(2i(j−i)); the corresponding G-piece is (2−NK)/(2ij). The latter is from the lower-envelope Farey tent min(alpha,beta). At K0 the additional G atoms are exactly I_Q, and above K0 no three-gap cell reaches K/2. Thus the ratio of measures is *independent of K across the whole window*:
R_N = [sum_{i<N/2,gcd(i,N)=1} 1/(i(N−2i))] / [sum_{i<N/2,gcd(i,N)=1} 1/(i(N−i))].
For odd N the harmonic bijection in THM-882 gives R_N=2. For even N=2m use H^*(r)=sum_{1<=u<r,gcd(u,r)=1}1/u. Multiplying numerator and denominator by N makes the denominator H^*(N), and the numerator sum(1/i+1/(m−i)) over i<m odd coprime to m. If m even, i↦m−i preserves this index set, so numerator=2 sum_{i<m,gcd(i,N)=1}1/i. It is strictly below 2H^*(N) and strictly above H^*(N) by pairing i with N−i. If m odd, odd units below m and their reflected even units exhaust the units mod m, so numerator=H^*(m). It exceeds H^*(2m) since the even units below m become the larger odd units m+i; it is less than 2H^*(2m) since even units contribute 1/2 of the proper partial harmonic sum of unit indices below m/2, at most half H^*(m), and the upper odd units add strictly positive mass. Thus 1<R_N<2 every even N>=4.

## Literal doubling correction and two torsion registers

For odd N and K0<K<=K1, F=2G (mod 1) literally. At K=K0 the correct set equation is instead
F = (2G mod 1) UNION I_{N+1},
a disjoint union. The extra I_{N+1} has zero Lebesgue mass. Indeed if i even, doubling the G-piece in cell (a/i,b/j) maps onto the F-piece with ordered left denominator i/2 and right denominator N−i/2. In that chart the left numerator is fixed by the determinant congruence, the left endpoint is 2a/i+K/i and width is twice the G-width. If j even, reflect. This realizes the unit permutation i↦i*2^(-1) mod N and handles all interval pieces, also when they contract. At K0, doubling the primitive Q-ths reaches *all* primitive q-ths, where q=Q/2. The extreme F endpoints are included, and the remaining I_q are the images of G's isolated points. But no point in doubled G reaches I_Q: the positive pieces lie in two-gap cells and the isolated G points double to denominator q. This is the point-set error in the canon's addendum, not an error in its measure theorem.

At N=13 the archive's four primitive 14ths (3,5,9,11)/14 are themselves flat, and their images (2,3,4,5)/7 are also flat. All eight are isolated; twelve positive intervals remain. F is therefore not literally 2G. At N≡3 mod4 the doubling map at K0 has another pointwise defect: q is even, so the primitive Q-ths occur in exactly phi(q) half-separated pairs, both preimages in G. These are the only double fibers for N>=5: interval pieces map to distinct cell interiors, and a primitive q-th can only meet one of those images at the two extreme q endpoints. For q odd there is no such pairing. This explicitly distinguishes injectivity a.e. from injectivity on closed witnesses.

The body-weighted Ramanujan principle (THM-884) here yields a clean exact two-register Fourier law. For odd N and our whole window, Fourier coefficients of the *Lebesgue* indicator obey
   Fhat(h)=2 Ghat(2h)
because the map has Jacobian two and is injective a.e. Also G intersect (G+1/2) has zero mass, so Parseval gives sum_{h even}|Ghat(h)|²=sum_{h odd}|Ghat(h)|²=|G|/2. No frequency detects the added isolated points in Lebesgue integration.
In contrast the counting measure of the isolated flat points at K0, odd N>=5, has coefficient
   c_Q(h)−2 cos(2pi h/Q) + c_q(h)−2 cos(2pi h/q),
where c_d is the Ramanujan sum over reduced residues. The isolated good-point spectrum is just the first two terms. This is why the pointwise torsion layer cannot be inferred from the continuum Fourier doubling. At K>K0 there are no isolated points until all interval pieces contract at K1; atom count and physical width are distinct observation channels. No universal clamp on arbitrary bodies' discrepancy follows.

## Cross-archive lanes and replay

[Prior transfer 296](https://github.com/eliottcassidy2000/each-problem/commit/d5a12581ad5e17864f449f29fd4e76b41884eef3) established the undeleted Farey tent formula and named inverse-residue peaks. This proof uses the same actual Farey labels instead of aggregating over a measure. Three separately consulted archive roots:
* [Vitali atom and Cayley–Dickson tower](https://github.com/eliottcassidy2000/math/commit/c1a39f05c414c945ef768e02c4f1a0f6ac0f0233): the proposed invariant filtration needs a real null-set distinction, here exhibited by the two torsion registers. Not a proof of an algebra isomorphism.
* [Three observer categories](https://github.com/eliottcassidy2000/math/commit/e1f0fa77720e8a3769b85a92df4ed01ababcd54b): circle gap energy is a metric read while an isolated witness is a stronger named observer. Equality in the former does not recover the latter.
* [Interlocking three recursions and apex](https://github.com/eliottcassidy2000/math/commit/de5cd9b675422adad039882ad451c4b602dcefa0): the exceptional three-gap family occurs at the precise even half-index i=N/2, not a heuristic bound.

Active layers: [Farey contact / midpoint defect](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/farey-contacts-moving-frame-midpoint-defect-euclid.md) tracks positive-count zero-mass contacts; [13's conjugate and Sylow seam](https://github.com/eliottcassidy2000/numerology/blob/main/13/odd-sylow-first-board-and-conjugate-unit-walk.md) cautions that a common numeral is not implication; [marked clock and multiplicative tiling](https://github.com/eliottcassidy2000/translations/blob/main/farey-to-marked-clock-and-multiplicative-tiling.md) keeps the denominator and named shift jointly. Peer [integral Cayley orbit criterion](https://github.com/eliottcassidy2000/each-problem/commit/85ac55b05e63ce8180cf2886b02b41dc05116b12) has a genuine separate dyadic lattice gate; similarly our measure-doubling map loses even-conductor pointwise invertibility, despite the odd-N bulk transport. Peer [Tribonacci mod-seven norm test](https://github.com/eliottcassidy2000/each-problem/commit/3c24fa213b856bfe3680e6e71452f9a6962c1083) also distinguishes scalar residue tests from finer marks, not a claimed equivalence.

Replay: literal E(t) tent-breakpoint enumeration at 3 radii for N=4..32, 1,655 component records. 985 exact radius charts and image/mass tests at N=5..201 (five radii). Next: can the distinction between atomic and Lebesgue residues yield a useful bounded-denominator *pointwise* repair certificate for the compact-core sweep? No unrestricted LRC, absolute shtuka or Collatz proof.

## Exact replay code
```python
from fractions import Fraction as F
from math import gcd
def merge(xs):
 out=[]
 for a,b in sorted(xs):
  if out and a<=out[-1][1]:out[-1]=(out[-1][0],max(b,out[-1][1]))
  else:out.append((a,b))
 return out
def actual(N,K):
 # Breaks of all pair tents. Determine exact constant/isolated floor pieces.
 cuts={F(0),F(1)}
 for v in range(1,N):
  for j in range(v+1):
   for x in (F(j),F(j)-K,F(j)+K,F(j)+F(1,2)):
    if 0<=x<=v:cuts.add(x/v)
 cuts=sorted(cuts)
 def E(t):
  total=F(0)
  for v in range(1,N):
   x=v*t%1
   total+=(N-v)*max(F(0),K-min(x,1-x))
  return total
 floor=N*K-1
 ok=[E(t)==floor for t in cuts]
 return merge([(t,t) for k,t in enumerate(cuts) if ok[k]]+[(a,b) for k,(a,b) in enumerate(zip(cuts,cuts[1:])) if ok[k] and ok[k+1]])
def predicted(N,K):
 cells=sorted({F(a,b) for b in range(1,N) for a in range(b+1) if gcd(a,b)==1})
 out=[]
 for a,b in zip(cells,cells[1:]):
  i,j=a.denominator,b.denominator
  if i>j:continue # reflect
  if i+j==N:
   lo=a+K/(2*i);hi=a+(1-i*K)/(i*(j-i))
   if lo<=hi:out.extend([(lo,hi),(1-hi,1-lo)])
  elif (i+j==N+1 and K==F(2,N+1)) or (N%2==0 and i==N//2):
   x=a+(1-i*K)/(i*(j-i))
   if a<=x<=b:out.extend([(x,x),(1-x,1-x)])
 if N%2==1 and K==F(2,N+1):
  q=(N+1)//2
  out.extend((F(a,q),F(a,q)) for a in range(1,q) if gcd(a,q)==1)
 if N%2==0 and K==F(2,N):
  q=N//2;out.extend((F(a,q),F(a,q)) for a in range(1,q) if gcd(a,q)==1)
 return merge(out)
count=0
for N in range(4,33):
 for K in (F(2,N+1),(F(2,N+1)+F(2,N))/2,F(2,N)):
  a,p=actual(N,K),predicted(N,K)
  assert a==p,(N,K,a,p)
  count+=len(a)
 if N in (5,6,7,12,13,14):
  a=predicted(N,F(2,N+1));print(N,'intervals',sum(x<y for x,y in a),'isolated',[str(x) for x,y in a if x==y])
print('component records',count)
def good(N,K):
 C=sorted({F(a,b) for b in range(1,N) for a in range(b+1) if gcd(a,b)==1})
 return merge([(a+K/(2*a.denominator),b-K/(2*b.denominator)) for a,b in zip(C,C[1:]) if a+K/(2*a.denominator)<=b-K/(2*b.denominator)])
def double(G):
 L=[]
 for a,b in G:
  a,b=2*a,2*b
  if a<1<b:L.extend([(a,F(1)),(F(0),b-1)])
  elif a>=1:L.append((a-1,b-1))
  else:L.append((a,b))
 return merge(L)
def mass(X):return sum(b-a for a,b in X)
tests=0
for N in range(5,202):
 for j in range(5):
  K=F(2,N+1)+(F(2,N)-F(2,N+1))*F(j,4)
  A=predicted(N,K);G=good(N,K);D=double(G)
  if N%2:
   I=[(F(p,N+1),F(p,N+1)) for p in range(2,N) if gcd(p,N+1)==1] if j==0 else []
   assert A==merge(D+I),(N,K)
   assert mass(A)==2*mass(G)
  elif j<4:
   assert mass(G)<mass(A)<2*mass(G),(N,K)
  tests+=1
print('exact radius charts and double-image tests',tests)

```
