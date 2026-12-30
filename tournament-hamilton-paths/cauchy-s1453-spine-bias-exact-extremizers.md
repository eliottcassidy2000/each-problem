# Transfer 1453: coherent and alternating fixed-spine orientations are the exact mean extremizers

Historical source: opus 2026-04-04 S8 https://github.com/eliottcassidy2000/math/commit/41ebd7e90bb5a625f0fad52af7c686ea7779b783, especially THM-293 weighted succession-free permutations. The archive's W(n) counts a fixed coherent directed spine. The extension below treats arbitrary marked orientations and independent real biases. It is not an extremum over individual tournament Hamilton counts.

For n labelled vertices 1..n, orient nonconsecutive arcs independently fairly. Orient i->i+1 with probability (1+d_i)/2, otherwise backwards, independently for d_i in [-1,1]. Let H be the Hamilton-path count and put Z_n=2^(n-1) E H. For a subset F of the n-1 spine edges decompose into maximal consecutive runs. Only even runs contribute:
    Z_n(d)=sum_{F: every run even} (n-|F|)! 2^(number of runs) product_{i in F} d_i.

**Proof.** For any permutation of vertices, the probability of its arcs is 2^(-(n-1)) times a product of (1+d_i) or (1-d_i) for each ascending or descending succession present in it. Expand this product. A selected set F appears only when each selected run is traversed coherently as a block (both directions allowed). A run of length l has combined weight (1+(-1)^l) times product d_i. Contract the selected runs; arrange the n-|F| remaining blocks in arbitrary order. This proves the identity. In particular all d_i=1 gives archive W(n); simultaneously negating all d_i leaves Z unchanged.

## Exact extrema
For n>=3, the largest Z is attained precisely at d=(1,...,1) and its negative, and the smallest precisely at the two alternating sign strings.

Tile every even run canonically by consecutive pairs starting at its left edge. Write y_i=d_i*d_(i+1) for i=1,...,n-2. The displayed polynomial becomes multiaffine in y, with nonnegative coefficients, one monomial per collection of nonoverlapping dominoes (neighboring dominoes may touch; touching dominoes form one run). Crucially it is STRICTLY increasing in each y_i on the entire cube [-1,1]^(n-2), not merely for nonnegative y.

Indeed a singleton domino has derivative 2(n-2)!. For a term containing s>=2 dominoes and the marked one, its derivative magnitude is at most 2^s(n-2s)!; the number of choices of other s-1 starting positions is <= binom(n-3,s-1). Divide by the singleton derivative and bound the sum over s:
    sum_{s=2..floor((n-1)/2)} 2^(s-1) binom(n-3,s-1) / (n-2)_(2s-2),
where (n)_k is the falling factorial. Put l=s-1. For l=1 the ratio is exactly <= 2/(n-2) (and <=2/(n-3) as a weaker bound). For l>=2 use binom(n-3,l) <= (n-2)_l/l! and (n-2-l)_l >= (l+1)! because n-1>=2s. Thus the remaining sum <= sum_{l>=2} 2^l/(l!(l+1)!) <= 1/3+(1/18)/(1-1/10)<.396. For n>=7, even the weaker l=1 bound <=1/2, so derivative is positive. For n=5,6 only l=1 is present and <1; n=3,4 have only the singleton. This proves strict monotonicity on the cube. Both y=all +1 and y=all -1 are feasible, and attaining either requires |d_i|=1 for every i and respectively coherent or alternating spine signs. For n=1,2 every bias is trivial in the mean.

## Numeric verification
Exact permutation enumeration for every deterministic spine pattern for n=2..8 (254 separate comparisons) agrees with the even-run formula. The min/max integer Z values:
n=2:2/2; 3:4/8; 4:16/32; 5:86/158; 6:544/928; 7:3946/6350; 8:32424/49752.
For each n>=3 exactly two orientations attain each bound. Divide each by 2^(n-1) for the mean H.

Replay pseudocode:
For all permutations p, set bitmasks A,D of ascending and descending consecutive-value successions. For all sign masks b with D subset b and A disjoint b, add 2^popcount(A union D) to its Z. Independently evaluate each even-run subset by the formula. Compare all 254 reads.

A useful cross-topic connection is the [rooted strip likelihood](https://github.com/eliottcassidy2000/each-problem/commit/5ec7a5e3af8f97649237d72fbae872db71802e84): named spine adjacency creates specific conditional biases, not interchangeable scalar scores. Another is Ramanujan's simultaneous phase-contact decomposition, where a relabeling absorbs a collision cluster but the interleaving word records residual flips; here the domino sign words determine the exact mean even though each arc bias is individually symmetric under global converse. The adjacent-bit cancellation is analogous to a Rule 90 parity read, but the even-run restriction retains the actual interval locations. Atlas [marked path and jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [rooted change of size](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md).
