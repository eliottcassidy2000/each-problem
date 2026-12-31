# S147: exact divisor-carrier moat, ownership failure, and joint mod-25 census

Source: [Klein S147 actual transfer](https://github.com/eliottcassidy2000/math/commit/bd3c7e8114d59a943d3cfe9a6759fdc7042af97b). Its useful exact small-q step: if a positive integer speed bank misses divisibility by q<=12, time 1/q clears 1/q>2/25. The stronger ownership inference in its script (preserving q>=7 forces the original indexed lift i=q to retain divisibility by q) is false.

## The correct carrier condition

For w_i=i+13k_i, i=1,...,12, the exact residual is that for every q in Q={7,8,9,10,11,12}, some i has w_i divisible by q. All integers 2..12 divide at least one such q. The original index is not forced: k_1=k_7=1, other k_i=0, replaces 1,7 by 14,20. The bank retains each small modulus, while the named seventh coordinate is 20, not divisible by 7. It is primitive (gcd of unchanged 2 and 3 is one). Thus the condition is an OR of marked carriers, not an independent product of one-index conditions. The source's local implication would hold if new carriers were forbidden by a separate hypothesis.

Let L=lcm(Q)=27720. Since 13 is coprime to L, the independent k_i residues mod L give independent uniform w_i residues mod L. For A subset Q, let
    m(A) = sum_{B subset A} (-1)^|B| L/lcm(B),
where lcm(empty)=1. This counts single residues hitting none of A. Inclusion-exclusion gives exactly N=sum_{A subset Q}(-1)^|A| m(A)^12 divisible-covering profiles among L^12 labelled lift profiles.

Integer replay:
 N = 39114668653915444437475814695580389551397079051489535
 L^12 = 205834757111243649981930784496178708873216000000000.
 Relative fraction = .190029464425077.
The fixed six-carrier condition has fraction 1/(7*8*9*10*11*12)=.000001503126503..., over 126,422 times smaller than the true moat.

A residue profile can have a primitive positive realization iff no prime dividing L divides all twelve residues. Necessity clear; sufficiency by fixing eleven positive representatives (with the given mod13 mark) and choosing the twelfth in its mod13L progression to avoid each prime factor of their gcd outside 13L, via CRT. Primes dividing 13 cannot divide any w_i; for primes dividing L, if one divides all eleven fixed reps then the twelfth residue is already nonzero. All reps can be positive and are distinct by their mod13 marks. Primitive-admissible profiles can thus be counted exactly by a second inclusion-exclusion over p=2,3,5,7,11:
    N_prim = sum_{P subset primes} (-1)^|P| sum_{A subset Q} (-1)^|A|
     [sum_{B subset A} (-1)^|B| L/lcm(product(P),lcm(B))]^12.
The resulting fraction is .189940769315123 (not a claim about density of primitive representative vectors within those profiles).

## Full two-layer moat: add mod25 exactly

At time a/25 with a a unit, failing 2/25 means an entry has residue 0 or ±a^-1. Thus the full mod25 bank fails iff at least one zero residue occurs, or (in the zero-free case) every one of the ten antipodal UNIT pairs occurs. The latter pairs have absolute representatives 1,2,3,4,6,7,8,9,11,12. It is a necessary exact OR condition; coverage of all ten distinct pairs leaves at most two slots divisible by 5, and small-q survival needs at least one (indeed at least one multiple of 10). No assumption about independent pair events.

On M=lcm(L,25)=138600 each residue has a six-bit divisibility mask and either one of ten unit-pair marks, the nonzero nonunit mark, or zero. For each forbidden small-q mask A, and optional all-divisible base prime product d, count entries of these twelve types among residues divisible by d hitting none of A. Call these counts b_0,...,b_11, where 11 is zero and 10 is nonzero nonunit. With B=sum b and C=B-b_11:
* cover small-q and have a zero modulo25: outer IE over A of B^12-C^12;
* cover small-q, no zero and all ten antipodal pairs: outer IE over A of inner IE over missing pair subsets J, using (C-sum_{j in J}b_j)^12.
The same prime-product IE produces primitive-admissible counts.

Exact replay on all 138600 residues with 32 prime filters, 64 small-q masks, 1024 unit-pair masks gives:
```
profiles denominator   50252626247862219233869820433637380096000000000000000000000000
primitive small-q      9545022489624282036162338654255086145362597424640000000000000
primitive q25 zero     4241294260559987217204481363717076463147909047424067043328000
primitive q25 full     2915432349419703962522090831973447654303786688107773952000
```
All are counts of labelled profiles in the independent finite residue bank, not distinct unlabelled families. As fractions of the whole bank the zero and full-pair branches are .0843994548591461 and .00005801552211500048. Their union is about 44.4652% of the primitive-admissible small-q moat, with the no-zero full-transversal part exceptionally small but *not empty*. The earlier compressed quadratic CRT shadow sits in the latter: it matches the AP at every chosen modulus and has the exact non-singleton gcd deck. Hence tiny profile measure is not a proof of elimination.

## Reproducible exact counting core

```python
from math import gcd, lcm
q=[7,8,9,10,11,12]
p=[2,3,5,7,11]
pair=[1,2,3,4,6,7,8,9,11,12]
M=138600
ans=[0,0,0]
for pm in range(32):
    d=1
    for j,z in enumerate(p):
        if pm>>j&1: d*=z
    hist=[[0]*12 for _ in range(64)]
    for x in range(0,M,d):
        m=sum(1<<j for j,z in enumerate(q) if x%z==0)
        r=min(x%25,(-x)%25)
        z=11 if r==0 else pair.index(r) if r in pair else 10
        hist[m][z]+=1
    for A in range(64):
        b=[sum(hist[m][j] for m in range(64) if not m&A) for j in range(12)]
        B=sum(b); C=B-b[11]
        sign=(-1)**(pm.bit_count()+A.bit_count())
        ans[0]+=sign*B**12
        ans[1]+=sign*(B**12-C**12)
        ans[2]+=sign*sum((-1)**J.bit_count()*(C-sum(b[j] for j in range(10) if J>>j&1))**12
                         for J in range(1024))
```

This corrects the ownership register in S147 while keeping its valid miss-modulus theorem and the rational parametrization k=Q-12r of a prospective gap value. No bound on the actual spectral order k for a general bad family follows.

Three archive lenses: [prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399); [overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0); [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Related to Cauchy's actual guard-incidence optimization: a union of constraints must retain which carrier hits each guard.
