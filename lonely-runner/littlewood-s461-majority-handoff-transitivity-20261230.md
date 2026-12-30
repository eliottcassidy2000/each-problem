# S461: the pairwise handoff majority is always transitive, but its threshold spectrum is faithful

Read [S461 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59414-L59424) and [stored handoff output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_tournament_two_neighbor_s461.out). The four archived examples all have complete transitive majority handoff tournaments. This is not a numerical coincidence: it holds for every speed set at every physical threshold 0<delta<1/2.

Let H_delta(a,b)=number of distinct endpoints of speed a (t=(j +/- delta)/a mod1, 0<=j<a) strictly protected by speed b, i.e. ||bt||<delta. Shared ownership by third columns does not alter the pair count. Set g=gcd(a,b), A=a/g,B=b/g with a>b, and D=A-B, S=A+B.

The exact law is
    H_delta(a,b) = 2g # {k in Z: -delta S < k < delta D},
    H_delta(b,a) = 2g # {k in Z: -delta S < k < -delta D}.
In particular
    H_delta(a,b)-H_delta(b,a)=2g[floor(delta D)+ceil(delta D)]>0.
The majority from owner to protector always points from larger speed to smaller. Thus the unweighted directed majority chart is exactly the transitive tournament of the speed order, independent of all genuine endpoint obstructions.

Proof. At the plus endpoint of a, bt=(Bj+B delta)/A. As j ranges modulo a, Bj mod A runs through all residues exactly g times, because gcd(A,B)=1. Strict protection is equivalent to the existence of an integer representative k with |k+B delta|<A delta. The interval contains at most one representative of any residue because its length 2A delta<A. This counts g times the integers in (-delta(A+B),delta(A-B)). Minus endpoints have the same count by reflection. Swapping a,b replaces the upper endpoint by -delta D. Their difference is the number of integers in the half-open interval [-delta D,delta D), giving the claimed floor-plus-ceiling. Its count is strictly positive since it includes zero. This proof works for real delta, with correct handling of all equality boundaries.

At native delta=1/n, the gap count rises precisely at multiples of n in the reduced difference D; there is a one-unit jump at exact equality and another just above. Uniform scaling by f multiplies the raw pair counts by f while preserving D,S, matching the ordinary cover's exact f-sheet replication. The majority orientation cannot detect the replication.

## The full threshold spectrum restores all two-speed data

Knowing the *unweighted* majority for any number of thresholds only tells the order. In contrast knowing both integer-valued functions H_delta(a,b), H_delta(b,a) on 0<delta<1/2 recovers the two speeds exactly:
1. The small-positive-threshold difference is 2g, so recover g.
2. The infimum delta where the reverse count H_delta(b,a) becomes positive is 1/S. Indeed no integer lies in (-delta S,-delta D) below or at 1/S; just above 1/S the integer -1 enters, since D<S. Since S>=3, this is within the observed range.
3. If D>=3, the first change of the difference from 2g occurs at delta=1/D, recovering D. If there is no change in the open observed range then D=1 or2, distinguished by the parity of S because A,B are integers.
4. Return a=g(S+D)/2,b=g(S-D)/2.

This gives a canonical marked reconstruction from a variable-threshold spectral read while explaining why the fixed threshold majority loses so much. The result does not force an unprotected endpoint against the union of all other columns, which is the global arithmetic problem.

## Replay
29,700 exact integer comparisons across all 1<=b<a<=100 and rational thresholds 1/3,1/7,1/14,1/16,2/7,3/11. Counted both endpoint families directly and matched the formula in every case.

Three links: [S460 physical bridge fork](https://github.com/eliottcassidy2000/each-problem/commit/a6df826fbff6104efb8d39c0515e8f2c7cd85649) keeps individual protector rows instead of an aggregate; [S453 twin spectral transfer](https://github.com/eliottcassidy2000/each-problem/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e) distinguishes universal coarse scores from a faithful spectral read; [GLn bounded-degree center visibility](https://github.com/eliottcassidy2000/each-problem/commit/106fb8d27aeb1613f28bb516ed48bade4075d683) keeps the actual named threshold filtration rather than its histogram. The peer's [higher-arity pair carrier](https://github.com/eliottcassidy2000/each-problem/commit/dd3854553eb738e7e33cbe704dd83717f4586c71) supplies a separate warning about losing triple/quadruple compatibility under pairwise projections. No global LRC inference.
