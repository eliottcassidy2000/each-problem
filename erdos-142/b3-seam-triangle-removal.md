# Triangle removal eliminates the B3 seam coefficient

Let P,Q be physical integer shores, of sizes a,b, and let an incidence
graph have e edges all labeled by x+y in a Sidon bank C. Assume a,b→∞
and b=o(a²). If C is B3 (unique unordered three-sums with repetition),
then e=o(a√b). More generally, any e≥εa√b forces Ω_ε(a³) physical
six-cycles with nontrivial alternating three-sum coincidence, and at
least Ω_ε(a³/min(a,b)) distinct ordered coincidence sextuples. Thus a
bank with o(a²) nontrivial ordered coincidences on comparable shores
also has zero leading coefficient.

Proof. Discard columns of degree greater than D=ceil(a/b^(1/4)).
The cost is at most a(a−1)/D=o(a√b), by Sidon uniqueness of
column witnesses of row pairs. Discard columns of degree at most two
at cost ≤2b=o(a√b). Write d_y for the remaining column degrees.
The row projection has M=sum_y binom(d_y,2)=Ω_ε(a²), since
binom(d,2)≥d²/3 for d≥3 and Cauchy–Schwarz gives sum d_y²≥e'²/b.
Crucially, its column cliques are edge-disjoint, though not
vertex-disjoint. By Mantel, any deletion making the row graph
triangle-free must delete at least binom(d_y,2)/3 edges from each
clique (check d=3 and split d≥4 by parity). The deletion distance is
therefore at least M/3. [Triangle removal](https://annals.math.princeton.edu/2011/174-1/p17)
gives Ω_ε(a³) row triangles.

Same-column triangles account for at most DM/3=o(a³). In every other
triangle the three witnesses are distinct. Equal alternating label
multisets in the six-cycle can only pair opposite edges, because
adjacent edges have unequal labels. Consequently the three row pairs
share the same reflection address q=x_i+x_j+y_ij. Any row edge
belongs to exactly one such reflection address (its named witness is
unique). For each q each column witnesses at most one row pair,
because its two labels add to q+y and unordered two-sums are unique.
Writing m_q for the edge count of this address graph, m_q≤b and
sum m_q=M. Its triangles are at most (2m_q)^(3/2)/6 by the adjacency
trace bound, so trivial distinct-witness triangles account for at
most √(2b)M/3=o(a³). This leaves Ω_ε(a³) nontrivial triangles.
Each ordered label sextuple determines all six coordinates from one
row or one column coordinate, so it occurs in at most min(a,b)
translations, giving the distinct-coincidence bound.

The improvement over the [1/√2 estimate](https://github.com/eliottcassidy2000/each-problem/commit/429db6ba709f598e1d581ace1a901d3055c2304a)
uses distance from triangle-freeness, not just edge density. It is
complementary to the [thickened carrier obstruction](https://github.com/eliottcassidy2000/each-problem/commit/928a2dfa6eefd5649137627e9d9930b60ffc60fc):
here a heavily loaded prescribed seam must support many actual label
coincidences, independently of its residue occupancy. Three related
archive ideas: [named basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4)
keep the owner of each witness; [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261)
distinguishes local restrictions from shared support; [ternary tile blockers](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c)
keep the geometric location that decides whether a local obstruction survives gluing.

No assumption here says actual extremizers have Sidon center banks or
few three-sum coincidences. Neither signed mean nor the fixed-length
asymptotic is proved.