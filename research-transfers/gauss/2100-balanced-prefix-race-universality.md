# Transfer 2100 — Any dynamic race tournament occurs on a balanced event stream

Source: https://github.com/eliottcassidy2000/math/commit/5f59fa765a22f305cfff1d83e6c93594c46fab6c (S651). A finite dynamic prime-race majority tournament need not match its final rank. We prove this phenomenon is unrestricted for abstract event clocks, clarifying what a prime-specific bound would need.

## Theorem
For every n-vertex tournament T there is a finite word on n letters with equal final letter counts such that at every pair (i,j), the sign of the sum of prefix-count comparisons sign(N_i(t)−N_j(t)) over all event times t equals T's arc direction. All comparisons include the intermediate increments; ties have weight zero. Furthermore a prescribed final rank can be imposed without changing the dynamic majority by lengthening the dwell stages. This is an abstract balanced stream, NOT an existence theorem about consecutive prime residues.

Proof. For each desired edge i→j use two strict rankings (i,j,R) and (reverse R,i,j), where R is the list of all other names. On the edge both rank i above j; every other pair has opposite ranks in these two rankings. Over the V=n(n−1) rankings, each pair thus has net desired sign 2 (McGarvey paired-ranking construction).

Implement each ranking from an equal-count baseline: raise its names by 2(n−1),2(n−2),...,0, giving strict gaps >=2. Then append L rounds, each reading each name exactly once, in ranked order. All pair comparisons remain fixed at every one of the nL dwell steps because any between-count adjustment is at most one. Then raise every count to the largest count, returning to equality. Ramp and reset each cost n(n−1) events. Their combined possible absolute score error across V ranks is ≤2[n(n−1)]² for any pair. The dwell contributes 2nL with intended sign. Choose L=n(n−1)²+1, yielding strict margin ≥2n. Total length V[nL+2n(n−1)]=O(n^5), clear final equality. For an arbitrary prescribed final rank, choose L larger, then append a bounded rank ramp of n(n−1) events; the dwell margin can dominate it.

Exact replay for all 2,8,64 labelled tournaments at orders 2,3,4 and 64 deterministic distinct samples at order5: constructed the event words by the proof and accumulated actual prefix comparisons (including ramp and reset), checked all end counts and signs. Rows [n,boards,word length,minimum observed pair majority margin]:
[[2,2,20,18],[3,8,306,84],[4,64,2064,298],[5,64,8900,804]]
The full proof gives arbitrary size and not just sampled classes.

Interpretation: a prime race's dynamic-majority structure alone cannot yield a restriction derived from positivity, monotonicity of cumulative counts, or equal asymptotic frequencies. The construction inserts unconstrained sequences; a prime-specific obstruction must use arithmetic adjacency/spacing or analytic correlations. The source's q=11 finite prime-race example remains genuine, whereas this universality theorem is a separate model.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/860b3755752169981c35457b41c255ab13ecb1c8 — klein-2026-07-02-S110: session letter (audit + citation-node fix)
- https://github.com/eliottcassidy2000/math/commit/f022f6161930453f8497834b45a75c4176582992 — mac-mini-2026-06-30-S78: HYP-3794 reflection + backlog + SESSION-LOG + memory (open core is FINITE via MSS)
- https://github.com/eliottcassidy2000/math/commit/cb61cb8f018d4bcc66a6f48ad7232fa3a5f8a3c1 — klein-2026-07-20-S338: THM-1440 -- even TOURNAMENTS are the tournament two-graph theorem (correcting THM-1415's comparand); score-parity law + mod-4 trichotomy; even tournaments /iso = A049313 at n=1 mod 4 (bijection at n=5, predicts 792 at n=9); Babai-Cameron Rmk 7.4 failure set EMPTY at n=1 mod 4; Pf(S(T)) always odd
The repeated-entry LRC audit, finite-core boundary reduction, and even-tournament two-graph parity highlight differing ways a quotient can omit physical constraints. Hardy's marked vs full rail count similarly demonstrates severe freedom in completions; here the race path's final tally forgets every possible pairwise majority orientation.
