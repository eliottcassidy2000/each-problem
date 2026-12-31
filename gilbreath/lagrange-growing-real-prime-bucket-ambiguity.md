# Long ambiguous blocks with many genuinely different prime histories

In the [pinned-block decoder](https://github.com/eliottcassidy2000/each-problem/commit/f9a52224f7c36fbc4cb6a59eebbabd98bac83d7c), the longest ambiguous run in the finite panel has length nine. Here we ask how long a run can be for the **actual consecutive primes**, and whether the formal Cartesian ambiguity survives restricting to prime-realizable windows. Use the growing-panel version of the [bucket convention](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-gilbreath-dyadic-bucket-floor-wall-free-audit.md): a positive half-gap is reported by its parity and least power-of-two upper bound. No fixed ceiling 36 is assumed.

Write W=log X, w=log W (natural logs). For all sufficiently large X there exist m=⌊c w⌋, for an absolute c>0, and a **single** length-m bucket/parity report with these properties:

* Every coordinate is ambiguous. The same report is realized by at least exp(c' w²) distinct half-gap vectors of consecutive primes in [X,2X], with c'>0 absolute. Each vector occurs at least X^(1−o(1)) times.
* We can insist on the same two endpoint half-gaps, same total span and **same signs of all comparisons in the entire adjacent-absolute-difference triangle**. Resolve equality by choosing the positive sign. Even the first ⌊m/8⌋ leftmost and rightmost boundary entries (one per row on each side) can be held exactly fixed.
* At each depth j=1,…,⌊m/8⌋ the resulting row vectors are pairwise distinct. So on the promise of actual prime realization, any binary decision tree recovering even just that row from these reports needs Ω((log log X)²) bits in the worst case. This matches the order of sending all m integers of size ≤log X. It does not lower-bound the cost of recovering only the leading entry or apply to an algorithm given the original prime index.
* The same construction works for any prescribed even integer D with 8≤D≤W^(1/4), depending on X. Every source half-gap and hence every cell is a multiple of D. For example D=2·3^⌊log₃(W^(1/4)/2)⌋ gives stretches of length m−j divisible simultaneously by 2 and a growing power of 3 at every indicated depth. One can instead take D dyadic.

## Consecutive-prime input

Use [Maynard, Dense clusters of primes in subsets, Theorem 3.1 including the consecutive clause](https://compositio.nl/Content/prize2018_maynard.pdf#page=4) and the [proof of Theorem 3.2, (6.15)–(6.16)](https://compositio.nl/Content/prize2018_maynard.pdf#page=11). Set k=⌊W^(1/10)⌋. For any admissible translates n+h_i with nonnegative distinct shifts ≤W^(3/4), those estimates give ≥X^(1−o(1)) values of n in [X,2X] with ≫log k of the translates forming consecutive primes. We may take integer X first, or use ⌊X⌋ and discard O(W) boundary choices so all primes are inside the real interval.

Details on uniformity: take A all positive integers, all primes, common leading coefficient 1, level 1/3 and exceptional factor B as in the proof of Theorem 3.2. The exceptional-character-removed progression estimate there is for primes in the dyadic interval. Changing its endpoints by shifts of size O(W) changes the discrepancy sum by O(X^(1/3)W) even charging O(W) in each modulus, negligible against the required power of log. The residue comparison is simply translated. The integer set estimates are elementary and the individual prime counts are asymptotic to X/log X. Thus the same hypotheses hold uniformly with fixed positive density parameter. Here k≤W^(1/5), h_i≤W/k², and the extra denominator exp(C k⁵) times W^k is X^o(1). This uses no uniform prime-tuples conjecture and no uniformity of a threshold in an auxiliary progression modulus.

## A family of inputs, not one dense cluster

Take the primes in (W^(2/5),2W^(2/5)]. Split their increasing list into k consecutive batches of equal cardinality M, ignoring the remainder. By the prime number theorem M≫W^(3/10)/w. Choose one prime p_i independently from batch i and set h_i=2D p_i. The shifts are ≤4W^(13/20)≤W^(3/4). For any prime ≤k not dividing 2D the shifts all avoid zero; if it divides 2D they are all zero, and primes >k cannot be covered. This proves admissibility. All half-gaps between hits are nonzero multiples of D.

Fix c small enough for the sieve to give at least m+1 consecutive prime hits, and also c<1/100. For each of the M^k choices take a single increasing (m+1)-tuple of hit indices realized ≥X^(1−o(1)) times, possible by pigeonholing over ≤k^(m+1)=X^o(1) lists. For fixed indices and a specified half-gap vector there are at most M^(k−m) offset choices: the first selected p determines all its successors by the prescribed differences, and unused coordinates are free. Consequently the number of distinct frequent actual vectors is at least

    M^m / k^(m+1) ≥ exp((1/5−o(1)) m w).

This argument avoids any assumption that simultaneous prime hits are independent.

## Freeze a chamber without freezing the row

All half-gaps are ≥8, so every dyadic bucket with the given even parity admits at least two possibilities. The number of bucket/parity lists is at most (O(w))^m. The full triangular sign lists have at most 2^(m(m−1)/2) possibilities, and the span has O(W) possibilities. To freeze the first b=⌊m/8⌋ left and right boundary entries, note that these entries, for rows 0,…,b−1, are multiples of D and at most 2D W^(2/5) by the source construction and monotonicity of the maximum. So their total cost in natural logarithms is at most

    2b ((2/5)w + O(1)) ≤ (1/10+o(1)) m w.

After pigeonholing, the remaining log cardinality is ≥(1/5−1/10−c log(2)/2−o(1))m w, positive on the asserted scale. Every fixed sign list tells how to undo a row given its first element and the absolute differences. Therefore each depth through b is injective on this family: invert from there to depth 0 using precisely the frozen data. With endpoints already fixed, variation is in the interior, not in the arbitrary additive origin of a gap vector.

The proof also shows each coordinate of the report is *formally* ambiguous and there is joint physical ambiguity of the described magnitude. It does not require each individual coordinate to vary among the selected physical vectors (indeed some were fixed). Long interior divisibility stretches set a lower scale any uniform exclusion theorem must respect; they do not refute Gilbreath or preclude a sublinear upper bound.
