# S211 extension: exact score-slice multiplicities and ordered port shores outside the gate copy

Rotation 67/5413. [Historical S211 score permutohedron](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session211/score-permutohedron/PROOF.md) showed that a score slice with a outdegree1 and b indegree1 is larger than the recognizable gate copy, and scores alone lose the gate. We now classify the discrete port witnesses and exact multiplicities across that ENTIRE slice. This is not a path-count spectrum solution.

Use n>=2 named core labels, outer a,b with d+(a)=1 and d-(b)=1. Write y_i=d+(i)-1 for the core coordinates. Let N(y) be the number of labelled tournaments on the n core labels having score vector y, with value zero for impossible integer y. Set L_y(S)=sum_(i in S)y_i - binom(|S|,2), total sum binom(n,2). The full slice has L_y(S)>=-1, and the gate copy has L_y(S)>=0.

## 1. Exact multiplicity and a discrete difference operator

If a->b, all other outer-core arcs are forced b->core->a; the number of these actual gates at y equals N(y).

If b->a, choose v the unique outneighbor of a and w the unique inneighbor of b, both among core labels, possibly equal. The exterior contribution to the outdegree of core i is [i!=v]+[i=w]. Thus the internal core scores must be y+e_v-e_w. Conversely every such core tournament gives exactly one slice tournament with these named ports. Therefore the total slice multiplicity is

    F(y)=N(y)+sum_(v,w) N(y+e_v-e_w)
        =(n+1) N(y)+sum_(v!=w) N(y+e_v-e_w).               (1)

The diagonal v=w gives the triangle gate-erasing family of the source; the off-diagonal gives a named two-port shift. This is a distinction between actual labelled tournaments, not an assumption of uniformly distributed score points. The gate fraction in a nonempty fibre is exactly N(y)/F(y). Summing (1) over all score y gives the total number (1+n²)2^binom(n,2), with uniform-slice gate fraction 1/(1+n²). In every realizable gate-score fibre it is at most 1/(1+n+binom(n,2)): for each core tournament of score y and each actual arc w->v, flip that one arc to obtain a labelled tournament of score y+e_v-e_w. For fixed (v,w) the map is injective, so summing over the actual oriented arcs gives sum_(v!=w)N(y+e_v-e_w)>=binom(n,2)N(y). No optimality or concentration claim for the largest conditional fraction is made.

## 2. Complete feasibility test for shifted integer core scores

An integer vector d of the specified total is a tournament score vector iff L_d(S)>=0 for all subsets. For clarity sufficiency follows by Hall's matching theorem: create one object per unordered pair, and d_i slots for vertex i; the pair can occupy a slot at one of its endpoints. For any set of pair objects with endpoint union S, at most binom(|S|,2) objects compete for sum_(i in S)d_i slots. Hall gives a perfect assignment, hence all edges orient toward their chosen winning endpoint (outgoing from it). Individual inequalities give d_i>=0. Necessity is immediate.

If y itself is valid, all negative slacks are absent, and the possible ordered port pairs in (1) are precisely those for which

    w in S implies v in S, for every L_y(S)=0.          (2)

Indeed changing a slack by [v in S]-[w in S] can only harm an exact zero. By the historical tight-cut theorem this means v is in the same or a later SCC than w, in the canonical dominance order of any core with that score vector.

The more surprising case is an integer y in the bigger score slice OUTSIDE the gate copy. Let D={S:L_y(S)=-1}. Then D is nonempty, all its members form a strictly nested chain, and write D_min and D_max for its extremal sets. The COMPLETE allowed ordered port pairs are

    v in D_min,     w notin D_max.                      (3)

There are exactly |D_min|(n-|D_max|) possible named port pairs, each with positive integer multiplicity N(y+e_v-e_w) (not necessarily equal multiplicities). No gate is possible at that y. The deficiency chain therefore canonically records two disjoint endpoint shores, not just the absence of a gate.

Proof: for any S,T the exact slack identity is

    L_y(S)+L_y(T) =
      L_y(S union T)+L_y(S intersect T)+|S-T| |T-S|.

The full-slice lower bound -1, also valid for empty/full where slack is zero, makes it impossible for two deficit sets to cross: their left side is -2, but positive product would force the right side >=-1. They form a chain. Necessity of (3) follows because each -1 slack must increase by one. For sufficiency, these choices repair every -1 slack. A zero S could only be harmed if w in S and v notin S. Then S crosses D_max (it includes w outside and misses v inside), so the identity with slack sum -1 forces product exactly 1 and both union and intersection slacks -1. But S union D_max strictly contains D_max, contradicting maximality. Thus no zero slack is harmed, all positive slacks stay nonnegative, and the preceding Hall test realizes the shift. This proves (3) for all integer points of the larger slice, even without assuming a particular slice realization.

## 3. Exact checks and dictionary

Enumerated every labelled tournament through n=6, collected exact score multiplicities, generated every shifted score y from all v,w (including equal), and compared the two structural predicates against exact existence of a realizing core. 359,580 port tests. Numbers of labelled score vectors, full-slice core score vectors, and exterior core score vectors for n=2..6 respectively:

    (2,4,2), (7,19,12), (38,116,78), (291,921,630), (2932,9292,6360).

These are finite lattice-point checks, not claimed formulas for their sequences. The all-order support and multiplicity statements are proved above. The outer correction is a one-step oriented difference polynomial in N, not an identification of scalar H.

Three archive roots: S211 tight score-face recovery and gate-erasing triangle; S207 intrinsic degree-three target marker (https://github.com/eliottcassidy2000/each-problem/commit/d6c373b1a529b0e90554cdfccaabe3ff1b25245a); S209 named two-port residual parity probe (https://github.com/eliottcassidy2000/each-problem/commit/19eb51f3d63055bd780bb394ea3e96d7e11e87a2). Peer S206 rescaling portrait (https://github.com/eliottcassidy2000/each-problem/commit/627c7f229edf525763312c7690871c7ac1551147) likewise retains the physical scale or endpoint mark even when a global invariant merges cases. The connection here is an exact integral feasible-set geometry, not an analogy by matching numbers.

Next: evaluate N(y+e_v-e_w) and the HC transition across the deficiency-chain strata. Score data identifies admissible endpoints but does not supply internal named path covers or prove Chan–Pak. 
