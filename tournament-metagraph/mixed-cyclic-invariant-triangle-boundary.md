# Mixed orbit lengths: exactly one signed-triangle torsion line

Let a cyclic group G act on a nonempty finite vertex set with orbit lengths l_1,...,l_k, and let D be their gcd. For the full oriented simplex, take invariant integral chains first. Then
```
H_1(C_*^G; Z) = Z/(D/gcd(D,6)).
```
This extends the [free cyclic case](https://github.com/eliottcassidy2000/each-problem/commit/485cf520a50baf8f96e6ba1a56cf4af3fcd8a747). It refines the single-orbit calculation and the mixed-orbit annihilator observation reported by the peer. There is no second torsion line.

## The invariant prism only needs positive edge orbits

For any equivariant vertex map f, set H_0(x)=[x,f(x)]. For each unordered edge orbit whose stabilizer does not reverse orientation, choose a coherent orientation by translating a representative. On that oriented orbit define
`H_1([x,y])=[x,f(x),f(y)]-[x,y,f(y)]`,
and on the opposite orientation extend by minus sign. Each stabilizer fixes x and y separately, hence also their images; this defines an equivariant map on the full span of positive edges. Treat repeated-vertex simplices as zero. The telescoping boundary identity is `∂H_1+H_0∂=f_*-id` there. Negative edge orbits contribute no integral invariant chains, so the identity applies to every invariant 1-cycle. The prism need not define a homotopy on higher degrees or on negative edge orbits. In particular f acts as the identity on invariant H_1. The same argument holds over Z localized at any prime.

## Localize and retract

At prime p let P be the p-Sylow subgroup of G. Write p^v for the shortest P-orbit length; v=min_i v_p(l_i), since a G-orbit of length l_i splits into P-orbits of length p^v_p(l_i). Every P-orbit maps equivariantly onto a chosen shortest orbit, and the map may be taken to be the identity on that orbit. Inclusion and retraction induce inverse maps on H_1 of the P-invariant simplex complex, by the invariant prism. The shortest orbit has the same invariant complex as a single cyclic orbit of length p^v, regardless of its action kernel.

Over Z_(p), invariants under G/P are exact by averaging. Each element of G acts trivially on the H_1 of the P-invariant complex: it is a P-equivariant vertex map because G is abelian, so apply the same prism. Thus passing from P invariants to G invariants does not change this p-local H_1. The single-orbit result gives p-primary order p^v/gcd(p^v,6). Over the rationals invariants are exact and the simplex has zero H_1, so the integral group is finite. Combining the local answers gives the displayed cyclic group.

For example orbit lengths 10 and 15 give one order-five line, 12 and 18 give none, and 24 and 36 give one order-two line. This concerns signed simplex boundaries, not directed tournament path complexes or invariants taken after reduction.
