# Synchronized-pair component peak: one telescoped height cost for a whole label chain

2026-12-25. Independently read printed pp84–88 of Le, Nguyen, Nguyen, Duong, *Synchronized pairs in the Collatz map* (the supplied 23 Dec 2026 paper; shared in the team's Collatz thread). SHA256 7a622fd478760c2c65de277f0149c943540361cffbfdf4dfafc92a6282d58c12. This continues the reading ledger, not a claim about the existence of a permanent component or a solution. Page 84 completes the finite quadratic inequality and telescoping norms; pp85–86 prove the reciprocal/path product bound and its numerical threshold; pp87–88 introduce the permanent-component label peak and disjoint paths, and begin the missed-label refinements. Rechecked §24.2's exact coefficients and definition of D_J on pp82–83.

## 1. The chain's nonlinear cost is paid only once

Retain every hypothesis and label definition in Theorem 24.7, in particular the single component disjoint from {1,2}, with minimum at least 2^71 and the specified distinct-input segments. Let C,N,M=C/N,K,L be its source variables. Let the label graph have a directed edge from each source label to its image list label, as in that theorem. It consists of disjoint height-increasing paths. The paper bounds the ratio across each edge by (2/3)*1.03, then raises that entire bound to the jth power along a j-edge chain. But the two paths at the far ends have a single product-comparison receipt.

From Lemma 24.5, the sum of reciprocal odd inputs is <81/1000. Thus for any one such segment,

    1 <= P(x)=prod_{odd input v}(1+1/(3v)) < 1/(1-27/1000)=rho=1000/973.

For a j-edge label chain from any source representative p to any final representative y, the defining meeting-time and odd-count shifts telescope: the two paths to a common endpoint have lengths differing by j and odd counts differing by j. In an escaping component, each edge has eventual same-time/same-count equality after its initial odd step. Choose a common sufficiently large deadline after all finitely many such equalities and compose their offsets. Each path has distinct inputs. In a cyclic component with both labels off-cycle, every edge decreases the exact entry time and count by one while keeping the entry vertex. If the chain enters the cycle, the subsequent labels are singleton vertices, and each subsequent edge is a literal odd step on the cycle. Extend the segment to the final specified vertex. This last run is strictly increasing, hence cannot repeat a cycle vertex; prior off-cycle inputs do not repeat or intersect the cycle. The compared paths remain admissible for Lemma 24.5, including a zero-length segment.

Apply the shortcut product identity to the two full paths and divide. This gives

    p/y=(2/3)^j P(y)/P(p) < rho*(2/3)^j

for every j>=1. The source's separate-edge estimate is valid but weaker: the product quotient telescopes exactly before taking its bound, so rho is not raised to j. This requires the complete marked component labels, not arbitrary chains of adjacency witnesses.

## 2. Sharp scalar mass bound with the improved tail

Use notation s_j for squared weight at distance j from the end of a path, normalized by C. Put q=8/27 and a=rho^3. All representatives in a source label at distance at least i are at most rho*(2/3)^i X, by comparing with a final representative through X. The cubic peak bound now gives

    sum_{j>=i}s_j <= a q^i, i>=1,  sum_j s_j=1.

There are at most L labels at every distance, so the same Cauchy inequality as the paper yields N/sqrt(LC)<=sum_j sqrt(s_j). The exact largest scalar right side with those tails is

    F = sqrt(1-a q) + sqrt(a(1-q))*sqrt(q)/(1-sqrt(q)).

Indeed the vector s*_0=1-aq, s*_j=a(1-q)q^j for j>=1 is decreasing (check a q(2-q)<1), matches every tail bound and sums to one. Every feasible vector has prefix sums at least those of s*. Sorting can only increase its prefix sums, so majorization and concavity of sqrt give the claimed supremum. Equivalently, apply the tangent inequality at s*_j and sum by parts with the tail bounds; the coefficient differences are positive and the boundary error vanishes geometrically. The vector itself achieves the scalar optimum; no claim it comes from a Collatz component.

Consequently exactly as in the source,

    1-K >= L/C >= F^(-2)/M^2 > 0.2866/M^2,

improving 0.274/M^2. The value of F is approximately 1.8677115616, with coefficient approximately 0.2866687717.

## 3. Improved strict positive-pair thresholds

The same reciprocal sum bound gives within-label ratio <rho, so all P_i in Lemma 24.1 vanish for rho=1000/973 rather than 1.03. In (24.1) choose J=6 and use the source exact expressions

    w=1/11585+512/262143,
    v_i=3/2+2^(i-21),
    z_i=max(v_i+64*2^(i-20),rho_i*v_i), rho_0=1, rho_i=rho otherwise,
    D_6=9*(5/16)^7+sum_(i=0)^6 (5/16)^i (z_i^3+v_i^3*(f/64+512*w^2)).

The numerator A+B/M+1-K-D_6 is strictly positive at the following enlarged rational thresholds (and hence at all smaller M, by monotonicity):
| test | old Theorem 24.7 threshold | new threshold | D_6 (approx) | strict numerator margin > |
|--|--:|--:|--:|--:|
|17/50|4.375|4.427|5.5890938832|0.000078|
|3/8|3.335|3.361|5.4357291820|0.0000227|

The newer Theorem 24.8 has separate stronger thresholds obtained from extra missed-label information; these improvements are to the **chain-only** argument of Theorem 24.7 and do not supersede its stronger subsequent refinements. The point of improving the chain-only module is to provide a tighter ingredient for combining those refinements.

Exact rational replay:
```python
from fractions import Fraction as F
from math import isqrt
Q=10**12
def sqrtup(x):
    return F(isqrt(x.numerator*Q*Q//x.denominator)+1,Q)
rho=F(1000,973); q=F(8,27); a=rho**3
t=sqrtup(q)
H=sqrtup(1-a*q)+sqrtup(a*(1-q))*t/(1-t)
c=F(2866,10000)
assert a*q*(2-q)<1 and c*H*H<1
for A,B,f,M in [(F(183,40),F(177,40),7,F(4427,1000)),
                (F(389,100),F(511,100),5,F(3361,1000))]:
    w=F(1,11585)+F(512,262143)
    dj=9*F(5,16)**7
    for i in range(7):
        v=F(3,2)+F(2)**(i-21)
        z=max(v+64*F(2)**(i-20),(1 if i==0 else rho)*v)
        dj+=F(5,16)**i*(z**3+v**3*(F(f,64)+512*w*w))
    assert A+B/M+c/M**2-dj>0
```
All comparisons passed with exact fractions. The two strict numerator margins are >7.8039e-5 and >2.2749e-5 respectively.

## Three archive lenses and peer bridge

- [Lucas/Fibonacci multiplicative telescope](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keeps successive product factors and only then applies a bound; this avoids repeatedly charging the same endpoint correction.
- [Path reversal's top-degree cancellation](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) retains the full named path before combining endpoint signs, rather than bounding each independent arc.
- [Huffman shift's exact global surcharge](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) distinguishes global budget from local worst-case charge; similarly the present product quotient is a global chain cost, not a repeated local tariff.
- Kaczynski's [single-split mixed compiler](https://github.com/eliottcassidy2000/each-problem/commit/449039e8d00e7daf7a40b0cc0f5d58fc5b596728) retains literal endpoint equality after splitting off the full shared tail. Here the label-chain endpoint receipt is likewise retained; the two arguments are not equivalent.

This does not prove the global conjecture. A useful next target is to introduce the missed-image refinements of Theorem 24.8 (following pages) without recharging the same chain factor.
