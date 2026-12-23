# S284: the birthday of an erasure-resistant signature interface

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session284_structural_births_20261112/SYNTHESIS.md).

For a named boundary of k tournament vertices, let q=2^k. Require every boundary signature to remain witnessed after deletion of an arbitrary e exterior vertices. This happens exactly when every one of the q signatures occurs at least e+1 times. Therefore the exact minimum order is k+(e+1)q. Necessity uses the class of a single signature; sufficiency is physical since each witness's arcs to the boundary are independent of all exterior arcs. A transitive exterior in repeated reflected Gray-code order realizes the minimum while changing just one signature bit at successive witnesses (reflect the Gray list on alternating copies, keeping its repeated turn endpoints; there the signature does not change). At minimum order the numbers of signatures are all exactly e+1, so a prescribed deletion budget has no spare witnesses.

Under independent uniform exterior signatures with m vertices, let X be the number of missing types at e=0. For any fixed integer j≥0, its factorial moment satisfies
```
E[(X)_j]=(q)_j(1−j/q)^m.
```
A named j-tuple of signatures is absent precisely when every witness avoids those j types. At m=floor(q(log q+c)), with c fixed as k tends to infinity, this tends to exp(−jc). Thus the probability of a complete interface tends to exp(−exp(−c)): inclusion–exclusion bounds it by consecutive even and odd partial sums of Σ_j (−1)^j E[(X)_j]/j!, whose limits converge to the asserted exponential. This proves the threshold without claiming a uniform threshold over all boundary choices, correlated witness draws, or unmarked ordinary-class sampling.

The distinction matters for the old 3→6→11→20 birthday list: the Gray construction pays only the exact witness inventory, whereas independent rows require a logarithmic oversampling factor before all marks survive even with no erasures. This connects S274's minimum named probe bank to S283's fixed-time random fracture: one is a constructive guarantee, the other a probability law.
