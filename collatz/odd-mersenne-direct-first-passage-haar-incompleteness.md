# Direct odd-Mersenne first-passage certificate: provably incomplete Haar coverage
2026-12-28 · [Euler's depth-18 bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798481948540929)

Consider the direct inverse-word compiler at M_e=2^e−1 for odd exponents, requiring contracting slope 2^E<3^g. Keep only first-passage words with 2^(E_i)≥3^i for every proper prefix i<g, where E_i=sum of the first i positive halving counts. A contracting word containing a shorter contracting prefix gives a certifying prefix on the same residue cylinder for sufficiently large positive M_e, so first passages suffice for the **asymptotic fixed-word certificate bank**.

Euler's exact depth-18 covered Haar mass on odd exponent classes is 51,948,886/129,140,163. We derive an unconditional upper bound <0.428824 on the Haar mass of the *entire infinite direct first-passage bank*. Thus even infinitely many word lengths in this direct contracting-slope type cannot cover all odd residue histories. This does not prove the existence of a positive integer failing every such certificate: a Haar bound on a countable union of clopen cylinders is not automatically an upper natural-density bound on its intersections with the positive integers, when words may grow with the exponent. It does imply the same upper bound on the limiting densities of finite banks. It also says nothing about alternate meeting points or Collatz convergence.

## Strict cycle-lemma improvement
Write alpha=log_2(3). If a_1,...,a_g is a first-passage word, then E_(g−1)≥ceil((g−1)alpha) and a_g≥1 while E<g alpha. Since alpha−1<1, the only possible total is E=floor(g alpha), and floor(g alpha)−floor((g−1)alpha)=2 is necessary. In particular a_g=1.

Also each proper prefix satisfies E_i≥i alpha>i E/g, so the centered increments a_i−E/g have strictly positive proper partial sums and total zero. A cyclic orbit of words of fixed length g and total E has at most one such strict-positive rotation: its initial point must be the unique global minimum among the partial sums before the endpoint. A periodic word cannot have strict positivity because its period subtotal is zero. Therefore the number of first-passage words is bounded by
binom(E−1,g−1)/g,
rather than the unrestricted composition count. The additional 1/g is essential.

Each word supplies at most one odd exponent class modulo 2·3^(g−1): its exact congruence is 2^e≡1+2^(−E) C mod3^g (with ordered carry C), and 2 generates the unit group. Relative Haar mass among odd exponents is therefore at most
B_g=binom(E−1,g−1)/(g·3^(g−1))
at the eligible lengths and zero otherwise.

## A reproducible rational tail certificate
For 19≤g≤100, sum these B_g exactly or with upper rational rounding. This gives <0.023214865680. For g>100 use binom(E−1,g−1)≤binom(E,g)≤(1+5/3)^E(5/3)^(−g) by the binomial theorem. Since alpha<27/17 (2^27>3^17) and (8/3)^(27/17)/5<19/20 (equivalently 8^27·4^17<3^27·19^17), it follows that
B_g ≤ (3/g)(19/20)^g.
The tail g≥101 is bounded by (60/101)(19/20)^101 <0.003341288769. Add the depth-18 census:
51,948,886/129,140,163 +0.023214865680+0.003341288769 <0.428824.
The following standalone integer certificate avoids floating-point comparisons.

```python
from math import comb
from fractions import Fraction as F
assert 2**27>3**17
assert 8**27*4**17<3**27*19**17
mass=F(51948886,129140163)
for g in range(19,101):
    E=(3**g).bit_length()-1
    prev=(3**(g-1)).bit_length()-1
    if E-prev==2:
        mass+=F(comb(E-1,g-1),g*3**(g-1))
mass+=F(60,101)*F(19,20)**101
assert mass<F(428824,1000000)
```

The result is conditional only on the reported finite depth-18 census for the numerical bound; that census is independently addressable by enumeration. Even without any census, the cycle-lemma and tail bound above are unconditional analytic estimates. This sharpens the previously proposed O((C_0/3)^G/G^(1/2)) tail by one polynomial factor and supplies the needed explicit upper mass below one.

The [multi-checkpoint bank](https://github.com/eliottcassidy2000/each-problem/commit/8749bfa9091635265f10686fe4ddf691bd428e3e) deliberately goes beyond direct prefixes. Its fixed finite extra cylinders, when unioned with the depth-18 bank as in Euler's latest result, increase the starting mass to 53,472,636/129,140,163, giving <0.441 for the infinite DIRECT bank plus those extra four-checkpoint finite cylinders. An infinite bank of additional meeting sites is not bounded by the present result. The clear next target is to price first passages with one or more persisted ascent checkpoints rather than only at the original seed.
