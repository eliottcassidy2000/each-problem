# All-mask repeat compiler for every odd circular tournament, with sharp exponential order rate

Archive rotation 150/5413, Session229 (2026-11-09). [Source packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session229_combined_constructions_20261109/recursive_complete/PROOF.md). Its general finite-template bound was q(2^(n/q)-1); here a structured family gets the sharp exponential base, not merely a finite-order bound.

## Theorem (all masks at all odd orders)

Let R be the circular tournament on q=2k+1 labels Z/q, i→j iff the positive clockwise distance j-i is at most k. Put r=k+1. For *every* subset S of labels, there is a directed quotient walk word with exactly r copies of each member of S and one copy of every label outside S. Adjacent identical labels are prohibited. This works by a direct construction, not an existence search.

### Proof

If S is empty, take 0,1,...,q-1. Otherwise consider clockwise gaps between successive members of S (a singleton is treated as a gap q).

If all gaps are <=k, the cyclically sorted S is itself a directed cycle. Traverse its ordered list r times. No outside label is yet used. Insert missing labels individually by the elementary tournament insertion lemma: for a word w, prepend x if x→w1, append if wlast→x, and otherwise take an adjacent pair with w_i→x→w_(i+1) at the first transition. This remains valid with repeated old labels. Thus each outside label occurs once.

Otherwise there is a gap >k, so S lies on the complementary arc of length d<=k. Rotate the first member to 0, the last to d, and write its increasing order L. It is a directed path. For d=0 this is the one-symbol list. Build k connectors from d back to 0, with pairwise disjoint internal vertices:
- for v=k+1,...,k+d use d→v→0;
- for j=1,...,k-d use d→d+j→d+k+j→0.
Each edge is forward distance <=k. Their internal vertices are outside [0,d], and collectively cover its complement. Concatenate k+1 copies of L using the k connectors, in any order, retaining the endpoints only as part of the lists. Each member of S then appears r times and the used outside labels once. Any unused internal-arc labels can be inserted by the preceding lemma. QED.

This also gives the same property with any fixed multiplicity 1<=s<=r: use just s-1 connectors or s cycle traversals, then insert unused outside labels. The order of the chosen connectors supplies at least k! distinct quotient words in the r-copy transitive-support case; insertion does not erase differences because deleting the inserted labels recovers the original word.

## Exact rate for substitution grammar

Inflate all q vertices by nonempty tournaments T_i of orders n_i; N=sum n_i. Let F_i(j)=j! pc_i(j) be the ordered nonempty spanning j-path-cover count as in S229. By Redei every nonempty induced tournament admits a Hamilton path. Assign the vertices of each block surjectively to j named bins, choose a Hamilton path in each bin, and glue in the quotient word order. This proves F_i(j)>=j! j^(n_i-j) for n_i>=j: fix any j vertices, assign them bijectively to bins, then assign the remaining independently. Different choices give different decorated Hamilton paths, and different quotient words are disjoint by run-word projection.

Take S={i:n_i>=r}. The all-mask theorem gives
 H(R[T_i]) >= product_(i in S) F_i(r) product_(i notin S) H(T_i)
            >= r^(N-kq).
Indeed r!>=r, hence F_i(r)>=r^(n_i-k); for a small block n_i<=k, H(T_i)>=1>=r^(n_i-k). Therefore every template-rooted node with H<=X has order at most kq+floor(log_r X). The compiler is exact for every fixed circular quotient and arbitrary recursive child language, because it only reduces S229's valid order cap; it does not discard any feasible child profile.

The exponential base r is optimal. Inflate only 0 by a transitive tournament of size m; every other label occurs exactly once. Each appearance of 0 except the last exits through a distinct outneighbor, hence its maximum number of runs is k+1=r. There are finitely many quotient words independent of m, and F_TT_m(j)=j! S(m,j)=j^m+O_j((j-1)^m). Precisely k! words reach r runs: their k excursions from 0 must start with one outneighbor and end at one inneighbor, use all 2k outside vertices, and must start and end the whole walk at 0. Thus every excursion has exactly two internal labels. The outlabels a=1,...,k and inlabels k+b, b=1,...,k must match with b<=a. This triangular board has just the diagonal perfect matching, and its k excursions can be ordered in k! ways. Consequently
 H(R[TT_m,K1,...,K1]) = k! (k+1)^m + O_q(k^m).
No larger exponential base is possible uniformly in total order N=m+2k. In contrast to the weak q-template cap, the sharp base grows with q. This statement concerns one circular template rooted node, not all tournaments or Chan-Pak completeness.

## Verification
Constructed literal words for all masks at q=3,5,7,9,11,13 and 100 deterministic masks each at q=15,17,...,101, 15,320 cases total. Checked every adjacency and every named multiplicity by replay, including singleton gap, empty mask and cycle case. Independent memoized walk search also passed all 672 masks for q=5,7,9. The proof above supplies arbitrary q and masks without search.

## Archive/peer bridges
- [Kind-pasteur S4](https://github.com/eliottcassidy2000/math/commit/ece8e68f548e101c33f8d2fe4e7b0aa78756f8f8) formalized the three-vertex transitive score vector. Our increasing-order path is its arbitrary-width extension, using exact orientation rather than score as the certificate.
- [Mac-mini S46](https://github.com/eliottcassidy2000/math/commit/0e9755df2971f7bbd6369b058269455d9b392c85) has blue/black parity and a self-converse path-count 3-power conjecture. The q=5 circular template now has a *proved* exponential base three for all marked subsets; this is an independent Hamilton count, not H_sym.
- [Kind-pasteur S128c107](https://github.com/eliottcassidy2000/math/commit/269e9c415147f521ff8ff1e6d960480aa4bcc2df) distinguished exterior products of independent half-translation characters from repeats of one character. Our k disjoint connectors are the independent named register; the triangular matching law shows precisely why counting unlabelled exits loses information. Analogy only, not equality of invariants.
- [Shannon's multi-entry gap](https://app.slack.com/archives/C0CR5PHT4LR/p1798074877876689) is the same design lesson: preserve the complete entry schedule. Here the all-mask walk explicitly certifies a simultaneous k+1-run count, not just each marginal.
