# S224: infinite midpoint ghosts and low-cost deletion decoder

Source [S224 birth atlas proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md). The first H=9 twins A,B are not an isolated equality. They extend as follows, without asserting that higher rungs are first births.

Take increasing transitive order on 0,...,n−1. A_n reverses just 0→n−1. B_(n,j) additionally reverses 0→j, with 2≤j≤n−3. Both retain the spanning cycle 0→1→...→n−1→0 and are strong. Then

    H(A_n)=1+2^(n−2)
    H(B_(n,j))=1+2^(n−2)+2^(j−1)−2^(n−j−2).

Proof: each extra path of A uses n−1→0, with arbitrary subset of intermediate vertices before that jump, both sides increasing. Turning 0→j around removes precisely those paths starting their post-jump suffix at j: all 1,...,j−1 before the jump, j after, higher intermediate vertices arbitrary. This gives 2^(n−j−2) losses. New paths use j→0, never also n−1→0; every subset of 1,...,j−1 can go before this jump, all higher vertices go after. Because j+1≤n−2, the post-root first vertex is never n−1; hence 2^(j−1) gains. The upper bound on j is essential (at j=n−2 one gain is forbidden). Thus equality occurs exactly at n=2j+1.

**All odd midpoint rungs:** n=2j+1≥5, H=1+2^(2j−1), divisible by3. A is self-converse by reflection. At j=2, B is also self-converse as the archive established. For j≥3, B has exactly one vertex of outdegree n−2 but two of outdegree1; hence B cannot be self-converse, nor isomorphic to A. A,B,B^op are three distinct classes in at least two converse orbits, at every higher midpoint rung. In particular this mechanism explains one of the archived H=33 orbit pairs at order7, but that H was already born at order6. The equality itself therefore does not imply first birth.

**Deletion decoder.** For j≥3 let h=1+2^(n−3), d=2^(j−2). The unordered deck of H-values after deleting one vertex of A has two 1's and n−2 copies of h. For B the deck, in the original vertex order, is

    1, (h−d) repeated j−1 times, h, (h+d) repeated j−1 times, 1+2^(j−1).

Indeed deleting the root eliminates every upward reversal; deleting the terminal or the midpoint leaves a single reversal; deleting below or above j yields the two shifts j−1 or j in order n−1. The same formula above now applies to both since j≥3. Consequently one deck checksum, sum of all deletion H, separates the twins by exactly 2^(j−1). At j=2 the decks are (1,5,5,5,1) and (1,3,5,5,3), same sum but different distribution. The count of singleton-valued deletion cards separates every rung, including this smallest one.

This is a marked-response failure of scalar H; S214's all-order small deletion-increment parent register, S215's single-cap factorial obstruction and S222's diagonal anchoring all give sharper typed comparisons than raw equality. Peer S5971 distinguishes SCC-changing seams, whereas these equal-H twins keep a spanning directed cycle. The local H-loss/gain counts balance at the midpoint, but the deletion deck detects which side of the cut changed. A second-order deck is unnecessary within this family.

Exact controls: independently compute Hamilton counts by subset DP for all 2≤j≤n−3, 5≤n≤13; at the midpoint check all n individual deletion cards. 90 exact comparisons. Scope: two-back-arc rooted subfamily, not a reconstruction theorem for arbitrary H fibers and not a proof of Chan–Pak.
