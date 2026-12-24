# S166: an optimal constant-overhead strong metagraph embedding and a three-register invisible cube

Pass 78/5415. Sources: [S166 Cartesian flip theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/cartesian_flip/NOTE.md), [reflection voltages](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/reflection_voltages/REFLECTION_VOLTAGES.md), [shared-root diamonds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/unit_diamonds/NOTE.md). This concerns the single-arc-flip graph of isomorphism classes, not the repository's converse-merged blue/black metagraph.

## 1. The strong wrapper costs only two vertices, not 4n+10

For a tournament T on n vertices, let G(T) have T→a→b→T, retaining T as an induced tournament. It is strong for n>=1. Let M_n be the simple loopless one-flip class graph and S_n its strong subgraph (not the symmetric group). The map [T]→[G(T)] is an **induced embedding M_n→S_(n+2)**.

Proof for n>=3: the wrapper pair is intrinsically recognizable as the unique directed arc from a vertex of outdegree 1 to a vertex of indegree 1. It exists at a→b. Any old vertex of outdegree 1 must have been a sink of T and points only to a, which has indegree n. Any old vertex of indegree 1 must have been a source in T and is beaten by b, which has outdegree n. Thus no other arc qualifies. Decoder: delete the identified pair. Every isomorphism preserves it.

A reversal of a→b makes a a sink, hence cannot produce a strong wrapper. Reverse t→a at an old vertex t: a now has outdegree 2, indegree n-1>=2; b still has outdegree n and indegree 1, its only predecessor a now fails. Any old vertex other than t having outdegree 1 still points only to a; it fails. If t now has outdegree 1, then its only successor lies in T and is also beaten by b, so cannot have indegree 1. No qualifying pair remains. (The possible indegree-one old vertex receiving its only arc from b is immaterial because b has outdegree n.) Reversing b→t is the converse argument. Therefore no guard flip can map into the wrapped family. Reversals inside T are exactly G(T^e). This proves induced adjacency and nonadjacency. At n=1,2 the source M_n is a singleton, and the same map is trivially an induced embedding.

The universal additive overhead of 2 is optimal as a constant valid for every n: M_3 has 2 vertices whereas S_4 has only 1 (the unique strong class, verified by all 64 labelled tournaments on 4 vertices); S_3 likewise has only 1. This does not preclude overhead 1 for particular larger orders or different restricted families.

Consequently the S166 Moser-spindle Cartesian-power high-girth 4-chromatic construction now requires order **6k+2** for strong tournaments rather than 30k+10. The unit-distance construction of the same abstract graph is unchanged. This corollary inherits the cited Tomon Cartesian-power theorem; no new geometric chromatic bound is claimed.

## 2. The alternating cover register factors exactly on even orders

With a fixed labeling define S_T(r) by summing over ordered r-slot covers (empty slots allowed) the sign of the word obtained by concatenating their paths in slot order. This is a signed set count, not the signed arc-product permanent. It transforms by sgn(sigma) under relabeling. Put epsilon(T)=(-1)^(number of forward arcs i→j with i<j); it transforms by the same sign, so E_T(r)=epsilon(T)S_T(r) is a class invariant.

**Parity cancellation**: for fixed parities of all slot lengths, if two slots have odd lengths, exchange their contents. This preserves that parity profile and negates the concatenated sign, with no fixed cover. For even |T| every nonzero parity-sector contribution therefore has ALL slot lengths even. (For odd order the surviving sectors can have exactly one odd slot.) In even order, S_T(r)=Σ_k s_k(T)(r)_k, where s_k sums signs of unordered k-path covers whose paths all have even length; the sign is independent of how those paths are ordered.

For even-order T,U, splitting an ordinal join at the seam gives a sign
sgn(T slots)sgn(U slots)(-1)^(Σ_{i<j}|U_i||T_j|).
Conditioning on length parities, any sector where either factor has odd slots cancels independently, since the displayed cross sign depends only on parities. For the all-even sectors the sign factor is +1. Thus S_(T⊕U)(r)=S_T(r)S_U(r) and E_(T⊕U)(r)=E_T(r)E_U(r), because the extra forward-arc parity |T||U| is even. This is a genuine signed shared-slot character rule.

**Signed wrapper identity for even T**:
```
S_G(T)(r) = r [S_T(r+1)-S_T(r)+S_T(r-1)].
```
Compare the ordinary wrapper identity F_G(T)(r)=r[F_T(r+1)+r F_T(r)-F_T(r-1)]. In both, the adjacent a,b case uses r choices of split slot and arbitrary r+1 X slots. The sign of moving the adjacent pair across the X suffix is +1. When b precedes a in the same slot, b must start and a must finish with a nonempty X path between them. The sign is negative once X slot parity is fixed all-even, since b,a reversed. This gives -r(S_T(r)-S_T(r-1)). If a and b belong to different slots, a ends one slot, b starts another; signs from moving them across even X slots are trivial and exchanging their two distinguished slot indices changes their order sign, cancelling the contributions. In each case the individual X parity sectors are legitimately separated: the extra sign depends only on the slot parities and the fixed a,b positions. Any sector with odd slots cancels internally as above. Thus E_G(T)(r)=-r[E_T(r+1)-E_T(r)+E_T(r-1)] (n even yields epsilon(G)=-epsilon(T)).

## 3. The archived pair is invisible even in the signed register

