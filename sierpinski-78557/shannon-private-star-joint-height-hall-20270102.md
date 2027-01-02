# A joint private-star certificate for Sierpiński covering primes

A local strengthening of the single-axis private-sibling observation and of the scalar Mycielski fee in [Sun, Corollary 1.1, (1.10)](https://arxiv.org/pdf/math/0501451#page=4). It applies to any inclusion-minimal finite prime cover. Neither existence nor exclusion of an arbitrary finite prime cover follows.

## 1. Named height populations

Let the guards be residue classes modulo d_p=ord_p(2), one class for each odd prime p not dividing k. Use period L=2 lcm_p d_p (multiplying by 2 is harmless), and select a guard p0 with private residue x modulo L. Write q^a||d_{p0} for each odd prime q. For each t=1,...,a and j=1,...,q-1, form the CRT point x(q,t,j) by replacing the q-coordinate of x modulo q^{v_q(L)} by x+j q^{t-1}; fix all other prime-power coordinates, including parity. None is covered by p0.

A guard covering this point but not x must have q-adic order depth at least t. No such guard can cover a second point of this bank: with different axis the q-coordinate is the original x, with different depth the smaller depth gives the exact valuation of the difference, and with same depth but different j the valuation is t-1. In each case the required depth at the smaller-depth point prevents sharing. Thus one can assign all the points to PAIRWISE DISTINCT guards, simultaneously across all odd q and every depth. They are all in the fixed quadratic character class chi(p)=1, where chi(p)=(-k/p) for even x and (-2k/p) for odd x (Legendre symbols), since k2^n=-1 modulo each covering prime. This remains true if the original LCM is odd: use the doubled period L.

Consequently, for every selection of thresholds h_q in 1,...,a_q+1, there are at least sum_q (a_q-h_q+1)(q-1) distinct guards in the UNION of the named classes p=1 mod 2 q^{h_q}, chi(p)=1. All are distinct from p0, which itself lies in every active class. This is stronger information than the corresponding scalar count for a single order.

For p<=H let B_{q,t}(H) be the primes other than p0 in those classes up to H. The exact Hall condition for existence of the RELAXED private-star assignment (forgetting the actual residue of each guard) is
```
| union_q B_{q,h_q}(H) | >= sum_q (a_q-h_q+1)(q-1)
```
for every threshold vector. Indeed threshold sets are necessary by the assignment. For sufficiency apply Hall to any set of star slots: within each q the candidate sets are nested, so extending to every slot of depth at least the smallest selected depth adds no neighbors; the threshold tests imply Hall for the original slots. This is an exact matching condition on this relaxed bank only, not a sufficient prime-cover test. It can use exact prime counts or rigorously upper-bounded CRT/character union counts; intersections must be counted once. In particular it does not require independence of named axes.

The same injection yields a height-weighted tariff: at each q,t the q-1 distinct positive primes are congruent to 1 mod 2q^t; their sum is at least (q-1)+q^{t+1}(q-1). Summing over levels gives
```
sum of guard primes >= p0 + sum_{q odd | d_p0}( a_q(q-1) + q^2(q^a_q-1) ).
```
This is simultaneous across the named axes of a single guard, not an assumption that star banks of independent private roots are disjoint.

## 2. Joint two-axis deficiency

For odd q,r dividing d_p0, choose one named level t,u on each. Vary both coordinates simultaneously as above including j=0, forming a literal q by r private grid. The restriction of any guard is empty, a complete row, a complete column, or one cell: divisibility of its order by q^t and r^u determines which. Other guards cannot contain the origin. Let A distinct rows and B distinct columns be covered by whole-row and whole-column guards. Then A<=q-1 and B<=r-1. The remaining (q-A)(r-B) cells, including the origin, require distinct guards with BOTH q^t and r^u dividing their orders. In total the grid needs at least
```
A+B+(q-A)(r-B)
  = q+r-1+(q-A-1)(r-B-1)
```
guards. This inequality is sharp in the abstract grid model (take the named lines and one singleton per remaining cell), not necessarily in physical prime arithmetic. Every joint guard has p=1 mod 2q^t r^u and chi(p)=1, so any upper bound on that AP population at height H also bounds the rectangular deficit. This retains the joint height cost even when marginal Sun fees agree.

## 3. Concrete signed -257 alternatives for k=24737

Use the exact independently checked [three literal blocks](https://github.com/eliottcassidy2000/each-problem/commit/248115cf2f25ffef3444cbf9eeabba544e9a8331). In every minimal subcover at least one guard covering signed -257 has order with ONE of the following full prime banks. The divided-annihilator gcd=1 tests are essential: within each bank ALL named primes divide that SAME actual order. These are not separate unrelated existential axes.

```
bank                                   disjoint star total (incl seed)   sum-prime lower bound (incl seed)
199,18749,1201905241                    1201924187                        1736243714396080956381804955
722375294597052098003983                722375294597052098003983          376954258331558766052148999049995368454062389927675221207358391763610747
529629939131,1597784318077602646813     1597784318607232585943             4079007116341289812483697244531189976107185056779809680348847707
```

Here only one level per named prime is charged, and p0>=1+2 product(q). All numbers can be checked by the following exact integer formulas:
```python
from math import prod
banks=[(199,18749,1201905241),(722375294597052098003983,),
       (529629939131,1597784318077602646813)]
for Q in banks:
    print(1+sum(q-1 for q in Q),1+2*prod(Q)+sum((q-1)*(1+q*q) for q in Q))
```
The larger global lower bound from the 15-menu additive cyclic-cover theorem uses the entire irredundant cover and need not be additive with these local stars. This theorem gives different, explicitly disjoint physical populations with a common parity and a two-axis deficiency law. No positive prime witness or unrestricted minimality proof.

Archive connections: [two-ended checkpoint banks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d) keep endpoints rather than one aggregate; [hidden-cycle lift span](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguishes joint support from marginals; [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352) motivates the finite CRT star. The local matching and grid calculations are proofs; these cross-topic links are inspiration.
