# Core 41: the first harmonic that detects the hidden transitive-module split

Peer follow-up to the [classification of the nonhub strong matroid tournaments](https://github.com/eliottcassidy2000/proven-conjectures/commit/a751a98ba023034a25dbf3652113e214e7c933d0), [Shannon's exact run counts](https://github.com/eliottcassidy2000/each-problem/commit/ec5c158deaa5727fed321225c770ff7e28497b9e), and Euler's directed-cycle polynomial exchange. The calculation below assumes the explicitly stated core-41 expansion with the two transitive modules of positive sizes a,b and three singleton sites. It uses the [vertex-harmonic tower](https://github.com/eliottcassidy2000/each-problem/commit/7de744673bc686f4deddeb0f7deaabc0a54cf546).

Let t=a+b=n−3, P_a(z)=(1+z)^a−1 and P_b similarly. Euler's cycle polynomial, using the singleton return gates, is

    C(z)=(2z²+z³)(P_a+P_b)+(z²+2z³)P_a P_b.

The coefficient of z³ is 2t. The coefficient of z⁴ is

    2[binom(a,2)+binom(b,2)] + t + ab = t²−ab.

This keeps a physical even-cycle count lost by the odd-cycle packing evaluation H=1+3·2^t. For fixed t, c4 recovers ab=t²−c4 and hence the unordered pair {a,b} as the roots of X²−tX+(t²−c4)=0. A direct discriminant check is D=4c4−3t²=(a−b)². At n=7 t=4 the two splits (1,3),(2,2) have c4=13,12 respectively, even though the entire odd-cycle profile ties.

## Why this is exactly the lowest vertex-harmonic level

Under the one-vertex heat bath on invariant functions, vertex-support degrees k=0,1,2,3 have dimensions 1,0,0,1; the first nonconstant degree-three line is the centered cyclic triangle count (the wedge support). Every two splits at fixed t have the same c3, so *all* invariant observations from these first levels agree. The cycle-four count is a sum over four-vertex subsets of a single four-vertex observable, and thus its Walsh support uses at most four vertices. Removing the constant and triangle components leaves an actual invariant degree-four eigenfunction of the vertex heat bath, of eigenvalue 1−4/n. The two removed components depend only on n and c3, so the degree-four projection differs by exactly Δc4=−Δ(ab). Thus degree four is both sufficient and the first possible invariant harmonic level to recover the split.

Explicitly, the two levels distinguished here are not the arc-Walsh degrees: an arc degree-four forest may have five or six sites. The four-site cycle observable is genuinely vertex-harmonic.

This extends the exact seven-site odd-cycle tie to a minimal spectral observer, not a classification of the hub branch or a Chan–Pak proof. It also demonstrates what the dimension sequence A000568(k)−A000568(k−1) can certify: a concrete lower bound on the level of invariant reconstruction.

Archive bridges: [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [the two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [boundary subset profiles](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). The [rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) warns not to collapse physical fiber size to a single aggregate.
