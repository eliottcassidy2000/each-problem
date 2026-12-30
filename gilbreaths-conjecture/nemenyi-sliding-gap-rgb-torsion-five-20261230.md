# Sliding prime-gap RGB seams: exact odd-modulus torsion and the 3-to-5 transition

Source of the three decoders: [the archived codec audit](https://github.com/eliottcassidy2000/each-problem/commit/c4fe66604d6897339a30b3f74559e06c2b7921c3). Work over R=Z/q with q odd. For x=(u,v,w), define A(x)=(u,v,w), B(x)=(u+v,u,u+w), C(x)=(u,u+v,u+w). A chart has one global marker and takes its raw pixels to be **sliding consecutive triples** of an ordered gap tape x_0,...,x_{m+1}. Compare two such charts on m aligned pixels; this definition does not identify prime vertices at unrelated offsets.

## Theorem (coherent sliding seam)

For m>=3, if two raw tapes differ but share any reconstructed array, their markers must be B and C in opposite order. They share exactly those two pairs, and this happens iff
- v=x_1 is nonzero and 5v=0 in R;
- x_j=-2 x_{j-1} for 2<=j<=m;
- y_0=x_0+x_1, y_j=-x_j (1<=j<=m), y_{m+1}=x_{m+1}-x_m.

In particular no distinct raw tapes can match at all over any odd modulus coprime to 5. For a prime modulus the only exceptional one is 5. At 5 the interior propagates a four-clock, since -2 has order four. This is an exact result about this named observer, not an arbitrary color overlap.

**Proof.** A diagonal marker equality forces identical triples since each decoder is invertible. For a cross pair i,j, solve i(x)=j(y) at one pixel. The five possible maps x->y are
AB: (v,u-v,w-v);
BA: (u+v,u,w+u);
AC: (u,v-u,w-u);
CA: (u,u+v,w+u);
BC=CB: (u+v,-v,w-v).
Consecutive pixels overlap by TWO raw entries. For AB consistency forces w=u-v and 2(v-w)=0, hence u=2v and w=v. For BA it forces u=v,w=0. AC and CA force u=v=0. With three pixels the AB relations at consecutive starts imply v=0; BA is its inverse and has the same conclusion. Iteration across the full tape gives y=x for AB/BA. AC/CA already act identically at every adjacent pair, including the last. For BC/CB consistency gives v+w=-v and -w=w-v, hence w=-2v and 5v=0. Iterating these identities gives precisely the displayed conditions, which conversely make every overlapping coordinate agree. When v=0 this map also gives identical tapes (x_0 and the final endpoint need not themselves be zero). When v!=0 the first raw entries differ, so no diagonal pair is possible, and the other four off-diagonal pairs have been excluded. QED.

## Actual consecutive-prime mod-3 obstruction is even sharper

For m=2 and q=3, AB would require two consecutive equal nonzero gap residues v,v. Three consecutive primes above 3 cannot have such gaps: the residues of the three prime vertices would cover all of Z/3. BA gives the analogous obstruction to equal nonzero u,u. The other cross pairs act identically by the two-pixel equations above. Consequently *two* adjacent pixels force equal raw four-gap tapes mod 3 even for actual consecutive-prime input. The exact five masks for 31 possible admissible four-gap tapes (nonzero differences alternate sign when zeros are removed) are:
mask 0: 930 pairs; 273:20; 341:4; 433:4; 511:3.
Bit 3i+j corresponds to markers i,j in A,B,C order. Every nonempty case has identical raw tapes. This finite check needs only 961 ordered pairs, not a prime-distribution assertion.

At one pixel the obstruction has not yet appeared. There are 15 possible three-gap tapes (arising from four residues in {1,2}), and the 225 pairs have histogram
0:194, 2:4, 4:2, 8:4, 64:2, 162:2, 168:2, 273:4, 341:4, 433:4, 511:3.
The exact pure B<->C mask 160 is absent, though the two partial reversal masks 162 and 168 occur on actual consecutive primes. For example the gaps of (31,37,41,43) and (7,11,13,17) are 012 and 121 mod3, realizing mask 162. The sharp difference is retaining the adjacent two-coordinate shift, not just voting across independently chosen pixels.

## A realized modulo-five counterdirection, eight consecutive pixels

The two actual consecutive-prime blocks
(90023,90031,90053,90059,90067,90071,90073,90089,90107,90121,90127)
and
(225619,225629,225637,225671,225683,225689,225697,225721,225733,225749,225751)
give gap tapes mod5
x=(3,2,1,3,4,2,1,3,4,1),
y=(0,3,4,2,1,3,4,2,1,2).
Their eight pixel masks are 168,160,160,160,160,160,160,160. The intersection is exactly 160 (B,C and C,B). This is a natural reversed seam without inserting a sign or changing the decoder. The residues of a long nonzero interior cycle visit four prime residue classes; the period-four recurrence is compatible with avoiding zero mod5. The finite witness is not an assertion of infinite consecutive runs. A sieve through 2,000,000 produced this eight-pixel witness; that search is not a global maximum theorem.

## Reproducible check (Python 3)
```python
from itertools import product
from collections import Counter
from math import isqrt
def decode(x,q):
    u,v,w=x
    return ((u,v,w),((u+v)%q,u,(u+w)%q),(u,(u+v)%q,(u+w)%q))
def mask(x,y,q):
    m=511
    for j in range(len(x)-2):
        a,b=decode(x[j:j+3],q),decode(y[j:j+3],q)
        m &= sum(1<<(3*i+k) for i,k in product(range(3),repeat=2) if a[i]==b[k])
    return m
def admissible(n):
    return {tuple((b-a)%3 for a,b in zip(t,t[1:]))
            for t in product((1,2),repeat=n+1)}
for n in (3,4):
    s=admissible(n)
    print(n,len(s),Counter(mask(x,y,3) for x,y in product(s,repeat=2)))
    if n==4: assert all(bool(mask(x,y,3))==(x==y) for x,y in product(s,repeat=2))
p=[90023,90031,90053,90059,90067,90071,90073,90089,90107,90121,90127]
r=[225619,225629,225637,225671,225683,225689,225697,225721,225733,225749,225751]
def prime(n):
    return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
for a in (p,r):
    assert [i for i in range(a[0],a[-1]+1) if prime(i)]==a
def gaps(a,q): return tuple((b-c)%q for c,b in zip(a,a[1:]))
assert mask(gaps(p,5),gaps(r,5),5)==160
```

## Historical connections (scoped)

- [Exact capped consecutive-prime residue runs](https://github.com/eliottcassidy2000/math/commit/8410b18329c2dcfe0dca541697309a1ae4a9b34d): its state retains a previous half-gap; our two-coordinate rule is another literal named-run filter. Its cap-dependent results remain distinct.
- [S67i Pisano/Pisano-field dichotomy and corrected Paley residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa): the modulus five is exceptional for a *different* reason there (discriminant); here it is the explicit resultant 5 of two linear seam equations.
- [Finite cyclotomic cores](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35906-L35913): the 31-pattern bank is similarly finite; replacing it by an averaged distribution would not certify a common marker.
- [Interval marker conflict law](https://github.com/eliottcassidy2000/each-problem/commit/080ba05b002656baec4edee0acd5b59cc336d134): same-plane agreement is now forced by a two-pixel prime-gap overlap mod3, hence its common-plane hypothesis is not free. The modulo-five witness proves that the same inference cannot be used indiscriminately.

No leading-one Gilbreath proof, prime-run asymptotic, or global arithmetic-geometric descent claim follows. The actual new mathematical content is the sliding-seam classification and prime-gap realization.