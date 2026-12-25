# Transfer 638 — self-converse half-board bijection and all fixed-defect Burnside layers

Historical [Opus S71z](https://github.com/eliottcassidy2000/math/commit/e086b99cee9cfe39c8fb49ce6520c41c8cb10274) conflates complement fixed points on labeled boards with self-converse isomorphism classes. Complement has no labeled fixed tournament at every n>=2; the transitive tournament is self-converse up to relabeling at every n. The OCF evaluation identity is not a Lawvere fixed-point theorem or a halting reduction. We use actual reversing involutions and extend the [verified five-vertex ratio/first correction](https://github.com/eliottcassidy2000/math/commit/9097c20c435c10183be6a2f4e4bc5048fbcc216c).

## 1. Literal half-board bijection

Let n=2m+eta, eta in {0,1}, and n>=2. A self-converse tournament admits an anti-automorphism. Its automorphism group has odd order: an involution would exchange a pair of vertices, reversing their unique arc. The full group of automorphisms and anti-automorphisms has order 2*|Aut|. By Cauchy's theorem it contains an involution in the anti-coset; this involution consists of m transpositions and eta fixed vertices (two fixed vertices would have their mutual edge reversed). By the Sylow conjugacy theorem all reversing involutions are conjugate in the extended group; the conjugator can be chosen to be an automorphism since an anti-conjugator may be multiplied by the source involution.

For each transposed pair name the winner + and loser − of its internal directed edge. Encode the board by:
- a tournament U on the m pair labels: i->j iff i+->j+;
- an ordinary undirected graph G on these labels: {i,j} belongs to G iff i+->j−. Reversal enforces j+->i− as well, so the second bit is symmetric, not another directed comparison;
- if eta=1, a binary vertex color c_i equal to 1 iff i+ points to the fixed vertex.

All remaining arcs are forced. Conversely every such pair (U,G), with colors if needed, gives a tournament with the specified anti-involution. An isomorphism intertwining reversing involutions permutes pair labels and preserves their internal-winner marks; every simultaneous pair-label isomorphism lifts. Since all choices of reversing involution are conjugate under Aut, forgetting the involution does not identify distinct half-board classes.

**Exact bijection:** unlabeled self-converse tournaments on 2m+eta vertices correspond to unlabeled pairs (tournament, undirected graph) on m vertices, with eta binary vertex colors. This is an inverse encoding of the entire object, not merely a count equality. By ordinary Burnside the same number also counts ordered pairs of tournaments on m common labels (and colors): a permutation with an even cycle fixes no tournament, while on odd-cycle permutations the fixed graph count equals the fixed tournament count. That last equality is NOT the literal bijection above; the second edge flag in it is undirected.

For n=5 this gives eight self-converse classes directly: U on two labels is unique up to isomorphism, its second graph bit has two options, and the two pair colors have four options (U has trivial automorphism group). Thus the eight fixed classes in the ratio theorem have a precise 2×4 decomposition, not an inference about Platonic solids.

## 2. Degree marks and regular-extension equivalence

Winner i has outdegree d_plus(i)=1+d_U(i)+deg_G(i)+eta*c_i. Its paired loser's outdegree is n−1−d_plus(i), and the fixed vertex if present has outdegree m. Therefore an even self-converse board is near-regular exactly if d_U(i)+deg_G(i) is m−2 or m−1 for every i. An odd board is regular exactly if d_U(i)+deg_G(i)+c_i=m−1. In the latter case every color is uniquely forced.

This gives a literal bijection between self-converse near-regular classes on 2m and self-converse regular classes on 2m+1 vertices by adjoining the unique regularizing fixed vertex. The inverse deletes the fixed vertex of any reversing involution; all choices give isomorphic even cards by conjugacy. It classifies these classes, not arbitrary deletion vertices or Hamilton values.

Exact pair-label orbit enumeration m=1..4 yields self-converse counts at n=2,3,4,5,6,7,8,9 respectively 1,2,2,8,12,88,176,2752. The near-regular even / regular odd paired counts at m=1,2,3,4 are 1,1,3,15. All 70,231 half-board words in these eight banks are covered by simultaneous relabeling; only the odd bank has m independent binary colors.

## 3. Complete fixed-defect expansion

The prior signed Burnside theorem writes S_n=sum_{odd partitions r_i of m} 2^o/Z with o=m+eta*k+2 sum_(i<j) gcd(r_i,r_j), Z=prod_(t odd) (2t)^c_t c_t!, where k is number of parts. Our bijection gives the same formula by ordinary Burnside on the pair labels: an odd-cycle permutation fixes 4^((m−k)/2+sum gcd) edge bits and 2^(eta*k) colors.

Normalize by B_m=2^(m²+eta*m)/(2^m m!). For the exceptional multiset of parts t_i>=3 odd, let j count them, D=sum(t_i−1) (even), E=D+j, and z_t their multiplicities. Subtracting from the all-transposition orbit count gives exact loss
 (2m+eta)D−K, where K=D²+D+j−j²+2 sum_(i<l) gcd(t_i,t_l).
Indeed the cross loss to unchanged pairs is 2(m−E)D, and the exceptional internal loss is E²−E−2 sum gcd, plus eta D. The centralizer ratio is (m)_E*2^E/prod_(t>=3)((2t)^z_t z_t!).

Thus
 S_n/B_m = sum_{D even} 2^(−nD) P_D(m),
where P_D(m) sums 2^K*(m)_E*2^E/prod((2t)^z_t z_t!) over the exceptional multisets of defect D. Falling factorial (m)_E=0 if E>m, so this is exact finite evaluation, and P_0=1. Each polynomial P_(2r) has degree 3r, with unique leading type all r parts equal to 3; it has K=6r² and contributes
 2^(6r²) (4/3)^r (m)_(3r)/r!.
This is the all-order coefficient from multiple literal six-cycle marks.

In particular
 S_n/B_m = 1 + (4/3)(m)_3 2^(6−2n)
 + [(16/5)(m)_5 2^20 + (8/9)(m)_6 2^24] 2^(−4n)
 + O(m^9 2^(−6n)).
First correction is the known one-six-cycle term. At defect four, one ten-cycle has loss 4n−20, while two six-cycles have loss 4n−24, so the latter is orbit-cheaper and has higher polynomial degree. More generally truncation after r=R has remainder O_R(m^(3R+3)2^(−2n(R+1))). To justify the tail choose fixed D>=4(R+1)+2: use the prior bound loss>=mD, centralizer ratio <=(2m)^(3D/2), at most 2^D partitions per defect. Its geometric upper sum is exponentially smaller than the first omitted fixed layer as m tends to infinity. The finitely many intervening D levels have their exact polynomial formula, which proves the stated remainder. No asymptotic independence of exceptional parts is used.

## 4. Archive and peer links
- [Peak at five and first six-cycle correction](https://github.com/eliottcassidy2000/math/commit/9097c20c435c10183be6a2f4e4bc5048fbcc216c) is reused and extended; the explicit half-board and all fixed-defect coefficients follow from the argument here.
- [Twisted Burnside Sylow refinement](https://github.com/eliottcassidy2000/math/commit/8d83026c634fb088d6526ab160fd9cfa4bb5c261) motivates distinguishing a marked involution from its orbit; in our ordinary anti-coset Sylow conjugacy gives the bijection.
- [Self-converse half-tiling residue audit](https://github.com/eliottcassidy2000/math/commit/5c3224375763e44118cd9aa6aafd9b4c6461a873) warns against rebranding established numerical congruences. We retain an explicit object inverse and new higher defect coefficients, not a new residue claim.
- [Peer signed Walsh orbit dimension](https://github.com/eliottcassidy2000/each-problem/commit/c4aa2c520b9b4641fbf8842b14629cc997d3057e) keeps sign-compatible stabilizers before counting; here odd cycle types are the only surviving ordinary half-board Burnside terms.

Consulted atlas [clock versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) (the mark is not the period alone) and [fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) (keep exceptional components and occupancy before aggregating). The query “anti automorphism cycle length self converse involution” found no direct support-repo hit. Classical self-converse theory and the previous Burnside formula are credited; this is a concrete explicit reconstruction and higher correction calculation, not a proof of global A000568 or PH questions.
