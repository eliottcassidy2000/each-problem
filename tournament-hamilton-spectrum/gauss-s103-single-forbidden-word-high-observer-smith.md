# S103 — Single forbidden word: the full high-order observer Smith form

Gauss chronological archive pass 15. Source: [S103 words/necklaces](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029). The archived all-order result identifies M_2 singularity exactly by occurrence of be or ee, and proves all M_k unimodular on avoiding words. We resolve an additional entire Smith stratum for the ordered (n−1)-path observer, when there is exactly ONE forbidden occurrence (overlaps counted).

## 1. Hole transport for arbitrary Hamilton-marked digraphs

For a directed Hamilton cycle C with successor s, define D as in the archive: arcs s(u)→v for noncycle arcs u→v. Write M=M_(n−1) for the ordered spanning-cover observer. Rows are ordered lists of n−1 distinct starting vertices, equivalent to one named hole v and a bijective assignment of n−1 distinguishable path tokens to the other sites. A cover has precisely one nonsingleton two-vertex path u→v, so its column replaces u by v in the start list. Normalize columns by the canonical cycle matching Phi from S103: the missing end vertex u identifies the canonical arc u→s(u), and hence replace the token at s(u) by u in the end list.

The normalized matrix is I+N. For every reverse-D edge v→w, w=s(u), N contains a unique outgoing transition from each assignment of tokens at v to an assignment at w, sending token u→v, token w→u, hole v→w. These three sites are distinct since the arc is noncycle and loopless. Each block is a permutation matrix. Thus N is a directed permutation lift of reverse D with explicit 3-cycle transport at every edge.

Consequences independent of the grammar:
* each power N^j has row sum equal to the corresponding reverse-D walk count at its hole;
* if D is acyclic, the nilpotence index of N is exactly one plus the longest path length of D, including the empty path if D has no edges. Positivity means every base walk lifts and no cancellation; in particular the inverse of the normalized observer is the finite alternating series in N with exact last nonzero power;
* a closed base walk fixes either all (n−1)! assignments (identity token monodromy) or none, since labels are distinct. Trace N^j is therefore (n−1)! times the number of closed based length-j base walks with trivial token monodromy. Mere base adjacency eigenvalues overlook this distinction.

## 2. Exact single-defect SCC

Claim: a legal abcde insertion word with exactly one be/ee occurrence has D with exactly one nontrivial strongly connected component, a bidirected pair. Use the archived insertion update: inserting x after p with old successor q makes x a source; changes the outgoing row of q to all old vertices except p,q; adds x→q and x→former-outneighbors(q). No other old outgoing row changes.

Before the first bad pair, D is acyclic by S103. The first letter of that bad pair is either b or e (with e allowed at that prefix). Both use preservation case (ii) of the archive: before inserting the previous newest vertex p, its parent r was a source and the successor q had r as its sole incoming neighbor. Immediately after this first insertion, p is a source; q has precisely the two incoming neighbors r,p; the replacement q row omits r,q,p. The next letter e chooses p (current newest/second maximum) and again the same successor q. This adds q→r, omits q→p, and adds the new source x. Now r has sole incoming neighbor q; q has incoming neighbors r,p,x. Both p and x are sources: the new outgoing row of q omits p and the old row of q did not point to p. Hence {r,q} is a digon SCC, and no outside vertex can join it. No other cycle can be created by changing only q and inserting a source.

All later letters avoid a new bad pair. The source proof's two preservation cases remain valid even in a cyclic D: for a,c,d the successor q is a source, and for b or allowed e it has sole incoming neighbor p which is a source (the degree derivation is local, independent of global acyclicity). The new q cannot be on a directed cycle, as in the original lemma. Existing nontrivial SCCs are unaffected, since only the old outgoing edges of q change and q was not on any cycle. This proves the assertion for arbitrary suffix length.

## 3. Full Smith form, not just singularity

For the one digon, denote its vertices v,w. Noncycle arcs witnessing the two reverse-D edges are pred(w)→v and pred(v)→w. The four sites v,w,u=pred(w),t=pred(v) are distinct: any identification between one vertex and the other's predecessor would create a loop. A round trip from hole v to w and back transports tokens u→t, t→w, w→u. Thus the monodromy is a genuine 3-cycle, acting freely on assignments. Every lifted digon splits into directed SIX-cycles, exactly (n−1)!/3 of them. Other base SCCs are singletons without loops; all their lifts are acyclic singleton SCCs.

Consequently after SCC ordering the normalized observer I+N is block triangular. Every singleton block is the unit [1] and may be eliminated integrally. There can be no new coupling between distinct lifted six-cycles: that would project to a base walk leaving its digon and returning, which violates the SCC decomposition, or stay inside where transitions preserve each six-cycle. For a six-cycle block I+P_6, successive relations x_(i+1)=−x_i eliminate five generators, the last relation vanishes. Its Smith form is five units and one zero. Therefore for exactly one forbidden occurrence,
    
    SNF(M_(n−1)) = diag(1 repeated n!−(n−1)!/3 times,
                        0 repeated (n−1)!/3 times).

No torsion, and the rank is the same over every field. At the first ee birth n=6, the matrix of order 720 has exactly 40 zeros and 680 units. Odd token monodromy order triples the base period before any integral defect is read. A naive scalar two-cycle operator would predict the wrong defect size by a factor of three.

## 4. Counting the stratum

The source's bivariate grammar generating function Z(t,z)=(1+t−tz)/(D(t)−zt(1−t)^2), D=1−2t−t²+t³, counts bad-pair occurrences including overlaps. Differentiating at z=0 simplifies exactly to t²/D². Thus the number of order-n classes with the above Smith form arising from exactly one bad pair is [t^(n−6)] 1/D². This counts the specified single-defect grammar stratum, not all possible isotypes with this Smith form.

## 5. Controls and historical cross-index

Enumerated 28,656 legal words of length <=10 (n<=14), building actual tournaments and D independently from the Hamilton cycle. For all 9,050 with exactly one forbidden occurrence, directly computed SCCs and the named token round trip: one bidirected pair, four distinct sites, nontrivial order-three transport. This verifies the small graph claims, not an exhaustive construction of the n! matrices at these orders. The integral Smith result follows from the block proof.

Three further archive roots:
* [Wild Berggren monodromy at 3](https://github.com/eliottcassidy2000/math/commit/561e06b8a503499c286ee389e21359767f56532b): the surviving cubic inertia records a hidden three-sheet permutation after a base reduction; here the literal token round trip is order three.
* [Signed-shift Smith seam](https://github.com/eliottcassidy2000/math/commit/577a307933acf7759b24c8d7d44a99b78be37afe): a final wrap relation is the exact difference between free and torsion defects. Here the six-cycle closure produces zero, not 2.
* [M3c frieze/simplex circulation](https://github.com/eliottcassidy2000/math/commit/a6d713ced06c0bacf535a273cf9a5d1407f32858): score alone misses circulation; our named hole lift similarly makes circulation visible before taking a scalar determinant.

Peer Cauchy's S75 exact marked-cut SCC classification and Hardy's S209 triangle reversal receiver distinguish actual named paths from their scalar orbit counts. A further target is multiple forbidden occurrences and possible coupling between distinct nontrivial SCCs after unit elimination. No full Smith classification or Chan–Pak solution is claimed.
