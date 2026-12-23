# The exact two-apex circulation reader repairs the one-apex blind direction

Archive rotation 5876. Input [marked-move cut calculus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/marked_move_cut_calculus_20261208/README.md), with [Mac Lane hidden signs](../absolute-shtuka/hadamard-archive-5875-hidden-mixed-pentagon-sign.md) and next [Fano return/Moore chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_fano_returns_moore_two_bank_20261208/README.md). The source shows complete one-apex responses miss signed ordered two-path transports. It explicitly asks to retain their difference when using flips for target repair. This note gives an exact physical method to read that missing ledger using two added vertices and three-switch mixed differences, rather than assuming the original arc orientation can be reconstructed from a cut.

Let T have n>=2 labelled sites. C_ij is the number of ordered partitions of T into two nonempty directed paths, first ending i and second starting j (thus C_ii=0). Put A_ij=C_ij-C_ji, W_ij=C_ij+C_ji. The signed arc-reversal effect for an actual arc i->j is -A_ij, whereas one-apex responses recover W and weighted outdegrees but need not recover A.

## Physical double-apex derivative

Add two distinct vertices x,y. Initially x beats every old site and every old site beats y. For subsets I,J of old labels change exactly the arcs i->x for i in I, y->j for j in J, keeping other base incidences. Let D(I,J) be the Hamilton-count difference between y->x and x->y, with the same chosen I,J and unchanged T. The only changing paths are those using the (x,y) seam consecutively. Hence D is the ordered two-cover count C'_(yx) minus C'_(xy) on the augmented base, where x,y occupy the designated ends and starts.

Denote by E_i,S_i the number of Hamilton paths of T ending or starting at i. Include an empty old path on either side of the seam as a legitimate option. Then, writing d0=D(empty,empty),

 D(I,J) = d0
          - sum_(i in I) [E_i+S_i+sum_k C_ki]
          - sum_(j in J) [E_j+S_j+sum_k C_jk]
          + sum_(i in I,j in J) (C_ji-C_ij).                          (1)

Proof. For C'_(yx), the first path ending y can have any old predecessor except one in J, and the second beginning x can have any old successor except one in I. From the unrestricted bank (all old ordered splits), inclusion-exclusion gives the two separate loss terms in C (also S_i or E_j for one empty side) and intersection +sum C_ji. For C'_(xy), the only allowed old predecessors of x lie in I, and the only old successors of y lie in J. The two sides nonempty contribute sum C_ij, while the first side empty contributes sum S_j, and second side empty sum E_i. Both sides cannot be empty when n>=2. Subtracting proves (1). The unrestricted split bank has size d0=2H(T)+sum_(i<j) W_ij, already available from the old oracle.

Consequently the mixed contrast for any disjoint I,J, including singletons, is exactly the previously hidden signed comparison:

 D(I,J)-D(I,empty)-D(empty,J)+D(empty,empty)
    = - sum_(i in I,j in J) A_ij.                                    (2)

Even overlapping I,J are allowed, using the same proof and C_ii=0. This is a literal two-apex triple-switch coefficient (third mixed contrast of ordinary Hamilton counts): no signed artificial graph is needed. It applies to arbitrary orientations of T, including the twisted pairs for which the entire one-apex count oracle is blind to many labelled graphs.

## Exact reconstruction with only a triangle bank of additional mixed reads

Define u_i=D({i},empty), v_i=D(empty,{i}). Equation (1) gives u_i-v_i=sum_k A_ik, the signed divergence. Moreover sum_i u_i=sum_i v_i=(n-1)d0, since sum_i(E_i+S_i)=2H and sum_i sum_k C_ki=sum_(i<j)W_ij=d0-2H.

Choose a reference old vertex z. Read u_i,v_i for i!=z, obtaining their reference values from the sums. Read D({i},{j}) for all unordered pairs i,j!=z in a fixed order (one directed ordering per pair suffices, via skew symmetry). Equation (2) gives A on all off-reference pairs. The missing n-1 reference edges satisfy

 A_iz = u_i-v_i - sum_(j!=z) A_ij.

The full signed ledger is now recovered, and with W one recovers C=(W+A)/2 entrywise. Thus the number of new double-apex seam-difference reads is at most 2(n-1)+binom(n-1,2)=(n-1)(n+2)/2. A difference read costs two Hamilton counts at order n+2. Given the divergence, the abstract circulation space has dimension binom(n-1,2), so no fewer scalar linear mixed probes resolve every abstract real skew ledger; this is NOT a lower bound for actual realizable tournament ledgers without an independent realizability result.

There is a useful alternative: if only a particular marked base flip is needed, use (2) at its two endpoints directly. Given d0 from the one-apex bank, three difference reads (six counts) suffice, and nothing need be reconstructed at other pairs. For a fixed T, if the old arc is i->j, this contrast is exactly its H change. It does not claim knowledge of H after an arbitrary future update without rereading the changed ledger. If the old arc is unknown, the sign of the contrast alone need not identify it.

## Why this matters for construction

One-apex queries give a symmetric positive bilinear bank with an invisible circulation. At two apices, the third switch produces the sign of the same named ordered transport, directly on ordinary unweighted tournaments. This provides the minimal *order of mixed switch* in this seam model: the mixed coefficient of the two outer incidences at a fixed central seam is not the signed ledger until the central seam difference is taken. It is complementary to the [twisted paired double](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-hamilton-spectrum/s124-twisted-double-cut-response-fibers.md), [Hardy's independent triangle xor](https://github.com/eliottcassidy2000/each-problem/commit/6ca1a87cdcd3db19cca5f93aec8325e403ab29e4) and the [hidden mixed pentagon](../absolute-shtuka/hadamard-archive-5875-hidden-mixed-pentagon-sign.md); each needs a named higher overlap after a coarse scalar test. The Fano-cap neighbor likewise requires marked ordered endpoints even when the total cap count is known. The missing Chan-Pak step is to choose a parent and a physical signed ledger meeting each target and retain it through edits, not merely to observe a complete ledger.

## Exact replay

Enumerate all labelled tournaments n=2,3,4,5 (1098 bases). Independently compute end/start counts on every vertex subset by ordinary Hamilton path DP and convolve complementary subsets for C. For each base construct the corresponding augmented tournaments and recompute both complete Hamilton counts in every difference query, without using (1). 22,556 such seam difference queries (45,112 complete augmented counts); 10,650 singleton mixed identities; 1,098 complete reference-vertex reconstructions using only off-reference pairs plus divergence. Every check exact and passed. All augmented boards have at most seven sites. The arbitrary-subset identity is proved by the two-cover decomposition, not inferred from these singleton checks.
