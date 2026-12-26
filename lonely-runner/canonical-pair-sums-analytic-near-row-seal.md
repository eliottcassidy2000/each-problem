# Exact circular row compression for the archived 4/367 coverage split

Transfer 516, manifest index 4227: [S59m-harvest](https://github.com/eliottcassidy2000/math/commit/0ff637044e1b145f19f9bdb59acd01a2a911903f) records member_367_exact with standard foundational axioms after splitting the sum-coverage checker into 91 per-element decisions (315s plus 96s assembly). The 6/1271 module was re-emitted but not built in that source. Here is a further mathematical compression that removes the dense Cartesian coverage test entirely and reduces the numerically checked row bank from 3N−2 to N for the odd canonical family. This is an independent replay, not a new Lean build.

Let N≥5 be odd, D≥3, x=D(N−1), V=[1,N−2]∪{N,x}. Let target h=D/(x+p) with h≥1/(N+1), hN<1, and p>0. The last inequality excludes degenerate target bounds but is not needed for row discharge. The exact pair-sum set is

    [2,2N−2] union {2N} union [x+1,x+N−2] union {x+N,2x}.

Proof: [1,N−2]+itself=[2,2N−4], and N+[1,N−2]=[N+1,2N−2]; these touch or overlap since N≥4. The remaining three categories are the displayed far sums and 2N. The ranges are disjoint for D≥3; count (2N−3)+1+(N−2)+1+1=3N−2. In particular the source's 271 and 631 derive from 91 and 211 directly, not from chance enumeration. The exact coverage theorem requires only the five range types and no pairwise list lookup; a Lean formalization could prove these once with simple interval lemmas.

## Only N far rows need checked

A maximum occurs at some pair-sum denominator q (including i=j for a midpoint). It suffices to test primitive numerators of every **divisor** of those denominators, equivalently all numerators of the pair-sum rows. In the near-near rows, reduced q≤2N and either q≤N or q is a divisor of one of the listed sums. Every q≤N divides some actual speed: q=N−1 divides x, all other q are speeds. For q>N up through 2N−2 let b be the signed inverse of the primitive numerator as in [the grouped interval certificate](https://github.com/eliottcassidy2000/each-problem/commit/084919413709c34a1786048a205738259bd35745). Then 1≤b≤floor(q/2)≤N−1. If b=N−1, necessarily q=2N−2 and b is not a unit, contradiction. Therefore b≤N−2 is itself an actual speed and kills the row at residue 1; h≥1/(N+1)≥1/q. For q=2N the only questionable signed inverse b=N−1 is even since N is odd, so not a unit; b=N is itself in V but likewise not a unit. Thus every reduced q coming from a near-near row is automatically discharged, including the missing q=N−1.

There is a trap when checking primitive numerators of the **far** pair sums only: proper reduced divisors of far sums must also be handled. Instead check **all numerators** of each far row, using grouped inversion with divisors, or discharge the reduced divisors analytically. The latter works for q≤2N−2, q=2N, and q≤N as above, but reduced q=2N−1 or q>2N may require a separate row. Hence the N far pair-sum rows are sufficient **when all their numerators are checked**, not when one silently restricts each to primitive numerators.

For a fixed far row q and gcd(a,q)=g, put Q=q/g; equivalently use grouped primitive scans of each such Q. Deduplicate the union of divisors of far sums. This covers every unsealed reduced denominator. A direct interval arithmetic generator needs O(N) integer endpoints plus factorization. At D fixed, distinct divisors can also be enumerated by finding which short ranges contain a multiple, as in pass 513, with no O(N²) pair sum search. Importantly the reduced primitive rows at q≤2N proven above may be dropped without losing coverage.

## A smaller exact primitive row set

For N odd, q=2N−1 also discharges: signed inverses b≤N−1; all but b=N−1 are speeds, and for b=N−1 its negative q−b=N is a speed. Consequently **all primitive q≤2N are sealed** (for q≤N automatic). Also any q|x automatic. The remaining divisors must come from far sums, not the first two intervals.

For the seven archived rungs, the far **unreduced** rows have clearance c=floor(Dq/(x+p)) equal D−1 at q=x+u,1≤u<p; D at p≤u≤N−2 and q=x+N (when p≥D+1); and floor(2Dx/(x+p)) at q=2x. At actual examples the latter is 2D−1 except N7 where it is 4. These simple intervals provide an independent check on the generator. The table here records *primitive-only* checks on far sums as an auxiliary comparison, not the whole upper certificate (proper divisors additionally covered independently in pass 513).

- N=7,D=3: source pair-sums 19 -> 7 far rows; clearance counts {"2":4,"3":2,"4":1}; 71 interval pieces, 8 gaps / 9 points, every complementary point a nonunit.
- N=31,D=4: source pair-sums 91 -> 31 far rows; clearance counts {"3":6,"4":24,"7":1}; 581 interval pieces, 38 gaps / 38 points, every complementary point a nonunit.
- N=61,D=4: source pair-sums 181 -> 61 far rows; clearance counts {"3":6,"4":54,"7":1}; 1145 interval pieces, 70 gaps / 70 points, every complementary point a nonunit.
- N=91,D=4: source pair-sums 271 -> 91 far rows; clearance counts {"3":6,"4":84,"7":1}; 1711 interval pieces, 103 gaps / 103 points, every complementary point a nonunit.
- N=211,D=6: source pair-sums 631 -> 211 far rows; clearance counts {"5":10,"6":200,"11":1}; 7433 interval pieces, 359 gaps / 359 points, every complementary point a nonunit.
- N=2311,D=7: source pair-sums 6931 -> 2311 far rows; clearance counts {"6":12,"7":2298,"13":1}; 101620 interval pieces, 4822 gaps / 4824 points, every complementary point a nonunit.
- N=30031,D=9: source pair-sums 90091 -> 30031 far rows; clearance counts {"8":16,"9":30014,"17":1}; 1966451 interval pieces, 79976 gaps / 79977 points, every complementary point a nonunit.

The full exact heights including 4/367 and 6/1271 have independent complete grouped reduced-denominator checks in [pass 513](https://github.com/eliottcassidy2000/each-problem/commit/084919413709c34a1786048a205738259bd35745). This transfer gives an analytic coverage and near-row discharge theorem, which is stronger than just splitting a long Boolean membership computation. No timing or kernel claims for an unexecuted Lean refactor.
