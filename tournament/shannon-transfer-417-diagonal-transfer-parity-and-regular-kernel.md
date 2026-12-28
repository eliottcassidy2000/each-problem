# Transfer 417 — full transfer matrix including diagonal; regular seven-site kernel

Read [Opus S35c6](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093). The archive's all-degree off-diagonal transfer formula omits 2^r for unmarked blocks and its oddness only holds at odd n. [Transfer 416](https://github.com/eliottcassidy2000/each-problem/commit/a4f99a86765f6d0bb6afa7f49b912d94186c6bbf) has the corrected formula. In particular at n=7, a=0,b=1, support {02,34,45}, there is one unmarked wedge and amplitude 1/8, not 1/16. The next target in the archive is the diagonal, which is now closed, along with the complete physical array linear span.

## 1. Diagonal position-character spectrum and trace
Use zero-based positions and D_v(T)=sum over directed Hamilton paths P of (-1)^pos_P(v). This is the diagonal convention under which the archive's trace identity holds at odd n. Put d=|F| for a Walsh edge support, m=n-d, r the total number of nontrivial components. The coefficient is zero unless F is a linear forest, every nontrivial component not containing v has even length, and m is odd. The v-block may be an isolate or any path, with v at arbitrary position t in a chosen orientation. Then

    hat D_v[F] = epsilon(F) (-1)^t 2^r (m-1)! / 2^(n-1).

Here epsilon is the product of reference edge signs in the chosen block orientations. Proof: contract paths to blocks as in the earlier multi-mark theorem. Reversing a free odd block cancels; reversing the marked block multiplies both signs by (-1)^length, so is always allowed. All free blocks have odd vertex sizes. With j such blocks before the marked one, the position sign is (-1)^(t+j). For each j there are (m-1)! permutations of free blocks, and the orientation multiplicity is 2^r. Summing j=0,...,m-1 leaves one term iff m is odd. Division by the path contact denominator gives the formula. This works even when the root lies internally in the selected path, unlike the off-diagonal transfer's endpoint restrictions.

Odd n implies d even, hence the marked block must also be even. For a fixed supported forest, the vector of coefficients over v has constant magnitude and alternates sign along every component, starting + at each endpoint of an even path; on isolates it is +. Each path or isolate contributes signed sum one, so the total is m times the displayed common magnitude. This exactly recovers H's Walsh coefficient 2^r m!/2^(n-1). At even n, d odd, a unique odd path is required, v lies in that path, and its alternating sign sum is zero. Thus tr full transfer = H for odd n and 0 for even n. The diagonal obeys D_v(T^op)=(-1)^(n-1)D_v(T); the off-diagonal obeys M_ab(T^op)=(-1)^n M_ab(T).

This is a refinement of the S413 multi-mark position law, not a new proof of unconditional count coverage.

## 2. Exact full symmetric array span
At odd n the diagonal span is R^n: the empty support gives a nonzero all-ones vector, and a two-edge wedge centered at v gives a vector equal to all ones except a minus at v. All can be realized at n>=3. At even n, the diagonal span is the sum-zero hyperplane, since trace vanishes identically and a single edge produces just the opposite endpoint signs, nonzero. The odd/even degree supports of diagonal and off-diagonal array are disjoint at every n, so no extra linear coupling between these subspaces is possible. Transfer 416 proves the off-diagonal span is full at even n and codimension one (zero total pair sum) at odd n.

Consequently the entire symmetric transfer matrix has exactly one universal homogeneous linear relation at every n>=2: odd n, off-diagonal sum zero; even n, trace zero. Its span dimension is n(n+1)/2-1. Complementation separates the two coordinate banks, not always H even versus off-diagonal M odd as the archive states. The full trace at odd n is the Hamilton count, which is not zero.

## 3. Literal zero-transfer regular kernel at seven sites

Following [Euler's strong-class question](https://app.slack.com/archives/C0CR5PHT4LR/p1798499030901029), every odd circulant tournament has zero off-diagonal transfer: x↦a+b−x is an arc-reversing map exchanging a and b, so symmetry of M and odd-order converse antisymmetry force M_ab=0. Rotations make all D_v equal, hence the entire matrix is the scalar H/n on the diagonal. This is not a complete chirality observer.

At n=7, exact labeled regular census (all degrees three) gives 2,640 boards. The off-diagonal kernel consists of exactly 960 of them:
- 720 cyclic interval boards (steps {1,2,3} on Z/7), H=175;
- 240 Paley boards (steps {1,2,4}), H=189.

Every one of the 960 was matched by an explicit backtracking isomorphism to one of the two listed circulants; no other regular seven-site zero arrays. Neither is non-self-converse. The computation enumerates unordered arc choices recursively, discards a branch as soon as a degree exceeds 3 or cannot reach 3, and checks every final row degree. For each board use endpoint subset DP E[S,a],B[S,a] with singleton base 1 and E[S,a]=sum_{v∈S-a:v→a}E[S-a,v], B analogously. Compute M_ab by the literal signed subset sum. H=sum_a E[all,a]. The zero census is finite, not a universal regular-class characterization. Additional exact circulant H scans at orders 9,11,13 found respectively 3,4,6 distinct H values; all equal-H pairs in these scans are isomorphic. No extrapolation to larger orders.

Correction after direct replay in [Transfer 418](https://github.com/eliottcassidy2000/each-problem/commit/10ffb05743382ea6f6356ea34b2c2a7142715660): the proposed ordered join of two singletons followed by a directed triangle is not self-converse, but its off-diagonal arrays are **not** zero. The marked endpoint restrictions force a nonzero adjacent-block outer product. In fact any nontrivial ordered join fails the zero-transfer condition. No non-self-converse example with M=0 is established here.

## Archive/peer lenses
- [S35c6 trace and no-r-dependence claim](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093).
- [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): a reflected port makes a position sign exact.
- [Two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa): independent representations must be proved to coexist, here disjoint Walsh parity gives the proof.
- [Transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138): scalar and labeled reconstruction differ.
- [Peer main-angle moment read](https://github.com/eliottcassidy2000/each-problem/commit/8741a9c1b6b8ebbb93f5dfae0498af32bebfa0b5): full matrix can collapse to a scalar on a transitive action despite retaining all linear directions over the unrestricted ensemble.

No full regular chirality classification, Collatz, or unrestricted Chan–Pak proof.
