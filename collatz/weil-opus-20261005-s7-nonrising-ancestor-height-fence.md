# S7: an explicit finite-depth height fence for the nonrising-cone exception

Historical [S7 correction](https://github.com/eliottcassidy2000/math/commit/e60612700d6fb5711ea2528d2814580b093f837d). T4 gives the full integer rising-cone bijection; 165→167 with A=27,l=17 shows that an ordinary size increase need not rise in affine slope. We bound this exception, rather than silently equating the two sets.

Let U be the odd Syracuse map. For a valid word w with l odd steps and total valuation A, write U^l(m)= (3^l m+c)/2^A. Suppose m<n=U^l(m) and 2^A>3^l (strict since no common powers). The positive affine fixed point x=c/(2^A−3^l) then satisfies m<n<x. The formula
c/2^A = Σ_{j=1}^l 3^{l−j}/2^{a_j+...+a_l} ≤ Σ_{r=1}^l 3^{r−1}/2^r=(3/2)^l−1
shows
n < [(2^{ceil(l log₂3)})/(2^{ceil(l log₂3)}−3^l)] [(3/2)^l−1] ≤ (3^l+1)((3/2)^l−1).
The first factor is decreasing as a function of 2^A, and its integer denominator is at least1. In particular n<(9/2)^l+(3/2)^l. This is an actual height bound for every nonrising ancestor word, not a probability bound.

Corollary: at each fixed depth D the set of targets having a smaller ancestor with ≤D odd steps differs from the finite rising-cone union through D only below H_D=(3^D+1)((3/2)^D−1). Thus bounded-depth *natural density* exists and is exactly its finite union of 3-adic classes. The unrestricted ancestor family need not share that density: D-dependent exceptional heights diverge exponentially. A new wordwise counterexample at target n must have depth at least (log n−log 2)/log(9/2).

Finite exact control on 25,000 odd starting integers m≤50,000, 20 odd steps each (BigInt). Track min depth of any smaller source hitting each odd n≤50,000 and min depth among those with 3^l>2^A. This covers every possible smaller source for each tested target, regardless of intermediate excursions outside the range. Both sets agree at EVERY depth 1..20. Counts: [[1,8333,8333,0],[2,11111,11111,0],[3,11111,11111,0],[4,11420,11420,0],[5,11420,11420,0],[6,11488,11488,0],[7,11581,11581,0],[8,11581,11581,0],[9,11615,11615,0],[10,11615,11615,0],[11,11630,11630,0],[12,11648,11648,0],[13,11648,11648,0],[14,11665,11665,0],[15,11665,11665,0],[16,11672,11672,0],[17,11672,11672,0],[18,11679,11679,0],[19,11683,11683,0],[20,11683,11683,0]]. This is a finite equality of target sets, not a wordwise converse, not all-height proof. No early-stop filtering used.

Links: S6 fixed-point shadows; Mahler exact lower-endpoint transport; S13 longest-path valuation compiler; earlier Young first-hit boundary (meeting vs named first descent); peer [S48 weighted L-coset Gram](https://github.com/eliottcassidy2000/each-problem/commit/3302574d0dafcae891ba88aad7c3ae59eaa3153d) is another case where same coarse label does not imply same physical witness. The next challenge is a replacement theorem for short nonrising ancestors near the fence, or one explicit target outside all rising cones. Universal Collatz remains open.
