# All odd-order circulant tournament norm boards: only vertex rotations preserve Hamilton counts

This strengthens the finite five- and seven-vertex norm-board calculations. No census of the nonzero field scalars and no Hamilton enumeration is needed.

**Theorem.** Let n>=5 be odd, d=(n−1)/2, and choose a skew half S of nonzero residues mod n (one from each pair ±s), with d named distances s_1,...,s_d. Use the reference circulant tournament i→i+s_j. Let Q=2^n, K=F_(Q^d), and identify its bit-mask coordinates by a normal basis beta_i of F_Q and an F_2-basis gamma_j of the complementary subfield F_(2^d), i.e.
     z= sum_(i,j) b_(i,j) beta_i gamma_j.
Here gcd(n,d)=1, so the subfields are linearly disjoint and their tensor basis is a genuine F2-basis of K. Let N be the norm down to F_Q. Then every affine F2-linear permutation of these tournament masks which preserves the norm partition AND their Hamilton-path count is a simultaneous vertex rotation. The group is C_n. In fact preserving just the set of H=1 masks suffices.

This applies to the Paley-7 distances (1,2,4) as well as the carousel distances (1,2,3); it applies to composite odd orders too. The result concerns the named field mask coordinates, not an isomorphism of fields with tournament-isomorphism classes.

## Translation stabilizer of the transitive set

Let T be the set of transitive tournament masks. Exactly these masks have one Hamilton path: a nontransitive tournament contains a directed triangle, and its three Hamilton paths extend to distinct Hamilton paths of the full tournament by repeatedly inserting additional vertices into a path while preserving the old order (prepend, append, or use a transition between adjacent vertices).

The translation group preserving T is exactly {0,J}, J the all-ones mask (the converse operation). Indeed, if a flip mask v is neither zero nor all ones, some triangle has a mix of flipped and unflipped edges: otherwise every two incident edges have equal flip status, hence all edges do. On that triangle a single changed edge can be made its long edge in a total order, so flipping it makes a directed cycle. If two edges change, take the complementary single-edge pattern and reverse all three; this also makes a cycle. Extend the chosen triple ordering to an arbitrary total order of all vertices. Therefore no such v preserves T.

Consequently any linear L preserving T must fix J, since conjugating the nonzero translation by L gives another such nonzero translation. This immediately excludes EVERY nontrivial field scalar, without divisibility, primality or an exhaustive test.

By the [all-extension norm theorem](https://github.com/eliottcassidy2000/each-problem/commit/7d8412c4db17a950306aa2615428369d957cb9a4), a norm-partition-preserving affine map fixes zero and is z→az^(2^i). Its multiplier is now uniquely forced:
     a=J/J^(2^i).
Equivalently conjugate Frobenius by division by J. Thus there are only nd candidates, a cyclic group C_(nd), not nd(2^(nd)−1). The rotations C_n are included, since Frobenius with exponent index divisible by d and congruent to 1 mod n fixes the gamma basis and shifts the beta basis. The image of J in K lies in F_(2^d)* (the sum of the normal basis is 1).

If the preserving subgroup is larger than C_n, it intersects the complementary C_d nontrivially. It therefore suffices to show that a normalized Frobenius z→(J/J^(2^i))z^(2^i) with i divisible by n cannot preserve T unless it is the identity. Such a map fixes F_Q scalars and acts on F_(2^d) by a single invertible binary matrix M. In tournament coordinates it applies the SAME matrix M to the d register bits at every vertex i.

## Named star differences force a permutation of the registers

For any bit mask v define D(v)=|T∩(T+v)|. Every linear map preserving T preserves D. For v supported on k distinct edges incident to one vertex i, with other endpoint set U, there is the elementary exact formula
      D(v)=2 k! (n−k)!       (1<=k<=n−1).
To see this, remove i from the total order. The two orders before and after the flip have identical order of the other vertices. Moving i must cross exactly U, so U must be one contiguous block in that order. There are k!(n−k)! orders of the other vertices with this block, and two ways to insert i at its ends. Every such choice works.

In particular a single bit has D=2(n−1)!. Its image under the repeated register matrix M is a nonempty subset of d edges with the SAME anchor i. For 2<=k<=d<n−1, formula (1) is strictly smaller (binom(n,k)>n). Thus every column of M has exactly one 1. Invertibility makes M a permutation matrix. The candidate normalized Frobenius has become a literal coordinate permutation, by the exact marked transitive-set overlap without counting H.

## Triangle projections rule out any nontrivial register permutation

For three distinct coordinate edges, the projection of T on their three bits omits patterns iff the three edges form a triangle. A triangle has only six transitive orientations. If the edges do not form a triangle, they form a forest, so every orientation is acyclic and extends to a total order, giving all eight bit patterns. Therefore every coordinate permutation preserving T preserves the collection of triangles. Two edges are incident iff they occur together in some triangle, so it gives an automorphism of the line graph of K_n. Since n>=5, its maximum cliques of size n−1 are exactly the vertex stars; this uniquely reconstructs a vertex permutation sigma inducing the edge permutation.

Actual vertex relabeling sigma on mask coordinates is P_sigma followed by a bit translation c_sigma. Since both that relabeling and the bare coordinate permutation preserve T, their quotient translation preserves T. Hence c_sigma is either 0 or J: sigma is an automorphism or anti-automorphism of the reference circulant.

The register permutation at anchor i sends the unordered edge {i,i+s_j} to {i,i+s_pi(j)}. If sigma is an automorphism of the reference, the orientation i→i+s_j shows sigma(i)=i for every i. If sigma is an anti-automorphism, it instead forces sigma(i)=i+s_pi(j) simultaneously for every j, impossible since d>=2 and the s_pi(j) are distinct. Thus sigma is identity and the coordinate permutation is identity. This rules out every nontrivial element of C_d, proving the full preserving group is precisely C_n.

## Scope and actual comparison with the earlier seven-vertex scan

The earlier Paley-7 proof searched 16,513 norm-one scalar choices and two score witnesses. Here the all-ones translation eliminates the scalar choice entirely, and the star-overlap formula plus triangle projection eliminate the extra exponent order at every odd order. For n=7,d=3 a single candidate exponent i=7 is enough; for n=5,d=2 it corresponds to the register swap that changes H. The result neither characterizes arbitrary affine automorphisms of the transitive set nor solves Hamilton-count attainability.

Three archive connections: [marked regular slab](https://github.com/eliottcassidy2000/math/commit/42179b96bab66f8534072988dbcd376fccd7a595) keeps named source/target moves; [tournament carry obstructions](https://github.com/eliottcassidy2000/math/commit/e83fde9c613f98bee3c9af79a768c5049cd48445) distinguishes arithmetic equivalence from class preservation; [single-physical norm-one stitches](https://github.com/eliottcassidy2000/math/commit/55f25f679521c457925cf86a6dcbaaa7ed2c1895) uses the norm group and a separate physical adjacency condition. Their shared marked distinction becomes exact in (1): the overlap counts the specific star, not just its norm or weight.
