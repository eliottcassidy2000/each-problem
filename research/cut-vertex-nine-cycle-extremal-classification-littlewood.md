# Complete equality sector of the nine-cycle cut-vertex bound

[Opus S75](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md), Theorem A, proved every 2-arc-strong tournament with a cut vertex has at least nine Hamiltonian cycles; the first four forced arcs occur at order nine. This note classifies EVERY equality class and every forced arc therein, in closed form. It does not classify forced arcs with more than nine cycles or prove anything about the minimum in the 2-vertex-strong sector.

## Exact form

Let v be a cut vertex, T-v=D_1=>...=>D_m (m>=2). The source factorization gives hc=S_+ S_- ∏_{1<i<m} H(D_i), each S at least3. Equality hc=9 forces S_+=S_-=3 and H(D_i)=1 for all middle components, hence each is a singleton. The source proof further forces each endpoint block to be either:
- C3, all its vertices beaten by v at the first block, all beating v at the last;
- W4, the unique strong tournament of order4, with first v beating exactly its two sole entries, last the dual.

Indeed if the first block has at least two cycles then S_+>=4; if it has one cycle and order>=5 the source's noncritical sole-entry inequality plus a second root gives S_+>=4. W4's two sole entries have start counts 1,2; any extra vertex adds another. C3 requires all three by in-degree>=2. The terminal argument is dual.

Conversely choose these endpoint types independently, insert any number t>=0 of singleton middle blocks, and orient the t incidences to v arbitrarily. ALL are 2-arc-strong with exactly nine cycles. To see arc connectivity, take a nonempty cut Z not containing v. If Z contains the full last component it sends >=2 arcs to v. If it meets both an earlier component and a proper nonempty part of the last, it sends an internal last-component arc across and a forward arc to the missing last vertex. If it avoids the last component it sends >=3 arcs to it. Thus a cut that could send <=1 arc must lie wholly in the last component. For C3 all vertices send to v, so every such cut sends >=2 (including full block). For the dual W4, the vertices beating v are exactly its two sole exits; any cut meeting these and properly inside the strong block sends >=2. A cut avoiding the two sole exits consists of one or both of the other vertices: each of those vertices has out-degree2 in W4, and together the pair sends three arcs across. Hence no deficient cut exists. Dually any cut containing v has >=2 outgoing arcs, by considering incoming arcs to its complement and the first block. The cycle factorization gives nine independently of t or its binary incidences.

## Uniqueness of the marked apex and the forced arcs

The constructed v is the unique cut vertex. For a middle deletion, the endpoint cycle of blocks remains strong. For an endpoint deletion, the remaining first block is still fully reachable from v: in C3 this is obvious; in W4 label a→b→c→d→a, a→c,b→d, with entry set {a,b}. Deleting a leaves transitive b,c,d with v→b; deleting d leaves transitive a,b,c with v→a; deleting b or c leaves a C3 reached by at least one surviving allowed entry. Dually each remaining last-block vertex reaches v. All cross arcs then prove strong connectivity after every non-v deletion.

Therefore every parameter word is a distinct class: the apex and ordered SCCs are intrinsic, their types and the oriented binary middle word are recovered. All C3 endpoint paths are its rotations. In a W4 first block the allowed Hamilton paths are exactly abcd, bcda, bdac. No common internal arc, and their terminal vertices d,a,c are distinct. Last block is dual. The start/return choice never forces an arc incident with v; inter-component junctions to or from an endpoint have multiple physical choices. The ONLY forced arcs are between consecutive middle singleton blocks. Thus exactly max(t−1,0) forced arcs (all unique arc orbits). This completes the equality part of S75's broader forced-arc question.

## Exact enumerators

Let a,b∈{3,4} be endpoint sizes and t=n−1−a−b. Whenever t>=0, there are exactly 2^t classes. Consequently total classes are 1 at n7, 4 at n8, 9·2^(n−9) at n>=9. Number with forced arcs is 0 at n7,8; 4 at n9; 16 at n10; ALL at n>=11 (hence 9·2^(n−9)). The full forced-arc-count generating polynomial is

    C_n(z)=sum_{a,b in {3,4}, t=n−1−a−b>=0} 2^t z^max(t−1,0).

Automorphisms fix v, all SCCs, and every middle name, leaving precisely the independent C3 rotations. If a=b=3 group C3×C3; if exactly one a or b=3 group C3; if both 4, trivial. Converse reverses the endpoints and reverse-complements the binary middle word. Thus self-converse classes require a=b and t even, and for either eligible type there are exactly 2^(t/2) such words. This gives exactly two self-converse forced-arc witnesses at order9, and the other two are converses, agreeing with the archival census. More generally self-converse equality sectors occur only at odd order.

Literal controls: constructed all 140 equality classes for n7..12 from the parameter words; tested every directed cut and enumerated all Hamilton cycles, intersecting their physical arc sets. Class counts (1,4,9,18,36,72), forced counts (0,0,4,16,36,72), no failures.

S193 marked C3 support, S195 component hierarchy, S197 converse symmetry, KPS S10 three-mark deletions and Opus S72 SCC card reconstruction supply the structural links. The two C3 endpoint clocks and the freely chosen intermediate binary word explain the exact automorphism budget, rather than coincidence of the numbers 9 and 4. A further step would generalize this classifier to cycle-count levels above 9; S75's complete 41 order-10 forced-arc classes include 25 outside this sector.
