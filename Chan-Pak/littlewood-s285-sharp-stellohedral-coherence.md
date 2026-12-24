# Sharp approximate pentagon coherence on marked tournament stellohedra

**Pass 191/5413 · S285 · 2026-12-24. Proved sharp quantitative refinement.**

Source [S285 holonomy proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md). Recall G_k on injective words in k named tail vertices, with append/delete and adjacent swaps. The append/delete spanning tree plus terminal pentagons and append/swap squares yields an integral cycle basis (source H2b). The source H3 canonical potential bounds a swap at index i in a word of length m by (m-i-1)ε, using 0-based indices. We prove the **optimal** worst loop-normalized error and the optimal scalar uniform-distance-to-flatness constant, including independently priced pentagons/squares.

## Theorem

Let antisymmetric real edge increments δ have absolute signed circulation ≤P on every terminal pentagon and ≤S on every transport square, with P,S≥0. Define

    dist(δ)=inf_{vertex potentials F} max_{oriented edges uv}|δ(uv)-F(v)+F(u)|.

Then the sharp universal bound over all such δ is

    sup dist(δ) = 0                         k=0,1
                = P/5                       k=2
                = P+(k-5/2)S                k>=3.

Equivalently, the same number is the supremum of |circulation(γ)|/length(γ) over all increments satisfying the two local budgets and all nonempty closed walks. For equal budgets ε, the answer at k>=3 is (k-3/2)ε, not the canonical-tree (k-1)ε. The sharp witness is the ordinary braid hexagon on the first three names with all remaining names appended. It is *not* the original pentagon alone.

## 1. Exact scalar distance-to-flatness identity

For a finite connected graph, with antisymmetric δ on each adjacent ordered pair, a potential F with max discrepancy ≤t exists iff every closed walk has |Σδ|≤t·length. Necessity by telescoping. Sufficiency: use the difference constraints F(v)≤F(u)+δ(uv)+t in both directions. Every directed cycle has nonnegative weight δ+t by the assumed circulation bound. Shortest path distances from a new common zero-weight source are finite (negative cycles excluded), and satisfy all inequalities. Thus

    dist(δ)=max_{simple directed cycles γ}|Σγδ|/|γ|,

with value zero on a tree. This includes degenerate length-two backtracks (circulation zero); non-simple walks decompose into simple cycles, so the maximum is attained if there are cycles. This is an existence/constructive shortest-path theorem, not a claim that the canonical append potential is minimax.

## 2. Universal upper bound with two currencies

From S285 H2/H3, the canonical tree fundamental loop for a swap of positions i,i+1 in a word of length m fills with one pentagon and exactly m-i-2 transport squares. Therefore its circulation has magnitude at most P+(m-i-2)S. For append/delete it vanishes. In a cyclically reduced closed walk of length L, let A be the number of swaps in the first two positions (i=0). At every vertex there is at most one such edge: the first-position swap is an involution, and its edge set is a matching. Consequently two successive such steps in a reduced closed walk are impossible, including across the cyclic junction. Thus A≤L/2.

All other edges have cost at most P+(k-3)S for k≥3, including append/delete whose cost is zero. The first-position swaps cost at most P+(k-2)S. Summing the canonical discrepancies around the loop (potentials cancel) gives

    |Σγ δ|≤ L[P+(k-3)S]+A S ≤ L[P+(k-5/2)S].

Backtracks contribute zero and can be removed; the original length is at least the reduced length. This proves the upper bound. At k=2 the graph is exactly the 5-cycle with one pentagon constraint, so dist=|defect|/5; at k=0,1 it is a tree.

## 3. Attainment using six swaps and no face cancellation

Take the common suffix s=(4,5,...,k) and the closed walk

    123s -> 213s -> 231s -> 321s -> 312s -> 132s -> 123s.

There are three first-position swaps and three second-position swaps. In the unique integral filling, obtained by pulling every swap through its suffix to the terminal swap, the six pentagons are distinct: three first-position seams at length2 (unordered pairs 12,23,13), three second-position seams at length3 with different first names. All squares are distinct as well. At lengths ≥3 each transported first-position swap has a distinct missing/third name and ordered common prefix; at length ≥4 second-position swaps have distinct prefixes. The first and second position types cannot share a square. Longer common suffixes preserve these distinctions. There are exactly 3(k-2)+3(k-3)=6k-15 squares. Every nonzero coefficient of this filling is ±1.

Since the source's cell boundaries are an integral cycle basis, every assignment of real face defects is realized by some real δ: set tree edges zero and solve the triangular top-swap equations, starting at the shortest lengths. Choose each of the six pentagon defects ±P and each of the 6k-15 square defects ±S, matched to its filling coefficient, and other defects zero. Then this six-edge loop has absolute circulation 6P+(6k-15)S. By §1 no potential can approximate this δ better than P+(k-5/2)S. The upper bound is attained. No supposition of mutually independent random face signs is needed; this is a real prescribed cochain and its full named orientation is retained.

The same upper bound on loop distance from identity holds for group-valued inverse-consistent edge transports with a bi-invariant metric: a filling transports and conjugates local face errors, but conjugation preserves their distance and product error is subadditive. This applies e.g. to unitary matrices in the operator-norm metric. The scalar sharp minimax-potential theorem does not automatically extend to a nonabelian group, and no such claim is made.

## 4. Finite replay

A face identifier stores (swap position, prefix before swap, unordered pair, common suffix through the top word length), dropping the suffix for its terminal pentagon. Record the sign from oriented pair order. Pull each of the six swaps through every common suffix; use a map of signed face coefficients. At k=3,...,17 the l1 filling areas are

    9,15,21,27,33,39,45,51,57,63,69,75,81,87,93,

with maximum coefficient magnitude 1, every time. The loop returns literally, and the exact face count is 6k-9. The general distinctness proof above, not the checked range, establishes sharpness at all k.

## 5. Archive dictionary and limits

S285's other lane gives the stress period rank as the global compatibility obstruction: flatness has an exact integral quotient here and exact periods over the analytic domain there. S274's cut-gauge minimum cycle tomography similarly isolates a cycle basis, but a spanning basis and a *sharp stability constant* are different certificates. S272 finite-group surface-gluing likelihood uses characters of actual holonomy rather than independently averaged signs; here all face charges can be assigned independently only because the named integral basis is unimodular. S280's Smith switch automaton shows why a small rule syntax does not force bounded state size. Weil's signed chain conservation and S17 residue-surface covering distinguish keeping an actual seam from merely retaining a scalar count. These are precise analogies about local-to-global interfaces, not an identification of stress, tournaments, or the absolute shtuka.

This sharp bound is for the marked partial-permutation operation graph, not arbitrary tournament isomorphism classes, nor a proof of a universal finite-dimensional closure. It can price an approximate response tensor before trying to use it for Chan–Pak: constant face noise has an unavoidable linear-in-k worst edge potential error, even on a six-step loop. A new exact cancellation or shrinking defect budget is needed for scale-independent control.
