# Prime-power clock descent as an exact cylinder-trie compiler

Source [opus S701](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1022-from-opus-2026-06-06-opus-s701-lrc-clock-leaks-are.md) identifies the p-adic conductor but leaves mixed runner depths as a heuristic. Here the complete strict-clearance grid count on every prime-power clock is a laminar cylinder union.

Let q=p^a, positive integer speeds v_1,...,v_m, and rational threshold h>=0. Restrict first to primitive grid times j/q, p not dividing j. If any speed is divisible by q, every time fails already for strict clearance. Otherwise write v_i=p^s u with p not dividing u, s<a; its effective conductor is p^d with d=a-s. The runner blocks strict safety iff
[
\min(r,p^d-r)\le h p^d,\quad r=u j\bmod p^d,\quad p\nmid r.
]
Let H_d=floor(h p^d). Its forbidden cylinder list consists exactly of j ≡ u^{-1}r mod p^d for unit r in [1,H_d] or [p^d-H_d,p^d-1], deduplicating overlaps (for h>=1/2 everything fails).
Each such cylinder has p^(a-d) primitive ticks. Cylinders at the same depth are equal or disjoint; cylinders at different depths are nested or disjoint by literal residue reduction. Thus form the union by retaining only cylinders with no strictly shallower forbidden ancestor. Call this antichain B. The exact primitive strict-safe count is
[
\varphi(p^a)-\sum_{(d,b)\in B}p^{a-d}.
]
This is an integral trie algorithm, not a Fourier or probabilistic approximation; it prices the actual least blocking depth and works even if different speeds share congruent forbidden prefixes. One can construct a witness by taking any unused descendant of a unit root. All-grid counts at q follow by summing this formula for each reduced denominator p^e, 1<=e<=a, and checking the zero tick separately.

The time and storage to form B depend on the number of named forbidden residues rather than q itself: enumerate at most 2 floor(h p^d) per speed, insert each depth-d word least significant p-adic digit first, and prune all descendants at a marked terminal. This is especially economical at the LRC floor when h is small. Finite maximum grid clearance can be certified by testing the monotone count at the rational numerators r/q; whenever strict count drops to zero its threshold is at least the maximum, and exact monotone integer bisection identifies that maximizing numerator and predecessor count. The same procedure handles h=0 and a=1.

For q=27, h=1/14, primitive ticks are blocked only at depth d=3: no nonzero unit residue of mod 9 or3 has normalized distance ≤1/14. Therefore nonunit runners create no primitive-tick obstruction, and unit speed forbidden shells are exactly ±v^-1 mod27. This explains precisely the 3-adic shell barrier in S700/S701; coarse times with smaller denominator must be evaluated separately, as done in [the divisibility-complete residual proof](https://github.com/eliottcassidy2000/each-problem/commit/54bf376e5aadb5e08c02fa341990e66d5666c820). For a general composite clock the same list consists of divisor-coordinate cylinder rectangles rather than a single laminar trie, so incomparable depths can overlap and simple antichain summation need not work.

Proof status: exact all-prime-power finite grid counting. It does not imply the existence of a safe witness in the continuous LRC residual or identify a grid resolution sufficient for arbitrary input.

Exact replay: 1,600 deterministic pseudorandom banks with p in {2,3,5,7}, exponents a=1..4, 100 banks per conductor, rational thresholds and arbitrary repeated speeds. Literal enumeration of all primitive ticks agrees with the minimal-cylinder antichain count in every case.
