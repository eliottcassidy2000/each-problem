# S234: the marked reciprocal apex fills the whole semicomplete spectrum

Status: elementary proof, with exact finite replay; not a theorem about the tournament spectrum. Source: [S234 grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session234_digraphs_20261109/GENERAL_GRAMMAR.md), particularly its explicitly unresolved prime-core existence in §3.

## 1. Strong cores for every integer

Let the base be the transitive tournament on 0,...,m−1, and add a named apex a. Keep every i→a, and put a→j exactly when j lies in B ⊆ {0,...,m−1}. These are the only reciprocal pairs. A Hamiltonian path divides the base into two increasing lists before and after a. If the second list is empty, there is exactly one path. Otherwise its least vertex is j∈B, every i<j must be before a, and the m−1−j larger vertices choose a side independently. Thus

H = 1 + Σ_{j∈B} 2^(m−1−j).

At fixed m the 2^m marked boards realize 1,...,2^m bijectively. The core is strong iff 0∈B: necessity follows because otherwise 0 has no incoming edge, and sufficiency follows from the spanning circle a→0→1→...→m−1→a. For every h≥2 choose m=ceil(log2 h) and the ordinary m-bit expansion of h−1. Its leading bit is 1, so this gives a strong core on 1+ceil(log2 h) vertices, with exactly popcount(h−1) reciprocal pairs. Within this marked family these budgets are exact; no global minimum claim is made. H=7 uses two reciprocal pairs and four vertices; H=21 uses two reciprocal pairs and six vertices (the archive has five-vertex examples and also one-pair six-vertex examples).

In particular every positive h occurs on every order n≥1+ceil(log2 h) (transitive singleton padding); H=1 occurs on every n≥1. No positive integer is omitted in the semicomplete class. This is a different class from tournaments, where reciprocal pairs are forbidden.

## 2. The exact pole and asymptotic degree of the fixed-count grammar

Write h=∏ p^e_p, k=Σ e_p. In the archived ordered-SCC grammar all nontrivial cores have counts ≥2, so a core word has at most k letters. The preceding construction realizes a strong core for every prime p; choosing e_p of each realizes k letters. Therefore K(h)=Ω(h) unconditionally. For h=1 use k=0. In the loopless unlabelled count u_h(n) the exact leading coefficient is

∏ c_p^e_p/e_p!,

where c_p is the number of strong prime-count-p core types. Indeed every length-k word consists of prime-count cores, and its singleton padding contributes n^k/k!+O(n^(k−1)). There are k!∏c_p^e_p/e_p! such ordered words. Replace c_p by a_p=Σ_C 1/|Aut C| for the leading coefficient of l_h(n)/n!. Replace c_p by q_p=Σ_C |{loop patterns}/Aut C|/2^|C| for the leading coefficient of u_h^loop(n)/2^n. Labelled loops give exactly 2^n l_h(n).

In particular for h=2^a3^b, k=a+b: coefficients respectively 2^b/(a!b!), 2^(−a)(4/3)^b/(a!b!), (3/4)^a(3/2)^b/(a!b!). The archive's H2 core is the bidirected edge (automorphism order 2, 3 loop orbits); the two H3 cores are the directed triangle (order 3, 4 loop orbits) and the one-edge-doubled triangle (order 1, 8 loop orbits). These facts give the displayed coefficients, not merely positivity.

## 3. Resolution polynomial: the signed pair information omitted by H

Give each traversal of a reciprocal unordered pair weight x, every other arc weight 1. Let b_j be the indicator of B, b_(−1)=0. All fixed paths use at most two reciprocal pairs, and the exact polynomial is

P_B(x)=x^b_(m−1)+Σ_{j∈B} x[ x^b_(j−1) + Σ_{l=j+1}^{m−1} 2^(l−j−1) x^b_l ].

Proof: j is the least vertex after the apex. If no larger vertex is before the apex, its predecessor is j−1 (or there is no predecessor when j=0); otherwise the largest vertex before it is l>j, and the vertices strictly between j,l have independent side choices. The exit uses one reciprocal pair. If apex is last, the last base vertex is the predecessor. The count at x=1 is H. Averaging ordinary Hamilton counts over all independent tournament resolutions yields P_B(1/2), because a path traversing r reciprocal pairs survives in exactly 2^(|B|−r) resolutions. Each path traverses distinct unordered pairs; no independence is presumed between paths. Examples:
H=7: P=1+4x+2x²; mean resolved count 7/2.
H=21: P=1+18x+2x²; mean 21/2.
H=42: P=20x+22x²; mean 31/2.
H=144: P=10x+134x²; mean 77/2.

This is the precise weighted analogue of the S234 resolution warning. All count values and the reciprocal-edge count are retained by the marked bit chart, but an unweighted tournament resolution no longer reads H. In fact the full distribution may need correlations beyond this first moment.

## 4. Three archive lenses and peer link

* [S71z, arrows with arrows](https://github.com/eliottcassidy2000/math/commit/e086b99cee9cfe39c8fb49ce6520c41c8cb10274): the extra direction is literal data on a base arc, not a change of tournament isomorphism type. Here these extra arrows form an independent binary address; 7 and 21 are exact rather than numerical echoes.
* [Mac-mini S26, LCM blocker/log census](https://github.com/eliottcassidy2000/math/commit/07374b0042ccd0f7bfe072dfcd3a9827f12929fb): a logarithmic-size register does not imply the unrestricted existence theorem. Here the binary weights do cover all targets because their subset sums are consecutive; the LRC sieve lacks that property.
* [Codex S50, colored dense-core mass](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L6145-L6164): literal supports and activity weights differ. P_B charges each named reciprocal contact, rather than counting resolution supports without weights.
* [Peer single-direction skew-set histogram](https://github.com/eliottcassidy2000/math/commit/81a8ef9db9ce202025944107a1ac54d08437492c): the marked direction gives an exact generating polynomial even where the scalar count hides correlations. Unlike the skew-set orbit factors, here the two possible contacts must be assigned to one common path.

## 5. Independent replay

Enumerated all 2^m marked masks for m=1,...,10 (2046), using subset/end-vertex Hamilton dynamic programming with a three-coordinate vector for 0,1,2 reciprocal traversals. Every coefficient agreed with §3. For m≤6, each of the 1092 individual (mask,resolution) pairs was evaluated with the chosen reciprocal direction; exact average agreed with P_B(1/2) for every mask. These are finite checks of the above general proof, not a census of all semicomplete graphs.

Pseudocode: dp[{v},v,0]=1; for each state and unused w with arc v→w, send dp[S,v,r] to dp[S∪{w},w,r+reciprocal(v,w)]. Sum across endpoints at full S. In a resolution restrict the arc according to its chosen direction. Use integer counts throughout. 
