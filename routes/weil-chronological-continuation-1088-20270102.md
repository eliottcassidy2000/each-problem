# Transfer 1088 — S110i: literal Stirling deficit, valley words, and first-defect law

Source [S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8): the mathematical source is the commit message (only session-state file changed). It correctly detects the deficit 4 binom(g+1,3), but wrongly infers that interactions change the Walsh magnitude. Independent reversal of the path blocks proves |N|=2^r g! exactly. The corrected count is D(g,k)=sum_r 2^r binom(g,r)binom(k-1,r-1), as in [1087](https://github.com/eliottcassidy2000/each-problem/commit/d2c18ddb5feeb1357d97ae0aeb1efaffb0da3478).

## A literal injection realizing the Stirling gap

Use an alphabet [g]. Call a nonempty word good when its equal-letter runs have distinct labels and the run-label sequence is a valley (strictly decreasing to its minimum, then strictly increasing). It is possible that one side is empty. The count with r runs is
  binom(g,r) 2^(r-1) binom(k-1,r-1).
Indeed after choosing r labels, choose independently which of the r-1 labels above the minimum lie on the left. Their decreasing/increasing orders are forced. Choose positive run lengths by composition of k. Thus D(g,k)/2 counts a literal subset of the g^k ordinary words. Failure means either a previously used nonlast label is repeated or there is a rise followed by a fall in the distinct-run sequence. The Stirling number S(k,r) counts set partitions of the k positions into r nonempty label fibers; r! S(k,r) counts onto words over a fixed r-label alphabet. The exact gap in that label fiber is
  r!S(k,r)-2^(r-1)binom(k-1,r-1).
This is positive for r>=3 (r!>2^(r-1), already using contiguous words) and for r=2,k>=3 (there exist interrupted runs); zero at r=1 or k<=2. For k=3 the bad words are g(g-1) interrupted runs of form aba and 2 binom(g,3) distinct-letter peak words. Multiplying the sum by two gives exactly 4 binom(g+1,3), the archived deficit. No Walsh coefficient correction is needed.

## Exact first-defect distribution

For g>=2 take independent uniform letters and let T be the first prefix length that is not good. (The empty prefix is declared good.) Goodness is prefix-closed, so this is a genuine stopping time. At k>=1
  Pr(T>k)=D(g,k)/(2g^k).
The survival generating function, using the exact D series, is
  S(z)=sum_(k>=0) Pr(T>k)z^k = 1/2 + 1/2 ((g+z)/(g-z))^g.
Therefore
  E z^T = 1+(z-1)S(z),
  E T = [1+Z]/2,    Z=((g+1)/(g-1))^g,
  E[T(T-1)] = 2 Z g²/(g²-1).
In particular T is finite almost surely; as g->infty its survival law tends to 2^(k-1)/k! at fixed k>=1. The limiting mean is (1+e²)/2 and variance is 2e²+(1+e²)/2-(1+e²)²/4. This convergence of the moments follows from the explicit formulas, not an exchange of an infinite sum without domination.

Classify the first defect as R if the appended letter is a previously used label distinct from the final letter of the good prefix, and N otherwise (a new label creates a peak). This priority assigns every failure uniquely. A good prefix with r runs has exactly r-1 possible R letters. For w(z)=2z/(g-z), the joint R transform is
  E[z^T 1_R] = z/(2g) {g w(z)(1+w(z))^(g-1) - [(1+w(z))^g-1]}.
Proof: sum over all good prefixes of length k and r runs, multiply their count by (r-1)/g, and use sum_(k>=r) binom(k-1,r-1)(z/g)^k=(z/(g-z))^r. Thus
  Pr(R) = [1+Z(g-1)/(g+1)]/(2g).
For g=2 this equals 1 (no new-label peak is possible); as g->infty it is asymptotic to (e²+1)/(2g). The ordinary novel peak dominates the first defect; repeated-label collision is a quantified smaller correction. The law retains the type of the failed boundary, not only its count.

This supplies a literal finite-state word/labeled-fiber mechanism for the archived Stirling correction, rather than speculating about interactions between the even path components. This also gives an exact example for the project's distinction between a tree of admissible prefixes and a renewal/coverage process: a finite expectation for the first forbidden prefix in this toy model does NOT imply that arbitrary physical arithmetic trajectories ever hit a forbidden return.

## Replay and bridges
Enumerated all words over 2..5 labels through length 7 and tested the valley-run description against the count in every run-number bin (28 alphabet/length cases). Three archive lenses: [finite log-mark Poisson receiver](https://github.com/eliottcassidy2000/each-problem/commit/d2c18ddb5feeb1357d97ae0aeb1efaffb0da3478), [adaptive prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin current](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1). The live cubical safe-mask cocycle and this first-defect tree similarly require preserving the exact owner labels before taking expectations. This is neither fixed-start Collatz descent nor a Sierpinski prime-occurrence theorem.
