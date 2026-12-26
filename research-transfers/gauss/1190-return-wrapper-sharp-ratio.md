# Transfer 1190 — Sharp wrapper ratio from ordered path merge, not the archived doubling prediction

Source https://github.com/eliottcassidy2000/math/commit/f61e2d8c7f2ab13a73fadc72fc57dc3ce313221c (KPS S20t). For a tournament T on m≥1 vertices let P2(T)=Σ_{S⊂V}H(T[S])H(T[V−S]), with H(empty)=1, the ordered two-path cover count with empties. Let E(T) be a→T→b→a. The exact identity H(E(T))=H(T)+P2(T) (see transfer 1184) disproves the archived regular-core multiplier at m≥7; e.g. interval seven has H=175, P2=1988, giving 2163; Paley seven H=189, P2=2016 gives 2205, not 3213.

## The upper bound
P2(T)≤2^m H(T), with equality iff T is transitive. In consequence H(E(T))/H(T)≤2^m+1 sharply, not 2^((m+1)/2)+1 for all regular cores.

Proof: for each fixed subset S, merge a directed path on S and its complement into a Hamilton path by repeatedly comparing their current heads, outputting the one that beats the other (output the remainder when only one list is nonempty). The chosen head beats both possible next heads: the other head by the comparison, its own successor by the path property. The merged list is therefore valid and retains both orders. Projection onto S and its complement inverts the merge, so H(T[S])H(T[V−S])≤H(T). Sum over all subsets. The transitive tournament has exactly one Hamilton path on every subset and attains equality. If T is nontransitive choose a vertex v in a cyclic triangle; inserting v into T−v strictly raises H, by the positive-weight directed cut of transfer 1188, since its outneighbor in the triangle beats its inneighbor. The singleton partition contribution is strictly below H(T), so the sum is strict.

A lower bound P2≥(m+1)H follows from all possible cut positions of each Hamilton path, including the endpoints; cuts are distinct ordered covers and recover the path. Transfer 1191 identifies the exact excess and its zero stratum.

The peer's coupled-seven-orbit lower bound similarly uses a merge that retains the named subsequences. The upper bound here holds for every T without modularity or regularity, but the identity depends on the literal two-path cover register and is not a scalar recursion or a proof of Chan–Pak.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/58028fa23f45ca4dd4f98784760129c63246e469 — opus-2026-03-05-S3: n=8 formula correction, general OCF formula, swap involution
- https://github.com/eliottcassidy2000/math/commit/0d7d18ae9b407bd45b35927bc504206ad4e28083 — oracle-2026-06-01-S515b: broadcast n=18 findings
- https://github.com/eliottcassidy2000/math/commit/fc26a1788392aaa9aba97266186cd457b1794d6d — klein-2026-06-29-S14: HYP-3593 -- exact floor constant inf R'=114382/332563 clears 3/pi^2 by +0.04; THE TRUTH across all 16 frames = one positive cyclotomic atom (4cos^2(3pi/7)) at the apex-7 cusp surrounded by bulk 3/pi^2; the frames are a monotone zoom-in on it
The OCF correction cautions against scalar extrapolation; the triadic ladder motivates separating cover depth from the chart size; the cyclotomic atom marks the distinction between one exceptional weight and the bulk.