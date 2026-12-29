# Folded height-three two-front collision: one exact Pascal mask

Take k>=2 binary-spaced interior half-gaps 1+x_i and use the [two-front formula](https://github.com/eliottcassidy2000/each-problem/commit/9b5e82069337c83214eba059bb8c552765d585c6), with equal marks h_L=h_R=3. The first-collision height is the XOR of exactly those x_i (indices i=1,...,k) for which i is a nonzero proper binary submask of k+1. In particular it is identically zero iff k+1 is a power of two. This is very different from the no-fold cost in the [large-mark regime](https://github.com/eliottcassidy2000/each-problem/commit/6d6c8f315d6f1c51edb2938ff3df4f04adb72214).

Proof. S_L,S_R are positive and either can equal 1 only on the all-zero x tape, because each boundary XOR bank is triangular and injective. Off that tape G(3-S) is always its bit parity as S>=2. On the zero tape both actual heights instead equal 2; their difference is still zero. The output is therefore (S_L+S_R) mod 2 everywhere. Encode the left ledger by the coefficient polynomial L(z)=sum_{j=0}^{k-1}(1+z)^j, ignoring the constant 1 in the original leftmost cell. Reflection gives the right ledger z^(k-1)L(1/z), and the sum is [(1+z)^(k+1)+1+z^(k+1)]/z. The displayed mask follows from the binomial coefficients mod 2.

## Exact query costs, even with feedback

Write b=popcount(k+1). For pair comparisons of half-gap bits the exact count is 2^(b-1)-1, with no anchor: pair the 2^b-2 active sites. For literal contiguous XOR sums the exact count is the number of runs of active sites. If k+1 is even each active site is isolated, so this is 2^b-2. Otherwise, with t trailing ones in the binary expansion of k+1, it is 2^(b-t): the submasks form that many separated blocks of length 2^t before the two extreme entries are stripped. Both extreme blocks remain nonempty, even when they coincide.

For either query model, on the zero transcript the target form must be in the row span of the queried forms. Pair comparisons therefore need at least half the support size. Interval sums have two endpoints in the prefix coordinate basis; the run boundary therefore needs at least as many intervals as runs. The explicit banks attain the two bounds.

## An unequal constant family

If k+1 is a power of two, marks (3,4) have collision height identically one. Away from the all-zero tape, the left front has its bit parity; so does the right unless S_R=2. In that exceptional case the right is 2 and the zero Pascal mask forces S_L even, hence the left is 1. At the all-zero tape the two fronts are 2 and 3. Reflection gives (4,3).

Direct replay of the literal difference triangles checked all 32,764 tapes for k=2,...,14, including each applicable (3,4) case. No actual-prime interior realizability or arbitrary folded-mark classification is claimed.
