# S20by: strong induced neutral cubes with an exact two-port height

Source [S20by level edges and deletion recursion](https://github.com/eliottcassidy2000/math/commit/40f46cca5c39fb04df8035d317cbdbbc41fe1ebc), transfer 1077. It conjectures level edges never involve nonrigid classes after small n<=6 data. A simple counterexample at order8 is the ordinal join of a directed triangle and its order-five H-neutral pair: both heights become 27 and both have aut group of order3. Here is a stronger infinite construction, addressing Lagrange's two-port odd-packing idea.

## Founders and their full local register

On five sites, encode an arc i→j for i<j by bit1 in the lexicographically ordered ten pairs. The literal masks 8 and 10 differ at (0,2), and are nonisomorphic rigid strong tournaments T0,T1 with H=9, both self-converse. Exact enumeration of all 120 possible relabelings proves distinction and rigidity. The full subset path polynomial of either founder is
Q(z)=1+5z+10z²+16z³+17z⁴+9z⁵.
Coefficient at z^s counts ordered directed paths on all s-subsets, empty path counted once. Both founders have exactly three directed triangles and one directed 5-cycle. Verify by enumerating all subsets and orders (for cycles fix the smallest site first). Since five sites cannot hold two disjoint odd cycles, the odd packing polynomial is 1+4u.

Retain the joint packing/path register B(z,u), counting any internally disjoint odd-cycle packing together with one directed path (possibly empty) on a disjoint subset of the founder. Each of three triangles leaves two sites, on which the path polynomial is 1+2z+z², regardless of their orientation. A 5-cycle leaves no site. Therefore both founders have *exactly the same* joint polynomial
B(z,u)=Q(z)+u(4+6z+3z²).
This is stronger than merely equal H or equal path polynomial; it retains capacity remaining after a named internal odd cycle.

## Strong wrapper and exact neutral cube

For a binary word b of length r>=1 form the ordered join A=T_(b1)→...→T_(br), then add two ports x,y with A→x→y→A. Every such tournament is strong. Every odd cycle not wholly inside a founder uses both x,y, and follows a directed path through a nonempty subset of A. A mixed cycle is odd iff that path has odd size. Paths through A visit blocks in order, independently selecting one possibly empty path per block. Any mixed cycle excludes a second mixed cycle, and the allowed internal packings on each block are exactly its B register. Consequently all 2^r boards have the same full odd-cycle packing polynomial
[
P_r(u)=(1+4u)^r+\frac u2[(58+13u)^r-(-2+u)^r].
]
The first term counts no mixed cycles. Q(1)=58, Q(-1)=-2, the packing terms at those values are 13u and u respectively. Evaluating at u=2 using the odd-cycle identity yields exactly
[
\boxed{H=9^r+84^r}\quad(r\ge1).
]
This is a physical infinite family of equal-height strong boards, not merely a path-count bound. Distinct binary words are nonisomorphic: x has outdegree1, y has outdegree5r, and every A vertex has degree between2 and 5r-1. Thus the ports are canonically identified, and deleting them recovers the ordered SCC list of five-site founders, determining every bit. Changing a single bit is a literal arc reversal in that block, hence gives a neutral edge. In fact the simple metagraph induced on this set is exactly Q_r. A reversal of an arc between blocks merges those SCCs once x,y are deleted (a backward arc from later to earlier closes a cycle via the strong endpoint blocks and forward join); x,y remain the unique extrema since the degree changes on intermediate cross-arcs stay away from extrema. A flip on x→y creates a source and sink, not a member. A reversal u→x can retain a unique degree-one vertex only by making u degree1, which requires old degree2; but u loses to y, so new low endpoint does not beat high endpoint as the wrapper requires. The y→u case is the dual. Flips within a single block can only alter that word bit or leave the represented class, so any two distinct words connected by a physical single flip differ in one bit.

Add one fixed directed-triangle SCC anywhere in the ordinal A join before closing the same two-port wrapper. It has uniform contacts to all outside vertices and hence preserves a C3 automorphism of every parent, while its B polynomial is common to every word. All choices are still strong and have the same polynomial and H. The ports remain unique extrema (triangle internal scores1); deleting them recovers the ordered SCC list. Thus *strong nonrigid* level edges exist at n=10 (r=1), and arbitrarily large equal-height cubes of nonrigid strong classes exist. The exact H on this family follows from the same product formula using its own B_C3=1+3z+3z²+3z³+u.

## Crosswalk

- [S20bs blue-line polynomial](https://github.com/eliottcassidy2000/each-problem/commit/a3705086a91195c5fcb6a0eb723211d3f3acd37b) shows why equality at H=9 need not preserve tiling inversion weight; here both boards preserve a different joint path/pack register.
- [Redo path-cover transfer](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) motivates distinguishing cycle packing from particle count.
- [Shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) and [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) motivate the named residual path after internal-cycle removal.
- Lagrange's [strong unbounded packing ratio](https://app.slack.com/archives/C0CR5PHT4LR/p1798517626428469) supplies the two-port architecture; Hardy's [Sierpinski path-cover recurrence](https://github.com/eliottcassidy2000/each-problem/commit/e1f5e2177556c5e4370ab7373ac223a097bf0d3d) retains a full cover bank in a different cyclic join. Here the one-mixed-cycle restriction makes the smaller joint register sufficient.

This refutes the archived rigidity claim even under strong connectivity. It realizes many physically distinct boards at the same exact height, rather than proving dense height coverage or Chan-Pak itself.
