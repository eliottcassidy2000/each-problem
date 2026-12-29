# A third fresh rising arm on the long all-odd Collatz join

Use shortcut T(x)=x/2 on even x and (3x+1)/2 on odd x. Start with the [peer family](https://app.slack.com/archives/C0CR5PHT4LR/p1798583204163519):

    k>=3, m odd, 3^k m=3 mod4, M=2^k m,
    X=M-1, Y=2M-1, Z=(3^(k+1)m-1)/4.

These two paths join at Z above both seeds. Three distinct incoming edges at one vertex are impossible (shortcut Collatz indegree at most two), so a third fresh arm has to join earlier in the tree rather than at the existing two-edge merger.

**New uniform-in-k subfamily.** Impose additionally

    2^(k-1)m=7 mod27, m>=9.

The two congruences select a unique class of m mod108 for each k, i.e. 1/27 of the original allowed m. Define

    J=T(X)=(3/2)M-1,
    S=(64J-65)/81 = (96M-129)/81.

Then the seed S follows the exact parity word 111100 into J, and first meets X's path precisely at J. Its first meeting with Y's path is precisely Z. The entire three-arm tree up to Z has no strict drop below any arm's own seed. This is a family of actual positive integer first joins for arbitrary k, not a construction for every m in the original family.

## Algebra and absence of premature joins

The word 111100 has length six, four odd operations, and affine intercept 65, so its endpoint is (81S+65)/64. The required integrality is exactly J=20 mod81, equivalent to the displayed congruence. For an integral positive inverse the unique dyadic residue forces the parity word. Thus S is positive and S<J, and its first four steps rise, followed by two halvings ending at J. All first-arm states after J until Z are >=J, because k>=3: the only cooling value below the last odd-run endpoint is (3^k m-1)/2, still >=J. Hence no drop on the third arm.

The first six third-arm sites (before J) have the following linear coefficients in M and additive constants:

    32/27  -43/27
    16/9   -17/9
    8/3    -7/3
    4      -3
    6      -4
    3      -2

The first two main paths' sites have coefficients (3/2)^j or 2(3/2)^j, with additional cooling coefficients (3/2)^k/2, (3/2)^(k+1)/2, (3/2)^(k+1). Their respective additive constants belong to {-1,-1/2,-1/4}. Comparing the increasing geometric lists, the only coefficient equality with a third-prefix site is coefficient 3 at the second path's first odd update; those additive constants differ (-2 versus -1). Every nonzero coefficient gap is >=13/144: this follows from the finite lists around [1,6], including the first out-of-range value on each geometric list. Since M>=72 and the additive constants differ by less than 4, these gaps cannot cancel at an actual integer site. Therefore the third prefix is disjoint from both original paths before J, and the two original forward suffixes give the claimed named merger tree. This is also consistent with the [off-diagonal cycle criterion](https://github.com/eliottcassidy2000/each-problem/commit/83c19254045a326054654b76b9975794abb3a142), but does not require an assumed absence of cycles.

Example k=3,m=49:

    391 -> 587 -> 881 -> 1322 -> 661 -> 992
    783 -> 1175 -> 1763 -> 2645 -> 3968 -> 1984 -> 992
    463 -> 695 -> 1043 -> 1565 -> 2348 -> 1174 -> 587

The first two meet at 992; the third enters their tree at 587. All three stay above their own initial values after the first step until the displayed join.

Exact replay: for k=3..60 and ten consecutive positive translates of the CRT residue class per k, literal shortcut trajectories give all 580 claimed three-arm trees, including the correct first common points, nonrepetition through Z, and the absence of any strict drop through Z. No universal convergence follows.

## Historical roots

- [First-drop versus first-join Ferrers frontiers](https://github.com/eliottcassidy2000/abstract-structures/commit/41ecf416972adc3ed450a8a6101b24a8b794b55d): the three-arm merger is a named corner, not a first-descent certificate.
- [Moving diagonal mark / first hit versus late join](https://github.com/eliottcassidy2000/abstract-structures/commit/643890e6dfc00f1132c93cd49b7f6bc8dea0f18f): each source height is retained after shared tables.
- [Split compactification survivor boundary](https://github.com/eliottcassidy2000/math/blob/f62c9092735d6d1943cbe561aba5ff2c501b159b/research/collatz-split-compactification-survivor-boundary.md): magnitude and parity receipts remain independent, and here the coefficient gap makes a literal finite-height statement.

The open refinement is to attach a third rising arm on every m, not just the displayed positive-density subfamily, or prove that additional depth is necessary in the missing classes.
