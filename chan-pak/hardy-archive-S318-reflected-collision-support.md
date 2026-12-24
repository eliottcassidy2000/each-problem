# S318 transfer — exact reflected collision support and sub-half guard for the physical end response

Source [BIDIRECTIONAL_RESERVOIR](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/BIDIRECTIONAL_RESERVOIR.md), binary cut d_1..d_m, missing start r=sum d_j 2^(m-j) and end response E=sum d_j w_j, w_j=2^(m-j+1)3^(j-1)+2^j−[j=m]. The source knows E from r, but does E recover r? Not always.

**Theorem.** Every nontrivial exact end-response collision has a reflected pair of extreme differing sites a,b with a+b=m+1, 2<=a<=b<=m−1. Furthermore
3^(a−1) < 2^(m+2−2a).
Consequently either the first t or the last t binary bits, together with E, uniquely identifies the literal cut whenever t=floor(((m+2)log2+log3)/(2log2+log3)), truncated at m. Asymptotically t=0.2789429…m+O(1), considerably below the naive half-board guard. Equivalently E plus r mod2^t is injective. This is an exact end decoder by comparing actual E, not independent tunability of the two coordinates.

Proof: subtract the two words, giving epsilon_j∈{−1,0,1}. All w_j except w_m are even, w_m odd, so epsilon_m=0. If a,b are minimum/maximum differing indices, v2(sum epsilon_j 2^j)=a because the lowest index term is unique of that valuation. Similarly v2(sum epsilon_j 2^(m-j+1)3^(j-1))=m-b+1. Equality of the two sums up to sign forces a+b=m+1; epsilon_m=0 then forces a>=2. Factor 2^a from the equality:
3^(a−1) sum_{t=0}^{b−a} epsilon_(a+t) 2^(b−a−t)3^t = −sum_{t=0}^{b−a} epsilon_(a+t)2^t.
The mixed sum is odd, since its final term is odd and all earlier ones even, and is therefore nonzero. The absolute binary sum is <=2^(b−a+1)−1. This proves the strict inequality; taking logs gives a < ((m+2)log2+log3)/(2log2+log3). A common prefix of length floor of this bound (or a common suffix of the same length) excludes such a differing support, proving injectivity. No assumptions about asymptotic Bernoulli convolutions.

**First literal collision.** For m=13 the weights in order are 8194,12292,18440,27664,41504,62272,93440,140224,210464,315952,474440,712684,1071073. Exactly one nonzero signed relation up to reversal of sign occurs:
w2+w6+w7+w9+w11 = w8+w12 =852908.
Thus 64 fibers of size two, 8064 singleton fibers, 8128 distinct responses among 8192 words. All 64 pairs share the complementary bits at the other six sites. The first two (or last two) bits suffice at m13; one bit does not.

Replay: iterate subset sums of the w_j, retaining a list of actual masks at each sum for m13. Verify each equal pair has exactly the displayed difference. For m1..12 and 14..19, subset-sum sets have cardinality 2^m, so every end value is distinct; m13 has exactly the count above. Across these lengths 1,048,574 possible words are covered by the recurrence. No all-order absence of further collisions is asserted.

Roots: bidirectional reservoir, readiness low-bit guard, tight suffix factorization. Hadamard's [shifted boxcar Smith law](https://github.com/eliottcassidy2000/each-problem/commit/286342c7d5ea822a99341fffa0cb51b42121d9cc) similarly needs the actual boundary coordinates: here dyadic valuation pins the reflected support but does not by itself resolve the signed integer relation. The collision condition is on exact physical end responses; it does not equate arbitrary counts or prove a Chan–Pak descent step.
