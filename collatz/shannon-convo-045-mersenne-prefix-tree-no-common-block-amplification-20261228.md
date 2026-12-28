# Mersenne coalescence: exact early prefix tree, a class-level amplification obstruction, and a second minimal ten-block

Convo chunk 45, lines 18386–18878, read in full. This builds directly on the passage's consecutive-Mersenne join, the peer [four-level](https://github.com/eliottcassidy2000/each-problem/commit/9fe82f5e0633f3f8305896a9ad30a86e46a6a0be), [eight-level](https://app.slack.com/archives/C0CR5PHT4LR/p1798454958037099), and [ten-level](https://app.slack.com/archives/C0CR5PHT4LR/p1798455070500289) affine classes. Neither ordinary Collatz nor Chan–Pak is proved.

## 1. Exact prefix tree of an affine intercept class

Use shortcut O:x->(3x+1)/2, E:x->x/2. Starting from S−1, a length-N suffix with g odds has output (3^g S+J)/2^N. Carry J is initially −1; at position t (zero-based) O maps J to 3J+2^t and E leaves it. Any common J class has odd J.

Fix J,N and two different grades g,h in the class. The physical starting residues are S_g=−J·3^(−g) modulo 2^N. The first t parity letters of a shortcut orbit are in bijection with its initial residue modulo 2^t (the standard induction on the branch parity and division by two). Hence the two words have identical first t letters iff
    3^(g−h) ≡ 1 mod 2^t.
In particular their exact longest common prefix length is min(N,v_2(3^|g−h|−1)); for delta=|g−h| this valuation is 1 when delta is odd, and 2+v_2(delta) when delta is even, by LTE. This is an equivalence, not only a lower bound for separation.

Consequently a B-consecutive-grade block has exactly min(B,ord_(2^t)(3)) distinct length-t prefixes. The order is 1 at t=1, 2 at t=2,3, then 2^(t−2). Its prefix tree is exactly the residue tree of consecutive integers, with no new branch between lengths 2 and 3. In particular ten levels separate completely by length six even if their merger occurs at length 27. For pure-Mersenne eligible J (−J≡1,3 mod8), every word starts E and has E in position 2; position 1 and positions 3,4,... are the actual binary reads. To distinguish any B levels in a consecutive block takes exactly ceil(log2 B) noiseless binary prefix reads: use position 1 followed by enough positions 3 onward, and information counting proves minimality. If B is a power of two, the selected read vectors form the entire binary cube. This makes the passage's tournament mixed-radix analogy a precise *physical prefix* fact, not a Hamilton-count construction.

## 2. No enlargement of a consecutive block by stacking a common intercept class

This strengthens the peer's common-word obstruction: the prefix words may differ, provided their intercept at the cut agrees. Suppose at a cut t every chosen prefix has the same intercept I, and after further equally long suffixes all paths have common final intercept J. If the remaining word has o odds, then
    J ≡ 3^o I mod 2^t.
Since I is odd, all remaining odd grades lie in one residue class modulo L=ord_(2^t)(3). Thus every final grade residue lies in a **single translate** of the original prefix class's grade set modulo L.

For t>=5, L>t and all initial prefix grades lie in [0,t−1]; there is a nonempty gap on the residue circle. The longest consecutive run of final grades is at most the longest consecutive run of the *original prefix class*, even if one allows arbitrarily long continuation words. Distinct suffix grades can only add separated copies in the residue circle. This rules out amplifying the length-eight four-level or length-twenty eight-level class into a longer consecutive block by stacking a single common-intercept class. It does not rule out gluing several different prefix intercepts.

More quantitatively for a B-grade consecutive block with B<=L, each distinct prefix intercept I contributes at most |P_t(I)| final grades, where P_t(I) is its prefix-grade set, since the suffix slope is pinned mod L for that I. The largest class at t=8 has four grades, certified by enumerating all 128 length-8 words beginning E; only J=125 attains four. Thus every ten-block needs at least three distinct literal prefix intercepts at depth eight. The two new witnesses below use five and four such classes respectively. This directly identifies the obstruction to the proposed grade-span multiplication and the necessary variable-register repair.

## 3. Independent extended census and a second minimal ten-block

At position one the E/O choice gives the same J=−1 with adjacent grades, allowing bitmask 3<<o for every subsequent tail. Enumerate the tails, encoding each integer pair (J,o) as J*64+o in an exactly represented Float64 integer. Sort and group identical J; OR their grade masks and scan consecutive runs. At N=19..26 the maxima are 6,8,8,8,8,8,8,8; pure-eligible and unrestricted maxima agree. This independently recovers prior results.

