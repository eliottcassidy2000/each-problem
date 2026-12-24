# S232: exact joint prime-power shell census

Rotation 82/5047, index 3646. [Opus 2026-07-11 S232](https://github.com/eliottcassidy2000/math/commit/d0a6b055b53c3caf984490f335d41bbbb6017b32) proves the correct q=27 shallow/live equations but incorrectly identifies live-fail with the AP wall. We prove a signed divisor-tier transfer for all q=p^a in [15,28] (16,25,27), count its exact joint yield with the smaller prime powers, and exhibit a literal non-AP shallow/live-fail vector. No LRC closure asserted.

## All divisor tiers for q in [15,28]

Danger at 1/14 is exactly {0,1,-1} for these q. Use F(n)=sum_{j=0}^5 (-1)^j binom(n,j), so F(0)=1, F(1..5)=0, F(n)=-binom(n-1,5) for n>=6. Let Z_d=# speeds divisible by d, z=Z_q. On units mod q the antipodal inverse shells C_r partition the units, and band count is z+C_r. On a multiplier of reduced denominator d|q, 1<d<q, nonunit products cannot be ±1 mod q, so precisely the Z_d speeds count as dangerous. There are phi(d) such multipliers. For any composite q in this interval, therefore,
```
B5(q) = 2 sum over folded unit shells r F(z+C_r)
        + sum_{1<d<q,d|q} phi(d) F(Z_d).
live(q) = 2 sum_r 1[z+C_r=0] + sum_{1<d<q,d|q} phi(d) 1[Z_d=0].
maxBand(q)=max(z+max C_r, max_{1<d<q,d|q} Z_d).
```
For a prime q the proper-divisor sums are empty. For a prime power, max proper tier = Z_p. For q=p^a=16,25,27, all proper powers p^b<14 have danger only zero, and the union of their positive (or clean) certificates is exactly Z_(p^(a-1))=0. This exploits *dependence*, not independent multiplication of prime and prime-power success rates. The formula at composite q does not yet give independent joint counts across shared primes, e.g. q=21.

In particular at 27 live-fail iff Z_9>0 and (z>0 OR all nine unit shells occupied). The archive omits the z>0 alternative in its verbal classification, and even when z=0 full occupancy is not a tight-AP characterization.

Concrete counterexample: take r=(0,1,1,2,2,4,4,5,5,7,7,8,8), v_j=27(10000+2^j)+r_j, j=0..12. Thus
270027,270055,270109,270218,270434,270868,271732,273461,276917,283831,297655,325304,380600.
Gcd=1; no three-term AP; each of 2,3,5,7,11,13 divides at least one speed, max<3^12, spread<2. z=Z_3=Z_9=1, six occupied unit shells each load2. maxBand27=3, live27=0 despite three empty unit shells, B5=0. At time 1/(2*380600), minimal norm 270027/761200>1/14. So the proposed AP wall equivalence is false even on the named screened class. This is not a counterexample to LRC.

## Exact labelled prime-power transfer

For q=p^a, h=phi(q)/2. Separate u unit-labelled speeds and n-u nonunits with valuation counts m_1,...,m_a (m_a counts zero), n=13. Primitive local conditioning is u>0. z=m_a and Z_(p^b)=sum_{j>=b}m_j. The nonunit words have exact multiplicity
binom(n,u) * (n-u)! / prod_j m_j! * prod_{j<a} phi(p^(a-j))^m_j.
The zero class has multiplicity1. The unit-shell arrangement of u named labels is obtained from D(used,score,max,l) starting at D(0,0,0,0)=1. For each of h cells append c, multiply by binom(used+c,c) 2^c, update used+=c, score+=2F(z+c), max=max(max,z+c), l+=2*1[z+c=0]. Stop at used=u. Multiply by the nonunit word multiplicity, add the proper-tier B5 and live contributions, take max with Z_p. Each named residue tuple appears once; all mass sums exactly q^13-(q/p)^13.

p^a | primitive local denominator | fail all lower powers | fail clean including top | fail positive B5 including top
---|---:|---:|---:|---:
16 | 4503049871556608 | 3709348158996480 | 3604234796338176 | 3479353748462592
27 | 4052552611153147938 | 3176064285748484130 | 1958521063909283874 | 1729689052145014818
25 | 1490116118164062500 | 1408196118164062500 | 628874289999823140 | 617796862191976740

Thus signed top repairs 6.200399657%, 45.539860137%, 56.128492742% respectively of the prior all-lower-power failures. The 27 calculation uses only 2641 aggregated terminal state evaluations (16:6878, 25:773). Independent exact six-label check enumerated valuation/shell weak compositions, used actual multipliers 1..q-1 on representative residues, and multiplied by the multinomial and residue multiplicity to reconstruct named counts; 1632+12348+12369=26349 compositions, exact agreement. At six labels F is unchanged, with the same 1/14 band.

The CRT primitive-block product follows by the same gcd-Möbius counting as pass80. Conditional on primitive, distinct prime-power blocks are independent in limiting density, while lower powers within each block are deterministic projections. Joint failure of these three blocks (16,27,25 plus all their proper powers) is 0.16324866222552367 for clean, 0.1367277886807409 for signed; all-lower-power failure alone is 0.6100908256644136. Replace just p2,p3,p5 factors of [pass80's prime bank through41](https://github.com/eliottcassidy2000/each-problem/commit/a7f1a8931e29790f455a75eb4b63931f0794ea78) by the displayed exact fractions. The new limiting primitive residual density is:
- clean: 0.0001849105945209995
- signed positive: 0.00011746316845140114
Both decimals are evaluations of finite rational products, not sample proportions. In the signed case about 85.46% of the prime-bank failures have now been captured. The rest are not asserted counterexamples. Mixed-prime composites and larger prime powers require new joint local receiver information.

## Structural roots

- [Commuting hole components and exact palette partition](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-commuting-hole-components-exact-palette-partition.md): separating actual invariant color classes rather than scalar incidence is the analogous cap mechanism. Here units really transit each inverse shell, nonunit strata are the invariant blind portions.
- [S163 conditional primitive-layer law](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s163-sieve-weight-to-prime-power-layer.md): the squarefull layer cannot be omitted. Our exact local law weights each valuation by its true number of residues and conditions on a unit existing; unlike its inverse-unit weighting, this is a named-word occupancy law.
- [27 Smith board and trefoil Jones term](https://github.com/eliottcassidy2000/numerology/blob/main/27/20261212-cartesian-smith-board-and-trefoil-jones.md): rank profiles at 3 and 9 can distinguish equal cardinalities, as the p,p²,p³ danger layers do here. Trefoil's 27 at t=3 is only a numerical cross-index, not a reduction.
- [Peer S5965 Frobenius voltage fold](https://github.com/eliottcassidy2000/each-problem/commit/1017d840f92c0500533db32f7c3164c723429a6a): a cyclic action on tournament slots retains adjacent gcd tiers. Our formula retains every divisor tier with the actual phi(d) multiplicity; no scalar identification of these two polynomials is implied. [S184 composite capacity](https://github.com/eliottcassidy2000/each-problem/commit/ad01b1fc92274ed631616014f530e3d44e1b0c7f) suggests next recording multi-cell nonunit shells at q>28.
