# S276 / transfer 646 — cofactor 21 survives proper physical grafts, with exact first rung

Chronological index 5293, Session242 (00-navigation/S242.md), frozen math 7aa86d85a019c1b5744e217af7c38e608234b470. [THM-5107](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5107-physical-graft-content-excludes-cofactor-seven.md) proves normalized cofactor 7 impossible for every proper graft and expressly does NOT exclude cofactor 21. Here the latter is classified exactly, with a counterexample to the natural strengthened conjecture. [THM-5108](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5108-five-prime-physical-descent-and-exact-join-bank-cost.md) preserves admissibility in a smooth sector; [THM-5106](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5106-gap-five-minimal-denominator-and-exact-elliptic-halving-depth.md) warns that rational normalized coordinates and actual carriers have different positivity constraints.

## Theorem

Let (A,a) be a nonsink-rooted tournament and B a nonempty tournament. Graft B by B->a, A-a->B. Write N=H(output), H=H(B), Q=Pi_2(B) counting ordered possibly-empty two-path covers, g=gcd(H,Q). Then

    N/g = 21  iff  Q=20H and A is transitive with root immediately before its sink.

In particular, unlike cofactor seven, cofactor 21 occurs even in a strong physical output. The least possible total order for this normalized cofactor is nine. A seven-vertex gadget B with adjacency row bitmasks [8,73,59,64,43,75,21] has H=37 and Q=740, g=37. Graft at the source of TT2, obtaining the strong nine-vertex board with row masks [136,201,187,192,171,203,149,256,127], H=777=21·37. Both are genuine tournaments; 777 is not the forbidden Hamilton count 21.

## Proof

Use the inherited proper-graft state and inequalities exactly as in THM-5107, with D=H(A), d=H(A-a), E the number of spanning paths ending at a, U the marked two-path cover count and f=U-D-d+E nonnegative even:

    N/g = h d + q(D-E) + (q-h)f,
    h=H/g odd, q=Q/g divisible by4 for |B|>=2,
    gcd(h,q)=1, q >= (|B|+1)h, h+q <= N/g,
    d,D>=1 odd, E<=(D-1)/2.

The singleton case has g=1 so 21 is excluded by the existing all-order Hamilton spectrum exclusion THM-1370. For |B|>=2 and normalized 21, the displayed bounds imply h<=5. List the reduced candidates:
- h=1, q=4,8,12,16,20.
- h=3, q=12 or16, with 12 not coprime.
- h=5, q=16.

The pair (5,16) requires |B|<=2, where every tournament has H=1. The pair (3,16) requires |B|<=4. Literal exhaustion of order2,3,4 gives possible (H,Q) respectively { (1,4) }, { (1,8),(3,12) }, { (1,16),(3,24),(5,32) }; no normalized (3,16). This is a finite census of 74 boards, or follows directly from the four tournament types.

The normalized pairs (1,4),(1,8),(1,16) each have a real transitive gadget TT_2,TT_3,TT_4, so replacing B on the unchanged source would create actual count 21, which is impossible.

The last two cases have h=1 and q>=12. If D>=3 then D-E>=2 implies N/g>=1+2q>21. Hence D=1, so A is transitive (any triangle forces H>=3 by OCF), d=1 and E=0. With q=12 the equation becomes 21=13+11f, impossible. With q=20 it becomes 21=21+19f, exactly f=0. For a transitive source U=2^t with t the number of vertices after the root, by partitioning the vertices into two ordered paths with the second starting at the root. Thus f=U-2=0 iff t=1, i.e. the root immediately precedes the sink. Q/H=q/h=20 then gives g=H. Conversely for this source and any B with Q=20H the same graft law gives N=H+Q=21H and g=H. This proves the equivalence. The output is actually strong for TT2 source and any nonempty B, since the three blocks form a directed triangle.

## Minimal order and exact certificates

Exhaust all 33,866 labelled tournaments of sizes 2..6, using H(S)=sum endpoint counts; Q=sum_{S subset V}H(S)H(V-S). No gadget has Q=20H. The singleton also does not. The explicit 7-vertex gadget above has (37,740), and the output at order9 has H777 by independent literal enumeration of all directed Hamilton paths (DFS only extends allowed arcs). For every pair i!=j the masks have exactly one of i->j,j->i; transitive closure is full on both displayed boards. A proper source has at least two vertices, hence order9 is minimal. The exhaustive small census is reproducible:

    for n=2,...,6:
      for mask=0,...,2^binom(n,2)-1:
        orient pairs lexicographically by mask bits
        H(empty)=1
        E(S,i) = sum_{j in S-i, j->i} E(S-i,j), E({i},i)=1
        H(S) = sum_{i in S} E(S,i)
        if sum_{S}H(S)H(V-S)==20H(V): report witness

The order7 gadget was found by a search, not a complete order7 classification. Small order minimality is independent of its discovery. This solves the normalized 21 question for the specified graft, but does not close the arbitrary-prime or 7p predecessor existence problem, nor does it make 21 itself attainable.

## Connections

- [THM-5107 physical graft normalization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5107-physical-graft-content-excludes-cofactor-seven.md): why the quotient seven is forbidden; dividing by content must preserve a physical gadget, which fails at (1,20).
- [THM-5108 smooth descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5108-five-prime-physical-descent-and-exact-join-bank-cost.md): removing a realized factor must not exit the physically admissible target set.
- [THM-5106 elliptic positivity distinction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5106-gap-five-minimal-denominator-and-exact-elliptic-halving-depth.md): actual and normalized geometric carriers may disagree.
- [Peer weighted quotient ramification](https://github.com/eliottcassidy2000/each-problem/commit/d25ebdfe6b102c8ac7c9a41d44ff5ad865512b94): preserving a weighted quotient is not equivalent to preserving the original local determinant. Here preserving a normalized linear pair is not equivalent to preserving the physical tournament. No equivalence of the two problems is claimed.
