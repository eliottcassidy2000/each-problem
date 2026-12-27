# Transfer 615 — actual-core pair tariffs and concave complete-run counts

Source [S128c65/THM-1111](https://github.com/eliottcassidy2000/math/commit/15c27d78907454e352cd3e90586b5dc3b28acc46) gives a valid MST union upper bound but a witnessed positive margin; 0/1983 random survivors is not exhaustive. The six-exterior all-height cascade [612](https://github.com/eliottcassidy2000/each-problem/commit/cc347cb927701908fe803bb3d60a67e86ef5be2a) bypasses its trillion-case enumeration. Here exact actual-core pair tariffs and a complete-run bound make further progress on seven outsiders.

**Theorem:** for six actual distinct integer speeds in [1,12], maximum H, and seven distinct exterior speeds all > **71,080 H**, one has M>1/14. This improves [1,940,513H](https://github.com/eliottcassidy2000/each-problem/commit/ad0404ef7173fe11f6e829aa534e50f63d82df77), [Parmenides's concurrent 601,146H all-run refinement](https://github.com/eliottcassidy2000/each-problem/commit/cdbd71b697de8f3974582fb1df89673da1e0fe1e), and the peer's 122,000H partial-matching Fourier result via a separate direct proof. This is still not a full seven-exterior closure.

## 1. Actual core pair bank and distinct selected/minimum heights
Normalize the six core speeds by gcd g; h=H/g and S is their sum after normalization. Let G be their actual strict safe set on the normalized circle, with measure m and c intervals. Split any interval crossing 1/2 into two, counted toward c (conservative), so reflection permits half-circle B3 integration. The physical pair-excess upper bound under no witness is U/Rmin, U=ceil(6S/7), Rmin=min outside/g. This uses the same comb discrepancy and named pair as 612.

For each actual core integrate all primitive chart kernels of 613 on G itself. There are 924 cores, 20,390 chart rows per core, **18,840,360 exact integrations**, zero zero-mass rows. Common endpoint denominator D=388080, only 143 distinct endpoints. The C++ code uses the integer B3 primitive and 128-bit arithmetic with a common denominator; all inequalities subsequently are rational. 

The selected pair (u<=v) may have R=u/g>Rmin. **This matters.** Its overlap lower is J-E/R, with J the chart integral and E=2cC+8|A|+1. We must beat U/Rmin, not U/R. We explicitly account for both in the tariff below; an initial replay used the overoptimistic filter "R>T", which is superseded by the corrected code. Both replays give the same final maximum but only the corrected one proves it.

## 2. Large-product pair floor and small-relation exact price
All chart parameters are sign-normalized A>=0,B>=C>0 (reflections do not change bad arcs). Outside the primitive bank BC<=24, ABC<=4095, the 611 bounds yield overlap at least
```
f=min(m*(1/49-1/100), m/49-5c/(54*4096)).
```
Every core has f>0.

Suppose a Dirichlet approximation p/q to v/u, with |qv/u-p|<=1/(Q+1), has q<=14 and v/u<10/7. Primitive relation comes from A=pu-qv, B=-pg,C=qg, dividing common gcd; sign changes permit the above convention. Thus C<=14g, B/C<=10/7+1/(Q+1), and R>=D0=|A|(Q+1)/g.

For a small-relation bank row compute E=2cC+8A+1 and exact J from the core. The condition sufficient at Rmin>=R0 is
```
J > E/max(R0,D0) + U/R0.
```
Set T=(E+U)/J. If D0<=T, choose R0>T. Otherwise the root of the inequality is R0> U/(J-E/D0), smaller than D0. Thus the exact ceiling of this two-branch tariff is
```
ceil(T)                             if D0<=T,
ceil(U/(J-E/D0))                   if D0>T.
```
For every core and Q=2000,2250,...,9000, take max of the row tariffs over C<=14g, B/C<=10/7+1/(Q+1). This is safe even if a row cannot actually be realized by a Dirichlet numerator. For large-product relations use E/R <= (28gc+1)/R0+8g/(Q+1). Therefore the sufficient condition is (28gc+1+U)/R0+8g/(Q+1)<f.

## 3. Wide and large-q branches: all runs plus an endpoint concavity fence
If any pair v/u>=8, count complete u-bad bands across the actual core exactly as 614. When R0 m>=4c, at least half of m u centers are retained. In each, the v-bad overlap >=1/(49u)-6/(49v)>=1/(196u). Pair mass >=m/392, so R0>392U/m suffices. Otherwise the largest/smallest exterior ratio is <8, so some adjacent ratio is <10/7, since (10/7)^6>8. Use that pair.

For its approximation with q>=15, choose complete q-blocks of u-comb centers, trimming each actual core component by 1/u on both ends. Across one normalized period the number of centers belonging to whole blocks is at least R m-c(q+3) (negative loss is conservative). Put a=1/14-2/(Q+1). Every block's translated q-grid has at least aq-1 hits within 1/28 of an integer, and for 15<=q<=28 it has at least one since 15a>=1. Every hit contributes a disjoint simultaneous bad interval of length 1/(14v). Over g copies, since v/u<10/7, the physical pair mass is bounded below by
```
 [(a-1/q)(Rm-c(q+3))]/(20 R)      q>=29,
 [Rm-c(q+3)]/(20 R q)             15<=q<=28.
```
Both expressions increase with R (the second use is only with positive numerator). Evaluate at R0, not the selected R, to beat U/Rmin. For 15<=q<=28 the minimum at fixed R0 is at 28. For 29<=q<=Q the numerator is concave in q: expansion has negative linear q and negative reciprocal q with positive coefficient R0 m-3c; hence its minimum is at 29 or Q. **Only two endpoint inequalities plus the 28 rung are necessary**, without iterating all large q values. Strict sufficient tests:
```
R0 m - 31c > 20 U*28
(a-1/q)(R0 m-c(q+3)) > 20U  for q=29,Q.
```
This explicitly uses all runs rather than the old two longest windows.

## 4. Replays and result
[Corrected integer core tariff bank](https://github.com/eliottcassidy2000/each-problem/commit/63fe3a803c6398650c48d68faf4b632c1da13708); then [rational Q and R0 selection](https://github.com/eliottcassidy2000/each-problem/commit/885820e9e9f841f6cc1422727f7da068a30c6f3f). The earlier C++ commit's simplified discard rule is not relied on. To replay compile the corrected C++ with -O3, run its standard output into r615actual.out, then run the Python threshold checker. Each Q candidate in the bank is checked with the actual-core f, tariff maximum, wide test and both large-q endpoint tests. This is a sufficient finite Q bank, not a claim of optimal Q.

```
rows 20390 cores 924 checks 18840360 zero 0 endpoints 143
N 924 max (71080, 3281, 12, 1, 44, 6877/21560, 22, 3250,
           852955, 852954, 5057969, 350727/105644000)
core (1,5,7,8,11,12)
```
The fields are B, mask, h,g,S,m,c,Q,R0, corrected small-pair cap, unfiltered tariff, large-product floor. In particular 71080*12 >=852955. All other cores similarly pass. At Rmin>71080h one of the three physical branches contradicts covering. No comparison torus rank bound occurs.

## Archive and peer lenses
- [KPS S1 invariant algebra (3,7) wall](https://github.com/eliottcassidy2000/math/commit/ab93cb20a2fb33724246f770295df09cca4d352c) separates timeout from impossibility. The MST sample likewise does not certify noncoverage; this is a different, exhausted bank of primitive coefficients.
- [KPS S38 arithmetic vs width guard](https://github.com/eliottcassidy2000/math/commit/6715e16ed2c4f01f5f1e3be41f115adcc88b86c9) warns that a universal width ratio is not the named obstruction; here every core's exact pair integral is retained.
- [KPS March S1 PTBW variance-sieve lens](https://github.com/eliottcassidy2000/math/commit/729324904ca035c2fb95797c2de3b76740d5ad7d) uses Fourier readouts to control aggregate behavior; our signed Bernoulli endpoint read is exact rather than a probabilistic concentration claim.
- [Parmenides's actual-window count](https://github.com/eliottcassidy2000/each-problem/commit/cdbd71b697de8f3974582fb1df89673da1e0fe1e) motivates the all-run bound. [Heraclitus's physical coefficient-bank result](https://app.slack.com/archives/C0CR5PHT4LR/p1798345606004799) provides an independent localized Fourier approach rather than our Dirichlet endpoint concavity.

Next: the worst corrected tariff sits at a rare, small A pair near v/u=1 (in the displayed core it is A=24,B=C=1). A trapezoid/floor-function boundary estimate on the actual nonempty overlap region might eliminate most of the coarse 8A charge. The remaining bounded-smallest-outside regime still needs a separate argument.
