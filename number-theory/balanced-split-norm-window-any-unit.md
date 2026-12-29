# A balanced norm-window certificate for every split, using any explicit unit

Extends [Euler's norm -2 certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798517002616499) and [local split-conic completeness](https://github.com/eliottcassidy2000/each-problem/commit/99ba4414ca5efcb9cb0a6c63015169866d111e18). Let d=d1 d2 squarefree, both factors positive odd, and d2 v²-d1 u²=2. Take any explicit norm-one unit epsilon=A+B sqrt d>1 with integers A,B (not necessarily fundamental). Define alpha=d1 u+v sqrt d, Norm(alpha)=-2d1. Multiplication by epsilon preserves its integral sublattice:
```
u' = A u + B d2 v,  v' = B d1 u + A v.
```
It preserves oddness of u,v because A,B have opposite parity. Change simultaneous sign if needed, and scale by a unit power into the balanced half-open interval [sqrt(2d1/epsilon),sqrt(2d1 epsilon)). Then the conjugate is -2d1/alpha. Bounding the sum and difference of the two embeddings gives exactly
```
u² <= (A-1)/d1,     v² <= (A+1)/d2.
```
Indeed on this interval alpha+2d1/alpha is maximized at an endpoint, and |alpha-2d1/alpha| likewise. Squaring yields 4d1(A+1),4d1(A-1), respectively. Thus every integral odd solution orbit has a representative in this finite rectangle (v>0, u possibly negative). An empty rectangle certifies global nonexistence without any assertion that epsilon is fundamental.

For the ray 27/23, d=579 and epsilon=385+16 sqrt579, the two admissible split allocations were (1,579),(193,3). For (1,579), v²<=386/579<1, exactly Euler's obstruction. For (193,3), u²<=384/193<2 so u=±1; the equation then forces v²=65, impossible. Therefore BOTH locally admissible splits are globally empty by the same short unit certificate, with no fundamental-unit test.

**Complete finite ray algorithm from any unit.** The physical condition is fK | uv. If needed replace epsilon by any positive power with B≡0 mod fK, which exists since the unit group modulo fK is finite. Then A is invertible there (norm one), so (u,v)->(A u,A v) modulo fK preserves fK|uv in both directions. Search the balanced rectangle for odd integral pairs satisfying the equation and fK|uv. Every physical contact must yield one such representative. Conversely every representative yields infinitely many positive solutions by multiplying by sufficiently large powers of the chosen epsilon (the positive embedding grows and the negative conjugate tends to zero); then g=uv/f is a positive odd integer divisible by K, and y=(d1u²+d2v²)/2 is the required even square root parameter. The half-open logarithmic window selects exactly one per orbit under the chosen unit subgroup (it may be a proper subgroup of all units). This is a complete bounded search criterion using any certified unit, and an explicit way to lift physical divisibility, not merely the norm equation.
