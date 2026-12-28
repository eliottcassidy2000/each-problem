# Quadratic monomial cones: exact star-cover register and affine radical bit

Chronological transfer 488/5415, index 5133, Boxeph S120 (2026-10-30).
Source: [forest-cone dichotomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/circuits/FOREST_CONE_DICHOTOMY.md).
Status: proved all-graph extension in the model stated below. Not a general unrestricted Boolean circuit lower bound or a claim of new priority for classical quadratic normal form.

## Ordinary-coordinate star rewrite: all graphs, not just forests

Let G be a nonempty simple graph with e edges, and let an exclusive cone compute q(x)=XOR_{uv in E} x_u x_v, optionally XOR an independent z (delta=1 if present). The initial monomial circuit has 2e+delta-1 gates as in the archive. Let tau be the minimum vertex-cover size of G. Assign each edge to one endpoint in a minimum cover C. Every member of C must own at least one edge to V\C: otherwise C minus that vertex would still cover G. Write each owner's incident assigned edges as one star product x_u (XOR over assigned neighbor variables). This yields exactly tau products and e-tau input XORs, plus tau+delta-1 output XORs. Total:

    e+tau+delta-1, saving e-tau.

This is valid without assuming the graph acyclic, or demanding input ownership, because only the exclusive interior is replaced. For bipartite G, Koenig's theorem gives tau=nu (maximum matching), extending the archived ordinary forest formula to every bipartite graph. For any nonmatching graph a single vertex covers two or more edges, hence tau<=e-1. Thus the initial literal exclusive monomial/XOR cone cannot be gate-minimal for ANY nonmatching graph, even a triangle. This does not assert every quadratic computation is such a cone.

Moreover count the optimal **named star assignments** exactly:

    sum_{C minimum vertex cover} 2^{number of edges inside C}.

A star assignment with t distinct owners makes those owners a vertex cover, so at least tau star products are necessary within this restricted star-decomposition model. For each minimum cover all edges to the complement have forced ownership and all internal edges independently choose either endpoint. Every member owns a forced edge. Counts for different covers are disjoint. In particular this counts optimal distinct named factorizations, not isomorphism classes of circuits nor all optimal B2 circuits.

## Exact affine-coordinate computational minimum: one radical bit

Assume independent formal inputs and count computational gates AFTER a free invertible affine coordinate change. This is an algebraic chart statement, not a declaration that arbitrary dense chart preparation has zero cost in the original circuit.

Let A be the adjacency matrix over F2, b(u,v)=u^T A v the polar form of q. Write rank(A)=2rho. Restriction of q to its radical R=ker A is linear because b vanishes there. Define epsilon=1 if q|R is nonzero, else 0. Then the best computational gate count over all invertible affine charts is

    2rho + epsilon + delta - epsilon*delta - 1,

for the optional independent linear input z when delta=1. Equivalently it is rank(A)+max(epsilon,delta)-1.

Proof: for q alone, translation invariances are exactly rad(b) intersect ker q. Indeed q(x+r)+q(x)=q(r)+b(x,r), which vanishes identically iff both terms vanish. For q+delta*z the polar rank is unchanged; if delta=1 the radical restriction is nonzero on the extra coordinate. The dimension of the quotient by translation invariances is therefore 2rho+max(epsilon,delta). This is the minimum number of essential inputs under a linear or affine chart and every fan-in-two circuit needs at least that number minus one gates. In a symplectic basis for the polar form write the quadratic part as sum_{i=1}^rho p_i q_i. Translate each pair to absorb its linear coefficients, leaving a possible constant and one radical linear coordinate if the restriction is nonzero. Any constant can be absorbed in the truth table at the root (rank>=2). The displayed normal form reaches the essential-input lower bound with rho product gates and rho+max(epsilon,delta)-1 XOR gates.

In graph terms, a radical vector is a selected vertex subset U with every vertex of G having an even number of neighbors in U (including those outside U). Its q value is the parity of the number of induced edges. Thus epsilon detects whether any such selected subgraph has odd edge count: it is not merely the existence of any odd cycle. It can be checked on a basis of ker A because q is linear there. In a bipartite graph all induced even-degree subgraphs have even edge count, so epsilon=0. In an odd cycle C_l the radical is the all-ones line with q=1 (rank l-1); in an even cycle it consists of vectors constant on each parity shore and q=0 (rank l-2). The affine computational optima are therefore l-1 and l-3 respectively for delta=0. This differs from the ordinary star construction. No legality of arbitrary affine basis changes in the restricted M/D4 proof system has been assumed.

## Exact replay

Enumerate all nonempty labeled simple graphs on n=2..6 (33,861). Compute the F2 radical by testing every subset, determine epsilon by the induced edge parity, and independently count truth-table translation invariances via testing every pair of inputs. The predicted essential dimension agrees for all 33,861 graphs, including 10,030 with epsilon=1. In a second bank, enumerate all edge endpoint assignments for all n<=5 and all graphs of at most seven edges through n=6 (17,477 nonempty graphs). Compare minimal owner count and number of minimum assignments with the formula obtained by enumerating vertex subsets and checking cover conditions. All agree. The uniform proofs do not rely on finite checks.

## Archive and peer anchors

- [AP2 four deletions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session118_shared_gate_deletions_20261030/audit_ap2/AUDIT.md), where the exclusive cone matters to avoid double-charging.
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), another count of retained internal contacts.
- [Odd signless cycle](https://github.com/eliottcassidy2000/math/commit/27bc2774b7bfde4eb7859447bac194ed15759ace), a reminder that cycle parity can survive a scalar rank.
- [Nemenyi's heterogeneous fanout and pin-incidence extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798492300133949): exact potential charge requires actual remaining wires. Our exclusive-root condition respects that charge; arbitrary free affine changes must not be mistaken for physical gate eliminations.
