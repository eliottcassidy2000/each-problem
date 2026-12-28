# Exact vertex-wise balance for two-singleton cyclic joins

Chronological receipt 335/5415; manifest index 4980. [Source session](https://github.com/eliottcassidy2000/math/commit/4368002d1786959e88b074b06e2866c7bb24660c).

S36 identifies a narrow strong-tournament vertex lemma in which w has a unique out-neighbor o and o has only w as in-neighbor. Here the whole rank probability register for the two named vertices has a direct exact formula, regardless of the other tournament.

Write R=T-{w,o}, with w->o->R->w, R nonempty and arbitrary. Let h=H(R), H(empty)=1, and K=sum_{S subset R}H(S)H(R\S). Every Hamilton path either has w last, then starts o and traverses R (h possibilities), or contains w->o consecutively, since o is the only possible successor to w. Its remaining vertices form a path on S before w and another on R\S after o, all choices legal (K possibilities). Therefore H(T)=K+h. This counts all paths including the two-run paths that cannot be obtained by simply deleting w from a valid path.

For any u in R, subset-complement symmetry of the weight H(S)H(R\S) gives exactly K/2 paths with u after o and w before u. The w-last paths put each u before w. Thus
 P(w before u)=K/[2(K+h)],
 P(o before u)=1-K/[2(K+h)],
 P(w before o)=K/(K+h).
Both first pair probabilities lie in [1/3,2/3], since K>=2h from S=empty or full. If |R|>=2, some proper nonempty subset exists, both factors are positive, and K>2h, so both inequalities are strict. This gives 2|R| named balanced pairs, and exact difference C(u,w)-C(w,u)=h as in the source's narrow lemma. When R is transitive, K=2^|R|, giving the explicit approach to 1/2 and the high pair p(w,o) approaching one. This is an arbitrary strong cyclic-join family, not the unrestricted vertex lemma or a proof of 1/3–2/3 for all strong tournaments.