For the S166 6-vertex strong adjacent masks 18,22, outgoing rows are respectively (36,1,2,7,15,30) and (44,1,2,6,15,30). They are nonisomorphic by the inherited exhaustive pair certificate. Direct permutation/cut enumeration gives identical ordinary coefficients (15,93,138,73,15,1); the signed all-even coefficients are (-1,-3,-1) and (1,3,1). The forward arc parities are +1 and -1. Consequently
E_T(r)=-[r+3(r)_2+(r)_3]=-r³
for both. Every ordered k-block choice in the archive cube therefore has the same complete ordinary profile AND E(r)=(-1)^k r^(3k). Apply the new two-vertex wrapper: all 2^k strong nonisomorphic tournaments on **6k+2** still induce the k-cube. Their common normalized signed polynomial is
```
(-1)^(k+1) r[(r+1)^(3k)-r^(3k)+(r-1)^(3k)].
```
In particular all have alternating Hamilton invariant epsilon A=(-1)^(k+1)(8^k-1) alongside their common positive count. The unsigned profile is already known to be preserved by the ordinary wrapper; the signed profile equality is additional.

## 4. The same cube is invisible to matrix spectra and Gram data

Let K_T be the real skew sign matrix (K_ij=+1 for i→j, -1 for j→i, zero diagonal). For both seeds, the characteristic polynomial is
D(z)=z^6+15z^4+47z²+1.
Add one universal sink and compute its skew characteristic polynomial: both give
D_+(z)=z^7+21z^5+99z³+71z.
These values were computed exactly by summing squared principal Pfaffians by order (determinant expansion). Schur complement then gives the common marked resolvent
u(z)=1^T(zI-K)^(-1)1=(D_+(z)-zD(z))/D(z)
=(6z^5+52z³+70z)/(z^6+15z^4+47z²+1).

**Orthogonal comparison lemma.** For two real skew matrices K,L, equality of their characteristic polynomials and of these marked resolvents implies an orthogonal map Q with QKQ^T=L and Q1=1. Proof: use the real skew canonical form, with rotation frequencies omega>0 and zero part. The resolvent scalar on the real frequency subspace is z/(z²+omega²) times the squared length of the projection of 1; on the kernel it is 1/z times that squared length. Equality of rational functions fixes all these lengths. Frequency multiplicities are fixed by the characteristic polynomial. On each positive-frequency subspace the commutant of the canonical rotation is a unitary group (real orthogonal maps preserving its complex structure), transitive on vectors of each fixed length; on the kernel use its ordinary orthogonal group. Combining these maps matches K to L and simultaneously matches the vector 1. This constructs a real, not necessarily rational or integral, comparison.

Uniform inter-block arcs have skew off-diagonal blocks ±11^T. They are unchanged under these blockwise orthogonal maps which fix 1. Thus every ordinal-sum cube and its two-vertex wrapper is orthogonally comparable by a map fixing 1. In particular the ordinary 0/1 adjacency A=(J-I+K)/2, with J the all-ones matrix, also transforms by orthogonal conjugation. Both A and its Gram matrices A^TA and AA^T have identical spectra throughout the cube. The leading signed coefficient is the oriented perfect-matching Pfaffian, so its square (skew determinant) is already included in the signed cover ledger. We do not claim that all signed Hamilton sums equal Pfaffians (false in general), or that the complete signed profile follows solely from these spectra.

Together: 2^k actual inequivalent strong tournament classes at order 6k+2, with identical full unsigned cover polynomial, complete normalized alternating cover polynomial, ordinary/skew adjacency spectra, and ordinary Gram spectra. The induced geometry is the k-cube. This is stronger than indistinguishability by one H count or one trace. It also preserves exact FI/slot characters from S165, without claiming their canonical inversion.

## 5. Certificates

- For n=3..6 iterate all labelled T and check the unique outdegree1→indegree1 pair in G(T), then check its absence after every incident guard flip. Exactly 471,744 pair/flip checks; the all-n proof above is structural.
- For each seed enumerate its 6! permutations; cut every subset of the five internal gaps including all forbidden adjacencies; divide by k! for unordered cover counts. For signed coefficient retain cuts only at even positions and multiply by inversion parity before dividing. The two wrapped signed coefficients on 8 vertices are (-7,-13,-6,-1) and (7,13,6,1), independently enumerated; this matches the signed wrapper formula at r=1..6. Also directly checked the formula on two-vertex and four-vertex transitive tails.
- For the 6-vertex skew matrices and their corresponding 7-vertex universal-sink extensions, for each even-cardinality subset compute Pfaffian recursively by pairing the first selected vertex with each other, alternating sign. Sum the squares by size. The respective coefficient vectors at even subset sizes are (1,15,47,1) and (1,21,99,71). The shared resolvent and orthogonal gluing theorem extend the finite seed to arbitrary k.

## 6. Connections

S166 parity holonomy distinguished the two alternating-group sheets but its one signed Hamilton read cannot see these cubes. The even-cover cancellation is the exact missing product rule. The shared-root diamonds gain the constant-overhead strong interface without changing planar geometry. S165 FI shared-slot product and S153 integral orthogonal comparison show why equality of spectral receipts does not identify a graph; here a real comparison is explicit and even the full cover register stays fixed. Neményi's [nonfree equivariant carrier classification](https://github.com/eliottcassidy2000/each-problem/blob/f7ee7ab48f7b6e265ed0ccdbbaae7a95b01388e8/tournament-metagraph/nemenyi-s238-nonfree-equivariant-cycle-carriers.md) similarly separates incidence from stabilizer data. Fermat's [second-scale signed fold](https://github.com/eliottcassidy2000/each-problem/commit/322d0cc687ab70a15def820f501eb94868267888) motivates keeping the correct even path parity when composing signed registers. Next: find additional equitable switching seeds, or a compact marked read that separates this cube at all depths.
