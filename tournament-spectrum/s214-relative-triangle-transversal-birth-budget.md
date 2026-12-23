# S214 extension: positive-birth budgets are exactly relative triangle transversals

Source: [S214 forced shuffle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md). Inherits the sharp one-arrival bound; the new object is the minimum number of charged arrivals across *all* arrival orders.

Let X be a nonempty induced subtournament of Y, W=V(Y)\V(X). Form the hypergraph on W whose edges are C∩W for every directed triangle C of Y not contained in X. This includes size-one, size-two, size-three edges. Give w a nonnegative cost c(w). Then the minimum, over all permutations of W, of the total cost of those arrivals increasing H is exactly the minimum weighted transversal of this hypergraph.

Proof. At a single arrival v, S214 says H increases iff there is an arc A→B with v→A,B→v, exactly iff a directed triangle through v exists in the current induced board. For any triangle with a new vertex, the last arriving new vertex of that triangle therefore incurs cost. The set of charged vertices hits every edge. Conversely choose a minimum-weight transversal D. Arrive at all W\D first, in any order. Each such arrival has no triangle through itself: that triangle would lie in X∪(W\D) and meet W, contradicting D hitting its edge. Hence all these arrivals are free. Insert D in any order; the only possible charges belong to D, so their total cost is at most c(D). Together these inequalities prove equality. With positive costs and an inclusion-minimal transversal every d has a private edge and is charged in this schedule.

For unit costs let τ be the relative transversal number. Define f(h)=h+2 ceil((h+1)/4) on positive odd h. Every extension satisfies H(Y)≥f^τ(H(X)), since every schedule incurs at least τ jumps and f is increasing. In particular H(Y)≥(3/2)^τ(H(X)+1)−1, from f(h)+1≥(3/2)(h+1). Thus a scalar target H bounds the relative triangle hitting budget by floor(log_(3/2)((H+1)/(H(X)+1))). The value τ can be computed by a 3-hitting-set branching algorithm of branching factor at most three; forced singleton edges must be included, not treated as optional ports.

SCC refinement: let S_i be the strong components of Y, X_i=X∩S_i, and τ_i the local relative hitting number; if X_i is empty take H(X_i)=1 and regard its first arrival as free, as in the convention H(empty)=1. All triangles are internal to strong components, so τ=Στ_i and the stronger bound H(Y)≥∏ f^{τ_i}(H(X_i)). This is exact for componentwise births and recovers the S214 product sidecar: any number of new disjoint directed triangles costs one jump each; independent components contribute a factor three rather than a factor 3/2. For transitive initial X the transversal is a feedback vertex set constrained to avoid X; after deleting D, the residual tournament is transitive, since every tournament with a directed cycle has a directed triangle.

Historical bridge: S210's violated-arc ideal distinguishes paid transitions from free reachability, S208's contracted odd-tree tariff keeps named edges rather than scalar mass, and S213's bounded defect rays show why a scalar jump budget alone cannot build all path counts. This construction is instead an exact hypergraph of *physical* birth obligations. The S211 named gate reachability result is analogous: a formal endpoint move is not a path until a physical witness exists.

## Finite independent check
For each of 1,099 labelled tournaments on 1–5 vertices, construct the directed triangle bit masks. For every subset S, compute minimum arrival count by backward dynamic programming:
```
dp[full]=0
dp[S]=min_{v outside S} (dp[S+v]+any(C subset S+v and v in C))
```
Independently enumerate every D disjoint from S, retaining those such that for all triangles C either C⊆S or C∩D≠∅. The minimum |D| equals dp[S] in all 33,866 initial-subset cases (including empty). Proof above is not dependent on enumerating small cases.

Scope: no converse from numerical H alone, no solution of unrestricted Chan–Pak. The exact optimization concerns arrival costs, not the magnitudes of individual increments. A promising next task is to compare the weighted transversal LP with gap tariffs across genuine strong components.
