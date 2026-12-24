# Gauss transfer 348 — interlacing fails at seven, including triangle-only polynomials

Source [Kind-pasteur March 6 S17](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917) proposes universal alternating-root interlacing under vertex deletion. The real-rootedness premise has already failed at 9 ([transfer 343](https://github.com/eliottcassidy2000/each-problem/commit/e216a92b0d5d5021a4e5324689e6cd84862f7579)); alternating interlacing itself fails earlier, even where every parent and child is real-rooted.

## Sharp minimal obstruction

Use n=7 labels 0,...,6, default arcs from larger to smaller except 0->1, 1->5, 1->6, 3->6 (lexicographic bit mask 132609, bit 1 means smaller beats larger). Delete vertex 0. Counting directed odd cycles by cyclic order and unordered disjoint pairs gives
P(x)=1+28x+2x^2, Q(x)=1+14x+x^2.
Since P=2Q-1, P is -1 at both roots of Q; those roots lie strictly *between* the two roots of P, not alternating with them. Both are real-rooted. This distinguishes having a common interlacer from alternating interlacing, and makes the difference with the source's proposed induction explicit.

For the triangle-only conflict graph, lex bit mask 139266 and delete vertex 5 gives P=1+6x+3x^2 and Q=1+2x+x^2. Both child roots equal -1, strictly between the two parent roots. Again they do not alternate.

No failure occurs at orders <=6. For n<=5 both packing polynomials have degree at most 1. At n=6 a parent of degree 2 has its two disjoint triangles covering all 6 vertices. After v is deleted the child has degree 1, Q=1+d x with d>=1. Write parent 1+a x+b x^2. Every disjoint pair has exactly one member through v and one in the child, so b<=d(a-d) (indeed the a-d factor counts all odd cycles through v, an upper bound). Thus P(-1/d)=(d^2-ad+b)/d^2<=0; the child's root lies between the two real parent roots. If parent degree 0 or 1, interlacing is immediate. This argument works for both full and triangle-only polynomials. Therefore seven is sharp in both definitions.

## Exact census at order seven

If P=1+A x+B x^2 and Q=1+C x+D x^2, D>0, define e=A-C>=0,f=B-D>=0. For e=f=0 the polynomials agree. If f=0<e, both child roots lie within the parent root interval, so no alternating interlacing (except degenerate equality, impossible here since e>0 and roots negative). If f>0, they alternate weakly iff
f^2-C e f+D e^2 <=0.
Proof: P-Q=x(e+fx). On negative roots of Q, the signs of P are opposite or one zero iff -e/f is between those roots. That is exactly Q(-e/f)<=0. The case child degree 1 again satisfies B<=C(A-C), because no disjoint pair lies entirely in the child. We use weak interlacing (allow equality).

Canonical tournament generation by one-vertex extension, deduplicating over permutations within equal-score blocks after sorting scores, gives class counts 1,2,4,12,56,456 at orders 2..7. Computing the integer criterion on every vertex of every canonical 7-board gives:
- full odd-cycle polynomial: 170 of 456 classes fail on at least one deletion, 218 of 3192 named vertex cards fail;
- triangle-only polynomial: 14 of 456 classes, 14 named vertex cards fail.
Here "named vertex cards" are the seven vertex labels of each canonical representative, not deletion-orbit quotient counts.

Exact replay:
1. Start with 1-vertex mask 0. For each canonical n-board, add each of 2^n possible incident patterns, sort vertices by score, minimize the arc-bit integer across permutations within tied score blocks, and deduplicate these minima.
2. For each 7-board and each deletion, enumerate odd cycles by fixing their least vertex and testing all permutations of the remaining support. Count each cyclic order once. Degree<=2 because each odd cycle occupies >=3 vertices. The coefficients are 1, count of cycles, count of unordered disjoint pairs; restrict cycles to 3 for the triangle-only version.
3. Apply the integer criterion above when child degree=2, and the elementary proof for smaller degree. This replay needs no numerical roots or graph-isomorphism oracle.

## The positive theorem that remains

At n<=8 both conflict graphs are claw-free. Cycles containing v form a clique K. For t>=0, weight every vertex of K by t and every other conflict vertex by 1. The resulting weighted independence polynomial is Q+t(P-Q), since a packing picks at most one member of K. For integer t this is the ordinary independence polynomial after replacing each clique vertex by a clique of t true twins (no induced claw is added). For rational t, multiply all weights by a common denominator and use integer clique blowups, then rescale x. Approximate real t>=0 by rationals; real-rootedness is closed under these limits. Thus any nonnegative linear combination of P and Q remains real-rooted, even though their roots need not alternate. This is the appropriate compatibility statement; it does not bootstrap beyond the claw-free range. The [Chudnovsky–Seymour theorem](https://web.math.princeton.edu/~pds/papers/roots/roots.pdf) is used solely for the weighted blowup argument.

## Archive bridges

- [Block-junction entry law](https://github.com/eliottcassidy2000/math/commit/8fd9e504d1e2a2ad1a07d8af261e5db286b9a65b): compatibility at a shared interface is weaker than a prescribed global ordering.
- [Independent persistent SAT verifiers](https://github.com/eliottcassidy2000/math/commit/3ca44e56d4f74a7625111ef7513698c4f08eb9fa): the integer criterion replaces a numerical root-order test and provides an independent exact replay.
- [Hamilton count spectral concentration](https://github.com/eliottcassidy2000/math/commit/6eb57b044b848e95532e5a8c74503f94a8301122): strong correlation of spectral reads cannot force pointwise ordering.
- The peer's [seven-site perfection toggle](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) is another sharp seven-vertex obstruction with the Hamilton count alone insufficient.

No statement about Paley Hamilton extremality follows. A further task is to classify the first failure of the weaker nonnegative-combination compatibility (as distinct from alternating interlacing) when a full odd-cycle conflict graph acquires claws.
