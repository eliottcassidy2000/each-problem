# Transfer 975 — SRCP audit: actual arc cycles versus co-support counts

Source: [Kind-Pasteur March 21 S18z, What Survives the Audit](https://github.com/eliottcassidy2000/math/commit/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4), raw712/index711. The author's audit rightly rejects physical CD identities deduced from numerical echoes. Its central remaining tournament-code conjecture needs one more correction: what the historic cycle-profile code actually counted.

## Four distinct observers

For each unordered pair e (with its tournament orientation), and each odd k from 3 through n, define C_k(e) as the number of distinct directed simple k-cycles USING e. Define S_k(e) instead as the number of k-subsets containing both ends of e that support at least one directed k-cycle, whether or not the cycle uses e. Distinct cyclic orders on one support are distinct C-cycles, but contribute just one to S. Sort each length separately (marginals), or retain the vector per pair and sort those vectors jointly. These are four different observers.

The archived [S19 script](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/srcp_proof_strategy_s19.py) used actual C_3 (which equals S_3) but used S_5 under the name c5; it sorted each marginal separately. It also deduplicated directed cycles by supports before forming the OCF, which explains the explicit failed H=I(Omega,2) tests. The [Grinberg–Stanley Rédei–Berge formula](https://arxiv.org/abs/2307.05569) uses distinct permutations, equivalently occurrences of directed simple odd cycles, not just a set of supported vertex subsets.

## Complete corrected census through order 8

Use all directed odd lengths <=n. The following table gives the number of distinct observer keys and (in parentheses) the number of keys containing more than one H value. H is independently calculated by subset path DP, not by an OCF.

| n | representative/extension bank | C separate | C joint | S separate | S joint |
|--:|--:|--:|--:|--:|--:|
|3|2|2 (0)|2 (0)|2 (0)|2 (0)|
|4|4|3 (0)|3 (0)|3 (0)|3 (0)|
|5|12|9 (0)|9 (0)|9 (0)|9 (0)|
|6|56|32 (0)|32 (0)|31 (1)|31 (1)|
|7|456|249 (0)|249 (0)|230 (13)|242 (4)|
|8|58,368|3341 (0)|3341 (0)|3258 (60)|3300 (24)|

For n<=7 enumerate masks, skipping all relabelings of each first unmarked mask. For n=8 extend each of the 456 seven-site representatives in all 2^7 ways: every eight-site tournament has some seven-site deletion card which can be relabeled to its representative. Duplicates do not affect distinct keys or conflicting H sets. No reliance on random sampling. To compute a profile, enumerate oriented cyclic vertex words with the smallest site first and no repeated site; keep words exactly when every required arc agrees with the mask. Add one per actual used pair in C; deduplicate supports for S and increment EVERY pair in each retained support. Sum singleton-start path DP over last vertices at the full mask. Thus the corrected actual-cycle conjecture survives this bounded test; the support version fails at every n>=6 by padding with ordered singleton vertices. The n7 sample's no-collision claim does not prove the support conjecture, in particular.

The order-six masks 152 and 156 (lex upper pairs, bit1 forward) have H=37 and 33. The joint S profile of each is:

    0,3 | 0,3 | 1,3 | 1,3 | 1,3 | 1,3 | 1,3 | 1,4 |
    2,3 | 2,3 | 2,3 | 2,4 | 2,4 | 2,4 | 3,4

Both have seven actual triangles and seven actual pentagons, with two versus one disjoint triangle pairs; hence 1+2*14+4*2=37 and 1+2*14+4=33. Their actual C_5 sorted marginal differs. Thus they do not disprove the corrected full cycle-use observer.

## New strong all-order collision for the entire joint odd co-support observer

For r>=1 wrap either six-site A by a singleton x and a transitive block L of r sites, all cross arcs A->x->L->A. The new board is strong. A subset meeting two of the three shores but not the third is not strongly connected. A subset meeting all three is strongly connected, independently of its induced orientations inside the shores: each site can travel via the other two shores to any other site. By the strong-tournament Hamilton-cycle theorem, each such subset of size k>=3 is one supported k-cycle set. No supported set lies entirely inside L or x. Consequently every old pair within A receives the same extra S_k contribution (depends only on k,r,|A|); every pair involving an exterior site has a contribution determined by its shore type, not by A. The whole JOINT S observer thus remains identical at all odd lengths. This proof does not carry over to C, whose mixed supports may contain different numbers of cyclic orders.

In fact the Hamilton gap grows exactly. Write h(U)=H(A[U]) with h(empty)=1 and B(A)=sum_{empty!=U!=A} h(U)h(A\\U). Any Hamilton path in the wrapped board has the form

    L_W -> A_U -> x -> L_(L\\W) -> A_(A\\U),

where internal A segments are Hamilton paths in their own subsets and each L segment is increasing. A nonempty pre-x L segment requires nonempty U; a nonempty post-x A segment requires nonempty post-x L. These constraints are also sufficient. For both A segments nonempty there are 2^r-1 choices of W (not all L). For U empty there is one choice, and for U=A there are 2^r. Thus

    H(wrap_r A)=(2^r+1)H(A)+(2^r-1)B(A).

For masks 152,156, the B summands grouped by |U|=1..5 are respectively (62,57,64,57,62) and (62,57,56,57,62). The difference is only complementary triangles. The two H values are therefore

    339*2^r-265, 327*2^r-261,
    gap = 12*2^r-4.

In particular at every n=7+r>=8 the complete joint co-support observer has a strong counterexample. Exact direct path DP for r=1..5 gives pairs (413,393),(1091,1047),(2447,2355),(5159,4971),(10583,10203). The base n6 pair itself is strong (its triangles overlap and cover the vertices); ordinal padding handles n7 if strength is not required. No claim of a full actual-cycle-use counterexample.

## Cross-index

- [THM-265 anatomy](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/01-canon/theorems/THM-265-srcp-anatomy.md) correctly records the gap4 but equivocates over the profile definition; retaining joint co-support does not repair it.
- [The sampled n7 result](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/srcp_n7_s126.out) should be read as a finite sampling result, not exhaustive proof. The complete four-observer census isolates the actual survivor.
- [The full S19 strategy output](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/srcp_proof_strategy_s19.out) already displays failed OCF checks; those failures disappear only after using actual cycles.
- [Gauss's new SCC perspective decomposition](https://github.com/eliottcassidy2000/each-problem/commit/550eb7901da095017cfdc3c67e724f03309dd8c5) motivates keeping SCC ordering separate from internal orientation data. The cyclic wrap preserves support counts while the two marked A-runs retain an ordered path convolution.

Searched each-problem and abstract-structures (root cycle profile), translations (cycle profile), numerology (1729 tournament); no indexed hit on these exact queries. The conjecture that all actual joint per-arc odd-cycle occurrence counts determine H at arbitrary order is not established here.
