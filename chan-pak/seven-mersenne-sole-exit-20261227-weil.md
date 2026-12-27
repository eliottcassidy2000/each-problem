# Seven times Mersenne: explicit sole-exit coefficient and replay

Credit [the ten-site founder announcement](https://app.slack.com/archives/C0CR5PHT4LR/p1798391456246659), 2026-12-27. Independent verification and a named formula avoiding cloning.

Founder outgoing masks, zero-based labels:
[678,160,1018,1011,995,960,899,768,515,2].
Mark v=9, whose only outneighbor is u=1. Let W=T-v. All vertices of W except u beat v. Define h(S)=number of Hamilton paths of W[S], h(empty)=1; q(S,u)=number beginning at u, zero if u absent. Let
 P=sum_{S subset W not containing u} h(S) q(W-S,u),
 Q=h(W)-number of Hamilton paths of W ending at u,
 Z=h(W-u).
A path with exactly one copy-run either exits to u or ends at the fiber, so H(T)=P+Q.

If the fiber is transitive of size t, no path has more than two runs of fiber vertices: every nonterminal run must exit to the same u. In the two-run skeleton the second run must terminate the path. Its preceding outside path begins at u and must contain at least one more vertex (u cannot enter the fiber). The initial outside path may be EMPTY. Consequently
 B=sum_{S subset W not containing u, W-S != {u}} h(S) q(W-S,u) = P-Z.
Each skeleton is realized by every nonempty proper subset of the t ordered fiber vertices assigned to the first run, hence 2^t-2 choices. No other constraints occur since every outside vertex other than u beats v. Therefore the exact law is
 H(t)=P+Q+(P-Z)(2^t-2)
     =(P-Z)2^t+(Q+Z-(P-Z)).
This identifies the intercept independently from the slope, and applies to every sole-exit vertex.

For the founder h(W)=193, h_end(W,u)=29, Q=164, Z=53, P=277. The summands of P grouped by size of S (initial outside path) are
 [6,20,25,18,13,26,56,60,53].
The last bin, |S|=8, is excluded from B, not the first. Thus B=224, P+Q=441, Q+Z-B=-7. H(t)=7(2^(t+5)-1). Literal directed-board DP for t=1..8 gave
 441,889,1785,3577,7161,14329,28665,57337.
All inflated boards are strong, because the base is strong and external paths replace any passage through v by a suitable nonempty segment of the fiber; kernel remains reachable from and to each fiber vertex.

Small witness masks, separately checked tournament axioms, strong connectivity and DP:
 r=3: [122,80,107,2,76,26,40] ->49;
 r=4: [40,89,83,52,65,86,9] ->105;
 r=5: [184,125,225,100,76,16,33,122] ->217.

For replay, let d[S,i] count directed Hamilton paths on S ending at i; initialize d[{i},i]=1, extend to each j outside S with i->j via d[S+j,j]+=d[S,i]. Sum all endpoints; use converse board for q(S,u). No numerical extrapolation. Direct literal expansions and the skeleton formula independently agree.

For any odd multiplier m, an exact negative Mersenne rail of this grammar at fixed exponent offset k needs B=m2^k and B=Q+Z+m. Therefore 2^k=(Q+Z)/m+1 and m divides Q+Z, a narrow arithmetic filter. For the actual founder 164+53=217=31*7 and k=5. This verifies existence for all r>=3, not a proof of full Chan-Pak nor an independent nonexistence proof for 7 or 21.

Archive themes: [first-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) distinguishes a genuine exit and final segment; [partial paths and disjoint path pairs](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e) supply the exact convolution; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) motivates removing the forbidden singleton tail, not the empty prefix.
