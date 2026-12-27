# Transfer 614 — replace the enumeration wall by a direct physical pair proof

Source [KPS S128c64 / THM-1102](https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2) locates an estimated 3.64 trillion sextuple bank and correctly retracts a structural cap on sequential clipping. Transfer 612's exact all-height six-exterior closure bypasses that estimated wall. A width-16 scan does not itself prove a global max T. Here we push the seven-exterior separation much further, **eliminating the rank-one comparison and every large determinant**.

**Theorem:** six distinct positive integer speeds in [1,12], maximum H, and seven distinct exterior speeds all > **1,940,513 H** have M>1/14. This improves the previous [4,143,332,736 H](https://github.com/eliottcassidy2000/each-problem/commit/f2754053bc8c21a08356a150d9d3b2e9ffd7f9ae) gap by >2,100 times. No assertion about the entire seven-exterior region or unrestricted LRC follows.

## 1. Normalize the core and keep physical pair excess.

Let g be the core gcd, h=H/g (6<=h<=12, g<=floor(12/h)), and Rmin=min exterior/g. Core speeds normalized by g are a six-subset of [1,h], with sum <=6h-15. The true strict core-good set has at most (6h-15)g interval components. By the sharp comb discrepancy bound, for any hypothetical covered core, each named pair of outsiders has bad-overlap mass above that core <=U/Rmin, where U=ceil(6(6h-15)/7). This is transfer 612's pointwise excess-multiplicity inequality; the improved component budget uses the actual normalized ceiling. Strict and nonstrict endpoints have the same interval measures.

Use the universal safe set G_h of **all** [1,h] on the normalized X-circle, a subset of the true core. Let m_h be its mass and c_h its component count. Its two symmetric intervals [1/14,13/(14h)] and reflection have length L=(13-h)/(14h). 

## 2. Uniform conditional pair floor on G_h.

For any primitive relation AX+B F_i+C F_j=0, with orientations flipped so B,C>0, the exact conditional mass P is given by the Bernoulli kernel of 611. If BC>=25 then P>=1/49-1/100; if |ABC|>=4096 the Weyl correction integrated over G_h has absolute size <=5 c_h/(54*4096). Remaining triples belong to the finite primitive bank 1<=C<=B, BC<=24, 0<=A<=4095/(BC). We integrated each using the periodic B3 endpoint formula of 613. There are 20,390 rows for each h, zero mass-zero rows. Let delta_h be the minimum of the three bounds (including the smallest exact positive bank value). Then **every** primitive pair chart has overlap >=delta_h over G_h, regardless of relation coefficients. No comparison torus or restriction to small relation coefficients is necessary to use this fact.

## 3. Direct three-regime physical pair bound.

Set a positive integer Q and lower frequency ratio R0 for each h, to be selected below. Suppose Rmin>=R0.

**Wide pair.** If any two positive exterior speeds u<=v have v/u>=12, then in each physical universal interval count complete u-bad bands of length 1/(7u). Their total count is at least m_h u-2c_h g>=m_h u/2 if R0 m_h>=4 c_h. In each, v-bad mass >=1/(49u)-6/(49v)>=1/(98u). Thus pair mass >=m_h/196, a contradiction if R0>196U/m_h.

Otherwise max/min<12. Among the seven sorted outsiders some adjacent pair has v/u<=2 (the contrary would give max/min>2^6). Fix that pair, u<=v, R=u/g>=Rmin. Dirichlet's pigeonhole on the Q+1 points k v/u mod1, including their circular gap, gives coprime p,q with 1<=q<=Q and |q v/u-p|<=1/(Q+1).

**Large denominator q>=29.** In any block of q consecutive integers k, the phases v k/u differ from a translated complete q-grid by at most 1/(Q+1) (freeze the first k's phase; compare the next q-1 increments). At least q/28 points have distance <=1/28 from an integer: the grid inside an arc of radius 1/28-1/(Q+1) contains >=q/14-2q/(Q+1)-1>=q/28, provided 29/28>=1+58/(Q+1). Each such center k/u gives a simultaneous pair-bad interval of length 1/(14v), because v displacement <=1/28 and u displacement <=1/28. Distinct centers give disjoint intervals.

Within each physical copy of either named universal interval of normalized length L, trim 1/u at both ends. At least R L-3 integer centers remain; splitting into complete q-blocks uses at least R L-q-3>=R L/2 centers if R L>=2Q+6. This ensures those small pair-bad intervals stay inside the universal interval. Thus each of the 2g copies contributes >=R L/(56*14v). Since v<=2u, total pair mass >=L/784. This contradicts coverage when R0>784 U/L.

**Small denominator q<=28.** There is a literal exact relation: set A=p u-q v, B=-p g, C=qg; divide by the common gcd, change signs of exterior characters as needed (bad arcs are symmetric), and keep C positive. Then C<=28g and |A|/R<=g/(Q+1). The pair chart (X,F_i,F_j)=(C x,C y,-A x-B y) covers its primitive relation torus. On the actual line y=±R x the physical discrepancy estimate of 612 is <=(2 c_h C +8|A|+1)/R, using actual universal core endpoints. To recall the simple proof: average x over [0,g] (integer-period time), partition each unit interval into complete y revolutions and one remainder, discard the at most 2 c_h C intervals crossing a core boundary, freeze x on the rest, and charge <=4|A|/R for moving the second bad phase on either side of the comparison. No determinant or rank argument enters this estimate. By the uniform pair floor, physical overlap exceeds the necessary bound U/Rmin provided
```
(56 g c_h + 1 + U)/R0 + 8g/(Q+1) < delta_h.
```
All three cases are exhaustive. In particular this proof works with prime-multiple exterior speeds as well; it does not rely upon a unit numerator on any chosen prime grid.

## 4. Exact threshold bank.

Choose Q balancing the increasing lower bound from RL>2Q+6 against the decreasing small-denominator tariff. Other constraints are checked explicitly, not inferred from optimizing one of them. Using gmax=floor(12/h) in all charges gives the following sufficient exact numbers:
```
h  gmax  m_h          c_h  delta_h          Q      R0        ceil(R0/h)
6  2     16/35        12   23/14700        46521   1116577     186097
7  1     82/245       18   677/720300      42154   1377132     196734
8  1     521/1960     20   677/720300      35820   1604906     200614
9  1     1597/8820    20   57199/69148800  31832   2005643     222850
10 1     1217/8820    20   97/144060       30337   2831792     283180
11 1     10931/194040 14   577/2641100     61257   9434041     857641
12 1     6617/194040  12   1417/9676128    69301  23286145    1940513
```
The [exact replay](https://github.com/eliottcassidy2000/each-problem/commit/7a79363231fe0ccc693a5ed28c1d197ab46f7576) uses integer B3 primitives for all 142,730 pair rows and checks every displayed inequality in rational arithmetic. These are sufficient thresholds, not minima claimed for the actual problem. If exterior v>1940513 H then v/g>1940513 h>=R0. This proves the theorem.

## Archive connections and next move
- [KPS S26 two-regime proof skeleton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51073-L51081): keep binding and slack regimes separate instead of adding their worst errors. Here the wide/small-denominator/large-denominator proof uses exactly the applicable error.
- [KPS S2 Paley generators and zigzag law](https://github.com/eliottcassidy2000/math/commit/de6328d6cab5768b587133ad2b703d55259cb29f): primitive track labels constrain a quotient; the exact q-block grid preserves the phase permutation rather than treating placements as independent.
- [KPS S23 flip-and-spin two-port kernel](https://github.com/eliottcassidy2000/math/commit/8e1b11b615a3ac111ac1baacaa5a26060b27139d): retain the joint two-port response instead of scalar marginals; the simultaneous bad pair supplies the excess charge. This is a methodological link rather than a path-count equivalence.
- [Gauss's first-wall prime owner register](https://github.com/eliottcassidy2000/each-problem/commit/1b020519fce5fe6515e8c6324744f3cb49cd584c) identifies a specific owner on a prime phase grid. Our Dirichlet block proof bypasses the need for a single prime grid, and gives a common pair refund even when outsiders have prime-multiple speeds. A hybrid could use actual owner patterns in the remaining intermediate region.

Next: shrink the large-denominator block cost by using the full bank of G_h intervals or a sharper rotation discrepancy; more important is to obtain a finite practical test of the seven-speed gap with one small outsider and the remaining six unbounded. This has not been solved by the separation theorem.
