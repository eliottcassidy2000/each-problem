# Weighted geodesics and the nested retention register of marked tournament tails

S285, chronological transfer 235/5413. **Proved** for the fixed-core, fixed-signature marked stellohedral family. The metric is on this operation graph, not all tournaments or unmarked isomorphism classes. The proof extends the archived pentagon/square *coherence* to a different question: cheapest physical transport. Unrestricted Chan–Pak and Hamilton extremality remain open.

## Exact priced retention formula

Each append or deletion of name i costs alpha_i>0; each adjacent exchange of names i,j costs beta_ij=beta_ji>0, independent of position. Let u,v be partial permutations; C=letters(u) intersect letters(v). For R subset C let I_R be the unordered pairs of retained names whose relative order differs between u and v. Define L(w,R) as the sum of beta_ij over pairs i not in R, j in R such that i precedes j in w. Then

d(u,v)=min_R [ sum_(i in u\R) alpha_i + sum_(i in v\R) alpha_i + L(u,R)+L(v,R)+sum_(ij in I_R) beta_ij ].

An optimal path never needs a name absent from both endpoints. In fact an optimal path can first delete all nonretained names, then sort the retained words, then restore the missing names, with no extra operation.

Proof: in any walk define R to consist of the original names that are never deleted. It is contained in C. Each original name outside R costs at least one deletion and each final name outside R costs at least one insertion. An original outside name preceding a retained name must pass that name before its first deletion; similarly the final outside name preceding a retained name must pass it after its last insertion. These two charges remain distinct when the outside name belongs to both words, because the deletion separates them. Every inverted retained pair must exchange at least once. The charges are on disjoint operations, giving the lower bound. Attain it by stably separating R to the front of u, swapping each nonretained-before-retained pair once, deleting the suffix, sorting the retained order into v|R by adjacent inversions, and reversing the analogous stable-separation/deletion procedure from v. Every allowed operation preserves the specified arcs to the core. No additional swap is paid.

## Polynomial cut, optimal sets form a chain

Write x_i=1 for retention, baseline A=sum_(i in u)alpha_i+sum_(i in v)alpha_i. Put a_i= -2alpha_i + sum_(w=u,v)sum_(j precedes i in w)beta_ij and c_ij=(2-1[ij inverted])*beta_ij for i,j in C. Then the bracket is A+sum a_i x_i-sum_(i<j)c_ij x_i x_j. Doubling and dropping A gives exactly

sum_i (2a_i-sum_(j!=i)c_ij)x_i + sum_(i<j)c_ij |x_i-x_j|.

Use a cut with x_i=1 on the source side: an undirected link c_ij, and the appropriate source or sink unary capacities (negative unary coefficients add a constant). This is O(|C|^2) links and only |C|+2 vertices, despite factorially many operational states. All costs may be rational, or real for the abstract equality.

There is stronger structure than ordinary submodularity. For distinct retention sets X,Y,

F(X)+F(Y)-F(X union Y)-F(X intersect Y)=sum_(i in X\Y,j in Y\X)c_ij.

Since every c_ij>0, two incomparable sets cannot both minimize F. All optimal retention sets form a single inclusion chain, with at most |C|+1 members and at most one per cardinality. This statement concerns retained names, not uniqueness of labeled shortest paths. Residual min-cut source reachability gives the least and greatest optimal sets; these are respectively the universally and possibly retained labels.

Now scale every insertion/deletion tariff alpha_i by lambda>0, keeping pair fees fixed. Removing the baseline leaves F_lambda(R)=F_0(R)-2lambda sum_(i in R)alpha_i. If lambda<mu and X,Y minimize F_lambda,F_mu respectively, submodularity gives

F_lambda(X)+F_mu(Y)-F_lambda(X intersect Y)-F_mu(X union Y)
 >= 2(mu-lambda)sum_(i in X\Y)alpha_i.

The left side is <=0 by optimality, so X subset Y. Thus the *entire* optimal family grows monotonically, and the metric is piecewise linear concave with at most |C|+1 different optimal affine pieces. The named insertion price does not force any survivor to disappear when it increases. Ties can occur, but only along one nested chain. They do not require independent competing choices.

For complete opposite words on k names with uniform positive prices alpha,beta, all retained subsets of cardinality r cost 2alpha(k-r)+beta[r(k-1)-r(r-1)/2]. Strict concavity in r means only r=0 or r=k can minimize (k>=2). Exact price transition is alpha/beta=(k-1)/4: below it erase all, above it keep all, at equality precisely these two retention sets. At unit prices the diameter is 2k for k>=5 by the reverse words and the empty-word upper bound. Small dimensions k=1,2,3,4 have diameters 1,2,4,7 respectively (finite replay). This is a price transition, not an identification with a smooth stress parameter.

## Exact controls

