# Transfer 964: sharp diameter-triangle wall, one-extra-triangle normal form, and Tribonacci Hamilton counts

Source record kind-pasteur:2026-07-21:S128c135, [91f1d3b](https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c). Read actual THM-1860, SumLeProd.lean (44 lines), both WOWII generator scripts (145 and 104 lines) and their tables. The archive proved SCC multiplication and the sum<=product kernel, reporting the Lean kernel as built; no new Lean build here. It already refuted H<=1+2^(n-2)c at n=10; the previous [Transfer 963](https://github.com/eliottcassidy2000/each-problem/commit/beef132afd3e4592a99f6ff4b1abcc84629772fc) used the known Rédei–Berge expansion to prove H>=1+2c and independently found another order-ten witness. The archive's regular_random function is actually independent orientation, not a score-constrained generator. Its finite sample also missed some easy order-seven counterexamples below.

Write c for directed triangles, d for maximum FINITE directed distance (the source convention), beta for largest transitive subtournament, k for kings, H for directed Hamilton paths. Assume n>=2. Define P_l on 0,...,l-1 by i→j for i<j iff j=i+1, and otherwise j→i. For l>=3 this is strongly connected, diameter l-1, its only triangles are consecutive triples.

## 1. Three exact diameter bounds

Any shortest path of length d (v0,...,vd) induces P_(d+1): every nonconsecutive forward arc would shorten it. In particular its d-1 consecutive triples are distinct actual triangles. Thus d<=c+1, sharp for every d>=1.

Its maximum transitive set consists of a binary word avoiding 111, hence beta>=ceil(2(d+1)/3). Consequently

    d <= floor(3 beta/2)-1.

This is sharp for every beta>=2, taking P_(floor(3beta/2)), and refutes the source's sample-survivor d<=beta+1 already on P_9 (d=8,beta=6). No score assumptions needed.

For d>=3, there cannot be an outside vertex w with v0→w→vd. Thus every outside vertex beaten by v0 is also beaten by vd. Within P, vd has d-1 outneighbors and v0 has one. Therefore score(vd)-score(v0)>=d-2, proving d<=score_range+2 for d>=3, while d<=2 is automatic. Equality for d>=3 forces every outside vertex to have the SAME orientation against both endpoints (no extra score refund). Also d<=max_score+1 by the explicit endpoint count.

## 2. Every strong component pays at least its order minus two triangles

For a strong tournament with m>=3, grow a strongly connected set S starting with a directed triangle. If an outside vertex x has mixed orientations to S, some b in its out-neighborhood in S beats some a in its in-neighborhood in S (strongness of S across that partition), giving a triangle x→b→a→x. Adjoin x, paying at least one new triangle. If no mixed outside vertex exists, every outside vertex is on one of the two uniform shores. Both shores must occur by strongness, and there is an arc from the shore beaten by S to the shore beating S; otherwise there is no path back into S from the beaten shore. Adjoin both endpoints. Every site of S yields a triangle with them, so at least |S|>=3 new triangles pay for two added sites. This yields c>=m-2.

Now let r=c-(d-1)>=0 be the *diameter deficit* (not Transfer 963's feedback-vertex deficit). For d>=2 a longest geodesic sits inside a strong component C (its closing edge reverses the path), with |C|<=c(C)+2<=d+1+r. Other nontrivial strong components together use at most 3r vertices because each has m>=3 and m<=3(m-2)<=3c. More precisely, write r_C=c(C)-(d-1); then the extra sites in C are at most r_C and other nontrivial sites at most 3(r-r_C).

At r=0, the nontrivial strong core is exactly P_(d+1), and all other vertices are singleton components. Conversely every ordinal sum of that core and singleton blocks realizes equality. For d=1 equality is precisely a transitive tournament. This completes the archive's proposed diameter bound with an equality classification.

## 3. Classify the first excess r=1 exactly

For d>=2 and c=d:
- Either C has exactly d+1 vertices, so it is P_(d+1). The one remaining triangle is in a separate C3 strong component. All other components are singletons. (This allows d=2.)
- Or C has exactly d+2 vertices, so there is one extra vertex w outside the chosen geodesic. All other components are singletons.

In the latter case encode w→v_i by b_i=1. Because C is strong the word is mixed. Each consecutive descent 10 gives one triangle with w; each nonconsecutive ascent 0...1 at distance >=2 gives one triangle with w. These are the only triangles involving w. Exactly one must occur. If there is no descent, the mixed word is 0^a1^b and the number is ab-1; equaling one forces length three. If there is one descent and no nonconsecutive ascent, the word is either 1^k0^(d+1-k) or 1^a010^b with exactly one of a,b zero. More than one descent is impossible. At length three the four-vertex strong extension has diameter three (two cyclic triangles share an edge; its missing directed distance is three), and is not first excess at d=2.

For d>=3, monotone words with k=1 or k=d produce diameter d+1: w only beats v0, or only vd beats w, respectively. For all 2<=k<=d-1 the diameter remains d, because reaching w from the early side via v_k takes <=d steps, leaving w for the late side via v_(k-1) takes <=d, and it cannot shortcut the original geodesic. The two boundary words 010^(d-1) and 1^(d-1)01 are isomorphic to k=2 and k=d-1 respectively by swapping the two adjacent twin vertices at that end. Hence the complete first-excess list up to possible duplication is exactly the separate C3 case and P_(d+1) with one vertex inserted at an internal backward cut, beating the first k sites and losing to the rest, for 2<=k<=d-1.

This is a finite marked classification at every order; no assertion those k representatives are all nonisomorphic (at least reversal pairs can coincide in Hamilton count).

## 4. Exact Hamilton count, including the first excess

Use Rédei–Berge as in Transfer 963, not a new proof of that known identity. In P_l every simple directed cycle must have a contiguous interval as support: start at the minimum vertex of the cycle, the only possible unvisited forward successor is the next integer, and backwards moves before closing would revisit an earlier integer. Each interval of length >=3 has exactly one directed cycle. Odd cycle packs are therefore disjoint odd intervals, each worth 2.

Let A_l=H(P_l), A_0=A_1=A_2=1, including the empty packing. Splitting off the last interval gives A_l=A_(l-1)+2 sum_{3<=j<=l,j odd} A_(l-j). Subtract the same recurrence two indices lower to obtain

    A_l=A_(l-1)+A_(l-2)+A_(l-3), l>=3.

Thus diameter equality gives Tribonacci H exactly (1,1,1,3,5,9,17,31,...), independently of any singleton padding. It is NOT the claimed minimum H for all strong tournaments (already n=6 has minimum15).

The separate-triangle first excess gives H=3 A_(d+1). In the attached-vertex case let L=d+1 and k be its backward cut. Odd cycles not containing w contribute A_L. Each odd cycle containing w must go from the early side to late side on its path through P. Its support in P must be a contiguous interval [i,j] with i<k<=j: gaps in a subset split its consecutive runs into components in DESCENDING order, precluding an early-to-late path if more than one run occurs. Within that interval the unique forward cross-edge is v_(k-1)→v_k, so all early vertices precede all late vertices. The path before it must end at the last early vertex, which has precisely one incoming arc in that run; induct down to obtain the unique increasing path. Dually the late path begins at its first vertex and is likewise forced. Therefore exactly one odd cycle through w for each such interval of EVEN length. Its complementary prefix and suffix runs have Hamilton pack weight A_i A_(L-1-j). The exact count is

    H = A_L + 2 sum_{0<=i<k<=j<L, j-i+1 even} A_i A_(L-1-j).

Example d=5 the three internal cuts give 29,27,29 rather than one shared scalar count. For d=8 they give 179,171,177,177,171,179. This retains an actual named cut along the geodesic after the triangle statistic has saturated.

## 5. Other source survivors and explicit sample failure

A king belongs to the first strong component. If its size m=1, there is exactly one king. Otherwise c>=m-2, hence k<=c+2. Every internal pair of kings has its arc in a directed triangle (the losing king needs a two-step return to the winner); each triangle covers at most three such pairs, giving k(k-1)<=6c. For c>=2 these inequalities and H>=1+2c yield k<H; at c=1 equality k=H=3 occurs exactly if the first component is the unique triangle, and at c=0 both equal1. In particular both sampled bounds k<=2c+1 and k<=H now have proofs. The separate source bound scc<=beta is immediate from one representative per component, with equality iff all components are singletons.

The robust sample's k<=2 beta and min_score<=beta-1 both fail already at Paley-7: beta=3, k=7, min_score=3. Each vertex has a cyclic triple as out-neighborhood, so no transitive 4-set is possible (its source would have a transitive out-neighborhood there); a transitive 3-set exists. All vertices are kings since each out-neighborhood has a two-step route to each nonneighbor, directly on residues {1,2,4}. The n=7 sample did not include this rare exact board.

## 6. Exact replay and repository bridges

All 2,131,018 labeled orientations at orders 2..7 checked by triangle enumeration and BFS (source finite-distance convention). Equality counts for n=2..7: 2,8,64,600,6000,63840, total 70,514. First-excess counts: 0,0,0,120,2960,55440, total 58,520; attached 120,2880,50400 vs separate 0,80,5040 at n=5,6,7. Each chosen shortest geodesic was reconstructed, its added vertex bit pattern checked, and the strong equality Hamilton counts replayed by subset DP. Independently subset DP on the named internal cuts and boundary variants at d=3..12 gives the displayed formula (65 internal cut instances plus 20 boundary cases). These tests are support for the all-order proofs, not their basis.

Three fresh supporting repo reads: [marked regular diameter necklace fibers](https://github.com/eliottcassidy2000/abstract-structures/commit/4eba19272e371cec75e389f236acf3b45513a3e1) retains the physical long run rather than just scalar diameter; [Tribonacci discriminant -44 and damping angle](https://github.com/eliottcassidy2000/numerology/commit/cc8df432872c9c3406f811e3890415e21ccee79c) parallels this exact same recurrence but a different statistic; [odd-cycle physical query positivity](https://github.com/eliottcassidy2000/translations/commit/eced76f9c334559f6697c654294c40dd4068a6d1) explains why the extra named cycles in the cut produce a positive correction. The peer's newly completed [finite Cayley classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e) also relies on physically named transitive fibers rather than scalar spectral data. Here the surviving mark is cut position, not a Cayley eigenvalue; no Hamilton extremal theorem follows.
