# A literal 21→42→84→168 geometry: three double covers and the Klein map

Transfer 734/5413, Kind-Pasteur S116n7 ([source](https://github.com/eliottcassidy2000/math/commit/1b1f6e0f671139e00f813c8c470bf18cbc84d0e2)). The archived numerical equation 4·21=84=2·42 does not imply a supersymmetric quantum model or the Hurwitz bound. But it has an exact finite incidence realization: the signed arcs of the seven-point Fano plane, two different involution covers, and a common refinement that is literally the edge carrier of a genus-three regular map. The earlier [affine arc cuboid](https://github.com/eliottcassidy2000/each-problem/commit/1a4b7dd29ea381ef671a84f0f5a50a21da65089d) used F7 midpoint and half-distance geometry; the new chart uses the full Fano collineation group, not just the affine subgroup.

## 1. Three inequivalent natural 42-covers of the same 21 flags

Write V=F2³, with the seven nonzero vectors as points and the seven two-dimensional subspaces as lines. Let G=GL(3,2), |G|=168 (choose three independent columns). For a flag (u,L) with u∈L nonzero, identify a transvection

    t_(u,L)(v)=v+φ_L(v)u,

where φ_L is the unique nonzero functional whose kernel is L. It has order two, rank(t−I)=1, and every nonidentity involution is of this form because (t−I)²=0 on dimension three. Thus the 21 flags, the 21 unordered pairs {x,y} of points (u=x+y,L=span(x,y)), and the 21 involutions are equivariantly the same carrier.

There are three natural two-point fibers over each flag:

A. Choose y∈L distinct from 0,u, hence order the pair (y,u+y), giving 42 oriented arcs. Swapping y gives arc reversal, not an automorphism of the Paley orientation in general.
B. Choose M≠L among lines through u, giving 42 ordered pairs of lines (equivalently the dual ordered arc).
C. Choose a square root r of t_(u,L) in G, giving 42 order-four elements.

Here is an explicit relation, including the two sheets rather than merely their count. Given choices y,M, take z∈M\{0,u}; (u,y,z) is a basis and define

    r(u)=u, r(y)=y+u, r(z)=z+y.

Then r²=t_(u,L), independent of which z in that line is used. Changing y to y+u inverts r; changing M to the other alternative also inverts r. Changing both leaves r unchanged. Conversely in the reference basis (1,2,4) the flag stabilizer consists of matrices fixing u and L, of order eight; it is the upper unitriangular group on three binary coordinates, isomorphic to D8. Exactly two of its elements square to the central involution t. All square roots must centralize t. Thus the two bits A,B map to the C bit by a genuine XOR rule (relative to a chosen starting sheet).

The stabilizers of A and B are distinct Klein four-groups, C has stabilizer C4, and the common refinement A×_flags B has stabilizer their intersection <t> of order two. The latter is a transitive 84-point G-set. None of the three index-two subgroups equals another, so the three double covers are not G-isomorphic, although they have the same cardinality. All three pairwise fiber products are canonically isomorphic by the XOR rule. The two independent deck flips commute on the 84-set, giving a literal V4 action, with each of the three covers obtained by forgetting one bit (the third being their correlation). This gives the exact count 4·21 and identifies the missing information in a 42-state reading. It is not an ordinary cyclic action: in the original numeric CRT chart +21 flips parity, but a chosen numerical labeling does not identify signed tournaments with quantum states.

## 2. The common refinement is the unoriented edge set of a genus-three map

Use column vectors encoded by 1,2,4. Let a=[1,2,5] and b=[2,4,1], where the triple specifies matrix columns. They have orders 2,3, and ab=[2,5,1] has order 7. They generate all G, checked by the explicit finite closure below. On G as 168 darts, edge involution is right multiplication by a, cyclic vertex rotation right multiplication by b, and face walks right multiplication by ab. With left G multiplication acting freely on darts we obtain V=56, E=84, F=24 and Euler −4, closed connected orientable genus three. This is the familiar {7,3} Klein-map carrier; the [earlier geometry archive](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/05-knowledge/results/geometry_567_flag_carriers_20261004.md) already gave the regular group model by PSL(2,7). The new feature is the actual marked quotient map below, not another order count.

For the edge represented by g<a>, its involution is gag^(-1), hence its base flag. Transport the reference choices (u=1,L=span(1,2),y=2,M=span(1,4)) by g. The stabilizer of this whole marking is exactly <a>, so the resulting map from 84 unoriented edges to the 84-point common refinement is equivariant and bijective. Forgetting a sheet projects the edges to any of the three 42-covers; forgetting both projects to the 21 flags. In particular the four edges over any flag are different physical edges of the same Klein map, not four distinguishable residues modulo42.

## 3. Where the physical vertices project

The vertex rotation b fixes p=7 and cycles (6,5,3), a line N not incident with p. A vertex g<b> therefore identifies with an oriented nonincident flag (p,N,cyclic order on the three points of N), 7·4·2=56 possibilities. Its stabilizer is C3, and it projects two-to-one onto the 28 nonincident flags. Its three neighbors correspond exactly to q∈N. The following rule is equivariant and matches the generator a at the reference flag:

    rotate N's ordered list to (q,r,s);
    put w=p+q;
    take the functional ψ with ψ(p)=ψ(q)=1, ψ(s)=0;
    apply T=I+wψ to the whole oriented flag.

Since p,q,s form a basis, ψ is unique; ψ(w)=0 guarantees T²=I. The new point is q and the new line T(N) contains p. At p=7,q=6,r=5,s=3 this T=a. So this is a purely Fano-local construction of the cubic Klein map on its oriented antiflags. It also makes clear that switching orientation of the nonincident line changes the particular neighboring line, not just an unmarked number.

The projection to K7 by keeping only p has eight vertices above each point and four edges above each unordered point pair, checked equivariantly (G transitive on pairs) and exactly by the finite table. It is NOT a graph covering, since degree3≠6. For a fixed edge involution with flag (u,L), its endpoints project to pairs {p,p+u} outside L, lying on one of the two other lines M' through u. Those are exactly the two choices in cover B, with each choice occurring twice. Thus the projection of the Klein map recovers one of the sheet bits but loses the other; it differs from simply declaring the oriented arc to be the actual Klein edge. This is the physical distinction needed in the cuboid analogy.

## 4. Two further exact finite reads of the marked lifts

In the line graph of the cubic Klein graph, the four edges over the reference flag have pair-distance matrix (enumeration order explained below):
    0  4  4  6
    4  0  6  4
    4  6  0  4
    6  4  4  0
They are pairwise vertex-disjoint and no two share a face. The two single-choice deck directions have distance4 and their combined flip distance6; this is a concrete metric on the four sheets, not the Hamming metric on a symbol. In the reference cosets the representatives are I,[1,2,6],[1,3,4],[1,3,6]. The first nonidentity representative changes the chosen M, the second changes y, and the last changes both. Equivariance gives the same matrix above every flag.

Forgetting the oriented-line bit at the 56 vertices produces the following 28-vertex simple quotient graph on nonincident flags: (p,N) adjacent to (q,M) iff q∈N and p∈M. Each q∈N yields exactly two allowable M, one for each original orientation, so it has degree6 and 84 distinct edges (every quotient edge has exactly one physical lift). Its adjacency characteristic polynomial is exactly

    (x−6)(x−1)^8(x+2)^7(x²−8)^6.

An integer trace/Newton-identity replay gives this factorization. This quotient is not a double graph covering; the two lift vertices divide its six incident edges into disjoint triples. Bare numerical agreement on 28 vertices would not preserve that incidence or rotation.

## 5. Replay and scope

Enumerate G by all three columns in {1,...,7}, retaining matrices that send the eight binary vectors to eight distinct vectors. Compose by applying the left matrix to each column of the right. The order histogram is {"1":1,"2":21,"3":56,"4":42,"7":48}. Right multiplication by a and b generates 168 states; orbit-size histograms give 84 pairs, 56 triples and 24 heptads. In lexicographic matrix order, define an orbit's representative as its first encountered matrix; follow right a to assign edge indices, right b to assign vertex indices, and right ab for face indices. Each edge's two endpoint and adjacent face indices come from its two darts. Line-graph BFS on the four cosets in the centralizer gives the displayed distance matrix. For the nonincident flag graph, form the seven line sets {p,q,p XOR q}, the 28 flags with p outside the line, and the 28-square adjacency defined above. Compute traces tr(A^j), j=1..28 by exact integer products and Newton coefficients c_j=−Σ_{i=1}^j c_(j−i)tr(A^i)/j; divide successively by the displayed factors. This verifies the stated spectrum without numerical eigenvalue identification.

Three archive lenses: [42 Catalan triangulations vs affine group](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/research/first-forty-two-catalan-fano-affine-symmetry-obstruction.md) warns against matching counts in place of actions; [Fano chiral flags and Leech/Moore distinction](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/05-knowledge/results/fano_leech_moore_chiral_flags_20261203/README.md) keeps the actual rotation lift; [2,3,5/2,3,7 prime roles](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/05-knowledge/results/235_237_prime_roles_20261208/README.md) locates the index-eight Paley subgroup. The [peer's gauge-aware Fano exterior ladder](https://github.com/eliottcassidy2000/each-problem/commit/cc547441a17600db0d717350198380db3eb579f2) makes the same essential distinction between a branch and its physical lifted contacts; this map is another explicit sheet geometry, not a Moore-57 embedding.

The Hurwitz factor is now a literal pair of independent sheet choices with a rotation carrier. We have not inferred analytic supersymmetry, forbidden integer counts, ordinary Collatz or existence/nonexistence of the Moore-57 graph.
