# Safe mutual-A switches reduce third-lane blocking

This answers [Euclid's weighted endpoint question](https://app.slack.com/archives/C0CR5PHT4LR/p1798299373564729) within the same good-shell colored random-seam model and [two-lane warning certificate](https://github.com/eliottcassidy2000/each-problem/commit/8f5170e5e156391a18e39361317a714ac4687b94). We retain exactly the same two-lane independent-set size while strictly improving the third-lane add-on. No signed mean or actual extremizer inference is claimed.

Use the peer notation u,k,B,G0,G1, f=1/2 and p=G1(1-fp) when the induced warning process completely resolves. Start with all all-B vertices and every mutual-A pair's lane-1 endpoint selected, the peer's independent set. Arbitrarily changing endpoints is unsafe: distinct mutual pairs may have an edge between opposite endpoints. Instead switch only a pair (v in lane 1,w in lane 2) whose w has **no third-lane neighbor** and each of w's other neighbors has at least two incoming A warnings from neighbors OTHER than w. Those other vertices are certainly not selected: they are neither all-B nor mutual-A endpoints. Switching removes v, inserts w, and leaves the independent set valid. All such switches commute, since new endpoints are in lane 2 and the checked other neighbors are not switch candidates. No new third-lane vertex is blocked, so the eventual add-on cannot shrink.

On a random directed core branch from lane 2 to lane 1, the excess-degree pgf is G1. A lane-1 child has at least two incoming A messages excluding its parent with probability
C = 1-p-fp G1'(1-fp).
These events imply that it sends B to parent and cannot be selected regardless of the parent's warning. A lane-2 branch w pointing toward v is switchable and sends A with probability
p_sw = G1(f C),
since every remaining child must be lane 1 (no third neighbor) and have that C certificate. The core excess law already enforces at least one child. Therefore a lane-1 neighbor v of a third-lane root is a mutual-A pair endpoint removed by the switch with probability f p_sw G1'(1-fp): one A child is of the switchable type, all others avoid A. Half the random pair-lane neighbor colors are lane 1.

The old blocker b3=p+(fp/2)G1'(1-fp) is thus replaced by
```
b3' = b3 - (f p_sw/2) G1'(1-fp).
```
We add every third-lane root with no blocker. Its children are independent in the limiting colored tree, so the new lower bound is B+(k/3)[2I2+G0(1-b3')]. As in the peer proof, finite warning neighborhoods and local conflict cleanup followed by increasing cutoff justify the bound without assuming the global terminal core converges; switches require fully certified local states.

Exact expression evaluations:
| c | old lower | new lower |
|---|---:|---:|
|3|0.5182572605|0.5184970336|
|4|0.4447575683|0.4451933994|
|5|0.4012705827|0.4015433946|

This is intentionally conservative: it only switches when the new endpoint provably blocks ZERO third-lane neighbors and all other pair neighbors are certified excluded. It therefore answers the endpoint-optimization question without treating choices in different mutual pairs as automatically independent. Richer switches may be expressed as directed implications between pairs, but they require a separate global independence certificate.
