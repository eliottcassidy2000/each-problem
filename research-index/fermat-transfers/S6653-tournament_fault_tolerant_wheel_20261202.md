# S6653: Prime wheel with arbitrary distance

Source record 1951, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_fault_tolerant_wheel_20261202/README.md

## Exact extension

Let q be prime, and choose any t distinct shifts modulo q, 2≤t≤q, in the archived marked triangle query model. Each physical edge appears exactly t times, so flipping one unanchored direction gives block distance ≤t. Suppose a nonconstant difference word had fewer than t bad query blocks. At least one shift is clean; contract its disjoint triples to the q×q torus. For every other shift the relative step is nonzero, hence a unit. Relabel both coordinates by its inverse. The archived corner lemma then gives at least three bad blocks in that shift unless the contracted word is constant; this would make the original word constant, impossible with the anchor. Thus ≥3(t−1)≥t, contradiction. Minimum distance t exactly; can correct floor((t−1)/2) arbitrary block errors or t−1 known erasures. Every physical bank of distance ≥t requires each edge, including the anchor by global complement, in ≥t blocks, hence ≥tq² queries. This proves exact optimality for all t≤q at prime q (and for composite q whenever all distinct shift differences are units). No general composite-distance claim.

Status: proved in the stated model. Source read at pinned snapshot.
