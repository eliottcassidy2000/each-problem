# Transfer 753 — the exact second Farey roof and high-clearance band law for translated APs

Source [opus S394 / THM-1225](https://github.com/eliottcassidy2000/math/commit/40fe65971aa2c183d3bd02a06bd13622c033f019) observes that translation preserves additive doubling but changes lonely-runner clearance. The global maximum for a consecutive interval has since been proved in [Gauss transfer 2031](https://github.com/eliottcassidy2000/each-problem/commit/9ed8e6bceb4dd25c6f6213a04d8cf9427a5ba0ba), and the [S47 exact rational witness grid](https://github.com/eliottcassidy2000/each-problem/commit/1960c9a52a265347b86fcd3440d724a13ca2c93c) controls every denominator at the original floor. We extend both the geometry and the distribution: the top secondary Farey-cell maximum is an exact half-turn peak, and above a quarter there is an explicit entire family of real phase intervals. A separate counterexample shows that the archived q0 classifier is insufficient, though q0 is translation-sensitive.

Let V=[a,N]∩Z, 1≤a<N. Put g(t)=min_{v∈V}||vt||, with ||·|| distance to the nearest integer. The known maximum is M=a/(a+N).

## 1. Exact second Farey roof outside the origin cells

Assume a≥3 and N≥2a−1. Define

    c=ceil(a/2),  D=largest odd integer ≤N,
    R=c/(2c+D).

Then

    max_{1/N ≤ t ≤ 1−1/N} g(t) = R.

The maximum is attained at t=1/2±1/[2(2c+D)]. In particular for every threshold ρ>R the entire strict superlevel lies in the two origin-neighboring Farey cells, and its full-circle Lebesgue measure is exactly

    2 max(0,(1−ρ)/N−ρ/a).

It is not just an upper bound or an asymptotic. The main peak has linear sides a and N. The next roof outside these cells is the parity split, with the binding even speed 2c and the largest odd speed D.

### Proof

For adjacent reduced Farey fractions p/b<q/d of order N, bq−dp=1 and b+d≥N+1. Write x=bt−p and y=q−dt on their cell. They satisfy x,y≥0 and d x+b y=1.

If both b,d≥a, both are actual runner labels, so g(t)≤min(x,y)≤1/(b+d)≤1/(N+1)≤R. The last inequality uses c≥2 and N≥5 (D≤N).

Otherwise, as N≥2a−1, at most one denominator is below a. By reflection or swapping the roles of the endpoints let b<a. Outside the two origin-neighboring cells b cannot be 1. Put j=ceil(a/b). The actual runner jb belongs to [a,N] because jb≤a+b−1≤2a−2≤N. Also d≥a. Therefore

    g(t)≤min(j x,y)≤j/(jb+d)≤j/(N+1+(j−1)b).

For b=2, j=c, the other denominator d is odd and b+d≥N+1, hence d=D; the maximum is at most R.

For b≥3, j≤c and

    j/(N+1+(j−1)b) ≤ j/(N+1+3(j−1)) ≤ c/(N+3c−2) ≤ R,

where monotonicity in j follows from N>2, and 3c−2≥2c because c≥2. When N is even the final comparison is strict, but we do not require uniqueness. This covers every Farey cell outside the origin intervals, including their shared endpoints.

To attain R set δ=1/[2(2c+D)] and t=1/2−δ. For even v, the phase distance is vδ, because Nδ<1/2, and the least such value is 2cδ=R. For odd v the distance is 1/2−vδ, least at D, and equals R there too. The point lies between 1/N and 1−1/N for N≥5. On the origin cell 0≤t≤1/N all v t are in [0,1], so g(t)=min(a t,1−Nt). Reflection gives the claimed exact measure. □

This is the first cutoff at which strict high-level mass can be certified by just the two endpoint speeds of the translated interval. It is a cutoff for all t, not a claim that a finite set of rational denominators suffices for general runner families.

## 2. Exact real high-clearance distribution at all widths

For any a<N and threshold 1/4≤ρ<1/2, put w=N−a, A=a−ρ(a+N) and p=max(0,ceil(A/w)). Then the complete strict superlevel, restricted to 0≤t≤1/2, consists of the disjoint intervals

    ((k+ρ)/a, (k+1−ρ)/N),       k=0,…,p−1,

and the full-circle measure is

    μρ = 2/(aN) [p A−w p(p−1)/2].

Indeed, if all v t have phases strictly in (ρ,1−ρ), all consecutive phases differ by t or t−1, and the latter is impossible since t≤1/2 and the open good arc has width ≤1/2. Thus every product v t has the same integer part k≥0. The two named endpoints give precisely the interval above; it has positive length iff k w<A. For all such k its upper endpoint is below 1/2: k+1−ρ < 1+(a−2ρN)/w≤N/(2w)≤N/2. Conversely every point of each interval has all phases strictly inside the arc. Different k cannot overlap because a t has a unique integer part. Reflection doubles the lengths.

Within this region the local clearance peaks, whenever they exceed 1/4, are

    M_k=(a−k w)/(a+N) at t_k=(2k+1)/(a+N).

The exact slope between successive peaks is −w/(a+N) as the integer part advances. For example if N<7a/5, the second no-wrap peak k=1 exceeds 1/4 and hence is the second-highest local peak after identifying t and 1−t. For wider intervals the half-turn branch in Section 1 is a different phenomenon; a naive continuation of the no-wrap ladder below 1/4 would miss it.

Translation-invariant doubling gives neither of these two registers. But translation-sensitive endpoint data, and in particular the parity split at the next roof, do give the exact marked structure. This is a stronger result than merely knowing the global maximum.

## 3. The q0=14 test is not an extremality test

The archive also found q0(V)=14 on its two extremals and suggested the least nondividing modulus distinguishes them. The following named counterexample is already implied by the [all-height one-hole collar / transfer 740](https://github.com/eliottcassidy2000/each-problem/commit/3525bdda2c08b6645bbc85c60836c7cd1d4bcc67):

    V={1,…,11,13,36},  q0=14,  M=3/41,
    witness t=17/41.

Indeed 12 divides 36, and all other integers 1,…,13 are present, while no runner is divisible by 14. The single-hole formula with H=14, v=12, d=2, J=5 and m=3 gives M=3/(36+5)=3/41 (strictly between 1/14 and 1/13, so no clipping is needed). Direct phase residues at t=17/41 attain 3/41, with the 5 and 36 runners binding. Therefore q0=14 is not sufficient for floor equality, and the archived open-gap claim is false even at a single replacement. This is not a new counterexample to LRC; it corrects the archive's stronger stability speculation using the previously established collar theorem.

## 4. Archive lenses and verification

Three niche past ideas:
- [Rule 90 twelve-probe half-turn ambiguity](https://github.com/eliottcassidy2000/math/commit/e48b22a410a93e5e3c856f8f17c5e1d2d9f8efa5): an unmarked read can miss the half-turn phase. The secondary roof likewise needs the actual parity split, not doubling.
- [39/20 wedge and square-bit no-wrap guard](https://github.com/eliottcassidy2000/math/commit/f0a0313b3ace4aebd26959c9bc6e6f9c681239df): here the literal arc width 1/2 forbids a wrap and makes the integer-part observer exact.
- [Two-term Ostrowski ladder](https://github.com/eliottcassidy2000/math/commit/f48c2d70050149ec4aec91c3e30e2a976a181ee0): keeping the active contact slopes gives the exact next ratio rather than guessing from a scalar extremal. Here the shifted integer-part ladder and the half-turn ladder have genuinely different contacts.

Supporting repositories: [abstract-structures endpoint distinction](https://github.com/eliottcassidy2000/abstract-structures/commit/bacadc0ec832a838c1b08ecccd595c934f6e1f74), [numerology exact Farey widths](https://github.com/eliottcassidy2000/numerology/commit/21bdc479317b4f017abb505f2f193fe1c3034e8a), [translations polygon-to-interval phase](https://github.com/eliottcassidy2000/translations/commit/65e71424afca66a3af81cdfd936b5f1b50199ed2). The peer's [two-mark endpoint parity register](https://github.com/eliottcassidy2000/each-problem/commit/dd255b4d09465212f3852d43735cefad28dbe198) similarly refines a sufficient one-site read into a joint endpoint observer, although its binary path algebra is not the phase geometry proved here.

Exact replay: 1,012 outer-roof boards, 4,400 high-band mass intersections; total 5,412 checks. For the outer roof, the piecewise linear minimum can peak only on its endpoint walls or at a contact with denominator dividing a sum, difference or doubled speed. The boundary t=1/N contributes zero.

```python
from fractions import Fraction as F
from math import gcd,ceil
def candidate(a,N,outer=False):
    qs=set(range(2*a,2*N+1))|set(range(1,N-a+1))
    best=F(0)
    for q in qs:
        for p in range(1,q//2+1):
            if outer and p*N<q:continue
            z=min(min(v*p%q,(-v*p)%q) for v in range(a,N+1))
            if z*best.denominator>q*best.numerator:best=F(z,q)
    return best
def exact_mass(a,N,r):
    I=[(F(0),F(1,2))]
    for v in range(a,N+1):
        J=[]
        for l,h in I:
            for j in range((v*l).__floor__(),(v*h).__floor__()+1):
                lo=max(l,(j+r)/v);hi=min(h,(j+1-r)/v)
                if lo<hi:J.append((lo,hi))
        I=J
    return 2*sum(h-l for l,h in I)
def highmass(a,N,r):
    w=N-a;d=a-r*(a+N);p=max(0,ceil(d/w))
    return F(2,a*N)*(p*d-F(w*p*(p-1),2))
count=0
for a in range(3,26):
    for N in range(2*a-1,71):
        c=(a+1)//2;d=N if N%2 else N-1
        R=F(c,2*c+d)
        assert candidate(a,N,True)==R,(a,N,R)
        count+=1
print('outer maxima',count,flush=True)
count2=0
for a in range(1,45):
    for N in range(a+1,a+21):
        for r in [F(1,4),F(3,10),F(1,3),F(2,5),F(9,20)]:
            assert exact_mass(a,N,r)==highmass(a,N,r),(a,N,r)
            count2+=1
print('high mass',count2)
V=list(range(1,12))+[13,36]
assert all(any(v%q==0 for v in V) for q in range(1,14))
assert not any(v%14==0 for v in V)
assert min(min(v*17%41,(-v*17)%41) for v in V)==3
```
