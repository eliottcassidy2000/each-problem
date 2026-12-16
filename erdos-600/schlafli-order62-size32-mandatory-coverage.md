# Erdős #600: size-32 Schläfli page-local exclusion

**Target.** Improve the 648-edge order-62 benchmark while requiring every edge to lie in one or two triangles.

**Finite restriction proved.** In the order-62 page-local lifts of the 27-line Schläfli host, a competitor must have largest fiber at most 31. The last two size-32 relaxed records survive the upper budgets at 649; both fail mandatory coverage of actual board edges in their equality supports. This does not settle cross-page lifts, other base graphs, or the asymptotic question.

**Next test.** Apply the joint intersection screen to size 31 and retain both the upper edge-reuse and lower edge-coverage budget on every low-hole row and column. Separately test cross-page exchanges, where an edge can have a triangle outside its own page.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/a002004e161acf040918b01521e92b00f5f93efb/research/erdos600-order62-size32-mandatory-coverage.md) · [Observation/gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md)

## Update: first the size-31 page, then the size-30 exterior

[The reference-shape and nine-matching proof](https://github.com/eliottcassidy2000/math/blob/ef1b627513fbd9228a67a4105f2ef86400e165f2/research/erdos600-order62-size31-closed-reference-shape-and-matching-cap.md) and the independent complement-budget proof now close largest size 31 at 648. [The size-30 exterior theorem](https://github.com/eliottcassidy2000/math/blob/12417818fd01ea503135ca846c67e99933af2057/research/erdos600-order62-size30-all-exterior-cases-excluded.md) forces any improving largest-size-30 competitor onto a single triangle. Next target: the isolated size-30 pages. These restrictions still concern the fixed page-local host only.


### Largest-fiber 30 closed

All size-30 records in the fixed order-62 page-local host are now bounded by 648. The isolated boards 14×18, 15×17 and 16×16 close by testing the absence of local hole reserves, then charging the forced holes outside every pair of rectangles. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/b22348a81224148955dcaf12e535776fbb1dbbd2/research/erdos600-order62-size30-all-pages-closed.md). This leaves smaller largest fibers; it is not the unrestricted Erdős problem.
