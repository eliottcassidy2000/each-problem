# Transfer 413 (opus S35): complete position-character theorem and all marked Walsh coefficients

2026-12-28. [Archived THM-068](https://github.com/eliottcassidy2000/math/blob/4ab2cd0b42630f795e28bd40868ae2090d644061/01-canon/theorems/THM-068-position-character-decomposition.md) proved the degree-two position rule but left the all-order proof open. Here is an exact formula for arbitrary marked subsets, all n, and every Walsh support. It also describes exactly which odd path components a marked observer can recover.

Three archive lenses: [three-axis interior carry](https://github.com/eliottcassidy2000/math/commit/86fbe7d7483f5fcc2433ace08250a43173c8d8c9), [signed boundary seam](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). The [peer odd-cycle seam split](https://github.com/eliottcassidy2000/each-problem/commit/ddbe65b5d64e55052e68bb02957d278666413e57) similarly retains actual disconnected free components; here the full path-forest contraction is exact at every degree.

## 1. Formula for all position marks

Use labelled tournament independent signs X_ij=1 for arc i→j with i<j, and -1 otherwise. For marked A⊆V, put Q_A(T)=sum_{directed Hamilton paths P} (-1)^(sum_{v in A} pos(v,P)), positions zero-based. For A empty this is H; for A singleton this is the archived diagonal. For an unordered edge support S, its ordinary Fourier coefficient is 2^(-(n-1)) times the signed sum over all permutations containing S as adjacent contacts (regardless of the directions in the input tournament), where each selected edge contributes its traversal sign.

If S is not a linear forest of disjoint simple paths, with isolated vertices included, the coefficient is zero. Otherwise choose an arbitrary reference orientation for each nontrivial path block. Let c be the count of nontrivial blocks, m=n-|S| total blocks, epsilon the product of all selected traversal signs in reference directions, and eta the product of (-1)^index for all marked vertices within their own reference blocks, starting at zero.

Partition the blocks:
- even-cardinality blocks: e, equivalently odd edge-length paths. Every one must contain an odd number of marks, or the coefficient vanishes.
- odd-cardinality blocks with odd mark count: a;
- odd-cardinality blocks with even mark count: b.

If more than one of e,a,b is odd, the coefficient is zero. In every other case the exact coefficient is

hat Q_A[S] = 2^(c-(n-1)) epsilon eta (-1)^binom(a,2)
             e! a! b! multinomial(floor(m/2); floor(e/2), floor(a/2), floor(b/2)).

Proof: expand each Hamilton indicator along its n-1 edges, taking the Fourier coefficient on S. Adjacent contacts force the forest components to be contiguous blocks, each path having two directions. Reverse a block: traversal sign changes by (-1)^(edge length); local mark sign changes by (-1)^(edge length × number of marks). Thus an odd-edge block with even marks cancels, and all surviving orientation sums have the common factor 2^c epsilon eta.

In a permutation of the contracted blocks, the starting-position parity of a block is the sum mod2 of the preceding block cardinalities. For each ordered pair of blocks i before j, its sign contribution is (-1)^(lengthParity_i * markParity_j). For the three surviving types E=(0,1), A=(1,1), B=(1,0), interchanging two different types flips the sign. In the baseline order E,A,B all signs except those from pairs of types A,A equal +1. Hence the remaining order sum is (-1)^binom(a,2) times e!a!b! times the signed multiset permutation sum on three types. Pair positions (0,1),(2,3),... and swap the first pair of different types. This is a sign-reversing involution. Survivors have identical pairs, plus the uniquely odd type if an unpaired last position exists. Their inversion parity is even. They are counted by the displayed multinomial, or zero if more than one count is odd. This proves the formula, invariant under changing any reference orientation.

All coefficients including vanishing cases were independently tested by direct permutation enumeration n=2,...,6:
- n=2: 2 supported forests, 8 forest/mark coefficient comparisons, 0 failures.
- n=3: 7 supported forests, 56 forest/mark coefficient comparisons, 0 failures.
- n=4: 34 supported forests, 544 forest/mark coefficient comparisons, 0 failures.
- n=5: 206 supported forests, 6592 forest/mark coefficient comparisons, 0 failures.
- n=6: 1486 supported forests, 95104 forest/mark coefficient comparisons, 0 failures.
Total 102,304 exact integer comparisons after multiplication by 2^(n-1). No unproved graph-to-homology identification is used.

## 2. All-order completion of PCD and the exact higher read

For unmarked H, no even-cardinality block can survive orientation cancellation. If all paths have even edge length, then

hat H[S] = 2^(c-(n-1)) epsilon m!.

For n odd, all such blocks have odd vertex cardinality, m is odd. With a single v mark, a=1,b=m-1,e=0. Therefore

hat Q_{v}[S] / hat H[S] = (-1)^(index_v in its block)/m.

The negative vertices are precisely the odd internal positions of all even-length path components, exactly |S|/2 vertices. This proves THM-068 in every degree, not just n=5 and degree two. All supports with odd edge components have zero singleton coefficient: one odd-edge block must be marked, but then the e and b counts are simultaneously odd (n odd). The other cases cancel by orientation. The Parseval identity therefore holds exactly. Every k-element negative set is possible by taking a path alternating these k vertices and k+1 others, plus singleton spectators; this proves the pattern count.

For a general A when all blocks have odd vertex cardinality, let t be the number of blocks meeting A oddly. For odd m, the normalized marked read is eta [z^t](1+z)(1-z^2)^((m-1)/2)/binom(m,t). For even m it is eta [z^t](1-z^2)^(m/2)/binom(m,t). This follows either from the formula or from choosing the t distinct ranks uniformly.

**Exact full block reconstruction from pair marks.** For n odd and even-length forest support S, the singleton sign read recovers eta_v. Dephase each pair ratio by eta_v eta_w. For distinct vertices in the same block it equals 1; for vertices in different blocks it is -1/m (because the rank parities have t=2). Thus if m>=2 the pair-mark reads recover every contracted block and its bipartition, even when the unmarked degree and singleton negative set coincide. The centered dephased covariance of the m different block rank parities has diagonal 1-1/m^2 and off-diagonal -1/m-1/m^2; it has exact rank m-1, with kernel the all-ones line. For even m the mean vanishes and off-diagonal is -1/(m-1), again rank m-1. A one-block forest is trivial. The pair does not identify the order within each path's parity classes.

## 3. Minimal mark order reviving odd length paths

If n and |S| are both odd, every parity mark Q_A has zero Walsh coefficient, since e and (a+b) are odd, so at least two of e,a,b are odd. Otherwise at least e marks are needed to revive a support containing e odd-edge path blocks (one per such block); e are sufficient by choosing one in each and none elsewhere. This gives an exact minimum mark budget for every linear forest and separates formal Fourier visibility from actual path existence.

These are position-sign observations on Hamilton paths, not a proof of Chan-Pak's unrestricted odd count coverage. They retain more named information than a scalar fugacity, and may be useful for identifying which geometrically marked carry survives an apex or tiling operation.