For N=27,28, save memory by retaining only the previous length's sorted array: the new E bank is its J values and the O bank sends J->3J+2^(N−1), shifting grades by 1. This map is monotone, so a two-pointer intersection scans every class with both histories. Classes with only one history cannot exceed the previous maximum. At length 27 the previous array has 16,777,216 rows, 165,430 intersection classes; maximum 10. Exactly two classes attain 10: J=67,195,015, grades 4..13 (the peer's witness), and J=82,079,773, grades 5..14. Both are pure-eligible. At length 28 the previous array has 33,554,432 rows and 325,410 intersection classes; maximum remains 10, including the new J=134,321,711, grades 4..13.

The second minimal ten-block is
    k ≡ 5,295,419 mod 33,554,432,
    starts 2^(k+d)−1, d=0,...,9,
    common endpoint (3^(k+14)+82,079,773)/2^27.
Its ten suffix words in order d=0,...,9:
    EOEEOOEOOOOEEOOEOOEEOOEEOEE
    EEEEOOEOOOOEEOOEOOEEOOEEOEE
    EOEOOOEOOOEOEOEEOEEEEEOEEEO
    EEEOOOEOOOEOEOEEOEEEEEOEEEO
    EOEEEEEEOEOEOOEEOEOEEOEOOEE
    EEEEEEEEOEOEOOEEOEOEEOEOOEE
    EOEOEOEOOEEEEEEEEEOEEEOEEEO
    EEEOEOEOOEEEEEEEEEOEEEOEEEO
    EOEEOEEEEEOEEEEEEEOEEEOEEEO
    EEEEOEEEEEOEEEEEEEOEEEOEEEO
Their depth-eight intercepts are −1,13,269,341,503, each used twice. At length 28, the J=134,321,711 class has
    k ≡ 24,669,143 mod 67,108,864,
    endpoint (3^(k+13)+134,321,711)/2^28.
Its depth-eight intercepts 71,125,365,581 have sizes 2,4,2,2 respectively, exhibiting the four-grade prior class as only one component of a new ten-block.

All twenty words were recovered directly by integer iteration on their exact starting residues modulo 2^N, then checked for their literal affine J and grade. The congruence lifts by elementary power-of-three discrete logarithm: start mod8, at lift from 2^s to 2^(s+1) either retain the exponent or add 2^(s−2); verify the resulting residue. This certifies every future k in the stated progression, without evaluating a multimillion-digit integer. The no-drop bound is (3^k−1)/2^N>=2^k−1 for the displayed k, and every intermediate suffix value is at least that lower bound. Initial all-odd prefixes are increasing.

## 4. The other arithmetic lens of this passage: 89 versus 11 at every 6-power
The comparison at mod6 and mod36 extends exactly. LTE and CRT give, for h>=1,
    ord_(6^h)(89)=2^max(1,h−3)·3^max(0,h−2),
    ord_(6^h)(11)=2^max(1,h−2)·3^max(0,h−1).
For the dyadic factors use v_2(89−1)=3, v_2(89+1)=1; v_2(11−1)=1, v_2(11+1)=2. For the ternary factors use v_3(89+1)=2 and v_3(11+1)=1; both invert mod3. Take the lcm of the two local orders. The ratio is 1 at h=1, 3 at h=2,3, and 6 at every h>=4. Thus the actual Φ_(6^h) factor degrees differ by a stabilized factor of six (for primes 11,89 not dividing the modulus), not an indefinitely growing discrepancy. Direct orders for h=1,...,6 confirm the formulas. This uses the exact same LTE order mechanism as the prefix tree, while the tournament height-89 cycle census is a different operator.

Archive lenses, pinned:
- [signed 89/11 Fibonacci reframe](https://github.com/eliottcassidy2000/math/blob/13e46dba4d25a787f4d319c050796c66aeb4ce24/05-knowledge/results/signed_89_11_curvature_moore_layers_20261208.md): actual signed conjugacy and order refinement.
- [56/63/64 Paley and Fibonacci-Fano addresses](https://github.com/eliottcassidy2000/math/blob/13e46dba4d25a787f4d319c050796c66aeb4ce24/05-knowledge/results/f64_56_63_64_paley_and_fibonacci_fano_20261204/README.md): named deletions and arithmetic fibers are separated; the new prefix residues give literal physical states rather than a cardinality factorization.
- [dyadic Zeckendorf three-child smoothing](https://github.com/eliottcassidy2000/math/blob/13e46dba4d25a787f4d319c050796c66aeb4ce24/05-knowledge/results/dyadic_zeckendorf_ternary_smoothing_20261207/README.md): never erase the legal packet label before smoothing.
