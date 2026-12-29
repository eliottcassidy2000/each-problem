# Product-sum minima: growing dyadic plateaus and the 4/3 slope

**Status:** unconditional theorems, elementary and S-unit versions distinguished. Archive transfer 1615, [S366b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59952-L59964), [source atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/natural_operation_modes_s366.py). The archived Lean module formalizes the additive and multiplicative shadows and the binary witness. The following are new mathematical results, not a newly compiled Lean extension. Independent reviewer confirmed the elementary bounds and fixed-odd-factor extension.

Let m(k) be the smallest integer z which is both sum and product of a positive k-tuple, k>=2. For a nonunit core f_1,...,f_r, write t=z−k=sum(f_i−1). The minimum possible t at fixed z is its prime-atom weight W(z)=sum_{p|z}v_p(z)(p−1): replacing any composite factor uv by u,v lowers t by (u−1)(v−1). Every core produces its padded tuple, as proved in the [prior product-sum record](https://github.com/eliottcassidy2000/each-problem/commit/ab6658f2864561504893032d84b2f15773f67c5a).

Put
    A=2/log_2(3), C=1/(A−1)=log_2(3)/(2−log_2(3)),
    γ=1/C=log_3(4/3)=0.2618595071429...
The 4/3 constant is now an actual plateau slope, not a numerical coincidence.

## 1. Elementary all-order plateau
**Theorem.** For every integer a>=4 and 0<=j<=min(floor(a/2),floor(γ a)+4),
    m(2^a−a−j)=2^a.
In particular the minimal-endpoint function has arbitrarily long constant intervals of length at least floor(γ a)+1 at dyadic endpoints. The following simpler proof establishes j<=floor(γ a); the explicit +4 extension follows in section 2.

The witness is a core of a−2j twos and j fours, product 2^a, weight a+j. Suppose a smaller z'=2^a−d realizes the same k, so its core weight is t'=a+j−d. Since z'>=k+1>2^(a−1) for a>=4, j<=a/2, and W(z')>=log_2(z') (each p−1>=log_2 p), we have t'>=a. Thus 1<=d<=j.

Every odd prime p satisfies p−1>=A log_2 p, by the decrease of log x/(x−1) for x>1. Write v=v_2(z'). Then
    t'>=W(z')>=v+A(log_2 z'−v).
Equivalently
    v>=(C+1)log_2(z')−Ct'
     =a−Cj+Cd+(C+1)log_2(1−d/2^a).
But v=v_2(d)<=log_2 d. Also Cd−log_2 d>=C for integer d>=1, since C>1 and log_2 d<=d−1. As d<=a/2, a>=4, d/2^a<=1/8. Therefore
    v−log_2 d >= a−Cj+C+(C+1)log_2(7/8)>0
when j<=a/C. Last strict inequality follows from log_2(7/8)>−1/5 and C>1. Contradiction. No computation required. The bound j<=floor(γ a) can even be checked without logarithms: 3^(a+j)<=4^a.

## 2. Four extra positions (elementary)

For j<=floor(a/C)+4, a−Cj>−4C. If d>=5, the same comparison gives
    v−log_2 d > C−log_2 5+(C+1)log_2(7/8)>0.
For the last inequality use C>15/4 (3^19>2^30), log_2(7/8)>−1/5 and log_2 5<5/2. Thus only d=1,2,3,4 can remain.

For d=3, z'=2^a−3 is odd and not divisible by 3. Its prime weight uses primes at least 5, so z'<=5^(t'/4)<=5^((3a/2−3)/4)<2^a−3 for a>=4 (5^(3/8)<2, and 5^(−3/4)<13/16). Contradiction.

For d=4, a>=8 necessarily, v=2, odd part 2^(a−2)−1, and odd cost t'−2<=floor(Aa)−2. Relative to 3^(odd cost/2), each odd prime factor p>=5 contributes at most 5/9, p>=7 at most 7/27. These follow by monotonicity of p/3^((p−1)/2) for p>=3. Hence any p>=5 gives odd part at most (20/27)2^(a−2), impossible because the desired odd part is >=(3/4)2^(a−2). Otherwise it is a power of 3; mod8 excludes 2^(a−2)−1.

For d=2, handle a=4 explicitly: z'=14 has atomic weight7>t'<=4. For a>=5, v=1 and odd cost<=floor(Aa)+1, so odd part <=2√3·2^(a−1) before imposing inefficiency. The desired odd part is >=(15/16)2^(a−1). Any p>=7 would reduce the relative upper bound to 14√3/27<15/16; three or more factors 5 reduce it to 2√3(5/9)^3<15/16. Hence only odd parts 3^u,5·3^u,25·3^u are possible.

For d=1, v=0, odd cost<=floor(Aa)+3, so initial relative bound is 3√3. Any p>=11, three factors5, a factor5 and factor7, or two factors7 lowers this below 15/16, using the same monotone penalties (for p>=11 use 11/243). Thus only odd parts 3^u,5·3^u,25·3^u,7·3^u.

In both cases put A0=a−v. Now odd part=2^A0−1 with A0>=4. Pure power3 is impossible mod8. If u=0, the remaining 5,25,7 cannot equal 2^A0−1. If u>0 then A0 is even by reduction modulo3. The coprime odd integers 2^(A0/2)−1 and 2^(A0/2)+1 must split the entire 3-power from the entire 5-power or the factor7; their difference is 2. With 5 the only pair is 3,5, yielding A0=4; with25 the only adjacent power of3 is27, midpoint26 is not a power of2; with7 the only power-of3 neighbor is9, yielding A0=6. The possible small cases are a=4,d=1 (15 has W=6>t'<=5), a=5,d=2 (30 has W=7>t'<=5), a=6,d=1 (63 has W=10>t'<=8). All are excluded. This proves the stated +4 bound.

## 3. Fixed odd target multiplier: unlimited additive extension of the plateau

**Theorem (using classical S-unit finiteness).** Fix positive odd c and any integer L>=0. For all sufficiently large integers a, and every j=0,...,floor(γ a)+L,
    m(c·2^a−a−W(c)−j)=c·2^a.

Hence the plateau length is at least floor(γ a)+ω(1), on *each* fixed odd-multiplier rail. The threshold in a may depend on c and L. This is not a proof that the whole half-a plateau always survives.

Proof: Since γ<1/2, for large a this range admits the explicit witness: keep the prime atoms of c, merge j pairs of twos into fours, and retain the other twos. If a competitor z'=c2^a−d realizes the arity, then 1<=d<=a+W(c)+j=O(a), and t'=a+W(c)+j−d. Thus d<2^a and v_2(z')=v_2(d)<=log_2 d. The same valuation inequality gives
    v_2(z') >= a−Cj+Cd+(C+1)log_2 c−CW(c)
                  +(C+1)log_2(1−d/(c2^a)).
Since a−Cj>=−CL, comparison to log_2 d bounds Cd−log_2 d above by a constant depending only on c,L (the last logarithm tends uniformly to zero). Hence d and v are bounded.

Split the competitor into prime atoms. We already have
    sum_{p>=3} e_p [(p−1)−A log_2 p]
      = W(z')−v−A log_2(z'/2^v)
      <= t'−v−A log_2(z'/2^v).
The right side is bounded above solely in terms of c,L, since t'<=A a+W(c)+L−d and log_2(z'/2^v)=a+log_2 c−v+o(1). The individual summands vanish for p=3 and are positive for every p>=5, tending to infinity with p. Thus the set of possible primes p>=5 and their exponents is bounded, independent of a. In particular z' and c2^a are integers supported on one fixed finite set of primes; the same is true of all finitely many d after adjoining their prime divisors.

For every such bounded d the relation
    (c2^a)/d + (−z')/d = 1
is an equation in the fixed S-unit group of rationals. It has finitely many solutions by the classical S-unit theorem (see [Beukers–Schlickewei, The equation x+y=1 in finitely generated groups, Acta Arithmetica 78 (1996), Theorem 1.1](https://matwbn.icm.edu.pl/ksiazki/aa/aa78/aa7826.pdf)). Distinct a give distinct first coordinates, so no arbitrarily large a can be a competitor. Finite union over d proves the result. This is an unconditional application of an established finiteness theorem, not a new S-unit or Collatz proof.

## 4. Exact small replay and relevance to the source
All merged-pair candidates j<=floor(a/2) through a=24, with arity >=2, are actually minimal. This is finite evidence for a stronger interval; it is not used by the all-order proof. 649 possible competitor pairs were checked by enumerating the factor partitions of z−d in the short endpoint window.

```python
from math import isqrt
def cores(n,lo=2):
    if n>=lo: yield (n,)
    for a in range(lo,isqrt(n)+1):
        if n%a==0:
            for c in cores(n//a,a): yield (a,)+c
checks=0
for a in range(2,25):
    z=2**a
    weights={d:{sum(x-1 for x in c) for c in cores(z-d) if len(c)>1}
             for d in range(1,a//2+1)}
    for j in range(a//2+1):
        if z-a-j<2: continue
        for d in range(1,j+1):
            checks+=1
            assert a+j-d not in weights[d]
assert checks==649
```

The source observed many strict multi-factor improvements on the binary layer. This supplies an infinite explicit, growing family: at each fixed c rail and j in the guaranteed interval, the exhibited endpoint is minimal and no two-factor core can yield its tiny O(a) weight for exponentially large product (for two factors weight >=2sqrt(z)−2). The proof explains the plateaus by a literal cost difference, relative odd-part efficiency, arithmetic proximity, and ultimately finitely many S-unit obstructions.

Archive lenses: [operation fiber ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2422-operation-fibres-summand-closure-and-twin-center-ancestry.md) keeps parent labels; [Syracuse word versus receipt](https://github.com/eliottcassidy2000/math/commit/9e98024d03d7fe9f178d6964746299a2f2f0c579) separates a named address from its physical arithmetic cost; [Lucas-at-doubling products](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates a multiplicative rail from the finite windows around it. Peer [common-endpoint height tariff](https://github.com/eliottcassidy2000/each-problem/commit/236b37404e4eb66111f1a8d52aed93bce6154da2) similarly uses a logarithmic cost budget before literal arithmetic comparison. Here the odd-prime 3 is the sharp efficiency carrier, and 4/3 is the resulting exact threshold. No claim about an individual Collatz orbit or the unrestricted product-sum minimum sequence.
