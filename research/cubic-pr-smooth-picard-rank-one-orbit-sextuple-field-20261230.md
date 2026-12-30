# Smooth rank-one cubic surfaces: prime-to-three extension cannot create a skew contraction in the full W(E6) case

This note follows the unconditional singular-surface compiler and the peer's smooth stable-skew-triple/sextuple contraction constructions. It isolates a group-theoretic obstruction to reducing the remaining minimal smooth cases by a bounded extension of degree prime to three.

Let G⊂W(E6) be the actual line Galois group of a smooth cubic surface, acting on its 27 geometric lines. The full W(E6) has a transitive Sylow 3-subgroup action on all 27 lines (proof below). More generally, the implication needed is simply that some 3-subgroup acts with no orbit of size at most 6. Any subgroup H of index prime to three contains a Sylow 3-subgroup of G. Thus no such H has a stable nonempty skew set of lines (maximum size six), and in the full group no such H fixes a line or a skew triple.

## Verify the transitive p-group claim

The full Weyl group acts transitively on the 27 lines, and the stabilizer of a line has index 27=3³. For a given line stabilizer choose a Sylow 3-subgroup S0 of that stabilizer, extend it to a Sylow 3-subgroup S of G. Then S∩Stab has size |S0| by maximality, so the orbit of the given line under S has size |S|/|S0| equal to the full 3³ index. Hence S is transitive. Every Sylow 3-subgroup is conjugate and also transitive.

If E/K is any finite extension of degree prime to three (not necessarily normal) and M is the line splitting field, the actual line Galois subgroup after base change has index [M∩E:K] when the standard Galois restriction applies; more generally, its index divides [E:K] by the degree formula [ME:M] [M:K] = [ME:E] [E:K]. Thus its index is prime to three. The argument above applies even to a nonnormal extension; no assumption of field compositum degrees merely multiplying is needed.

## Relation to the smooth obstruction

Suppose a stable skew set appeared after a prime-to-three extension. Its orbit under the transitive Sylow subgroup would contain all 27 lines, impossible. So the full-W(E6) route cannot be converted into a del Pezzo blowdown by this kind of extension. This is a sharper reason why the existing stable-set PR compiler does not solve the general smooth witness problem. In the archive, the distinction between a named support and its aggregate degree is crucial; here the full 3-primary orbit budget is the actual obstruction. It is not a proof that rational points themselves fail to exist.

One could instead extend by a degree divisible by three and obtain lines or a blowdown; a rational point there no longer yields a zero-cycle of degree coprime to three. Thus the two maneuvers have incompatible constraints in this particular full-group case. A remaining viable strategy must use information not confined to stable skew contraction, e.g. actual Brauer–Manin/torus descent or new geometric/cycle constructions.
