# Transfer 467 — sharp triple-ray lock at every canonical size, all-depth divisor clock

Frozen index 4031, death-star S51. [THM-972 actual Lean proof and recon](https://github.com/eliottcassidy2000/math/commit/f2bcba104d04c08488d71e70e1ea7b975a07f744) proves coefficient-weight≤14 relation lock and exact counts for mediant triples. The non-sum triple lattice and further moments are the named next step. This transfer proves the full triple-ray phenomenon for arbitrary distinct speeds bounded by the inverse tolerance, without needing a short-relation rank census. It leads to an all-n, all-q cumulative depth formula. No new Lean kernel run.

## 1. Three failures already force one reduced ray

**Theorem.** Let 0<δ<1/2 and distinct positive integer speeds V_i≤1/δ. If at least three runners fail at t, meaning |V_i t−w_i|<δ, their witness fractions w_i/V_i are all the same.

Proof, beginning with three distinct runners. If their witness fractions have three distinct values, sort these values from left to right and name the corresponding speeds a,b,c (not necessarily in speed order). The distances between consecutive rational fractions are at least 1/(ab), 1/(bc), because the cross differences are nonzero integers. Thus the distance of the extreme fractions is at least (1/a+1/c)/b≥δ(1/a+1/c). This contradicts their joint strict failure at t, which bounds the same distance by a strict smaller quantity.

If exactly two values occur, one value has two distinct runner speeds and reduced denominator s. Both speeds are multiples of s; their larger speed M is ≥2s. The other witness fraction has speed c. Its distance from the shared value is ≥1/(s c); the common t, however, gives distance <δ(1/M+1/c). Hence 1<δ s(1+c/M)≤δ(s+c/2)≤δ(max speed)≤1, contradiction. If all three values agree we are done. Every further failing runner lies in a triple with two existing failing runners, so its fraction must be the same. The proof works over arbitrary real t, and at exact threshold max speed=1/δ thanks to strict bounds. It is a rational spacing argument, not the assertion that pairs automatically lock.

The cutoff is sharp uniformly: at δ=1/m, integer m≥3, the three distinct speeds (1,m,m+1) at t=1/(m+1) are all bad with witnesses (0,1,1), hence have three distinct fractions. More generally choose coprime a,b with a+b=m+1 and a≠b, and the phase with a p≡1 mod a+b. The new top speed's zero error enables the two opposing ±1 residue marks. This explains the first top-extension failures.

**All-subset corollary:** for any subset T of at least three distinct speeds satisfying the bound, let g=gcd(T), M=max(T), B=M/g. By Bezout the common witness value is an integer multiple of 1/g. Simultaneous failure is exactly ||g t||<δ/B. In particular at δ=1/m and any q with d=gcd(g,q),Q=q/d, the count of nonzero multipliers is
`d(2 floor((Q−1)/(mB))+1)−1`.
This resolves every one of the 286 canonical triples (including non-sum triples) and indeed every larger subset, with no individual relation basis required. Independent short-relation rank check: all 286 triples of [1..13] have rank 2 in the norm≤14 relation bank, but the theorem does not rely on that finite fact.

## 2. Every deep mask in the canonical family is a prefix of a divisor rail

For V={1,...,n}, m=n+1, let C(t) be failure depth. Whenever C(t)≥3, let r/s be the common reduced witness fraction. Every failing speed is a multiple of s. Write t=r/s+e in a suitable real lift. A multiple v of s is bad precisely when v|e|<1/m (at least in the presence of the three existing failures, since any new failure must have the same ray). All smaller positive multiples of s accordingly fail, and no extraneous ray can appear. Thus the entire bad mask is exactly
`{s,2s,...,ks}` for some k≥3 with ks≤n.
In particular
`{C≥k}=disjoint union over s≤floor(n/k), r mod s with gcd(r,s)=1 of ||t−r/s||<1/(m k s)`, for k≥3.
For s=1 take center 0. Disjointness follows because each interval witnesses at least k runners and common-center uniqueness holds. Endpoint strictness is retained. These are not arbitrary stride-one/two blocks from the earlier AP mask theorem: the canonical family itself has fixed zero intercept in its speed labels, forcing the divisor prefix. The continuous cumulative measure is therefore
`μ(C≥k)=2/(m k) Σ_{s≤n/k} φ(s)/s.`
For n=13 it gives μ3=8/63, μ4=13/168, μ5=3/70, μ6=1/28, μ7=1/49, and μ_k=1/(7k) for k≥8, matching the earlier exact depth clock. It does not extend to depth two, where pair branches can be nonzero.

## 3. Exact all-modulus cumulative formula with Ramanujan-type divisor fibers

Fix s≤n/k and q; write d=gcd(s,q), S=s/d,Q=q/d, and H=floor((Q−1)/(m k)). The cross residual s p−r q is d h, and the strict interval condition is |h|≤H. For a fixed signed h, solve S p−Q r=h. Modulo Q there is one p_0 since gcd(S,Q)=1. The d lifts p=p_0+jQ (j=0,...,d−1) yield r=r_0+jS. If gcd(h,S)>1 then none has gcd(r,s)=1. Otherwise primes of d dividing S automatically admit every j; each prime ℓ|d not dividing S removes exactly a fraction 1/ℓ of the j's. Thus the number of lifts is
`L(s,q)=d ∏_{ℓ prime,ℓ|d,ℓ∤S}(1−1/ℓ)`.
The same argument handles h=0 (eligible iff S=1), including s=1. Residue representatives of r can wrap through zero; the interval condition uses a real lift, and each eligible ray interval contains at most one such lift of a phase. Distinct ray intervals do not overlap.

Consequently the exact all-modulus cumulative count, excluding p=0, is
```
H_k(q)= −1 + Σ_{s≤n/k} L(s,q) [1_{S=1}+2 Σ_{h=1}^H 1_{gcd(h,S)=1}]
```
for all k≥3. The inner coprime count equals Σ_{e|S} μ(e) floor(H/e) by elementary inclusion-exclusion. This requires only a denominator/divisor bank, not a phase scan. For a unit q relative to the denominator bank, all lift factors are 1 and the exact rays contribute only the origin (removed). Composite q is essential: exact aligned rails contribute *additional* p whenever s|q. The formula recovers every factorial moment of order ≥3 by tail summation
`S_j = Σ_{k=j}^n binom(k−1,j−1) H_k`.
Together with the exact pair law of THM-964/Transfer 464, this is an analytic continuation of the entire canonical moment ledger at every q and every n.

## 4. Complete sign classification for canonical B5 at n=13

At depth zero the n+1 circle marks 0,t,...,nt have pairwise distance ≥1/(n+1); all n+1 cyclic gaps must equal 1/(n+1). Thus every live phase is exactly r/(n+1) with gcd(r,n+1)=1; conversely those phases work. In n=13, liveCount(q)=6 if 14|q and 0 otherwise. This proves the source's assertion about resonant moduli exactly.

By the weighted census identity, B5=liveCount−Σ_{k=6}^{13} binom(k−2,4)H_k. Here H6 has denominator rails s=1,2 and H7..H13 only s=1. For odd q≤83 no nonzero h fits the strict cutoff and no extra aligned s=2 point exists; H6=0. For odd q≥85, the s=1 ray already has nonzero grid points in its radius. Every even q has at least the aligned s=2 point (t=1/2, the six even speeds). Thus for moduli not divisible by 14 the only zero cases are odd q≤83, all other such q give negative B5. For q=14m, the counts H_k are monotone in m (d and S fixed for all relevant s; Q increases). The exact debt at q=14,28,42,56,70,84 is 1; at q=98 it is 3; at q=112 it is 13, thereafter nondecreasing. Hence for q≥2:
- B5>0 precisely at {14,28,42,56,70,84,98}, values 5,5,5,5,5,5,3.
- B5=0 precisely at odd q∈[3,83].
- B5<0 at all other q.
This is a scoped exact classification of the Bonferroni instrument (not a failure of canonical LRC at other moduli, since negative B5 can coexist with live phases).

## 5. Exact replay (117,819 cumulative comparisons)

```python
from math import gcd,comb
from collections import Counter
def H(n,k,q):
    m=n+1;out=-1
    for s in range(1,n//k+1):
        d=gcd(s,q);S=s//d;Q=q//d;h=(Q-1)//(m*k)
        # one representative coprime to S; count its d lifts
        lifts=sum(gcd(1+j*S,d*S)==1 for j in range(d))
        out+=lifts*((S==1)+2*sum(gcd(t,S)==1 for t in range(1,h+1)))
    return out
ct=0
for n in range(3,41):
    for q in range(2,161):
        C=Counter(sum((n+1)*min(v*p%q,-v*p%q)<q for v in range(1,n+1)) for p in range(1,q))
        for k in range(3,n+1):
            assert H(n,k,q)==sum(c for r,c in C.items() if r>=k)
            ct+=1
assert ct==117819
for q in range(2,301):
    b=(6 if q%14==0 else 0)-sum(comb(k-2,4)*H(13,k,q) for k in range(6,14))
    assert (b>0)==(q in [14,28,42,56,70,84,98])
    assert (b==0)==(q%2==1 and q<=83)
```

## 6. Three fresh archive lenses and an actual peer extension

- [Period vs cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md): a reduced rational clock and a congruent replay differ. Here s is the reduced center denominator, d=gcd(s,q) counts lifts, and S keeps the missing coprimality coordinate. Can this divisor hierarchy separate shifted orbit readouts beyond train-like families?
- [Numerology 13, A5 Hilbert basis of thirteen generators](https://github.com/eliottcassidy2000/math/commit/be8789d1d566cf985fe7794d166c88f0ac790cef): nine primitive rays plus four non-ray generators contrast with the all-ray triple regime; the shared numeral is not a representation theorem. Does the first top extension generate an analogous finite nonray bank?
- [Translations proper-coset Frobenius register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-a5-twenty-one-label-register.md) distinguishes the exact fixed-coset multiplicity from the number of distinct class signatures. Our d-lift multiplicity is the precise count on a phase ray, separate from the denominator class.
- Peer [single-top repair of no-split theorem](https://github.com/eliottcassidy2000/each-problem/commit/1114400c2b5ac070e5a28e27ab27fd812d8e634e) classifies the new split sites when m+s is adjoined. Our sharp example (1,m,m+1) localizes the first triple-ray breakdown at the same upper scale. Next: classify all nonray triples and larger bad masks with a single added top. No unrestricted LRC14 or Erdős151 claim.
