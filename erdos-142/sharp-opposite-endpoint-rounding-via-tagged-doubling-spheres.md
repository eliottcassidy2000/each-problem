# The sharp constant in opposite-endpoint blocker rounding

2026-12-27. Scope: the unweighted rounding question from the [doubling-blocker model](https://github.com/eliottcassidy2000/each-problem/commit/774fc078a185725d81c5a6b3cef9c93cc4b5488e). This does not prove a cheap exchange for extremizers.

**Theorem.** Over opposite-endpoint blocker graphs of 3-AP-free integer sets, the limsup as fractional vertex cover cost \(T\) tends to infinity of \((\tau-T)\log_2(T)/T\) is exactly 1. There are examples realizing the constant with cyclically AP-free sets and no mandatory midpoint. The previous [greedy-orbit construction](https://github.com/eliottcassidy2000/each-problem/commit/c9bce4c76346fe3bae20cbf71e3e6b224635b17a) gave \(1/2\).

## Tag the rotation phase before taking the sphere

Take an odd \(k\ge 9\), \(B=2^k\), \(g=k^2\), \(q=B-1\), \(N=2^g-1\), and \(D=B/4\). Use \(k\) base-\(B\) digits from \(\{0,\ldots,D-1\}\). At least \(D^{k-8}\) strings have digit sum \(1\bmod q\): assign the first \(k-8\) arbitrarily, then realize the least nonnegative required correction as the sum of the remaining eight digits, since \(8(D-1)\ge q-1\). Pigeonhole on *exact* digit sum and sum of squares, each with at most \(1+kD\) and \(1+kD^2\) possibilities, respectively. The resulting core \(S\) has \(2^{g-O(k)}\) points, each \(1\bmod q\), and is stable under cyclic permutation of its digit blocks (multiplication by \(B\) modulo \(N\)).

Put \(A_0=\bigcup_{j=0}^{k-1}2^j S\) modulo \(N\). It is invariant under doubling. In any \(x+y=2z\) modulo \(N\), reduction modulo \(q\) gives a progression in \(\{2^j:0\le j<k\}\). Two distinct powers sum to a number strictly below \(q\) with two set bits, and cannot equal the doubled center modulo \(q\), which is a single power. Coincident endpoint phases force the center phase to be identical because 2 is invertible modulo \(q\). Thus invert their common phase and test the progression inside \(S\). Both sums now lie in \([0,N)\), and each digit sum is less than \(B\), so the progression holds digit by digit over the integers. Equal squared norms and the parallelogram identity force the two endpoint vectors to coincide. Hence \(A_0\) is cyclically 3-AP-free.

Discard all sites with doubling period strictly below \(g\). These have period a proper divisor \(d\mid g\), and there are exactly \(2^d-1\) solutions of \(2^d x=x\bmod N\). Since \(g\) is odd, there are at most \(g2^{g/3}\) such sites in total. The remaining set \(A\) is a union of odd cycles, each of length \(g\), with \(2^{g-O(\sqrt g)}\le |A|\le 2^g\). No site is 0. Numerical spot checks using the largest occupied sum/norm bucket: \(k=3\) with 9 blocks gives 27 full-period sites, and \(k=5\) with 5 blocks gives 100. Direct midpoint scans found none in either case. The counting bound above only uses \(k\ge9\).

## Translate back to physical blockers

Represent \(A\) in \(\{1,\ldots,N-1\}\) and insert 0 and \(N\). For \(u\in A\), the directed doubling edge goes to \(2u\) when \(2u<N\) (a blocker for 0), and to \(2u-N\) otherwise (a blocker for \(N\)). These are exactly the blocker edges. The only AP using both insertions would require the nonintegral midpoint \(N/2\). The graph is therefore a disjoint union of \(|A|/g\) odd cycles, so \(T=|A|/2\) and \(\tau-T=T/g\). Since \(\log_2(T)=g-O(\sqrt g)\), the normalized gap tends to 1.

For the reverse bound, use the exact [leaf-peeling law](https://github.com/eliottcassidy2000/each-problem/commit/c9bce4c76346fe3bae20cbf71e3e6b224635b17a): each surviving odd cycle gives gap \(1/2\) and has fractional cost half its length. On a general modulus, period-\(j\) cycles number at most \((2^j-1)/j\) since at most \(2^j-1\) residues are fixed by \(2^j\). Optional mandatory midpoint deletion and its incident edges cannot introduce cycles, and its cost is identical in both budgets. The total gap on cycles of length at most \(L\) is \(O(2^L/L)\), and that on longer cycles is at most \(T/L\). Set \(L=\lfloor\log_2 T-2\log_2\log_2 T\rfloor\).

## Archive parallels and next question

- [Role-preserving cooperative swaps](https://github.com/eliottcassidy2000/math/commit/bfd5de60c36de2195de66b58a7e42aece72f4973): forbid mixing roles before moving to the simpler chart. Here the residue tag names a rotation phase.
- [No-carry cycle-tile inflation](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c): inflate at the digit/block level with a literal, rather than modular, inner test.
- [Prime-phase quartic reads](https://github.com/eliottcassidy2000/math/commit/a875ab73a2907426008a6c6a57d2259890c987f0): use a small phase register to isolate possible coincidences, but still test the physical object afterward.

The set constructed here is not shown near-maximal relative to \(r_3(N)\). The theorem settles the leading constant of the rounding loss on the AP-free class, not the frequency or size of cheap fractional covers on extremizers, either signed mean, or the asymptotic in Erdős #142.
