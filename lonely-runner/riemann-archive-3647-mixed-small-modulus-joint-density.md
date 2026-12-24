# S233: the actual joint mixed-modulus residue density

Rotation 83/5047; index 3647. [Opus July 11 S233](https://github.com/eliottcassidy2000/math/commit/9d430d0b8a18b2dfe01a63e326e1cb1a7d5d73b4) has a correct elementary bucket A: 14 divides no speed => t=1/14 is good. Its remaining claimed universal small-bounded clean ruler for bucket B is false, as [pass79](https://github.com/eliottcassidy2000/each-problem/commit/4edb544faef6962793bc45c52422a49756a5b278) shows even for arbitrary finite dissociation. The [pass81](https://github.com/eliottcassidy2000/each-problem/commit/6e67c90ffa84d2d3ae49206af24f42c6e86db00d) finite-height witness is also in bucket B. Neither disproves the lonely runner conjecture. Here we retain the valid elementary bucket and exactly count its union with the strongest signed prime-power bank thus far, plus all other q<=14. The missing information is named subset overlap, not another independent local density.

## Reduction to three coupled tests

Let V_d subset of [13] be the labels whose speeds are divisible by d. For q<=14, t=1/q is good iff V_q is empty, since every nonzero residue is safe. Consequently all q<=14 lack any live multiplier iff the nine sets V_8,V_9,V_5,V_7,V_11,V_13,V_10,V_12,V_14 are all nonempty. These are precisely the maximal divisibility obligations in 2..14. Each other denominator divides one of them. We already enforce the first six on failure of the prime and prime-power bank of [pass82](https://github.com/eliottcassidy2000/each-problem/commit/70c873f2f630f18eac1efb9226d17ba0a455d652): that uses all prime denominators <=41 and powers 4,8,9 (live) and 16,25,27 (signed). For the remaining three tests, exact equalities:
```
V_10 = V_2 intersect V_5
V_12 = V_4 intersect V_3
V_14 = V_2 intersect V_7
```
with V_4 subset V_2. Nonempty intersections are the three remaining obstructions. Failure at the prime powers, even at *all* the prime factors of q, does not imply the mixed intersection exists.

## Named-overlap theorem

Let A_(s,t) count labelled residue vectors mod16 with local primitivity, failure of all lower powers and B5(16)<=0, and |V_2|=s, |V_4|=t. Let B_i count analogous mod27 vectors (all lower powers fail and B5(27)<=0), with |V_3|=i. Let C_j be mod25 with |V_5|=j, all lower powers fail and B5(25)<=0. D_k=binom(13,k)6^(13-k), k=1..12, is the locally primitive failure count mod7 with |V_7|=k. The A,B,C arrays are obtained from pass82's same transfer by keeping the indicated valuation totals when aggregating the final states. Their sums are respectively 3479353748462592, 1729689052145014818, 617796862191976740, 83828316390 for D. There are 78 nonzero A entries, 12 distinct B_i and 12 distinct C_j; a more refined B_{i,l} has 78 states.

Define H(s,j)=1-binom(13-s,j)/binom(13,j), with out-of-range numerator zero. Conditional on the 2-adic residue vector and each odd-block occupancy count, the labelled subsets V_3,V_5,V_7 are independent uniform subsets of the specified cardinalities. Proof: CRT gives independent prime-power blocks, and all local pass/fail conditions and counts are invariant under *every* permutation of the 13 runner labels. Conditional uniformity of the marked subsets is exactly this permutation invariance. This argument does not assume independence of divisibility by 2 and 4 within one block. Therefore the exact joint number (or equivalently a rational weighted count summing conditional probabilities, necessarily integral after aggregation) of primitive-local tuples failing the signed prime-power bank AND every q<=14 is
```
J = sum_(s,t) A_(s,t) *
        (sum_i B_i H(t,i)) *
        (sum_j C_j H(s,j)) *
        (sum_k D_k H(s,k)).
```
This is a sum over the dyadic profile, not a product of the global marginal mixed-failure proportions. A fixed named 2-adic set supplies the common context for all three tests.

For conditional probability relative to failure of the four component blocks, divide by (sum A)(sum B)(sum C)(sum D). For unconditional primitive-block density divide by
(16^13-8^13)(27^13-9^13)(25^13-5^13)(7^13-1).
The other prime factors in the through-41 bank are unchanged and genuinely independent.

The exact rational four-block densities are:
- Before the mixed tests: 1043795904262754469007749602754329406195121272812411149 / 8823534228756942163596172794385280794440499200000000000 = 0.11829680456850274.
- After all three: 73028865718279857867883455051517222645947606967780829051 / 1191177120882187192085483327242012907249467392000000000000 = 0.06130815009626326.

Conditional failure fractions:
- q14 only: 0.7347360724169623
- q12 only: 0.7894888963537173
- q10 only: 0.8592136165043559
- all three jointly: 0.5182570257911002 (NOT product of preceding three).

Thus after adding only q14 to the signed prime-power bank, overall limiting primitive residual density decreases from 0.00011746316845140114 to 0.00008630442704163451. Adding every q<=14 decreases it to **0.00006087611232162215**, a 48.1743% additional reduction. All numbers are exact rational products evaluated in decimals. These are certificate failure densities, not densities of actual counterexamples. q<=14 uses direct live witnesses, not the stricter B5-positive criterion.

### Independent exact control

For n=1..5, fix each nested dyadic pair of cardinalities 0<=t<=s<=n, enumerate the three odd-prime subsets X,Y,Z independently over all 2^n subsets, and tabulate their sizes for the event X intersects V4 and Y,Z intersect V2. Literal counts match
(binom(n,i)-binom(n-t,i)) (binom(n,j)-binom(n-s,j)) (binom(n,k)-binom(n-s,k)).
7,237 exact cardinality-bin comparisons. The n13 arrays arise from the exact multinomial DP in pass82, with the new output grouping (Z_2,Z_4), Z_3 and Z_5; no simulation is needed. The 78-profile dyadic sum is sufficient and reflects the shared context.

The next question is how to price nonzero overlap in mixed q=15..28: e.g. q21 requires exact joint unit shell loads as well as zero multiplicities V21. Conditional exchangeability on cardinalities alone does not determine those higher joint signatures. This is a precise frontier, not an unrestricted closure.

## Structural connections

- [Path stabilizers and integral golden mark](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-orbit-stabilizer-path-budget-and-golden-mark.md): marked relabeling can preserve a detector absent from coarse power traces. Here symmetric-group invariance ensures uniform conditional labelled subsets, but an actual shared dyadic mark is still needed. This is a different, exact instance of retained order information.
- [S155 closed-grid to prime-power factorization](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s155-closed-grid-to-crt-factorization.md): the mixed clocks have to be checked before declaring CRT independence. Our exact overlap sum converts that principle into a finite conditional primitive-density law.
- [27 pure cubic depth vs Hamming-six scale](https://github.com/eliottcassidy2000/numerology/blob/main/27/20261214-pure-cubic-depth-and-hamming-six-owner-scale.md): THM-993 separates named layers 1,3,9,27; the distinct Gilbreath cubic onset is a numerical echo. Here the named valuation tier 3 is precisely the one that couples to the 4-layer, not the full 27 clock. No transfer of unrelated estimates is claimed.
- [Peer S55](https://github.com/eliottcassidy2000/each-problem/commit/16ee1c454e6ab750d4ccdb9d0f6bfaca1af95209) obtains exact decoupling conditional on shared gcd and extra unit-prime marks. Our shared 2-adic subset plays that conditioning role. [S226 integral inverse](https://github.com/eliottcassidy2000/each-problem/commit/e2a9dd1fde845f18076a252b6ec5301722a314a6) is complementary: its marked dyadic row retains wild information; here just two nested sizes suffice for the zero-only mixed observer.
