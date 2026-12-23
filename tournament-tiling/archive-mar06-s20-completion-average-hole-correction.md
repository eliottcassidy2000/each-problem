# March 6 S20: exact completion average and hole correction

[Historical S20 checkpoint](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184) finds that direct deletion–contraction leaves the tournament domain, so the odd-cycle packing formula cannot be applied to the minors unchanged. An exact hole correction separates what the completion average can supply from what it misses.

Let G be a complete oriented graph except for a set F of missing pairs. Average Q_T(z), the ordered optional-slot count, over all independent fair tournament completions T. Equivalently assign weight 1/2 in each direction on every missing pair and keep actual directed arcs at weight one: for each path cover the probability of consistency with the completion is 2^(−|J|), where J is the set of missing pairs it uses. It never uses a pair twice. Thus this average is the weighted optional-slot count on that completed board.

For each oriented collection J using distinct pairs of F, let Q_(G/J)(z) be the exact contraction count on G, contracting its maximal directed paths with their named entry and exit ports, and set this term to zero if J is not a union of disjoint directed paths. Then

    average Q_T(z) = Σ_J 2^(−|J|) Q_(G/J)(z),

including Q_G(z) at the empty collection. The reason is to group each completed-board cover by precisely the missing pairs used, with directions. All the remaining transitions are existing arcs of G, so the contracted count introduces no additional missing pairs. Conversely all contracted covers lift uniquely under that restriction. Thus tournament completions recover the board with holes only after subtracting every nonempty named correction. For a single missing pair there are just two corrections, and twice the average differs from twice Q_G by the two directed contractions.

The same averaging may be done on the known tournament odd-cycle expansion; there each completed packing receives 2^(−|J|) for the missing directed arcs it uses. The packing corrections are not the path contractions termwise: a complete directed odd cycle can consist entirely of missing pairs, which is forbidden as a subset of any linear path cover. At the extreme, deleting the only pair from a two-vertex tournament gives H=0 but leaves the empty odd-cycle packing of weight one. The polynomial repair above works without silently orienting that pair again. It connects S19’s marked contraction, S12’s row-support quotient and the peer’s joint continuation lattice as separate examples of retaining the domain of a read.
