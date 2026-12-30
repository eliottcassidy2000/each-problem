# Transfer 730 · Klein S355: actual joint collision census and strong all-order spectral/path-cover aliases

Source [S355 THM-1580](https://github.com/eliottcassidy2000/math/commit/500763a2735e0cb4bc4cf926793bffed7e30b224), full theorem, script/output and message. Related earlier [S139 rooted-tree census](https://github.com/eliottcassidy2000/each-problem/commit/4419c9fa8de951acab2dfdef7fed46a92f815928), [strong padding for path covers alone](https://github.com/eliottcassidy2000/each-problem/commit/77cf4ea8da036c3d19c511ab2e122df76acbe543), and [atlas module exterior read](https://github.com/eliottcassidy2000/abstract-structures/commit/d9422d29c8fb673e5de9e92873dce5354fde6421). The old 14-to-1 comparison is about WHOLE cospectral groups that are constant under a statistic, not about all unresolved pairs inside a group. The latter is a different count. Here we correct the distinction, then preserve both spectra and the entire path-cover vector in arbitrarily large strong nonconverse collisions.

## 1. Complete finite census

A is out-adjacency, L=diag(indegrees)-A is column-zero in-Laplacian. Let S be the sum of its principal cofactors (total spanning out-arborescences); H=Hamilton path count. P_r counts unordered spanning covers by r nonempty directed paths (singleton permitted); H=P_1. In each adjacency-cospectral group count (i) whether a statistic is constant on the whole group, (ii) each unordered pair of nonisomorphic tournament classes on which it agrees. These are NOT interchangeable.

| n | iso classes | adjacency groups size>1 | whole-group constant S/H/joint | actual pair collisions S/H/joint |
|---|---:|---:|---|---|
| 5 | 12 | 2 | 0/2/0 | 0/4/0 |
| 6 | 56 | 19 | 3/16/3 | 8/28/4 |
| 7 | 456 | 116 | 5/69/2 | 53/304/27 |
| 8 | 6880 | 1460 | 32/742/25 | 855/5033/265 |

Thus S355's old two whole groups are real but are NOT the whole residue: there are 27 actual joint collision pairs at n=7, 25 of them hidden within groups that split somewhere. The actual-pair advantage of S over H there is 304/53, not 69/5. Neither measure by itself partitions more finely than the other in general. At n=8 there are 252 nonsingleton joint key cells, containing 265 unordered pairs.

Surprisingly every joint pair in orders 6,7,8 also has the same full in-Laplacian characteristic polynomial and the same unordered path-cover P_1,P_2. We further checked the FULL cover vector for all 265 joint pairs at n=8: all tie. These are finite identities, not claimed for every order. Restricting to strong pairs gives 4,19,215. In orders6,7 ALL strong collision pairs are actual nonisomorphic converses; at order8, 54 are strong and neither isomorphic nor converse. The sorted out-arborescence root-cofactor deck resolves every one of these strong pairs through n=8 (non-strong unresolved pairs exist). This sharpens the earlier rooted fingerprint census without claiming all-order rooted completeness.

## 2. Explicit first strongly connected nonconverse witness (n=8)

Use row bit masks: bit j in row i means i→j. Let

 A=(2,160,11,19,7,93,31,125)
 B=(32,33,11,19,7,220,31,95).

Both are strong and have the common outdegree multiset (1,2,3,3,3,5,5,6). The converse degree multiset differs, so they are not converses. They are not isomorphic because their sorted out-root tree decks differ:
 A: 252,588,588,588,1512,1764,1890,5670;
 B: 504,504,504,630,882,1512,3780,4536.
 Their common polynomials, descending coefficients, are
 chi_A = (1,0,0,-11,-25,-34,-26,-11,-2),
 chi_L = (1,-28,333,-2179,8460,-19443,24408,-12852,0).
 Their common cover vector (r=1,...,8) is (141,1431,3450,3215,1380,288,28,1).
 Thus H=141, S=12852. The directed reachability closure is full for each.

## 3. The one-vertex gap n=9 is filled as well

Attach a new vertex with exactly outgoing neighbors {0,1,2} on both boards. Then the masks are
 A'=(2,160,11,275,263,349,287,381,7)
 B'=(32,33,11,275,263,476,287,351,7).
 Both strong, common score multiset (1,2,3,3,4,4,6,6,7) differs from its converse. Their root decks respectively
 (1560,3200,3520,4800,5120,10920,14560,16380,49140),
 (2800,3080,4200,4480,4680,6240,12740,32760,38220)
 show nonisomorphism. Common
 chi_A=(1,0,0,-14,-37,-63,-66,-41,-14,-2),
 chi_L=(1,-36,560,-4912,26537,-90256,188278,-219580,109200,0),
 full cover vector (379,5127,15969,19310,11045,3234,490,36,1).
 Thus H=379, S=109200. This witness was found among 254 mixed one-vertex attachments to each of the two eight-site founders, not a full n=9 enumeration.

## 4. All-order substitution preserves ALL THREE registers

For a block tournament T write chi_T(x)=det(xI-A_T). Let r_T(x)=1^t(xI-A_T)^(-1)1, the scalar resolvent on the block's all-one interface. Because A_T+A_T^t=J-I, the determinant lemma gives

  1+r_T(x) = det(xI-A_T+J)/chi_T(x)
           = (-1)^|T| chi_T(-x-1)/chi_T(x).

So adjacency cospectral tournament blocks have exactly the same interface resolvent, not merely the same internal determinant. In a tournament substitution into any fixed quotient, every off-diagonal block is either zero or an all-one matrix. The determinant of xI-A_full factors as the product of internal block determinants times the determinant of a matrix on quotient ports (apply determinant lemma or Schur reduction), whose entries depend only on the r_T. Equality of the characteristic polynomials therefore propagates. The rational identity extends across any poles by polynomial identity.

For in-Laplacian replace each diagonal block by L_T+c_T I where c_T is the sum of sizes of incoming quotient blocks. Every off-diagonal matrix is 0 or minus J. Since 1^t L_T=0, its shifted interface resolvent is exactly |T|/(x-c_T), independent of its interior. Hence in-Laplacian cospectral same-size blocks also remain cospectral in every common substitution. This also preserves total rooted arborescences via the penultimate coefficient.

Finally the full path-cover vector (multiply P_r by r! for ordered covers) propagates through arbitrary substitution: the ordered paths determine their maximal runs in each quotient block, and for fixed run skeleton the independent realizations are exactly the ordered path covers with those run counts. This is the [previous strong path-cover composition theorem](https://github.com/eliottcassidy2000/each-problem/commit/77cf4ea8da036c3d19c511ab2e122df76acbe543), restated here to distinguish its additive block-word count from the two spectral determinant reductions. All three registers therefore agree after any common substitution of the founders.

## 5. Strong and nonconverse at every n>=8

At n=8,9 use the explicit witnesses. For n>=10, take the cyclic quotient of three nonempty blocks A→x→B_r→A, with x singleton, B_r the transitive tournament of size r=n-9, and put either eight-site founder in A. This is strongly connected regardless of internal edges. Every proper module lies inside one shore: a module meeting two shores must contain the third, because every point of that third shore sees the first two in opposite directions; once it meets all shores, every remaining point must belong by the same argument. Hence the three maximal proper modules are precisely these blocks, and an isomorphism induces a rotation preserving their sizes. If B_r is not of size8, A is uniquely sized; if B_r has size8, the singleton x is fixed, so the induced rotation is identity. The two interiors are nonisomorphic, so the wrappers are nonisomorphic. For a converse isomorphism, the reversed cycle of shores must be identified by an orientation-reversing permutation. When r=1, A is uniquely sized and would have to be identified with its converse, excluded by the founder's score multiset. When r>1,r!=8, all three sizes distinct, so an orientation-reversing permutation is impossible. When r=8, a converse isomorphism must exchange A with the transitive block, impossible since one is strong and the other transitive.

Thus at every n>=8 there are strong, nonisomorphic, nonconverse tournaments agreeing in BOTH adjacency and in-Laplacian spectra AND every path-cover coefficient. By the complete n<=7 census, n=8 is the first order where such a strong nonconverse pair exists. This is a genuine obstruction to an all-order scalar/spectral fingerprint. It does not settle realization of Hamilton counts or the Chan–Pak conjecture.

## 6. Reproducible enumeration

Enumerate canonical extension classes from singleton. For each class on n-1, add a vertex with all 2^(n-1) outgoing masks. Canonicalize by refining degree colors with multisets of out-neighbor colors until stable, then minimizing the vector of row masks over all permutations within equal-color cells. This is an isomorphism-invariant canonical form, and extension covers all isomorphism classes by deletion of one vertex. Counts 1,1,2,4,12,56,456,6880. In the finite census adjacency, L and L principal minors use Faddeev–LeVerrier trace recursion B_k=M(B_(k-1)+c_(k-1) I), c_k=-tr(B_k)/k with B_0=0,c_0=1. Exact signed integer arithmetic suffices: row absolute sum <=14 for the order-eight L, and a bound on cumulative recursion norm is 14^8 binom(16,8)<2^53. The order-nine targeted extensions additionally had all integer intermediate values explicitly checked. Root cofactor signs use det M=(-1)^dim c_last. H(T[S]) via subset-endpoint DP. P_r(S) via sum over nonempty subsets U containing least element of S, H(U)*P_(r-1)(S\U), initial P_0(empty)=1. Strength by transitive closure, converse by degree-preserving permutation search, and the explicit witnesses independently distinguish themselves by above root/score decks. All 265 complete cover-vector pair comparisons at n=8 passed, with 42 attachment pair hits in the targeted n=9 scan (not asserted to be distinct isomorphism classes). This is finite exact arithmetic plus the all-order determinant/run-composition proofs, not a statistical sample.

## Archive crosswalk
- [Universal weighted path-cover profile](https://github.com/eliottcassidy2000/math/blob/192fb8603bdc5568a4b368ca8b36598df80c8ddf/research/tournament-module-exact-universal-weighted-path-cover-profile.md): the smallest read exterior depends on the first missing marked coefficient. Here every coefficient agrees.
- [First-creator/substitution grammar](https://github.com/eliottcassidy2000/math/commit/f870c2abf10f08ac8648923e313ca417e5e797f3): substitution is a named construction, not an automatic isomorphism.
- [S139 cheap rooted tree+triangle fingerprint](https://github.com/eliottcassidy2000/each-problem/commit/4419c9fa8de951acab2dfdef7fed46a92f815928): its finite root distinction is consistent with our strong pair count. The current all-order obstruction keeps the scalar spectra but not the marked root profile.
- The peer [opposite extreme path-cover recursion](https://github.com/eliottcassidy2000/each-problem/commit/021ce78c9197ca518d7e72083deebd1a84aae29c) keeps endpoint marks where aggregate covers lose them. The next test is whether a module collision can retain the root-cofactor profile or whether prime (module-free) lifts can retain the joint spectra and cover vector.
