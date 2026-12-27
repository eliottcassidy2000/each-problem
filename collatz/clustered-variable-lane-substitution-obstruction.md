# Clustered variable-lane constant-length substitutions cannot be nonrepeating positive Collatz tapes

Let sigma be a binary morphism of constant length q>=2, and w an infinite fixed point. An eventual parity tape means that from some finite time T onward, the shortcut parity word is exactly w (with its fixed-point alignment). We prove that **no nonrepeating positive integer trajectory has such an eventual tape if all differing positions of sigma(0),sigma(1) are confined to a sufficiently narrow lane interval**. In particular every one-variable-lane morphism is excluded, regardless of identity/complement action at that lane or its other fixed bits. If its fixed point is aperiodic, it cannot occur as any positive integer's eventual parity tape, because repeated states imply eventual periodicity.

This is a geometric repeated-factor criterion, complementary to factor-count and [physical empirical-entropy](https://github.com/eliottcassidy2000/each-problem/commit/522370fb20c4483a8f3a7704b5fd9eee889c7494) constraints. It requires no limiting odd density and no reciprocal-flux estimate.

## Physical repeat test

For any positive shortcut trajectory we have x_(T+j)+1 <= (3/2)^j (x_T+1), since both branches satisfy that one-step bound. Write lambda=log_2(3/2)=.5849625007... . If two parity factors of length m start at positions i<j in its tail, then the two states are equal modulo 2^m (literal parity-prefix bijection). If m>lambda j+log_2(x_T+1), both states are positive and less than 2^m, so equal. Thus a repeated factor of length >lambda times its later starting time plus a fixed constant forces repetition of the ordinary trajectory.

For level k write L=q^k. If sigma(0),sigma(1) differ at just one position i, their k-th iterates U_0,U_1 differ at just one position D_k=i(1+q+...+q^(k−1)). This follows by induction: unchanged outer lanes give identical whole blocks; the differing outer lane is itself a pair of k−1-level images. Whether the variable lane acts by identity or interchange makes no difference to the support. If there are several variable lanes, all in [i,j], every differing address at level k has base-q digits drawn from those lanes, and lies in [i(q^k−1)/(q−1),j(q^k−1)/(q−1)]. In fact all such digit addresses differ, but containment suffices.

## First-four-letter proof

Let the first four fixed-point letters be b0,b1,b2,b3. The beginning of w is the sequence of expanded blocks U_b0,U_b1,U_b2,U_b3 repeated at each level. Let the mismatch region of U_0,U_1 be contained in [alpha L,beta L] up to O(1), where 0<=alpha<=beta<=1.

1. If b0=b1, the first two L-blocks agree completely. Later start L, match length L, and lambda<1.
2. If b0 differs from b1=b2, compare w to its shift by L. The first comparison block differs only in its mismatch region, the second agrees entirely, and the third agrees at least on its initial alpha L positions. The factor from just after beta L up to just before (2+alpha)L therefore agrees, of length (2+alpha−beta)L−O(1) at later start (1+beta)L+O(1).
3. If the first four letters alternate, shift by 2L. The first two blocks match, at later start 2L and length 2L.
4. The remaining pattern is b0≠b1, b2=b0, b3=b0. Comparing shift L, the first pair of blocks has common trailing segment of length (1−beta)L−O(1), at later start (1+beta)L+O(1). This is sufficient if beta<(1−lambda)/(1+lambda). Alternatively comparing shift2L, the first block agrees completely and the next agrees up to alpha L, giving length (1+alpha)L−O(1) at later start2L. This is sufficient if alpha>2lambda−1.

For a single variable lane alpha=beta, the fourth case is covered because

    2lambda−1=.1699250014... < (1−lambda)/(1+lambda)=.2618595071... .

The second case is also immediate. More generally **all cases pass** whenever

    beta−alpha < (1−lambda)/(1+lambda) − (2lambda−1)
               = .0919345057006... .

Indeed in the fourth case failure of both alternatives would give width at least the excluded value. In the second case the match is longer than 1.9L and the later position is at most2L, safely exceeding lambda times its starting position. The fixed log-height constant and O(1) endpoint rounding disappear for large k. This proves the clustered variable-lane obstruction.

Equivalently if differing coordinates of the two images are confined to an integer interval of diameter j−i with (j−i)/(q−1)<.0919345057..., the fixed tape cannot be the eventual parity sequence of a nonrepeating positive trajectory. The result includes every one-variable-lane substitution at every uniform length q, not only those with almost-all-one fixed positions.

The proof distinguishes a literal common factor with named start positions from a small abstract factor complexity. Nonrepetition fails by an actual modular-integer equality. Constant or eventually periodic fixed tapes may require separate analysis of their repeated trajectories; no general exclusion of periodic cycles, of arbitrary automatic tapes, or of divergent Collatz trajectories is claimed.
