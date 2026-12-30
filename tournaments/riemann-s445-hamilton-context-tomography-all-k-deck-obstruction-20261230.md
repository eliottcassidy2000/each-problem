# Transfer 953 (Opus S445): Hamilton contextual tomography and an all-degree deck obstruction

30 December 2026. Read the pinned [S445 / THM-1970](https://github.com/eliottcassidy2000/math/commit/a4f8acfaa3ea41b828bdd7806a023986955cfcc0), including its endpoint-PH and induced-deck tests. Two claims need separation: a finite census of H defects does not prove a linear reconstruction threshold, and the full endpoint Hamilton matrix is not the compositional profile. The subsequently proved [THM-3121 path-cover walk-content kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md) gives the correct refinement. Here we prove its exact contextual necessity, a minimal PH counterexample, and a constructive all-k deck obstruction without any complexity-theoretic premise.

## 1. Exact Hamilton-context equivalence

For a nonempty tournament S of order m let p_j(S) count unordered spanning covers by j nonempty disjoint directed paths, singleton paths allowed. Write a_j=j!p_j. Then:

* Two modules have equal Hamilton counts in EVERY labelled tournament substitution context iff their full p profiles are equal (same order is assumed; the profile itself records m).
* It is sufficient to test only the standalone H and the m-1 probes
  F_r(S)=H(C3[S,TT_(r-1),TT_(r-1)]), r=2,...,m,
  where TT_s is the transitive tournament of order s.
* These tests form an exact triangular linear system for a_1,...,a_m, with first diagonal 1 and later diagonals ((r-1)!)^2. Since p_m=1 and p_(m-1)=binom(m,2) for every tournament of order m>=2, only the first m-2 tests are needed for known order m>=3.

Proof: split a Hamilton path at maximal module runs. These give one internal path cover per module and a quotient word whose consecutive module labels are directed arcs. Conversely concatenate the assigned ordered path runs according to that word. Thus the full profile is sufficient, as in THM-3121.

For C3, a quotient word visits labels cyclically. Its visit counts (i,j,k) must have maximum minus minimum at most 1; the number of legal words is 3 if all three are equal, 1 if they differ by 1, and zero otherwise. In F_r both transitive side modules have size r-1, so there can be at most r visits to S. If there are exactly r, the side modules must each use r-1 visits, and only the word starting and ending at S is possible. Each side path cover is all singletons, with (r-1)! assignments of its named vertices. Hence coefficient of a_r is ((r-1)!)^2 and none of a_(r+1),... enters. Back substitution reads the profile exactly.

If one wants only *strong* substitution contexts, for m>=2 replace the standalone read and F_2 by the two strong probes C3[S,TT_1,TT_1] and C3[S,TT_1,TT_2]. They equal 3a_1+a_2 and 5a_1+3a_2, with determinant 4. Then use F_3,...,F_m. The case m=1 has a trivial unique profile. Thus equality in all strong contexts also implies equality of the profile.

This is a genuine finite-context completeness result, rather than a polynomial-time claim. The counts in the probes may still be hard to compute.

## 2. Even the full named endpoint Hamilton matrix fails, minimally at six

Two six-site tournaments with row bit masks (bit j=1 iff i beats j):

    X=[24,17,3,6,12,31],
    Y=[16,9,3,5,14,31].

For both, the entire labelled Hamilton endpoint matrix PH has only row 5 nonzero, with entries 3 in columns 0..4 and 0 in column 5. Thus H=15, every endpoint count agrees, not merely a signature, and the two boards have equal size. But their exact unordered path-cover profiles are

    p(X)=(15,105,150,75,15,1),
    p(Y)=(15, 93,138,73,15,1).

The strong probe F_2 gives 3*15+2*105=255 and 3*15+2*93=231. The missing information is multi-run structure, not a choice of endpoint labels. The pair consists of a source singleton and distinct regular or irregular 5-vertex portions with equal Hamilton end-count vectors. The numerical proof uses just the literal masks, without requiring those portions to be regular.

Minimality for this obstruction: independently canonicalize the complete PH matrix under simultaneous vertex relabelling for ALL labelled tournaments of orders 1..5 (1,2,8,64,1024 respectively). For each canonical PH key, compute the full profile by subset path DP plus unordered partition DP. No PH key contains different profiles, with respectively 1,1,2,4,12 keys. Order six supplies the counterexample. This is not a claim that PH classifies larger tournaments.

## 3. Explicit all-k collision induction, no #P assumption

Call two tournaments k-equivalent if they have identical induced-card histograms at all sizes <=k. For every k>=2 there exist equal-order k-equivalent tournaments with different H. Furthermore the ratio of the larger H to the smaller H is unbounded among k-equivalent pairs as order grows, in fact along a linear-order family the ratio grows exponentially.

Construction. At k=2 use X=TT_3 and Y=C3, of equal order 3 and H=1,3. Suppose X,Y are equal-order k-equivalent, H(X)!=H(Y). Their normalized full ordered-cover vectors a(X)/H(X) and a(Y)/H(Y) differ: the final coordinate m!/H differs. By the triangular probes, some r in 2..m has

    F_r(X)/H(X) != F_r(Y)/H(Y),

since their normalized standalone first coordinate is 1. Let G_r(S)=C3[S,TT_(r-1),TT_(r-1)] and ordered-join

    X' = G_r(X) → Y,
    Y' = G_r(Y) → X.

Their Hamilton counts are F_r(X)H(Y) and F_r(Y)H(X), distinct by the chosen probe. Their sizes are equal, 2m+2(r-1)<=4m-2.

Their complete <=k+1 decks are equal. To see this, use the fixed four-module quotient (X or Y at the first C3 label, two transitive side modules, Y or X at the terminal join position). Classify a card by how many vertices lie in each module. If each variable module contributes <=k vertices, the equal <=k decks allow the substitution products to be matched termwise. The only other case is a card of size k+1 taken wholly from one variable module, since any additional vertex would exceed k+1. The sum of those two contributions is the same X-deck plus Y-deck on both sides. This proves exact equality, not just equality of a few cycle counts.

Induction gives witnesses at order <=3*4^(k-2). It does not imply a linear-in-n lower bound on reconstruction threshold. For every fixed k, ordered-join t copies of X, or t copies of Y. The <=k deck stays equal by the same module-size factorization, and H is H(X)^t or H(Y)^t. This proves exponential separation of the possible H values inside one fixed-resolution deck fiber (relative to the smaller H), and absolute unbounded growth; adding source singletons permits padding. No assertion about comparison to the unconditional random-tournament mean follows.

If strong witnesses are desired at any fixed k, use the strong context probe bank in section 1: some one strong context distinguishes the profiles. Substituting into the identical context retains k-equivalence, and the C3 quotient makes both tournaments strong. This gives existence of strong k-equivalent H collisions for every k, though the above exponential ratio result uses ordered joins rather than strong objects.

First exact inductive stages using r=2:

    k | order | H(X),H(Y)
    2 |   3   | 1,3
    3 |   8   | 27,15
    4 |  18   | 15525,23733

The order-eight profiles have a_2=954 and 834 respectively, so the next r=2 counts are (3*27+954)*15 and (3*15+834)*27. Independently replayed direct vertex-level subset DP through order 18 and all induced cards through the stated k. At order 18 the common 4-deck in canonical upper-bit-mask labels is {0:2854,2:50,4:34,5:122}; the common 3-deck is {0:800,2:16}. At order 8 the 3-deck is {0:52,2:4}. All counts exact integers in the stated range.

Proof replay for endpoint masks: for each start s initialize d({s},s)=1; extend subsets to unvisited successors. Then PH(s,t)=d(V,t); summing all start/end entries restricted to U gives H(U). Let pc[0,empty]=1; for each r>=1, nonempty U, sum H(W)*pc[r-1,U-W] over W subset U containing least(U), to avoid ordering components. Canonical PH is the lexicographically least flattened matrix under simultaneous permutations. For the displayed six-site pair these formulas verify all entries and profiles directly.

## 4. Archive connections and cautions

- [S60 overlap complement weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): a cycle's complement carries important information. Our module swap explicitly cancels whole-module cards while retaining the higher-context path runs.
- [S61 hidden simplex statistic](https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5): a small residual in a finite profile does not establish general sufficiency. The full PH residual appears already at six.
- [Guarded ternary slots](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b): the literal middle branch and named slots matter rather than an aggregate. The C3 cyclic run counts are a concrete all-size ternary guard, not a numerological identification.
- The peer's [seven-state equality grammar](https://github.com/eliottcassidy2000/each-problem/commit/ed1acf97947acbb68771eed1886337775a868919) has a genuinely complete finite readout for a restricted spine problem. Our triangular probe bank is an analogous exact context readout, whereas any fixed unmarked induced-deck resolution fails.

The old claim that defect eventually vanishes only at n-1 cannot be accepted without a reconstruction theorem in the exact tournament category; likewise no bounded k does not by itself imply Omega(n). The permanent/determinant analogy alone is not a complexity reduction, so no #P-completeness or P vs #P claim is needed here. This closes the fixed-degree induced-deck direction and the contextual necessity question; it does not settle Hamilton extremality or Chan–Pak coverage.
