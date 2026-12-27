# Transfer 1059 — exact score plus switching class: odd uniqueness, even Hamilton ambiguity

Pinned chronological source: [Kind-Pasteur 2026-03-22 S20af](https://github.com/eliottcassidy2000/math/commit/671735fadaa7b3cb4d7394c72a1bf2b8ef25b124), index 795/raw 796. This transfers its five-site result and answers its cycle-projection question in a convention valid in both parities.

## Source audit

Let H count directed Hamilton paths, x be the named binary orientation vector, d the exact named outdegrees, and R=H-E[H|sorted d] under the uniform labeled model. At n=5, the odd-cycle formula gives H=1+2(c3+c5), with exactly **one** directed cyclic triangle per cyclic triple (not two). c3 is determined by d; alpha2=0 as two cycles cannot be disjoint. Thus R=2(c5-E[c5|sorted d]). The source's canonical-rotation bug in its first verification and erroneous doubled triangle prose do not affect this identity. The independent census of all 1024 boards gives the only nonconstant score class (1,2,2,2,3), H=11,13,15 with counts 120,120,40. Mean H=7.5, total squared sum=75840, centered sum=18240, within-class residual sum=3840/7. The exact unexplained variance fraction is 4/133, not a universal percentage or a thermodynamic law.

## Theorem: exact scores and a literal switching coset

Use the **quotient** of the F2 edge space by the cut space, not an orthogonal projection at even order. Two named boards lie in the same coset exactly when the second reverses the arcs across some cut A|B of the first. Let S be the skew sign adjacency and s=S1. In terms of switching signs y in {+1,-1}^n, D_y S D_y has the same named scores iff (S-diag(s))y=0. Equivalently, every vertex has equal numbers of in- and out-arcs across the cut. Nontrivial score-preserving cuts therefore have both shore sizes even. At every odd n, the combined exact named score and switching coset uniquely determine the tournament itself. At n=2 and n=4 they determine H (although at 4 the tournament need not be unique). At **every even n>=6** they fail to determine H even among strongly connected tournaments.

## Explicit family, sharp two-port subfamily gap

Write n=2m+2, m>=2. Take two vertices u,v and a transitive shore B=(b1,...,b_{2m}) with all lower indices pointing to higher. Split B into two m-sets P,Q. Let u -> P -> v and v -> Q -> u; choose u->v. Reverse only the cut {u,v}|B. Every row and column of this cross-sign array is balanced, so all named scores are unchanged. Relabeling u,v identifies the switched board with the original cross arcs and v->u. Both boards are strong: one of the two named ports forms a directed triangle with u,v; all vertices on the other port have an incoming and outgoing arc to that triangle.

Only Hamilton paths using the internal arc u->v versus v->u contribute to the difference. Contract that consecutive pair. In the first board its possible predecessors and successors are exactly Q, in the reversed internal-arc board exactly P. Let F(T) count Hamilton paths in the transitive B augmented by an apex with bidirectional contacts to T and no other arcs. Then H(switched)-H(original)=F(P)-F(Q). The apex can be first or last, contributing indicators of b1 or b_L in T (L=2m). Otherwise the two nonempty lists before and after it are increasing. If the final pre-apex index is j and initial post-apex index i, i,j in T, then i<j leaves j-i-1 arbitrary binary assignments between them; i>j is possible only for i=j+1, giving one assignment. Consequently

    F(T)=1[1 in T]+1[L in T]
          + sum_{i<j in T} (2^(j-i-1)+1[j=i+1]).

In particular at n=4 each shore is of size two: a balanced cross array is necessarily complementary and P,Q each consist of one B vertex. F(P)=F(Q)=1. This exhausts every nontrivial balanced cut at 4. At n=2 there is none.

Let epsilon_i=+1 on P, -1 on Q. Because 1[i,j in P]-1[i,j in Q]=(epsilon_i+epsilon_j)/2, the gap simplifies to the **linear physical-position ledger**

    H(switched)-H(original)= (1/2) sum_i epsilon_i
           (2^(i-1)+2^(L-i)+1[i=1 or i=L]).

Thus the maximum absolute difference in this whole transitive-B, two-port grammar is attained by assigning P the m outermost positions, with either choice at a tied boundary. This follows directly by exchanging a lower-weight + sign with a higher-weight - sign; the displayed weights strictly decrease toward the midpoint up to reflection. For m=1,...,6 the maxima are 0,4,22,136,652,3088.

An easier single formula takes P={b1,...,b_(m-1),b_(2m)}, Q the contiguous interior. For m>=2:

    F(P)=2^(2m-1)-2^(m-1), F(Q)=2^m-2,
    gap=2^(2m-1)-3*2^(m-1)+2 > 0.

Exact (H before, H after) for n=6,8,10,12,14: (29,33), (183,205), (1175,1281), (7371,7837), (45359,47313). Since the same exact scores imply the same conditional mean, this is also the exact gap in R. It disproves sufficiency of the switching coset even **with** all exact scores, at every even order >=6. It is not an asymptotic claim about the typical residual variance.

## Independent checks

Exhaustively enumerate all named orientations and cuts (cut masks chosen with final vertex outside). For n=2,4,6 there are respectively 0,24,11520 score-preserving nonempty cut/board pairs; among them 0,0,5760 change H. Example at n=6: row masks [34,16,3,7,13,30] cut mask 17; switched [12,1,18,22,35,15], H=33 vs29. Counts include both switch directions. Odd orders are excluded by the parity proof. For m=1,...,6 enumerate all binomial(2m,m) ports (1274 total), independently count F by enumerating nonempty proper pre-apex subsets, and compare the linear ledger and maxima. The five family counts above use separate subset Hamilton DP, not the formula. For replay, for each subset U and terminal v update h[U+{w},w]+=h[U,v] for every outneighbor w outside U, seeded by h[{v},v]=1.

## Cross-archive routing

* [Corrected even graph/switching distinction](https://github.com/eliottcassidy2000/math/blob/557108dccaf63067bb992f782ef5647307bed964/07-reflections/tournaments-and-even-graphs.md): odd direct-sum decomposition is not the even-order quotient.
* [Regular switch uniqueness and Paley lex defect](https://github.com/eliottcassidy2000/math/blob/557108dccaf63067bb992f782ef5647307bed964/research/regular-tournament-switching-unique-and-paley-lex-defect.md): its odd regular rigidity extends to arbitrary named exact scores.
* [Balanced modular-cut exact fibers](https://github.com/eliottcassidy2000/math/blob/557108dccaf63067bb992f782ef5647307bed964/05-knowledge/results/tournament_balanced_modular_cut_exact_tournament_fibers_20261210.md): similar lift from an ambient linear kernel to actually realizable signs, but its odd-prime measurement is different.
* [Abstract structures: two-prime Paley switching separation](https://github.com/eliottcassidy2000/abstract-structures/blob/b411405a572542ebd6394146b61adea0c6a39835/abstract-concepts/two-prime-paley-skew-norm-switching-separation.md) referenced by the regular-switch archive. Searches of numerology/translations yielded no matching direct proof.
* Peer [joint switching/parity observer](https://github.com/eliottcassidy2000/each-problem/commit/f0cc076e6bb0933860e9ef617d159fe35b101f27): that coarser parity read loses even the mean; here keeping entire exact scores still permits explicit even-order ambiguity. Its moment claim is distinct.

Next: how large can the ambiguity be with a balanced switch on a larger shore, or with two-port B nontransitive? The exact linear ledger applies only to the transitive two-port family, and does not settle global extremality or Chan–Pak.
