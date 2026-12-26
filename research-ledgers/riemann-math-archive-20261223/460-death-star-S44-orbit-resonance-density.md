# Transfer 460 · death-star S44: beyond mirror pairs, exact orbit resonance and conditional density

Archive index 4024. Read [THM-953](https://github.com/eliottcassidy2000/math/commit/13592888ea555bb3a4977bc474a731bc200ecf65), including the Lean reflection theorem and source's 120k planted-ladder battery. It correctly refutes all-coprime => no deep points. The observed 2/26265 has no uniform deterministic density consequence. Here we separate three distinct statements: exact group-orbit divisibility, the random-row model's probability, and a deterministic positive-density obstruction in the adaptive q-window. No new Lean kernel check claimed.

## Reflection is the first orbit, not the last

Let the signed multiset of speeds modulo q be invariant under a subgroup A of (Z/q)^*, containing -1. At each reduced denominator d|q, restriction of coverage to primitive phases p/d is invariant under the image A_d in (Z/d)^*. Multiplication on primitive numerators is free, so every depth bin, every named full-bad set stable under A, the live count, and the B5 weighted sum on this denominator are multiples of |A_d|. This works with nonunit speeds too, since it is an invariance of the actual speeds after reduction, not a unit assumption on each speed. The total q-grid is the sum over d>1. In the mirror-only case every d>2 has |A_d|=2; for even q the single fixed point p=q/2 has coverage equal to e=#even speeds. Hence H_k (count depth>=k) has parity 1[e>=k], live count parity 1[e=0], S_k parity binom(e,k), and B5 parity F(e). At odd q all those counts are even. In particular the 792 criterion cannot win at an odd q<=1585 if even a single mirror pair is deep.

A concrete way to realize stronger symmetry is a prime q==1 mod26, 13 speeds representing one coset of the unique order-13 subgroup of signed units. In ordinary units this carrier is the order-26 subgroup A. All primitive phase cosets have 26 members with exactly equal coverage; if h=floor((q-1)/14), each positive tooth s=1..h contributes one to the bin with label s^26 mod q. This label is exact because its kernel is A. Across all (q-1)/26 bins, the count of small tooth representatives in each bin is literally the depth. Zero-load bins count live phases, and the full histogram is multiplied by 26. There is no need to scan q times 13 physical phases.

These are not just residue sketches: choose r of order13 and positive v0=q+1; choose v1>=3v0 congruent r mod q, with gcd(v0,v1)=1, then choose subsequent least v_j>=3v_(j-1) congruent r^j mod q. For the examples below the replay finds the first coprime v1 and checks ratio<=13. There is also a uniform construction in the tighter ratio window: take d in [1,q] congruent r-3 mod q, v0=q*d+1, v1=3v0+d; gcd(v0,v1)=gcd(v0,d)=1. Every later least lift has ratio<4 since v0>q. Thus every such prime subgroup chart has a primitive physical ladder realization with all speeds coprime to q, q<=14min v, and ratios in [3,4]. The example replay uses the smaller starts where available.

Example exact prime charts (q, zero bins and deep bins, live/deep/B5):
- 53: histogram {1:1,2:1}, 0/0/0.
- 157: {0:1,1:1,2:2,3:2}, 26/0/26.
- 521: {0:1,1:8,2:7,3:3,6:1}, 26/26/0.
- 2731: {0:31,1:22,2:20,3:13,4:12,5:2,7:4,8:1}, 806/130/-364.
- 8191: {0:92,1:71,2:61,3:28,4:35,5:15,6:2,7:9,8:1,10:1}, 2392/338/-2886.

The last is the actual Mersenne prime 8191, with r=2 of order13. These two negative B5 charts have live phases, so are failures of the Bonferroni certificate, not failures of loneliness. Full trial-prime scan q<=200000, q==1 mod26, of 1498 subgroup charts finds 1453 with depth>=6, 1491 with positive B5, exactly two negatives 2731 and8191 (five zeros), and first deep at521. This is a deliberately structured family, not an estimate for a random ladder. It shows why the exact symmetry can coexist with common bad points instead of removing them.

## A proper random-model interpretation of the reported rate

For prime q, let G=(Z/q)^*/{+/-1}, M=(q-1)/2, h=floor((q-1)/14), B={1,...,h} folded into G. Choose k unit speed classes independently uniformly from G. Let X count signed phase classes simultaneously bad for all k. Then
    E X = M*(h/M)^k,
    E X^2 = M*sum_(a in G)(c_a/M)^k, c_a=|B intersect aB|.
Indeed each p imposes the same single-row membership probability; two phases p,p*a impose overlap probability c_a/M for each independently sampled row. This is exact, not a Dirichlet approximation. It supplies
    (E X)^2/E X^2 <= Pr(X>0) <= min(1,E X).
For sampling k distinct speed classes replace each power x^k/M^k by (x)_k/(M)_k, with impossible selections zero. The primal physical phase count is 2X, so the expected number of mirror pairs is half the expected number of literal bad phases.

At k=7,q521: probability of any simultaneous bad mirror pair lies in [0.000302781,0.000307307] in the iid model; q8191 gives [0.004862878,0.004972418]. The smallness is a theorem about the specified random-unit model, not an independence theorem for planted growth ratios. Exact c_a histogram can be collected by only the h^2 signed ratios of small teeth; this also retains the named high-correlation multipliers for a physical phase test. This explains the role of the pair-overlap register in estimating rare deep events without equating independent sample statistics to deterministic supply.

## Coprime deep points on a positive fraction of a relative q-window

The [fixed-bank counterexample](https://github.com/eliottcassidy2000/each-problem/commit/582023ad951031f08a39dd2a817a906221632a04) defeats an arbitrary prescribed absolute grid bank. Here the obstruction is on the very scale of the bottom speed, not a fixed small bank. For an even integer K let
    v_j=3^j K-1, j=0,...,12.
The family is primitive (gcd(K-1,3K-1)=1), and every adjacent ratio lies in (3,4] for K>=4. At q=K+s, p=1, the least residue magnitude is 3^j s+1 provided
    0<=s < (K-14)/(14*3^12-1).
For every prime q in this interval, all thirteen fail *and* all are units: each residual magnitude is positive and <q/14, hence nonzero. Also q<=14min v for large K. Reflection gives the second full-depth p. For seven consecutive speeds use 3^6 instead of 3^12 in the width formula (and if retaining 13 speeds, discard the O(1) primes in the interval dividing one of the remaining six speeds).

By the classical prime number theorem, as K tends to infinity through even integers the fraction counted among prime q in [K,2K] tends to at least 1/(14*3^12-1)>0. For seven speeds the lower asymptotic fraction is 1/(14*3^6-1)>0. This rules out any *uniformly vanishing fraction* of deep-carrying prime moduli in the adaptive window over all such physical ladders. It does not refute an existence statement for some other q, nor the original sampled frequency. Notice that these families possess exact higher relations (e.g. v_(j+2)-4v_(j+1)+3v_j=0); any stronger trap excluding those relations must be stated explicitly. The source's all-unit and [3,13] window alone are not enough.

## Three lenses and status

- [Signed orbit defect](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/signed-edge-orbit-defect/archive-notes.md) / [Frobenius projective dictionary](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_tournament_dictionary_projective_frobenius_defect_20261211.md): quotient only by actual symmetry. Here lift-free signed unit orbits determine exact multiplicity rather than assuming a random phase law.
- [Two-sevens Fourier parity extension](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md), reached through numerology/7, separates a literal sign symmetry from an averaged spectrum. The 26-fold resonance strengthens the same mirror move with a genuine subgroup.
- [Mixed optimal proper-coset register obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md): the small projection alone does not certify gluing. The signed quotient here is exact only for stable carriers; the random product and deterministic coupled ladders behave differently.
- Peer [complete pointed-subset orbit DP](https://github.com/eliottcassidy2000/math/commit/6bbbfd0e9b276b5ad3a78f5d25cc86c31faa608f) likewise exploits literal free orbits before reducing a count; we retain reduced denominators for the same reason. Can a modulus choice avoid the synchronized subgroup and near-K charts with a provable physical supply density?

## Replay

Exact subgroup histogram and coprime integer ladder checks at the five named examples, and exhaustive trial-prime charts through 200000. The random-model formula is independent of this structured census.

```python
from collections import Counter
from math import isqrt,comb,gcd
def isprime(q):return q>1 and all(q%d for d in range(2,isqrt(q)+1))
def hist(q):
 B=Counter(pow(s,26,q)for s in range(1,(q-1)//14+1))
 H=Counter(B.values());H[0]=(q-1)//26-len(B);return H
def vals(H):
 L=26*H[0];D=26*sum(v for c,v in H.items()if c>=6);deb=26*sum(comb(c-1,5)*v for c,v in H.items()if c>=6)
 return L,D,L-deb
def build(q):
 r=next(i for i in range(2,q)if pow(i,13,q)==1)
 V=[q+1]
 v=3*V[0]+(r-3*V[0])%q
 while gcd(v,V[0])!=1:v+=q
 V.append(v)
 for j in range(2,13):
  v=3*V[-1];V.append(v+(pow(r,j,q)-v)%q)
 return r,V
for q in [53,157,521,2731,8191]:
 r,V=build(q);assert gcd(V[0],V[1])==1 and all(3*a<=b<=13*a for a,b in zip(V,V[1:]))
 cnt=Counter(sum(14*min(v*p%q,-v*p%q)<q for v in V)for p in range(1,q))
 H=hist(q);assert cnt==Counter({k:26*v for k,v in H.items()if v})
 print(q,r,V[:3],max(V),dict(sorted(H.items())),vals(H))
N=0;bad=[];firstdeep=None;deepcases=0;positive=0
for q in range(27,200001,26):
 if not isprime(q):continue
 N+=1;H=hist(q);L,D,B=vals(H)
 if D:deepcases+=1
 if B>0:positive+=1
 if D and firstdeep is None:firstdeep=q
 if B<0:bad.append(q)
print(N,'prime charts',deepcases,'deep',positive,'positive',bad,'firstdeep',firstdeep,flush=True)
from fractions import Fraction as F
for q in [53,157,521,1009,2731,8191]:
 n=(q-1)//2;h=(q-1)//14
 norm=lambda a:min(a%q,-a%q)
 cnt=Counter(norm(i*pow(j,-1,q))for i in range(1,h+1)for j in range(1,h+1))
 E=n*F(h,n)**7;E2=n*sum(F(c,n)**7 for c in cnt.values())
 print(q, float(E*E/E2),float(E))
```
