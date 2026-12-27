# The exact unit strong port also recovers the second negative evaluation

Write I_T(u) for the polynomial counting disjoint directed odd-cycle packs by number of cycles, and K_T(u,z) for the corresponding joint register with z marking unused vertices. The [11-site rooted zero port](https://app.slack.com/archives/C0CR5PHT4LR/p1798396513725559) can recover both I_T(−1) and I_T(−2) from one strong board. It preserves the first literally and sends the second to a known invertible affine read. This is not a two-value identity or a Hamilton-path coverage theorem.

Let B have outgoing masks [2032,1505,2019,2023,2030,1152,544,64,224,418,960], with root b=6. Place a singleton a, a singleton spectator, T, and B^op in ordinal order, and reverse the single arc from a to b. Call the output S, of order n+13 for n=|T|. It is strong because b reaches all of B before complementation, and the return lets a reach every subsequent block.

Define F_b(t;u)=Σ_P t^|P| I_(B−P)(u) over nonempty directed paths starting at root b. The unrooted path-complement transform of T includes an empty path. At t=1 it is K_T(u+2,2): expand each Hamilton-path count via disjoint odd packs weighted 2 per cycle, combine the cycles inside and outside the path (weights 2 and u), and assign each uncovered site independently to the path or its complement. A crossing odd cycle uses a and the single return and is the only crossing cycle in its pack. Taking the odd part of the product of path transforms, the t=−1 term is killed by the spectator (factor 1+t). Hence for every u

    I_S(u) = I_B(u) I_T(u) + u F_b(1;u) K_T(u+2,2).

Exact subset counts give

    u       I_B(u)     F_b(1;u)   F_b(−1;u)
    −1          1          0            2
    −2        153       −107          −25

For independent replay, the t-coefficients at u=−2 in degrees 1 through 11 are

    [25,−4,−28,−68,−75,−38,6,28,27,16,4].

In particular K_T(0,2)=2^n because x=0 retains only the empty pack. The exact pair of reads is

    I_S(−1) = I_T(−1),       I_S(−2) = 153 I_T(−2) + 214·2^n.

Since the output order identifies n, both input values are recovered exactly. The construction preserves the signed ordering at both evaluations when comparing boards of the same order. It can also preserve the second evaluation **modulo m** for every m coprime to 153, while preserving the first as an integer. For the odd part of m the iteration on the pair (I_T(−2),2^n) is the invertible triangular matrix with diagonal (153,8192) and off-diagonal 214; some fixed power is the identity mod that odd part. For a 2-primary modulus, first pad by ordinal singletons until n is at least its exponent; the affine term is then zero mod 2^e and 153 is a unit. Take a common multiple of the two periods. This modular assertion does not extend by this proof to factors 3 or 17.

## Exact small-order limits

Exhaustive isomorphism classes through order eight contain **no root reaching its entire board** with both |I_B(−1)|=1 and F_b(1;−1)=0. The class counts for orders 1 through 8 are 1,1,2,4,12,56,456,6880. This closes the first two orders beyond the previously reported through-six absence. It does not settle orders 9 or 10.

The same census gives these maximal I(−1) values among strong boards:

    order              3   4   5   6   7   8
    maximum            0  −1  −3  −4  −5  −3
    classes at max     1   1   2   1   1   1

Thus there is no positive strong example of order at most eight (among nontrivial strong orders ≥3); the known nine-site zero does not decide positivity at nine.

Replay: start with the single one-vertex class, extend each class by every binary contact vector for a new labeled vertex, and deduplicate by exact isomorphism. Bucketing used each vertex's outdegree and sorted list of out-neighbor outdegrees, followed by checking all compatible label bijections; these signatures are only a filter. This extension procedure covers every class by deleting any vertex. For a fixed board, count each directed odd cycle from its least vertex and record the number C(U) on each support. For a subset S and its least point s, use I(S)=I(S−s)+uΣ_{U⊆S:s∈U} C(U)I(S−U), with I(empty)=1. Sum I(V−P) over rooted simple paths to evaluate F_b(1;u), or attach t^|P| to get the polynomial. Root reachability and strong connectivity use the ordinary outgoing-arc closure. The test includes all named roots because a minimal rooted port need not have a distinguished root orbit in advance.

## Archive lenses

- [Two-band continuation coordinates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7984-L7996) distinguish two available scalar coordinates from identifying them. Here one value is literal while the other needs affine calibration.
- [E3 as a discrete side input](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19488-L19500) keeps the additional factor needed by the reduction. The fixed output order supplies the affine intercept, rather than another unknown measurement.
- [Iterated far-cluster differences](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37139-L37151) separate a finite difference from an absolute measurement. At equal order a reference output cancels the entire intercept and leaves exactly 153 times the old signed difference.
