# S176 — full one-head blindness survives arbitrary strong quotients; two local heads recover every bit

Source: [S176 insertion circuit and labelled collision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md). The source proves exponential labelled blindness for an ordinal sum of cyclic triangles and supplies the two-step separating pair on one triangle. Here extend the blind carrier to **arbitrary quotient tournaments, including highly connected ones**, and show a uniform exact two-head decoder.

Fix any tournament D on M labelled positions. Replace position i by a directed triangle on its three fixed labels; choose either cyclic orientation according to bit b_i. All intermodule arcs follow D. Denote the result T_b. Every T_b is isomorphic (these are pinned graph states, not distinct unlabelled classes). If D is strong with at least three positions then T_b is strong. Changing b_i reverses exactly three arcs, hence labelled arc distance is 3 times Hamming distance.

The source's exact one-head response formula is

    H(T_b+x) = H(T_b)+2 sum_(u→v) w_uv a_u(1-a_v),

where a_u records x→u and symmetric w_uv=(K(u,v)+K(v,u))/2 counts ordered two-path-cover endpoint pairs, halved. Equality of response functions is equivalent to equality of H, all w, and all labelled weighted outgoing degrees.

**Theorem 1 (arbitrary quotient blindness).** The entire one-vertex insertion response of T_b is independent of b, including an insertion having arbitrary nonuniform contacts to ALL modules.

Proof: H is independent by isomorphism. For any pair of vertices in different triangle blocks, if those blocks flip, choose local relabellings giving isomorphisms and fixing each marked endpoint (a directed 3-cycle acts transitively on its vertices). Relabel other changed blocks arbitrarily. Thus K(u,v), and hence w_uv, are independent of b. If a pair lies in one block that flips, the transposition of these two endpoint labels is an isomorphism from its old cycle to its reversed cycle, fixing the third. Since w is symmetric in the endpoints, w again stays invariant. In any fixed state all within-triangle capacities are equal by its cyclic rotation automorphism, and all cross-block edges have fixed directions. Every vertex has one outgoing internal arrow. Therefore its weighted outgoing degree is independent of the bit as well. Apply the exact response formula. No new-vertex contacts are assumed uniform for this statement.

**Theorem 2 (two local heads suffice).** At any marked triangle use the source's first attachment outbits (0,0,1) and second attachment (0,1,0,0) with respect to the original local labels and first head. For all external modules, orient both new vertices uniformly according to the marked module's quotient position. The resulting five-vertex local modules have outgoing masks

    Q0=(26,12,17,20,2), Q1=(28,9,18,20,2).

Independent endpoint DP and finite differences of their full path-slot polynomial give the difference q_Q0(k)-q_Q1(k) of their ordered nonempty path covers at k=0,...,5:

    (0,2,0,0,0,0).

Thus their full-profile difference is exactly 2u. Under arbitrary quotient substitution, the entire Hamilton count is a sum over run words, each weighted by a product of ordered nonempty path-cover counts. All terms except those in which the marked module occurs once cancel between Q0 and Q1. Every surviving term is positive because its factor at the marked module is +2. At least one survives: take a Hamilton path of the quotient, visiting each module once, and any Hamilton path in every other module. Consequently the two-head response strictly distinguishes the bit for every quotient, and depends on no other bit. The gap is at least 2*3^(M-1), but can be bigger when other modules revisit. No claim of independence of the absolute count from the quotient.

One global head cannot read **any** bit by Theorem 1. Two local heads are therefore optimal under the allowed number-of-added-vertices observation interface. Substitution with a single head at each of multiple distinct blocks is a separate interface (not asserted to follow from the global one-head theorem).

For an odd carousel quotient on M positions, vertex connectivity of T_b is exactly 3(M-1)/2: deleting fewer vertices cannot empty (M-1)/2 complete modules, so consecutive surviving positions have gap <=(M-1)/2 and form a directed cycle; conversely delete that many consecutive complete modules and the preceding module loses all outgoing arcs to the remaining ones. Thus arbitrarily high connectivity does not make single-head tomography injective. For an error-correcting binary subcode of distance delta, physical labelled arc distance is 3delta, with the usual 2e+s<3delta pair-error/erasure uniqueness guarantee. These are static information properties, not autonomous dynamics or protection against vertex erasures.

Exact finite replay: on quotient C3, all 8 pinned triangle words have H=3159. The complete quadratic response was checked by 46 probes (empty, nine singletons, 36 pairs) for each of 8 words, 368 checks. Two local heads at each of the three positions on each word give 73053 for bit0 versus 72855 for bit1 (gap198) independently of the other bits. The one-head response identity ensures the 46-probe bank characterizes all 512 contacts. Literal Hamilton endpoint DP uses the standard subset recurrence; the q difference follows by subset convolution and finite differences.

The distinction from the S172 prime-quotient memory is deliberate: S172 used nonisomorphic five-site seeds and one addressed read. Here the stronger *complete one-head blindness* is purchased with labelled, isomorphic triangle codes. This is a realization of context depth, not an unrestricted tournament or Collatz encoding.
