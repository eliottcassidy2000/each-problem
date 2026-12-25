# S6648: Four-step no-repair ceiling for square-sum paths

Source record 1946, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/square_sum25_chanpak23_renewal_20261202/README.md

## Exact extension

A path on [n] extended to [n+1] without deleting old edges must append at one of its two ends. For successive inserted vertices n+1,...,n+5, at least three attach to a previously inserted vertex (only two initial ends). Each such edge has sum in [2n+3,2n+9]. For n≥4 this interval has width 6 and contains at most one square (consecutive positive squares there are ≥7 apart). Edges with a fixed sum form a matching, so at most two such edges on five inserted vertices. Contradiction: no five consecutive zero-repair additions from n≥4. For four additions the two repeated attachments must be disjoint pairs with equal sum, hence exactly {n+1,n+4} and {n+2,n+3}; thus 2n+5 must be square and the side choices are ABBA or BAAB. Conversely if the initial endpoints admit the first two attachments, these two last contacts suffice. This is a necessary and sufficient literal port test, independent of existence at each order. In any growth history from n≥4, each successive five-step block costs at least one discarded edge, giving floor((N−n)/5) cumulative lower bound. No assertion about a bounded repair ceiling.

Status: proved in the stated model. Source read at pinned snapshot.
