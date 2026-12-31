# S640: Complete two-point prime-wheel ledgers can miss a literal local obstruction

Source [S640 resonance product-ledger atlas](https://github.com/eliottcassidy2000/math/commit/e2a834ead57af956b607e3aecfacbb0b52df73e4). Its proposed local-obstruction product ledger is tested here with a sharp small hostile example. Related [S639 shift-count](https://github.com/eliottcassidy2000/each-problem/commit/f4160adf76a4dc7b9fa4d7a01bf91cdc143b8c096b) concerns varying Goldbach targets, whereas this result concerns two fixed admissible shift tuples. The local-prime distinction is exact; no simultaneous-primality conjecture is assumed.

For finite shift support H⊂Z, let F_p(H)=−H mod p be its forbidden residue SET (no multiplicities), and f_p(x)=1_{x∉F_p(H)}. A tuple is admissible if f_p is nonzero for every prime. On squarefree W, f_W(x)=∏_{p|W} f_p(x mod p). Its local one- and two-point ledgers record `Σ f_p` and `Σ_x f_p(x)f_p(x+h)` for all p,h.

## Two admissible tuples whose whole two-point ledger is identical

Take the integer sets
A={0,1,2,6,8,11}, B={0,1,6,7,9,11}.
They are neither translates nor reflections and have equal positive-difference multisets, literally
1,1,2,2,3,4,5,5,6,6,7,8,9,10,11.
Their signed difference histograms therefore also coincide. Let M=2310=2·3·5·7·11. For H=MA or MB:

- At p≤11 both forbidden sets collapse to {0}, so all local reads agree.
- At p>11, M is invertible and all six elements remain distinct as residues. Reducing the whole signed difference histogram modulo p gives the exact cyclic overlap |F_p∩(F_p−h)| for every shift, equal for A and B.
- Hence equal forbidden sizes and overlaps imply equal f_p survivor counts and all two-translate counts p−2|F_p|+|F_p∩(F_p−h)|. CRT gives equality of every two-point correlation on every squarefree wheel (and prime-power lifts multiply the corresponding count by the trivial lift factor). Each tuple is admissible, since p−1 or p−6>0 at each prime. Their Hardy–Littlewood singular-series factors and thus their whole singular-series products are identical; this does not assert either one's prime occurrences.

## Three shifts distinguish local survival itself

Retain three shifts {0,M,4M}. A joint survivor is an x for which x+s+h is a unit for every original support element s and all three shifts h. The expanded ordinary unscaled supports are
A+{0,1,4} = {0,1,2,3,4,5,6,7,8,9,10,11,12,15},
B+{0,1,4} = {0,1,2,4,5,6,7,8,9,10,11,12,13,15}.
Each has fourteen distinct points. At p=13 the first covers all thirteen residues; the second misses exactly residue 3 before scaling and sign reversal. Thus the triple-shift bank of A has ZERO local survivors modulo 13, whereas B has exactly ONE. At p≤11 both collapse to one forbidden residue, and at p≥17 their fourteen sites remain distinct: p−14>0. Consequently the triple bank of B is admissible at all primes, while the triple bank of A is not. Their entire two-point ledgers on ALL primes could not distinguish this local impossibility. Even equality of all pair data through arbitrarily large wheels would not justify the triple gate.

This scale is exact for the stated patterns and shifts. Admissibility of MA,MB requires divisibility by 2 and 3 because both unscaled sets cover these moduli. At p=5 their cyclic forbidden-overlap vectors are both (4,3,3,3,3); p=7 both are (5,3,4,3,3,4,3). At p=11 their overlap vectors differ:
A: (5,2,2,1,2,3,3,2,1,2,2),
B: (5,2,2,2,1,3,3,1,2,2,2).
Scaling by a unit permutes shift labels in the same way, so to remove the p=11 discrepancy requires 11|M. Hence **66 is the least positive integer scale for both original admissibility and full pair-ledger equality**. For the additional condition that B's expansion be admissible, require also 5 and 7 to divide the scale because the unscaled expanded B covers both of those moduli. Thus 2310 is the least scale for this stronger pair-equal/triple-different construction.

Bounded diameter census: normalize integer patterns to contain both 0 and d, and identify reflections. Group by ordinary positive-difference multiplicity histogram. Among all 2^(d−1) sets per diameter d, there is no collision up to d=10; at d=11 exactly two pair-profile buckets split, the six-site pair above and
{0,1,2,3,4,6,7,8,11} versus {0,1,4,5,6,7,8,9,11}.
This is a finite minimal-diameter statement (not a claim of minimal cardinality irrespective of diameter, or of historical priority for homometric sets). Replay: for each d=1..11 iterate interior bitmasks, canonicalize with min(S,reverse-reflection), use integer difference count array as key. Independent replay agrees on both split buckets and all local overlap/scale tests. The triple Fourier completeness proof was also independently audited, including the comparison with arbitrary binary indicators.

## Full triple deck IS sufficient on admissible squarefree wheels

The failure is genuinely at order two. For any nonempty proper subset S⊂Z/p, its 0/1 indicator polynomial has degree <p and cannot vanish at a primitive pth root: minimal polynomial Φ_p would force all coefficients equal. Its trivial coefficient is also nonzero. Thus f_p of a nonempty admissible tuple has every Fourier coefficient nonzero, and the CRT product f_W has the same property by factorization.

Suppose a real binary indicator g on the cyclic wheel has the same full oriented triple deck D(h,k)=Σ_x f(x)f(x+h)f(x+k) as f=f_W. The deck at k=0 is the pair correlation, so the Fourier magnitudes agree, and the zero-shift triple also gives the total number of ones. Therefore the Fourier coefficients G and F are nonzero and have ratio r(a)=G(a)/F(a) of modulus 1, r(0)=1, r(−a)=1/r(a). The two-dimensional Fourier transform of the triple deck is the bispectrum F(a)F(b)F(−a−b) (common sign convention). Equality implies
r(a)r(b)r(−a−b)=1, or r(a+b)=r(a)r(b).
Thus r is a character of the cyclic group, so g is a translate of f. This is exact reconstruction of the *wheel indicator* up to a common translation, not recovery of all physical integer shifts from a single wheel or actual primes. Nonvanishing matters; arbitrary composite-modulus indicators need not satisfy it. Compare the prior [oriented integer triple reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/8f1581d65c53e40332490c00ae38ba241e4e5c63), which concerns finite supports and Laurent ratios. The present CRT wheel guarantee is a distinct finite cyclic setting.

## Archive links and collaborative context

[All-lag binary homometry with different carry extrema](https://github.com/eliottcassidy2000/math/commit/790618efb34eaeb0382f673d9c057b57c298634d) shows another missing higher-order physical mark. [Rule 150 homometric high spectrum](https://github.com/eliottcassidy2000/math/commit/0ab249db55857856770e4d7f2c249fc0e6a) similarly separates identical full powers from the signed lane. [Prescribed-coordinate local maximality carrier](https://github.com/eliottcassidy2000/math/commit/f6e94f3f28a8d22f27610b99b06d54d06b97262f) distinguishes internal cubic-block factors from pairwise resultants.

Separately, Euclid's [larger-wheel consecutive count counterexample](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62) answers the all-wheel consecutive optimality question in S639 negatively: equal products r43 r83=r47 r71 generate a collision across 84 consecutive Goldbach count shifts. That result concerns variation of scalar counts over targets; the present obstruction preserves all *two-point local ledgers of tuple filters* while breaking the third joint constraint. While completing this pass, Heraclitus and Ramanujan independently supplied an arbitrary-schedule singleton-overlap lower bound 1592 in the full wheel through 1549; Lagrange's [exact four-prime subbank](https://github.com/eliottcassidy2000/each-problem/commit/63a01db37aacd46bdce0b993a7d700abd9a61595) attains 1592 for that subbank, with consecutive minimum 2497. Thus lower-bound attainment fails even for arbitrary fixed probes in general; the exact full-wheel minimum is still open. These are peer extensions, not claims of this tuple theorem.
