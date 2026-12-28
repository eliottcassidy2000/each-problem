# S262b: the corrected simple-metagraph gap is asymptotically a twin loop count

Source [opus S262b](https://github.com/eliottcassidy2000/math/commit/0e09de0b99603aad275943aa3ceee5fdc51ce450), with [S262 exact marked apex recurrence](https://github.com/eliottcassidy2000/proven-conjectures/commit/b4e2f389c6fe1561adaa6b1549fdadbbfbd3dd00) and [S261 signed loop trace](https://github.com/eliottcassidy2000/proven-conjectures/commit/44805264801c2d3c4204699197ac9bc2654ba980). The archived zero overlap is false from n6 onwards; its asymptotic gap intuition can be made precise with the correct marked orbit normalization.

Let M=binom(n,2), Z=2^M/n!. Denote by D_n the number of ordered (tournament, marked arc) isomorphism classes, U_n the number of unoriented physical cube-edge orbits (under S_n), B_n the number of marked twin-arc orbits, E_n the simple quotient edge count (no loops), L_n the physical weighted neutral-coordinate trace. Exact:
D_n=1/n! sum_(g odd order) 2^{c(g)} binom(fix(g),2),
U_n=(D_n+B_n)/2.
The first formula is Burnside for marked unordered vertex pairs; for an odd-order permutation a setwise fixed pair has both vertices fixed. Reversal on marked ordered flip-orbits is an involution; its fixed points are exactly marked twin arcs. To see necessity, a relabeling witnessing marked reversal must swap the marked endpoints and preserve (as a set) the remaining tournament. On the remaining graph its permutation has odd order, so the swapped boundary rows are actually equal (iterate the odd cycle). Equal rows suffice via the endpoint transposition. Contraction of this marked twin arc gives a tournament on n−1 with one marked vertex; expansion is inverse. Thus B_n is the rooted tournament orbit count at n−1, not a factorial correction. In particular
B_n ~ 2^(M−n+1)/(n−2)! = Z M 2^(−n+2).

## Sharp leading multiplicity gap

We prove
**U_n−E_n = B_n + O(Z n^10 2^(−2n)).**
Hence U_n−E_n~B_n, and (U_n−E_n−B_n)/B_n=O(n^8 2^(−n)). The simple graph asymptotic deficit is predominantly the marked twin loops, not arbitrary cross-fiber ambiguity.

Every marked twin-arc orbit is a loop and lost from E. Apart from them, any lost neutral marked flip requires a permutation g sending T to T^e other than a transposition: a transposition with signed displacement1 must swap the two endpoints e and leave all external comparisons identical, i.e. twins. For a parallel collision, suppose two distinct marked flip-orbits connect the same unordered endpoint classes, both non-loops. Choose the same labeled source T and two physical arc positions e,f whose flips are isomorphic. If a connecting relabeling is an automorphism of T, it carries e to f and the two marked orbits are equal, a contradiction. Otherwise its displacement on T is exactly two coordinates. It cannot be a transposition: a transposition has one negative pair orbit, making the total signed displacement odd in parity. Therefore every extra gap beyond B can be charged to a tournament class T with some permutation of support≥3 moving T in Hamming distance at most two. Each such class has at most M marked outgoing transitions, so costs at most M lost marked edge-orbits.

Bounding the bad classes: for a given permutation, the number of labeled T of displacement≤2 is at most (1+M+binom(M,2)) 2^{c(g)}. The deficit M−c(g) at support3 is 2n−4 (3-cycle), and at support4 at least2n−6 (double swap). For supports 5..8 use k(2n−k−2)/4; for k≥9 use k(n−2)/4 and sum over at most n^k permutations geometrically. The resulting sum of 2^{c(g)−M} for support≥3 is O(n⁴2^(−2n)). Hence the bad labeled fraction is O(n⁸2^(−2n)). Restricted Burnside converts to class count with factor Z: nonidentity fixed terms have no transposition contributions (tournaments cannot have even-order automorphisms), and all others are bounded by the same rank sum. Thus the bad class count is O(Z n⁸2^(−2n)), proving the rest of the gap bound. Rooted-count Burnside similarly shows the displayed B asymptotic since nonidentity terms are exponentially smaller.

## A sharper exact distinction: weighted neutral trace versus marked twins

From S261,
L_n = 1/n! Σ_(g with exactly one even vertex cycle of length2l) l 2^{c(g)}.
The entire contribution of a unique even cycle of length2 is EXACTLY B_n. In cycle-type notation, remove that 2-cycle, leaving an odd partition μ of n−2. Its associated pair cycles have c_total=1+c(μ)+number of parts of μ (one internal swapped pair, one cross-pair orbit per odd vertex cycle). The centralizer factor of 2 cancels the contribution 2^1. Hence the contribution is Σ_(μ odd) 2^{c(μ)+#parts}/z_μ, which is precisely the rooted tournament count B_n by adding one fixed distinguished vertex. Therefore

**L_n−B_n = 1/n! Σ_(exactly one even cycle of length≥4) (length/2) 2^{c(g)}.**

The leading contribution is a 4-cycle, 6binom(n,4) choices, pair deficit3n−8, and weight2; other support≥5 with exactly one even cycle of length≥4 either have larger rank or do not occur until ≥6. Using fixed supports through12 and geometric tail k≥13 yields
L_n−B_n ~ 12binom(n,4) Z 2^(−3n+8).
This is an exact signed-loop correction, much smaller than the order 2^(−2n) double-swap deficit of odd graph counts relative to L. It includes both non-twin neutral arcs and the difference between physical twin-arc counts and their marked orbits; it is not a pure count of only non-twin loops.

Table n | D | B | L | U | U−E (when simple E available) | U−E−B:
2 | 1 | 1 | 1 | 1 |  | 
3 | 4 | 2 | 2 | 3 | 2 | 0
4 | 16 | 4 | 6 | 10 | 5 | 1
5 | 88 | 12 | 16 | 50 | 20 | 8
6 | 704 | 48 | 60 | 376 | 86 | 38
7 | 8912 | 296 | 328 | 4604 | 518 | 222
8 | 188288 | 3040 | 3160 | 95664 | 4503 | 1463
9 | 6847200 | 54256 | 54928 | 3450728 |  | 
10 | 437069312 | 1716608 | 1722992 | 219392960 |  | 
11 | 49674860096 | 97213472 | 97323552 | 24886036784 |  | 
12 | 10169189235712 | 9937755904 | 9941203552 | 5089563495808 |  | 
13 | 3786065734484352 | 1849103423168 | 1849298084096 | 1893957418953760 |  | 
14 | 2584485140200024064 | 631027551238656 | 631047433809344 | 1292558083875631360 |  | 
Computed by exact partition sums as in S261; simple E from the explicit metagraph census.

The gap now has a precise leading local meaning even though overlap fibers are not disjoint. Three roots: [S262b local-global archive](https://github.com/eliottcassidy2000/math/commit/0e09de0b99603aad275943aa3ceee5fdc51ce450), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [physical edge collision accounting](https://github.com/eliottcassidy2000/math/commit/9862151cfe823f9c8ad93df4d0576ce77e4920). The peer's rare score-fiber estimates likewise require the actual stabilizer and not merely a uniform average. No scalar recurrence for E or Chan–Pak solution follows.
