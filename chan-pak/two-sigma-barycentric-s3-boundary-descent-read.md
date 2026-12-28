# Two tiling reflections are the full barycentric S3: exact triangle-difference read

Transfer opus S2 (2026-03-06), [archive](https://github.com/eliottcassidy2000/math/commit/ee1b454dcbb62cd948871f193eb26322f47b54f2). The source distinguished pin-grid sigma and tournament sigma and proposed an S3-like group. We identify the exact action and quantify what its triangle read recovers.

For n≥4, each non-spine arc i<j with j≥i+2 has barycentric coordinates (a,b,c)=(i,j−i−2,n−1−j), nonnegative and summing to N=n−3. Pin-grid sigma sends (i,j) to (j−i−2,j), precisely exchanging a,b; tournament reversal sigma sends (i,j) to (n−1−j,n−1−i), exchanging a,c. Thus they generate the faithful full permutation action of S3 on the triangular address set (n=3 is the trivial exception).

The orbit types are all-equal (size1), exactly-two-equal (size3), all-distinct (size6). The common fixed tilings choose one bit per orbit. Their exact number is 2^D, where Burnside gives
D=[binom(N+2,2)+3(floor(N/2)+1)+2·1[3|N]]/6.
The individual reflection-fixed dimensions are [binom(N+2,2)+floor(N/2)+1]/2, equal to floor((n−1)²/4), recovering the source's separate free-strip identity.

**Three boundary sums from three global flips.** For arbitrary tiling x_abc (1 for reversed nonspine arc relative to a transitive order), let A,B,C be sums on the sides a=0,b=0,c=0, respectively, including corner tiles in both incident sides. The [endpoint telescope](https://github.com/eliottcassidy2000/each-problem/commit/470748cc9d9e1ff0491404ad54b81ff3876b763f) gives c3(T)−c3(T')=A+C−(n−2). Apply the same read after all S3 relabelings of tile coordinates; it gives the three values A+B−(n−2), B+C−(n−2), C+A−(n−2). The three side sums are reconstructed exactly by the inverse of this pair-sum matrix, e.g. 2A=(A+B)+(A+C)−(B+C). There is one integral parity guard on the total of the three adjusted reads, corresponding to determinant 2. No interior tile enters. For n≥5 each side has an exclusive noncorner tile, and all three linear directions are needed to recover arbitrary side sums.

**Common-fixed sector.** When x is fixed by both sigmas, A=B=C. Each side has N+1=n−2 sites, paired by the other reflection. Its independent bit counts consist of floor((N+1)/2) reflected pairs and one singleton exactly when N is even. Thus its side-sum probability generating function under uniform common-fixed tilings is
[(1+z²)/2]^floor((N+1)/2) · [(1+z)/2]^{1[N even]}.
The triangle difference =2A−(n−2). If n is even then A is even and the difference has fixed residue −(n−2) mod4. If n is odd then the single midpoint bit selects its mod4 residue, with both residues equally likely. This exact common-fixed distribution differs from the ordinary GS-only binomial law, where the whole boundary row is free.

This is a representation of the two grid symmetries, not a claim that pin-grid sigma preserves Hamilton paths or that the scalar read distinguishes individual tournament classes.
