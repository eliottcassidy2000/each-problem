# One integral basis for many precision requests: an exact flat algorithm

The [Lax / Hom / Spec / Emb distinction](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L10478-L10548) motivates this local question. It is a separate DVR model, **not** a construction of any global specialization or an assertion that torsion modules meet the Lean axioms.

Let O be a DVR with fraction field K, residue field κ and valuation v(π)=1. Fix integral row forms b₁,…,b_m on Oⁿ. A workload is any finite collection of nonnegative precision profiles h_{pj} with weights λ_p≥0. Request p wants b_j(x) modulo π^{h_{pj}}. The encoder must choose **one** O-basis u₁,…,u_n of inputs before learning p. It can then transmit the coordinates in this basis at different precisions. Cost counts residue symbols (or length for infinite κ).

The column cost and total weighted cost are

    c(u)=Σ_p λ_p max(0, max_j(h_{pj}−v(b_j(u)))),
    C=Σ_i c(u_i).

Indeed an unseen perturbation of an individual coordinate must die at every requested row, which is also sufficient by additivity. Allow v(0)=∞.

## Exact finite optimization

Form the nonzero flats W=∩_{j∈S} ker_K b_j, including Kⁿ. It suffices to take |S|≤n−1. Use the **primitive** lattice W_O=W∩Oⁿ, with reduction W̄ in κⁿ. Define

    d_j(W)=min_{w∈W_O} v(b_j(w)),
    c(W)=Σ_p λ_p max(0, max_j(h_{pj}−d_j(W))).

Compute each d_j by evaluating on any basis of W_O. For each threshold a put

    r(a)=dim_κ Σ_{W:c(W)≤a} W̄.

**Theorem.** If a_i is the least a with r(a)≥i, then the minimum cost is Σ_{i=1}^n a_i. More strongly the sorted column costs of a single optimal basis attain the coordinatewise lower bounds a_i simultaneously. A finite implementation sorts the flats by c(W), adding their primitive basis reductions if independent until rank n. There is no enumeration of deep residue representatives. This optimizes the stated weighted workload, not every separate profile simultaneously.

**Proof, the lifting step.** For every primitive column u there is a flat W with u mod π in W̄ and d_j(W)≥v(b_j(u)) for every j. Begin with W=Kⁿ and w=u. For each b_j nonzero on W consider the surplus

    v(b_j(w)) − d_j(W).

If all are zero, stop. Otherwise choose a row attaining the greatest surplus k>0. If infinite, w is already on this hyperplane. If finite, take y in W_O realizing d_j(W) and put

    w' = w − (b_j(w)/b_j(y)) y.

The multiplier has valuation k, so the residue of w stays fixed. Every other row loses no precision, since its correction has valuation at least its old d_i(W)+k, hence at least its old value valuation. Rows vanishing on W remain zero. Intersect with this kernel and continue with the corrected w. The dimension drops strictly each time, and the primitive vector prevents the zero flat. At termination all surviving evaluations attain their flat minima and none has lost precision, as claimed.

Thus every cheap primitive residue lies in a cheap flat reduction. Conversely all columns from a flat have cost at most its stated cost. In particular the span of all residues obtainable at cost ≤a has rank exactly r(a). Any integral basis must have i-th cheapest cost ≥a_i; the greedy procedure provides independent reductions attaining these bounds, and independence of n reductions is precisely the unit determinant condition. This proves the theorem. The proof also works for other per-column costs nonincreasing in each valuation.

## Pairwise accuracy is insufficient even at every depth

In rank three take the three rows

    (1,0,0), (0,1,0), (1,1,π^k),   k≥1,

and three equally weighted requests, one row at a time to depth h. All rows are primitive. Every pair spans a primitive plane, so **all pairwise Smith distance profiles are identical for every k**, even though the triple has full rational rank and determinant π^k. The optimal sum over the three requests is exactly

    4h + max(0,h−k).

Indeed at least two basis columns project nontrivially to the first two coordinates modulo π, each costing at least 2h because two of x,y,x+y are nonzero there. Every primitive column costs ≥(h−k)₊: if all three evaluations were divisible by π^(k+1), then x,y and the third coordinate would all be divisible by π. The standard basis attains the bound. Request-specific bases instead cost just 3h in total. For k=1 versus k=2 the same complete pair data give 9 versus 8 at h=2.

The correct distinction is the order of operations: intersect over K, take the primitive lattice, then reduce each flat and compute a joint rank. Intersecting reduced hyperplanes instead can enlarge that space, and recording just pairwise lengths loses the triple charge.
