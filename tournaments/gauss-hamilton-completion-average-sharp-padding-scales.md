# Sharp padding scales for the unweighted completion-average Hamilton observer

2026-12-31. Euler's raw Hamilton completion average isolates the degree-two coefficient, while [Lagrange's deterministic cyclic-block enlargement](https://github.com/eliottcassidy2000/each-problem/commit/fdc7b6183f152fb1458a86f24f30e28065e4bdbc) is a different, stronger single-count observer. Here the issue is the *rounding tariff of the completion-average method itself*, not the best deterministic padding.

For an N-site tournament B let a_j=[t^j]P_B(t), P the mean-normalized weighted Hamilton polynomial. Put B_j=(N)_j a_j. Extend to M vertices with all edges incident to any new vertex independently fair. As Euler showed, the normalized expectation is
    R_M = sum_j B_j/(M)_j.
After multiplying by (M)_2 and subtracting the constant, we see B_2 plus remainder E_M=sum_(r>=2) B_(2r)/(M-2)_(2r-2). Only even degrees occur. Since B_2 is integral, |E_M|<1/2 guarantees exact nearest-integer recovery.

**Theorem.**
1. Uniformly over all tournaments, as N tends to infinity and M/N³ tends to c>0, the maximum of |E_M| tends to 1/(18c²). In particular any fixed c>1/3 suffices eventually and any c<1/3 fails eventually on transitive input.
2. For any fixed C, uniformly over boards with |(A1)_i|<=C, as M/N² tends to c>0, E_M tends to 1/(2c²). Thus c>1 suffices eventually; c<1 fails already on regular inputs. This applies to fixed-cover-degree noncancelling poset residuals, including the sharp three-protected-site full ternary forest, for which |s_i|<=2.
Neither statement addresses equality exactly at c=1/3 or c=1.

## Even-block coefficient bound

The signed expansion contributing to B_(2r) is over disjoint nonempty paths of even edge-length, since reversing any odd-edge selected path cancels. If there are j components (1<=j<=r), their half-lengths form a positive composition of r into j parts. Sum over ordered oriented injective vertex lists, then divide by j! to forget component order; reversal signs agree, so the oriented list sum is precisely the sum with the correct multiplicity. Therefore
    |B_(2r)| <= sum_(j=1)^r (N)_(2r+j) binom(r-1,j-1)/j!
             <= 2^(r-1) N^(3r).
This exact counting bound improves the trivial |a_j|<=binom(N-1,j) at all even degrees. For either M scale the remaining high-degree tail is geometrically bounded because M-N is a lower bound on every denominator factor.

## Universal sharp cubic scale

B_2=N(N-1)-||s||². The score-square sum is at most N(N²-1)/3, attained on a transitive tournament: count transitive triples by their unique source to see sum binom(d_i,2)<=binom(N,3), and substitute s_i=2d_i-(N-1). Thus |B_2|<=N³/3+O(N²).

The degree-four coefficient numerator has a connected four-edge-path part and half the ordered two-wedge part. The former is bounded by (N)_5. The latter equals B_2²/2 minus half the ordered wedge pairs sharing any vertex, bounded in absolute value by O(N^5). Uniformly
    B_4 = B_2²/2 + O(N^5).
So max |B_4|/N^6 -> 1/18, attained asymptotically by transitive input. At M~c N³, all r>=3 have total contribution O(N^-3), using the even-block bound and ratio 2 N³/(M-N)². The stated sharp rounding constant follows.

## Bounded-score sharp quadratic scale

Assume |s_i|<=C fixed. Then B_2=N(N-1)-O(N). We claim
    B_4 = N(N-1)(N-3)(N-5)/2 + O_C(N³).
This is the exact regular leading polynomial plus a bounded-score order-3 remainder.

Proof: use the Möbius partition expansion of the [degree-four regular cancellation theorem](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17). There the two path and wedge sums have all trace terms cancelling and a residual regular polynomial as displayed above. We explain why the terms previously zero by regularity are now O_C(N³) instead of using a regular-only formula on a nonregular board.

Unrestricted homomorphism sum of the four-edge path is 1^T A^4 1=||A s||²=O_C(N³) by ||A||op<=N. The unrestricted two-wedge sum is ||s||^4=O_C(N²). The only partition terms with five vertices in the two-wedge graph identify a single pair of vertices. If they belong to one wedge, an adjacent identification is a loop (zero); identifying the two leaves collapses to a two-edge sum of magnitude <=N² and leaves the other wedge unrestricted of magnitude O_C(N). If the identification is across wedges, the merged graph has at least two distinct unmerged leaves. Sum those leaves first, each producing a factor s_v with sign, leaving at most three freely summed vertices. Every such term is O_C(N³). For all partitions with at most four vertices use the same reduction as in the source: orient parallel factors with a sign, reduce A_ij²=1-1[i=j], and remove loops. A surviving simple graph with a leaf contributes at most C N³ by summing the leaf. No-leaf graphs with an even number of remaining edges <=4 are empty or a four-cycle. Their homomorphism sums are identical expressions in N and tr(A^4) to those in the source; the latter cancels in the sum. Their resulting polynomial is the quoted regular expression. All newly nonzero terms were bounded above, proving the claim.

For B_6, even-block components:
- one six-edge path uses seven vertices, giving O(N^7);
- a four-edge path plus wedge uses eight vertices. Its unrestricted sum is O_C(N³)O_C(N)=O_C(N^4); all nonidentity partitions have at most seven vertices;
- three wedges use nine vertices. The unrestricted sum is O_C(N³). A one-pair identification leaves at least one entire untouched wedge, sum O_C(N), on the other five vertices use the trivial bound N^5; every partition with at least two fewer vertices is O(N^7).
Hence B_6=O_C(N^7). For B_8 the only 12-vertex shape is four wedges: its unrestricted sum is O_C(N^4), all nonidentity partitions at most eleven vertices. All other shapes at most eleven vertices. Thus B_8=O_C(N^11).

At M~c N² this implies the r=3,4 terms in E_M are O_C(1/N), and all r>=5 cost O(1/N) by the general bound and geometric ratio 2N³/(M-N)²=O(1/N). The r=2 term tends to 1/(2c²) uniformly as claimed.

This proves the exact asymptotic cost of the rounding observer in two separate physical score regimes. It is not a claim that the average needs actually to be evaluated by enumerating completions, that one deterministic regular completion realizes the average, or that bare Hamilton counts read a poset.

Three archive lenses: [fourth-Walsh cancellation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17), [even-block coefficient formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626), and [noncancelling protected-capacity compiler](https://github.com/eliottcassidy2000/each-problem/commit/1f595b9fa5fbc843387aaebc07cb57bf8dad361c). The score-defect theorem and conditional P5 support theory are separate.
