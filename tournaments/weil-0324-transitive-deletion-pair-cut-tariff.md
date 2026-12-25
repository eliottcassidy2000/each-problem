# S124 transfer 324/5415: exact dyadic pair weights and one-return cut gap

[Source S124 weighted-cut law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_tournament_cut_response_20261031/README.md): for a tournament T, H(T+x_S)-H(T)=2 sum_{u in S,v outside S,u->v} b_uv, b_uv=(W_uv+W_vu)/2 >= H(T-{u,v})>=1. Here W_uv counts ordered two-path covers ending/starting at u,v. All counts are raw directed Hamilton paths, not quotient counts.

**Theorem 1.** If T-{u,v} is transitive, let y_1,...,y_m be its order, A_i=1[y_i->u], B_i=1[y_i->v]. Then with f(d)=2^{max(d-2,0)} for integer d>=1,
 b_uv=1+sum_{1<=j<i<=m} f(i-j) [A_i(1-B_j)+B_i(1-A_j)].
In particular b_uv=1 iff the paired word is (11)^a W (00)^b where W is empty, one mixed letter, or two opposite mixed letters. For m>=1 there are exactly 5m-1 such words; m=0 gives one.

Proof: In W_uv the vertices before u form a chosen subset P of the transitive remainder in increasing order; those after v are its increasing complement. For a prefix P ending at i the pair of orientations contributes A_i(1-B_{i+1})+B_i(1-A_{i+1}), with artificial boundary A_0=B_0=1, A_{m+1}=B_{m+1}=0. The prefix sum telescopes to 2 plus sum of the reversed terms A_{i+1}(1-B_i)+B_{i+1}(1-A_i). For a nonprefix P, its largest i and the smallest j outside P satisfy i>j. There are 2^{i-j-1} choices of intervening vertices. Thus the nonprefix contributions are 2^{i-j-1}[A_i(1-B_j)+B_i(1-A_j)]. The half-sum gives exactly f above: distance one receives both terms, all other distances the nonprefix term only. The zero conditions force each later pair to lie componentwise below the swap of every earlier pair: after a mixed letter only its opposite or zero is possible, and after both mixed letters only zero is possible. Once zero appears it persists. This gives the word classification and count (m+1)+2m+2(m-1).

**Theorem 2.** Let T be strong, with a cut S having exactly one forward crossing arc u->v (u in S,v outside). Suppose T-{u,v} is transitive, with r other outside sites, s other inside sites, m=r+s. The minimum possible b_uv for these fixed sizes is
 1+G(r)+G(s)+1[r s>0] f(m-1),
where G(0)=G(1)=0 and G(t)=2^{t-2} for t>=2 (the f(m-1) term is absent unless r,s>0). Consequently this family has an exponential, not constant, one-crossing gap. For m>=2 the minimum over sizes is at least 1+2^{max(m-3,0)}.

Proof: All remaining outside sites point to all remaining inside sites; hence in the transitive order outside precedes inside. On outside sites A_i=1, and on inside B_i=0. Strong connectivity forces v->first outside site when r>0, since otherwise that first site has indegree zero. Likewise last inside site->u when s>0, since otherwise it has outdegree zero. These give first outside B=0 and last inside A=1. The first outside contributes f(d) to every later outside site; the last inside contributes f(d) from every earlier inside site; when both exist the first-last pair contributes f(m-1). They are distinct terms, so the displayed sum is a lower bound. It is attained by the word
 (10)(11)^{r-1} (00)^{s-1}(10)
with each absent shore's segment omitted (if only one shore exists use its corresponding segment). These words realize strong boards: u->v reaches all outside via its first site, every inside reaches u via its last site, and all outside point to all inside except the unique return. The word formula has exactly the listed terms and no others. For m>=2 the minimum bound follows from the cross term if both shores exist, or G(m) otherwise.

**Corollary.** Every nontrivial extension cut of a strong tournament of order n>=5 has gain at least six, even when its two-site deletion is not assumed transitive. Indeed a gain<=4 implies each crossing b<=2, so each such deletion is transitive by the archived lower bound and oddness. If b=1 on a strong board, its word cannot have a nonempty leading 11 (source) or trailing 00 (sink); thus m<=2, so n<=4. For n>=5 a gain<=4 must therefore consist of exactly one crossing with b=2. Theorem 2 excludes it at m>=3: when one shore is empty G(m)>=2, and when both nonempty at least one G is positive and f(m-1)>=1.

## Exact controls
All labeled boards n=2,...,6 were evaluated using independent start/end path subset DP. The word formula was checked on 2+24+384+7680+184320=192410 marked transitive-deletion pairs. Minimum positive gain among strong boards n=3,4,5,6 was 2,4,6,10; strong-board counts 2,24,544,22320. At n=6 there are zero b=1 or b=2 pairs. In addition, all one-crossing admissible paired words for m=1..12 and all r,s were enumerated against the exact lower bound (28671 checks). No assertion that the n=6 global minimum or the one-crossing formula extends to all cuts and all orders.

Replay algorithm:
1. For each tournament, E[U,i] and P[U,i] count paths ending and starting at i on subset U. Initialize singleton paths to 1, otherwise sum over legal last/first edges and remove i.
2. Compute W_uv=sum_{U containing u, not v} E[U,u]P[V\\U,v]; symmetric b=(W_uv+W_vu)/2. When the deletion path count equals one, sort its sites by decreasing outdegree and evaluate Theorem 1.
3. Test strong connectivity by directed reachability from each vertex and enumerate all nontrivial cuts using the archived weighted-cut identity.
4. For m=1..12, r=0..m, scan 2^m free bits assigning B on the outside and A on the inside; fix the strong endpoint gates, compare minimum word formula with Theorem 2.

This is an exact local gap theorem, not Chan–Pak global completeness.
