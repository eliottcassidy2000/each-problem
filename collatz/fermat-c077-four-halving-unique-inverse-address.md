# C077: the minimal four-halving inverse alphabet and its unique-history polynomial

**Status:** proved for bounded-exponent inverse Collatz paths through positive odd integers prime to 3, on both signs. This does not prove ordinary Collatz or Chan–Pak. Conversation source F0D0483V8P9, C077, half-open UTF-16 range [773591,785553), fully read and checksum d581282c verified. Topics read: two seven-term Fano recursion sign masks; eighth modular multiplication wedge, complementary upper/lower marks; signed 3x±1 fixed points mod 9 and powers of 3; nine unit/zero vortices; F=U+S divisor cube and folded fibers; proposed 7/4 mean halving threshold. The 7/4 threshold is not a consequence of local branching frequencies.

Let σ=±1, let x,y be positive odd integers not divisible by 3, and write a legal odd-to-odd edge y=(3x+σ)/2^k, k≥1, with k the exact 2-adic valuation. We retain the unit condition at EVERY vertex, including the first. A finite depth-r inverse word is the sequence of k's along a forward path ending at the named y. For a fixed word, the entire path is unique if it exists.

## 1. Minimal complete alphabet
Normalize X=σx and Y=σy modulo 3-adic powers, so Y=(3X+1)/2^k. For any Y unit, k has forced parity: odd if Y=2 mod 3, even if Y=1 mod 3. Among exponents of that parity the inverse X=(2^kY−1)/3 is an integer. It is a unit iff 2^kY≠1 mod 9. Since 2 generates the units mod 9, two permitted exponents of the same parity and distinct residues mod 6 give different mod-9 products; at most one fails. Conversely if either parity has zero such residues, it cannot reach the corresponding row, and if it has only one residue, choose Y inverse to 2^k mod 9 on that row; every predecessor fails the unit condition.

Thus an arbitrary finite positive exponent alphabet is universally inverse-complete on positive odd units iff each parity contains at least two distinct residues mod 6. Four exponents are necessary and {1,2,3,4} is the unique smallest maximum (4). Iteration constructs unit ancestors of every finite depth. The actual reverse value (2^k y−σ)/3 is positive odd: numerator is odd and divisible by 3, and positive for both signs. Its forward step truly has k halvings because y is odd. The congruence carries a literal infinite inverse branch by a recursive choice, not a forward convergence proof.

## 2. Where branching disappears
In the normalized + chart the full single-edge table modulo 9 is

| X mod 3 | k=1 | k=2 | k=3 | k=4 |
|---|---:|---:|---:|---:|
|1|2|1|5|7|
|2|8|4|2|1|

Every unit Y mod 9 has one or two eligible parents. The two ambiguous residues are 1 and 2; the unique residues 4,5,7,8. From X=1, unique output precisely for k=3,4; from X=2, precisely for k=1,2.

For depth r, unit endpoint classes modulo 3^(r+1) are sufficient and necessary as a uniform precision for deterministic inverse-word eligibility. Each allowed inverse step divides by 3, costing one ternary digit; the terminal unit is checked mod 3. No smaller power suffices uniformly: take the all-1 word and endpoint y=−σ modulo 3^(r+1). Changing y by a suitable even multiple of 3^r changes the terminal predecessor modulo 3 by a nonzero amount, while leaving the r−1 closer predecessors unchanged modulo 3. Choose the change to make that predecessor divisible by 3. Thus the all-1 word can be lost at identical depth-r residue. In particular, all r-step paths are valid for every positive odd endpoint in their class.

Universal completeness means any branching at any reverse level persists to full depth r; therefore exactly-one-history endpoints are exactly the paths of r successive unique edges. Let b_0 be 1 if the normalized initial X is 1 mod 3 and 0 if 2 mod 3. Let b_i=1 for even k_i and 0 for odd k_i. The unique-edge table gives
    k_i = 1 + b_i + 2 b_(i−1).
Every binary choice of b_0,...,b_r yields a unique endpoint modulo 3^(r+1), by starting with initial residue b_0 and applying the 3-adic contractions; conversely the endpoint recovers the bits by deterministic backward decoding. Thus of 2·3^r unit classes, exactly 2^(r+1) have exactly one permitted word, a fraction (2/3)^r.

The total-halving polynomial of these unique classes is
    Q_r(z) = z^r(1+z^2)(1+z)(1+z^3)^(r−1), r≥1.
Indeed the sum is r+2b_0+b_r+3∑_{i=1}^{r−1} b_i. Under uniform unique endpoints, the total is distributed as r+2Bernoulli(1/2)+Bernoulli(1/2)+3Bin(r−1,1/2), independently. Mean 5r/2 and variance (9r−4)/4. This is a precise four-symbol correction to a binary/ternary address, not an unconditioned valuation law. Cauchy's score-consistent vs unrestricted Bayes comparison is an analogous information-bound distinction: conditioning on the named constraint changes the typical distribution.

All k=4 gives the unique endpoint class y=σ/13 mod 3^(r+1): the map (3x+σ)/16 fixes σ/13. This forces cost 4r, so even optimal choice in this alphabet has worst-case 4r. All k=1 similarly gives unique y=−σ mod 3^(r+1), cost r. Both kinds have arbitrarily large positive odd physical endpoints and legal inverse paths at each finite r. Hence a fixed 7/4 forward mean inequality cannot be inferred from the absence of long low-cost local patterns: the patterns exist at arbitrary finite depth. A bound on infinite positive trajectories still needs a physical height or recurrence obstruction. No implication about the two Chan–Pak holes follows from the fixed-point residue.

## 3. Other marked source connections
- [Original eighth wedge/cubic read](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md): the sharp joint modulus 48 for sign and octal landing is a forward named register. Here mod 3^(r+1) is a reverse register, and binary b_i is an exact unique-history mark.
- [Divisor planar chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/trijection_reset_20261020/arithmetic.md): at p^2qr the 4-2-4 split has its two central fixed points under complement times prime exchange. Its second coordinate makes the proper-divisor chart injective. Unlike Fano parity alone, the present unit check records the precise lost ternary digit.
- [Fourth-power address and prime-packet repairs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/micro_macro_descent_atlas_20261205/FOURTH-POWER-ADDRESSES-CUBIC-DIGITS-AND-PRIME-PACKETS.md): for (p^3qru)^s restricted quartic packets need exactly two singles at odd s, with nine optimal unordered packings for odd s≥3, while mixed cubic packets eliminate the obstruction for s≥2. The shared mechanism is an exact grammar change, not an inference by the numeral four.

Finite replay: all unit classes through r=8 for each sign, 39,360 total residue checks, independently generated from the forward modular recurrence. The unique-history polynomial, universal coverage, and two extremal classes agree. See companion replay.
