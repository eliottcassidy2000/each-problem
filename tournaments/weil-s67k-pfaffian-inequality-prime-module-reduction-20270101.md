# S67k — prime-module reduction for the Hamilton/Pfaffian inequality

Source: [actual S67k receipt](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), including the determinant/Pfaffian discussion and Jacobsthal path-versus-cycle taxonomy. The unrestricted Hamilton lower bound is not proved here.

For a tournament T with skew sign matrix S, let H(T) count directed Hamilton paths and P(T) be the absolute Pfaffian of S at even order, or of S with an appended terminal singleton at odd order. Empty values are 1. P is positive (odd): every summand is ±1 and there are an odd number of perfect matchings.

## Reduction

Use the previously established [odd-block Pfaffian substitution law](https://github.com/eliottcassidy2000/each-problem/commit/f0b4acc46f76269c41b7e9575f2f8668ac6ffd61). For T=Q[B_1,...,B_q] and O={i: |B_i| odd}, it gives
P(T)=P(Q[O]) product_i P(B_i).
For odd total order append a terminal singleton to both sides; the even-order formula then gives precisely this bordered version.

Concatenating one Hamilton path from each B_i in the order specified by a Hamilton path of Q is injective. Hence H(T) >= H(Q) product_i H(B_i).
Also H(Q) >= H(Q[O]): insert each missing vertex into a canonical admissible gap in the current directed path. Such a gap always exists: if the new vertex beats the first, put it first; if it loses to the last, put it last; otherwise a consecutive old arc goes from a vertex beating the new one to one losing to it. Deleting the inserted vertices recovers the original path, so this construction is injective.

Combining gives the positive ratio inequality
H(T)/P(T) >= (H(Q)/H(Q[O])) (H(Q[O])/P(Q[O])) product_i (H(B_i)/P(B_i)).
Consequently a smallest counterexample to H(T)>=P(T) must be prime (no proper nonsingleton module). Indeed contract any such module to one vertex, leaving other vertices singleton; every factor on the right is on a strictly smaller tournament, including the possibly empty odd-block quotient. Conversely proving the inequality on all prime tournaments suffices by induction. In particular any counterexample must be strong: a nonstrong tournament is an ordered join of its SCCs, whose H and P both multiply. The two-site ordered join itself has H=P=1.

There is strictness of the first concatenation bound if some block of size >=2 lies on a directed quotient triangle i->j->k->i. Split one Hamilton path of B_i into two nonempty directed subpaths, interleave paths of B_j,B_k between them, obtaining a directed Hamilton path on these three blocks with B_i not contiguous. Insert any other block paths in a gap between different block labels using the same gap argument for the quotient word i,j,k,i (and subsequently its extensions). A whole new block can be inserted because its relation to all vertices of any old block is uniform; if neither endpoint permits insertion there is a sign change along the word, necessarily between different old block labels. The split persists. This extra path is outside the concatenation image. Thus in a strong quotient every nonsingleton block forces strictness: every vertex of a strong tournament of order >=3 lies on a triangle (otherwise all incoming neighbors beat all outgoing neighbors, preventing a path out of the outgoing shore toward the vertex).

## Checks and scope

A deterministic JS replay of 2,500 generated substitutions (2–4 quotient vertices, block sizes 1–3) compared direct subset Hamilton DP and recursive Pfaffians; all satisfied the exact Pf product and both H bounds. This is supplementary to the all-order proof. The naive parity-weighted permutation sum is not the missing Pfaffian identity: direct census at orders 5 and 6 already finds 520/1024 and 19440/32768 failures respectively. This distinction is consistent with the earlier positional-chord-bank work. No claim that prime cases, or Chan–Pak integer coverage, are settled.

Three archive lenses: [Jacobsthal path versus cycle](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The recent collaborator BIBD triangle-pair deficit distinguishes scalar regularity from marked pair information; here odd-block quotient labels rather than the full quotient determinant are the required register.
