# Transfer 2486 — sharp named-score multiplicity in a switching orbit

Source https://github.com/eliottcassidy2000/math/commit/ac9b883a348a7b531febf4816b0dee54a66070e6 (mac-mini S38 Cut(+ )Cycle synthesis). The GF(2) cut and cycle dimensions add correctly but do not always split: for even n their intersection has dimension n−2. The sharper physical question is how many switches preserve *integer named scores*, not just their parity.

For a labeled tournament let S be its skew ±1 adjacency matrix, diagonal zero, s=S1 its centered score vector. Switching by a sign vector x∈{±1}^n gives S_x=D_x S D_x, and preserves all named scores exactly iff
   Sx=D_s x
where D_s is the diagonal score matrix. Global sign reversal gives the same switch and no other sign vector does, since every pair is an edge.

For odd n only the original tournament occurs: a nontrivial switching cut U requires for each vertex that its summed skew signs across the cut vanish. Both sides of the cut would therefore have even size, contradiction for odd n.

For even n, s_i are odd, none zero. Let p count positive and q negative s_i. The number of boards in the same switching class with this exact named score vector is at most 2^(min(p,q)−1), and hence at most 2^(n/2−1).
Proof: for any two solutions x,y, skew symmetry gives x^T D_s y=x^T S y=−y^T S x=−x^T D_s y, so the real span of all sign solutions is totally isotropic for the nondegenerate diagonal form D_s. Projection to either its positive or its negative coordinate subspace is injective on an isotropic subspace (a vector supported only on one sign with zero form must vanish). Thus its dimension d≤min(p,q). Choose d coordinate positions giving an injective linear read of that span; its sign vectors number at most 2^d. Divide by two for global sign.

Sharp at every even n=2m: split into m pairs {a_i,b_i}, orient a_i→b_i. For i<j use the cross block [[1,−1],[−1,1]] on rows a_i,b_i and columns a_j,b_j, with skew transpose reverse blocks. Each vertex has balanced wins/losses against every other pair, hence named scores +1 for a_i and −1 for b_i. Choose any sign constant on each pair. All cross sums remain zero, and the within-pair arcs are unchanged. This realizes 2^(m−1) distinct switches preserving the scores and attains the bound. No one-star switch can preserve those scores, but whole-pair flips give the folded m-cube on this fiber.

This is an exact nonlinear refinement of the bicycle-space parity issue. It illustrates the difference between the Littlewood score-assisted reconstruction observer and the underlying switching quotient: even a complete named score read can leave exponentially many physical boards. It makes no claim that their Hamilton counts coincide, or that this is a hidden-angle observation model.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/28aeb4e2ff8626c80b4759e07b57b04c13ec9cc9 — H companion laws: score-flow congruence is not integer named score equality
- https://github.com/eliottcassidy2000/math/commit/4735e066ee0751ca46ddfcb0e5f4aacbedf1b427 — prime symmetry correction: the actual period depends on the action, not an analogy
- https://github.com/eliottcassidy2000/math/commit/2864ce3e9aa8cc9895102ec4e63e63d6e7f06aa7 — orbifold quotient: exact physical fibers can have different sizes from label orbits
