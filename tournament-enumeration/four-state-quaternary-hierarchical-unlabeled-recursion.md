# Exact unlabeled recursion for the four-state hierarchical tournament family

At each internal node of a depth-r rooted quaternary tree choose one of the four isomorphism types of tournaments on four vertices and use it to orient the four child blocks; recur inside each block. There are N=4^r leaves. This is the hierarchical modular family suggested by the four odd residue states {1,3,5,7}, not an encoding of all tournaments.

Let A_r be the number of unlabeled isomorphism classes in the resulting family, S_r the number of self-converse classes, and W_r(z)=Σ_T z^log_3|Aut(T)| over the unlabeled classes at depth r. Put A_0=W_0=1. Then all automorphism orders are powers of three, and

**A_r=(8A_(r−1)^4+4A_(r−1)^2)/3; S_r=2 A_(r−1)^2 for r≥1.**

More precisely, writing W=W_(r−1),

W_r(z)=(8/3)W(z)^4+2W(z)(z−1/3)W(z³),
and the self-converse subpolynomial is 2W(z²)^2.

The apparent fractional coefficients in the recurrence are orbit divisions, yielding an integer polynomial with nonnegative coefficients. In particular the exact number of labeled tournaments on N named points belonging to this family is

N! (8/3)^((N−1)/3).

The first unlabeled totals are 1,4,704,655027912704; the first positive-depth self-converse totals are 2,32,991232. The leading entropy is about 0.62069445 bits per leaf, not the raw marked 2/3 bits per leaf.

## Canonical recovery of the four root types

Write L=4^(r−1), so every child has L vertices. The four root types are transitive order four, a source joined to a directed triangle, its converse, and the unique strong four-tournament. The last has representation C3 applied to three blocks of sizes 2,1,1, with the size-two block transitive. These are all four types: the strongly connected case has degree sequence (2,2,1,1) and unique cyclic-triangle blowup type.

We need prove that the top child data are recoverable up to precisely the asserted symmetries, not assume that the marked tree survives quotient.

1. **Transitive root.** All SCCs lie within individual L-vertex blocks, and the tournament SCC condensation is a linearly ordered transitive tournament. Recover the four consecutive blocks by cumulative sizes L,2L,3L. There is a cut at each because the founder has such a cut and no SCC crosses it. No permutation of the four ordered blocks is allowed. This gives A⁴ classes.

2. **Source-plus-cycle or sink-plus-cycle.** The union of the cyclic three blocks is one strong SCC of size 3L (any two vertices in one block can take a path around the three-cycle), and the remaining L sites are all on its source or sink side. Those types are distinct and recoverable. Within the strong 3L component the three blocks are exactly the maximal proper modules: any module intersecting at least two blocks must contain the third, because an outside vertex in that third sees the two blocks oppositely. Then it must contain the other two blocks completely, by the same test. Thus the quotient three-block cycle is recovered up to rotation, and the number of classes for each source/sink root is A(A³+2A)/3 by the cyclic action on three child types.

3. **Strong four-root.** It is a cyclic three-block quotient with block sizes 2L,L,L, where the size-2L block is an ordered join of two L children. The same module argument recovers all three maximal proper blocks. The double-size block is distinguished, so the directed quotient fixes the order of the other two. Split the double block by its ordered SCC cumulative size L as before. There are A⁴ classes, none identified by a root rotation.

The cases do not meet: their largest SCC is respectively at most L, exactly 3L with specified side, or 4L. The recovery within each case proves both injectivity and exhaustiveness of the recurrence.

## Converse and symmetry weights

Converse transforms a transitive root by reversing the four-block sequence and taking converse inside each child. Hence A² choices give fixed classes. Source and sink roots exchange, so contribute none. At the strong root, converse reverses the two constituent blocks of the distinguished double block and exchanges the other two positions, always taking opposite child tournaments. Again A² free choices. This proves S_r=2A² and S_r/A_r=3/(4A²+2); the converse-merged node count is (A_r+S_r)/2.

For the automorphism enumerator, the ordered/transitive case and distinguished strong case only multiply child automorphism groups, contributing W⁴ each. In the source/sink case, the singleton block contributes W. The cyclic triple of child classes is identified up to rotation. If its three classes are not all equal, rotations act freely, contributing (W³−W(z³))/3. If all equal, one gains an additional factor of three from rotating isomorphic blocks, contributing zW(z³). This accounts for every automorphism by the canonical recovery. It proves the stated W recursion and the assertion that all automorphism orders are powers of three. Likewise each mirrored pair in a self-converse class contributes twice its exponent, with no extra root rotation in either fixed root case, proving its subpolynomial.

At z=1/3 the second term disappears! Thus W_r(1/3)=(8/3)W_(r−1)(1/3)^4=(8/3)^((4^r−1)/3). Each unlabeled class has N!/|Aut(T)| labelled forms, so summing gives the labeled formula. It is an exact weighted orbit count, unlike dividing by a presumed uniform stabilizer.

The maximum exponent of three in an automorphism order is I_r=(4^r−1)/3, attained by choosing a cyclic-triple root and equal max-exponent child classes in that triple at every node. Its multiplicity M_r satisfies M_r=2 M_(r−1)², M_0=1, so M_r=2^(2^r−1). Every one of these choices uses a genuine order-three block rotation, not a fictitious arbitrary child permutation.

For entropy in bits,
log₂ A_r/4^r=Σ_(j=1)^r 4^-j log₂(8/3+4/(3A_(j−1)²)).
It is increasing and converges since each summand is at most 2·4^-j. Evaluation of this rapidly converging positive series gives the constant about .62069445 (remainder bounded by (2/3)4^-r). The raw marked tree uses 2I_r bits, so the unlabeled object compresses relative to that representation. It still excludes prime tournaments at depth r≥2 because the child blocks are modules; it does not estimate A000568 in general.

## Archive bridges

- [S561 two-tier CRT residual](https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a): handle one forced register before the residual, here recover the physical SCC cuts and only then rotate three quotient positions.
- [S10 finite template surface](https://github.com/eliottcassidy2000/math/commit/ec46d55aeead984ca0efd941fc350ee5334b2507): a small named template family can close a recursive branch; the four founders give an exact rather than a universal family.
- [S215 Fourier completion interface](https://github.com/eliottcassidy2000/math/commit/f1b0b8b04948e6bbeab499ca6e4bedc2c49cfc35): the exact map between local representations matters; here recovering the quotient removes only the cyclic orbit ambiguity and keeps all other named blocks.
- [Euler's general fiber-run compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798468294226139) counts Hamilton paths after an arbitrary substitution using legal run words and ordered path covers. The recursion here says precisely which substitutions are distinct and what weights their automorphisms carry, before Hamilton counting. A natural next test is whether the distribution of Hamilton counts on this family admits a finite enough marked path-cover register to compute entropy per leaf.

No Fermat-prime bound, Collatz convergence, or universal tournament enumeration follows. The arithmetic residue labels supply a literal two-bit microscopic state; the global unlabeled recurrence comes from the tournament module structure, not from coincident numerals.
