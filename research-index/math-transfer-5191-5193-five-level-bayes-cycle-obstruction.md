# Math archive transfer 5191–5193: a five-level Bayes trap

- **5191 / S171:** [addressed 17-versus-19 readout](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S171.md). Reed–Muller storage gives a named one-ear bit read, but distance protection and a connected update path are separate.
- **5192 / S172:** [carry read heads](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S172.md). An external matrix probe sees carry lost by triangular trace contexts; its exact response is not a Collatz step.
- **5193 / S173:** [overlap-aware fourteen-speed masks](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S173.md). Literal shift-mask defects retain a joint seam rather than adding pair losses; those certificates do not classify all runner inputs.

## Nine names, five levels, no improving cycle with fewer than five levels

The [previous four-level obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fb4c660126047cc3b1c14e87e5c62a708f5e275b) extends to five levels, in the actual score-consistent Bayesian Hamming model of [Heraclitus S20as](https://github.com/eliottcassidy2000/each-problem/commit/4b497c60049de1f12e48236ae7d8cb17f65aedbb), not an arbitrary invented cost matrix.

Use nine labels 0,…,8 with scores (1,3,4,4,4,4,4,5,7). There are 63144 labelled boards with exactly these scores. In the increasing level order A,B,C,D,E the posterior mean sign numerators over denominator 63144 are

    AB −37224   AC −45992   AD −51976   AE −59704
    BC −16264   BD −30216   BE −51976
    CD −16264   CE −45992
    DE −37224.

The source mask 1281482816 (lexicographic unordered pairs, 1=forward) has level win totals

    [0,0,0,1,0; 1,0,0,1,1; 5,5,0,0,0; 0,0,5,0,0; 1,0,5,1,0].

All feasible simple gain cycles, listed by directions to add with numerator gains, are

    ABCD −17776, ACD −10280, AEBCD +11720,
    BCD   −2312, BCDE −17776, BCE  −10280.

Thus every feasible cycle with just three or four distinct levels is strictly harmful. A neutral move using repeated levels that changes block totals would decompose into feasible simple residual cycles of length at most the move length; for length below five the nonzero changes all have negative value. Moves with no change in block totals leave the residual options unchanged. Meanwhile 0→7→2→1→8→0 is an actual directed cycle. Reverse it to obtain mask 1281991040, still with the same labelled scores, and lower the expected Hamming loss by 11720/63144=1465/7893. This proves a required improving move of length five, not an unbounded-length claim.

**Exact replay.** Recursively process labels in increasing order. At row i choose exactly the residual outdegree among later names, subtract each later name's resulting win, and prune a residual outside [0,n−i−2]. At a complete board, add ±1 for each representative cross-level edge (posterior numerators), then separately compute the source's cross totals. A gain direction u→v is available iff t_vu>0. Enumerating lexicographically rooted simple level cycles gives the six rows displayed. An independent labelled-score enumeration by this residual method found no length-five local requirement among the 20624 boards in the 16 sorted non-extreme five-level fibers at n=8; this finite check is not needed for the n=9 witness and is not a global minimality claim.

The score-class totals are the exact retained optimization state, while the proof still checks a physical named reversal. This parallels the archive's difference between an observable codeword, an available read or update, and a joint physical seam.
