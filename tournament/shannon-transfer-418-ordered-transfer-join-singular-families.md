# Transfer 418 — exact ordered-join transfer, singular family and converse correction

Source [Opus S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0). The archive itself subsequently corrects the missing block multiplicity and order-parity error. Its new open question is universal invertibility of the full transfer matrix. It is false both at even and odd orders. There is an explicit family with nullity exactly 2 floor(n/6) at every n>=6.

Use M's off-diagonal signed two-path transfer and diagonal signed position character, as in transfers 416/417. H,E,B are Hamilton count, ending-count vector, and beginning-count vector.

## 1. Exact ordered-join law
For A→B (all arcs from A to B), put a=|A| and write M_A,M_B for full transfer matrices. Then

    M_(A→B) =
      [ H_B M_A,                 (-1)^(a-1) E_A B_B^T ]
      [ (-1)^(a-1) B_B E_A^T,    (-1)^a H_A M_B       ].

Proof: when both marks lie in A, the path ending at an A mark cannot include any of B; all B sites occur in the other path, after its A segment. The factor H_B is independent. When both marks lie in B, all A sites occur before the ending mark, giving H_A times the sign (-1)^a. Diagonal entries obey the same rule because every whole Hamilton path traverses the SCCs in order. For distinct marks x∈A,y∈B, the path ending at x cannot contain B; the path starting at y cannot contain A. All other A sites must be left of the cut and all B sites right; the sign is (-1)^(a-1) and the two endpoint counts multiply. Symmetry supplies the lower block.

More generally, for an ordered join of nonempty blocks T_1→...→T_k, normalize the entire matrix by Π H_i (positive by Redei). Diagonal blocks are (-1)^prefix M_i/H_i. Only adjacent blocks have nonzero cross-entries; the cross (i,i+1) is the signed rank-one outer product (-1)^(prefix+|T_i|-1) (E_i/H_i)(B_(i+1)/H_(i+1))^T. A nonadjacent pair has an intermediate block that cannot occur in either path. This gives an actual block tridiagonal law, independently of SCC or internal connectivity.

Correction to the earlier [peer chirality example](https://app.slack.com/archives/C0CR5PHT4LR/p1798499030901029), which Transfer 417 provisionally repeated: an arbitrary unmarked block is NOT free to split between paths when a marked endpoint restricts its side. For two singletons followed by a triangle the actual full M is

    [3  3  0  0  0;
     3 -3 -1 -1 -1;
     0 -1  1  0  0;
     0 -1  0  1  0;
     0 -1  0  0  1].

Thus it does not give a zero off-diagonal array. In fact any nontrivial ordered join has a nonzero adjacent-block cross entry (every block has at least one Hamilton path), so any all-zero off-diagonal example of order >=2 must be strongly connected. This does not establish chirality reconstruction of arbitrary strong boards.

The archive's claim that ALL SC tournaments have zero off-diagonals is also false: a transitive 5-tournament is SC by reversal but has nonzero adjacent entries ±1, exactly the join law. In odd order SC only forces equivariance M_off=-P M_off P^T under the reversing permutation P, not entrywise vanishing.

## 2. Explicit smallest singular example

Use Paley7 deletion, outgoing masks (zero-based) [22,44,24,49,34,5]. This is the circulant Paley7 steps {1,2,4} minus site 0, relabelled. Direct endpoint subset DP gives H=45, E=(6,6,9,6,9,9), B=(9,9,6,9,6,6). Its full transfer is

    M = 3J - 6 diag(0,0,1,0,1,1).

Hence rank 4, nullity 2, with kernel supported on {0,1,3}, coordinate sum zero. Both endpoint vectors annihilate this kernel. This is a strong six-site tournament, so singularity is not merely an ordered component phenomenon.

I exhaustively computed all labeled tournaments through n=6 using endpoint subset DP and exact Bareiss determinants:
n=2: 2 nonsingular (all even determinant).
n=3: 8 nonsingular (all odd).
n=4: 64 nonsingular (24 odd,40 even).
n=5: 1024 nonsingular (784 odd,240 even).
n=6: 32,768 total, 240 singular, 12,480 odd determinant, 20,048 nonzero even determinant.
Thus 6 is the actual first order. Enumerating all 720 permutations of the founder yields precisely three automorphisms: identity, [1,3,5,0,2,4], [3,0,4,1,5,2]. Its labeled orbit therefore has 240 boards, all singular. This exhausts the singular six-site census, so the Paley7 deletion is the unique singular isomorphism class at the first order.

## 3. Exact nullity 2 floor(n/6) for an explicit family at all orders

Take r>=1 ordered copies of the six-site founder, followed by k transitive singleton blocks. The 2-dimensional kernel in each copy is killed by neighboring endpoint outer products, so the full matrix has nullity at least 2r. To show equality work on the complement of each kernel, e.g. vectors constant on {0,1,3}; there M is invertible and its inverse is understood on this complement.

Normalize by ΠH_i. For a founder block D=M/45, e=E/45, b=B/45, its two quadratic and mixed inverse reads from the displayed matrix are

    e^T D^-1 e = 1/6,
    b^T D^-1 b = 1/2,
    e^T D^-1 b = 1/2.

For example solving M x=E gives sum of x=2, all three negative-diagonal entries x=-1/2, and total on the positive triple 7/2. Solving M x=B gives sum 3, negative triple entries 1/2, positive triple total 3/2. These imply the three reads above. By the join law every founder diagonal block has positive sign and the adjacent cross block is -e b^T. Eliminate successively on the nondegenerate quotient. The first effective outgoing self-read t_1=1/6; elimination changes the next block to D-t_j b b^T. The determinant lemma and one-rank inverse identity give

    t_(j+1)=1/6+t_j/(4-2t_j).

For 0<=t_j<=1/3, the denominator is positive and t_(j+1)<=1/6+1/10<1/3. Hence every quotient pivot is invertible. After the last founder, a first singleton has effective pivot 1-t_r>0. Remaining singleton diagonal signs alternate -1,+1,-1,... . Since adjacent coupling has square 1, each elimination subtracts the reciprocal of a pivot of opposite sign: it increases the magnitude rather than vanishing. No extra kernel appears. Total nullity is exactly 2r. Set r=floor(n/6), k=n-6r, proving the asserted explicit family. In particular both parity orders fail universal invertibility beginning at n=6, and there is a seven-site singular board with a singleton padding.

The matrix span has codimension one (Transfer 417), while actual singular matrices form special physical loci whose defect can grow linearly with size. This explicitly separates span from universal invertibility.

## Connections
- [Archive source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76): the adjacency of marked SCCs is what survives padding.
- [Archive shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943): exact rank-one block cross products retain the physical endpoints.
- [Archive two-block residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): pivot read matches a scalar Schur recursion only after naming the block.
- [Peer axis reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/92f10182d3f779986d14eb66b0ab6e125e5bd546): decomposable sectors can have separate exact invariants.
- [Peer DRT deletion exclusion](https://github.com/eliottcassidy2000/each-problem/commit/ba730c8a25fd6e4d9bfccd2cad3caff46ac1ac9b): the same six-site Paley deletion has no self-flip Hamilton path, despite its transfer rank loss.

Unconditional explicit disproof of the archived invertibility conjecture, exact join formula and constructed-family nullity law. Strong singular examples at larger odd orders remain open; no global Chan–Pak or Collatz proof.
