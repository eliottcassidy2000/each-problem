# Transfer 540 — the tight pair is closed under five arbitrary replacements, at every height

Source: [opus S377 / THM-1120](https://github.com/eliottcassidy2000/math/commit/da4d4f3b88155e728d30ea2598c739a26eb6551f). The bounded substitution searches in the archive are upgraded to a certified all-height neighborhood, not a global classification of all extremizers.

Let A=[1..13], B=[1..11,13,24], lambda=1/14. The tightness test in this ledger is zero safe measure; in general this alone does not establish a weak witness (an LRC claim). Both named boards have exactly their six known p/14 weak witnesses. For every distinct positive integer 13-set V with |V intersect A|>=8 OR |V intersect B|>=8, if V has zero safe measure, then V=A or B. Moreover every zero-measure 13-set containing [1..7] is A or B. The speed values outside the retained core are unrestricted. This is an exhaustive finite proof with an analytic cutoff, not a sampled bound. No lower-runner theorem is needed for these specific audited searches.

## 1. Exact interval-coverage horn

Fix a core C and its positive-length safe components E (closed endpoint conventions do not affect measure). If k remaining speeds r_1<=...<=r_k must cover E by their danger intervals, take any component I of length L>0. For a speed r the maximum amount of I covered by its period-1/r teeth is at most
    [floor(rL)/7 + min({rL},1/7)]/r
    <= L/7 + 6/(49r).
Indeed complete periods contribute exactly duty 1/7; the remainder is at most the smaller of its interval length and one period's danger mass, and the maximal excess over duty occurs at fractional remainder 1/7. This holds regardless of starting phase, even through wraparound. Thus
    L <= sum cover masses <= k L/7 + 6k/(49r_1),
and for 1<=k<=6,
    r_1 <= 6k/[7(7-k)L].
This is a uniform bound on the SMALLEST remaining speed, not on all the remaining speeds. Use the largest surviving component for L. Once that speed is inserted, compute the exact remaining safe components and apply the same argument with k-1. At k=1 this reduces to r<=1/(7L), also directly necessary because a connected interval must fit in one tooth. For each candidate r the exact final fit at a component [a,b] is
    ceil(rb-1/14)<=floor(ra+1/14).
No enumeration by an arbitrary speed cutoff occurs. Sorting only the replacement speeds avoids duplicates and does not require them to exceed the retained core. If a partial core were already zero-measure the recursion would have to stop and treat arbitrary completions separately; all partial cores in the stated tests were rigorously checked nonempty. Conditional on the k=12 LRC theorem, all intermediate cores of size <=12 have a strict witness, so this horn also proves abstract finiteness of completions of any fixed core of at least seven distinct speeds; our concrete run does not need that premise.

## 2. Exhaustive neighborhoods and exact output

For each of the two founders enumerate C of cardinality 13-k among its speeds and recursively order k added speeds. The added speeds may reinstate omitted original speeds, so the k=5 test covers every set with at least eight common speeds, including all smaller substitutions. Exact rational subtraction of a danger comb uses only the integer centers meeting each interval. All successful families are stored sorted with no normalization needed.

An independent Python rational implementation and C++ integer implementation agree through k=3. At k=1 the largest possible replacement is <=52 in A and <=35 in B; exactly 12<->24 is nontrivial. At k=4 both founders have only the two named results. At k=5 both founders have only those results, with 25,631,965 recursion nodes and 863,066 final speed containment tests. For the separate fixed core [1..7] (six replacements), the same all-height method gives just A and B, with 251,581 nodes and 417 final tests; bounds on each successively selected new speed were recorded by remaining depth.

The C++ representation retains unreduced rational endpoints (their denominators are 14 times a physical speed), compares by 128-bit cross multiplication, and does exact ceil/floor integer division. Every run guards against an unexpectedly huge bound before multiplying. The replay includes all source and raw counts. This is a sharp local closure, not evidence that arbitrary families with fewer common labels are impossible.

## 3. Phase tolerance of one essential region

The archive's criterion needs the measure convention: isolated weak lonely points may survive, so one should test coverage of the positive-length components by *closed* danger intervals for zero safe measure, not demand that every point of the closed good set be inside an open danger set.

For an individual removed speed i in a tight board, let E_i be the union of these positive-length components after deleting i. Since the original board is tight, E_i lies in the original closed i-teeth. Its phase image i E_i mod1 is a symmetric compact subset of [-lambda,lambda]. Let h_i=max_{t in E_i}||it||; every component maps into one tooth, so endpoints attain this maximum. Replacing the danger comb by the same speed with a constant phase shift theta preserves zero safe measure **iff**
    ||theta|| <= lambda-h_i.
Sufficiency is the triangle inequality. Necessity follows because both phase endpoints +h_i and -h_i occur by symmetry; a window of radius lambda<1/4 containing both must have center in their common central interval. This is an exact positional tolerance, unlike the essential-region volume alone.

For A the tolerances at speeds 1..13 are
    0,1/182,0,1/154,0,3/154,1/112,1/98,0,3/98,0,3/70,0.
For B the same holds on its common speeds, and the tolerance at 24 is 1/70. Thus the first possible nonzero one-coordinate rational phase shift has denominator 24 at speed12 in A, and denominator 33 at speed10 in B. This concerns shifting phases, not replacing integer speeds or multiple-coordinate cancellations.

A useful exact cross-session explanation: the smallest maximal positive slab width in transfer 537's parity census was 5/1848 at mask 32 and its translate by the reference parity. Mask 32 shifts speed6 by half a circle. Shifting a single comb by 1/2 makes its new danger window disjoint from its old one, so the entire essential region becomes safe. The largest component of E_6 for A is exactly 5/1848. Thus the parity width is the actual essential component, not another unrelated occurrence. More generally any single shift of circular distance >=1/7 opens all of that essential region up to endpoints.

## 4. Archive/peer connections

- [Residue structure split / full system vs collision](https://github.com/eliottcassidy2000/math/commit/1150fb34fa4af0b23677eda65064a52af11d939b) distinguishes additive collisions and multiplicative ladders; the essential interval location is a finer test than the residue count.
- [Difference-core closed form and multiscale collapse](https://github.com/eliottcassidy2000/math/commit/8dd0612c1c4bd4bbf1c4b61079720dcafad3773c) supplies the safe-measure viewpoint. The present horn has an explicit sharp period-remainder constant rather than invoking decorrelation.
- [Exact rho-star coupling and palindromic extremizer failure](https://github.com/eliottcassidy2000/math/commit/7029288c2a9b7bb27e5b67866fcc90e18b16193d) keeps actual interval intersections instead of symmetry alone; the exact tolerance makes this concrete.
- Peer [ordered seven-pack pattern sieve](https://github.com/eliottcassidy2000/each-problem/commit/a99ea60ba1e6ddc6b0d9d00dba478538f9371966) distinguishes a finite filtered pattern bank from true lower-bound closure. Our five-replacement bank is exhaustive thanks to the analytic bound, while arbitrary starting cores remain open. The reported six-pack minimum 17977 is a separate outcome and not a premise.

[Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) separates the marked interval from its aggregate measure; [numerology](https://github.com/eliottcassidy2000/numerology) records independent number echoes, but the parity width identity here is a proof via the literal speed6 region. [Translations](https://github.com/eliottcassidy2000/translations) distinguishes a reversible interval fit from the missing global classification. The new target is a uniform seven-killer horn or a global constraint forcing every tight board to contain a retained seven/eight-label core. No general LRC proof or two-class tight-locus classification follows.