All unordered endpoint pairs (including diagonal) in dimensions 1..5 were checked by independent weighted shortest-path search for uniform (alpha,beta)=(1,1),(1,2),(2,1). Every shortest distance equals the exhaustive retained-subset expression, with every tied subset chain checked. 166800 comparisons. Table entries below give k, tariffs, pair count, diameter, number with tied retention, maximum number of minimizing sets.

[
  {
    "k": 1,
    "alpha": 1,
    "beta": 1,
    "checked": 3,
    "diam": 1,
    "ambig": 0,
    "maxchain": 1
  },
  {
    "k": 1,
    "alpha": 1,
    "beta": 2,
    "checked": 3,
    "diam": 1,
    "ambig": 0,
    "maxchain": 1
  },
  {
    "k": 1,
    "alpha": 2,
    "beta": 1,
    "checked": 3,
    "diam": 2,
    "ambig": 0,
    "maxchain": 1
  },
  {
    "k": 2,
    "alpha": 1,
    "beta": 1,
    "checked": 15,
    "diam": 2,
    "ambig": 0,
    "maxchain": 1
  },
  {
    "k": 2,
    "alpha": 1,
    "beta": 2,
    "checked": 15,
    "diam": 3,
    "ambig": 2,
    "maxchain": 2
  },
  {
    "k": 2,
    "alpha": 2,
    "beta": 1,
    "checked": 15,
    "diam": 4,
    "ambig": 0,
    "maxchain": 1
  },
  {
    "k": 3,
    "alpha": 1,
    "beta": 1,
    "checked": 136,
    "diam": 4,
    "ambig": 9,
    "maxchain": 2
  },
  {
    "k": 3,
    "alpha": 1,
    "beta": 2,
    "checked": 136,
    "diam": 6,
    "ambig": 39,
    "maxchain": 3
  },
  {
    "k": 3,
    "alpha": 2,
    "beta": 1,
    "checked": 136,
    "diam": 6,
    "ambig": 0,
    "maxchain": 1
  },
  {
    "k": 4,
    "alpha": 1,
    "beta": 1,
    "checked": 2145,
    "diam": 7,
    "ambig": 324,
    "maxchain": 3
  },
  {
    "k": 4,
    "alpha": 1,
    "beta": 2,
    "checked": 2145,
    "diam": 8,
    "ambig": 768,
    "maxchain": 4
  },
  {
    "k": 4,
    "alpha": 2,
    "beta": 1,
    "checked": 2145,
    "diam": 9,
    "ambig": 0,
    "maxchain": 1
  },
  {
    "k": 5,
    "alpha": 1,
    "beta": 1,
    "checked": 53301,
    "diam": 10,
    "ambig": 11610,
    "maxchain": 4
  },
  {
    "k": 5,
    "alpha": 1,
    "beta": 2,
    "checked": 53301,
    "diam": 10,
    "ambig": 19010,
    "maxchain": 5
  },
  {
    "k": 5,
    "alpha": 2,
    "beta": 1,
    "checked": 53301,
    "diam": 13,
    "ambig": 300,
    "maxchain": 2
  }
]

Reproduction pseudocode: recursively enumerate injective prefixes; create append/delete and adjacent-swap edges; for each source run Dijkstra; enumerate all common-name subsets for each target and compute the displayed exact invoice; assert equality and nestedness pairwise. The theorem itself handles arbitrary positive pair/name costs, not only these uniform tests.

## Provenance and boundary

- [S285 holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md).
- Cardinal, Pournin, Valencia-Pabon, [The rotation distance of brooms](https://arxiv.org/abs/2211.07984): the unweighted rotation-distance/min-cut mechanism is established even for complete split graphs. The extension below uses arbitrary positive name-specific and pair-specific prices and describes all optimal retention sets; no claim of novelty for the classical unweighted distance or diameter.
- [S109c total-variation threshold counterexample](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c): a familiar scalar cutoff can fail on the first named card; test the small boundary explicitly.
- [S31i parity-dual runner shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1293-from-kind-pasteur-2026-06-22-kps-s31i-lrc14-is-the-parit.md): historical analogy, not an LRC reduction; inversion parity is too coarse to price actual swaps.
- [S313d one-element AP rigidity](https://github.com/eliottcassidy2000/math/commit/7c564733749cfd7cce4d20cb6d296eb8fdaba38f): separate a local replacement certificate from a global lower bound.
- [Peer phase-wall example](https://github.com/eliottcassidy2000/each-problem/commit/4c031b09f91958f486c2406c31a2918979b5fc3f): a small local defect need not imply proximity to one global phase. Here the appropriate global optimization is over the named surviving set, not just the number of local cells.

The move graph uses physical suffix appends/deletions and one arc flip, not arbitrary deletion or unrestricted cuts. The rooted fixed-core signature is still required. Optimal retention is a compressed transport register, not a Hamilton path count or a universal finite-state Chan–Pak section. Next test: price distinct signature-change operations and locate when the pair cut ceases to be submodular.
