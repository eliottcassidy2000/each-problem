# Exact score and four-cycle residual in the first new open-path length

Transfer [S41](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-095-from-kind-pasteur-2026-03-08-kind-pasteur-s41-thm-100-arc.md). Let A be adjacency, d=A1 the outdegree vector, D=sum d=n(n-1)/2, V=sum d_i^2, w=A d, p_k the number of distinct-vertex k-step directed paths, c_k simple cycles. Then
p2=(n-1)D-V,
p3=(n-1)p2-(D^2-V)/2-3c3,
p4=||w||^2-(n-2)(D^2-V)/2+((n-1)^2-D)p2-3(n-2)c3-4c4.

Proof. The 3-walk count is sum_{u->v}(n-1-d_u)d_v=(n-1)p2-(D^2-V)/2; the only repeats are triangle returns. As c3=binom(n,3)-(V-D)/2, the formula directly implies the archived arc-flip law delta p3=(n-3)delta p2. For 4 walks, 1^T A^4 1=(A^T indeg) dot (A d). Using A^T=J-I-A gives A^T indeg=((n-1)^2-D)1-(n-2)d+w; sum w=p2 and d dot w=(D^2-V)/2. The only repeated-vertex events are v0=v3, v1=v4, v0=v4. First two total 3(n-1)c3 (out- plus indegree sum over each triangle); their intersection is 3c3; last event is disjoint, exactly 4c4. Subtract 3(n-2)c3+4c4.

Consequently on a fixed named-score fiber the first new count is controlled by ||A d||^2-4c4, not c4 alone. Already at n=5, take lexicographic arc masks 40 and 68 (bit 1 means i->j for i<j). Both have named scores (1,2,2,2,3), p3=21 and c4=3. Their w vectors are respectively (3,3,3,3,6) and (2,4,3,4,5), giving p4=15 and 13. For n<=4 p4=0, so this is the first possible order. The regular subclass has w constant, explaining why regular five-site path counts can be read from c4; nonregular fibers need the named two-step register. Exact replay 4096 boards (all n=3..5 and 1500 sampled each n=6,7). This is about distinct-vertex paths, not GLMY allowable path spaces with repeated vertices or the unrestricted beta2 conjecture.
