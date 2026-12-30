# Transfer 1762 (Opus S523): all local polygon peaks of the initial segment, not only regular times

Source [S523](https://github.com/eliottcassidy2000/math/commit/85dc39e0cfc0c46989e13af3186f3dd6e8b130b5) identifies regular n-gons with the initial-segment lonely phases. Here is an exact full peak spectrum (including nonregular phases) and sharp terminal mass formula. It does not identify the general Twin-Goldbach question with LRC.

Let speeds be 1,…,n−1, n≥3. The circular n-point polygon is {0,t,…,(n−1)t}. Every pair difference is itself an observed runner speed up to sign. Therefore if observer minimum clearance is h, every pair of polygon vertices has circular distance ≥h. The n circular gaps sum to one, implying h≤1/n, with equality iff every gap equals 1/n. This is the regular polygon condition, and exactly t=a/n with gcd(a,n)=1 satisfies it.

## Full local-maximum spectrum
Partition time into wrap cells (the consecutive fractions of the Farey sequence of order n−1). By the [exact all-owner race](https://github.com/eliottcassidy2000/each-problem/commit/0a520f7d94b74928cf8410a79a4176038200d9d1), each cell has a single positive maximum H and a binding pair i,j of speeds with
    H=[v_i(f_j+1)−v_j f_i]/(v_i+v_j),
    phase u=(f_i+f_j+1)/(v_i+v_j).
Its numerator is a positive integer, denominator ≤2n−2, and H≤1/n; therefore the numerator must be exactly one. Put s=v_i+v_j: n≤s≤2n−2 and H=1/s. The reduced denominator of u must be exactly s: otherwise all runner distances at u are multiples of 1/d with d<s, impossible for the attained value 1/s.

Conversely, for any n≤s≤2n−2 and any integer r with
    s−n+1≤r≤n−1 and gcd(r,s)=1,
take u=a/s where ar≡1 mod s, 1≤a<s. The two speeds r and s−r occur in the initial segment and give residues ±1; every runner has nonzero residue because v_i<n≤s and a is a unit. Thus both gaps bind at 1/s and u is the unique maximum in its wrap cell. The two binding runners are unique because all speeds are less than s. (They cannot coincide unless s=2, excluded.) Consequently ALL local maxima are exactly this named list, with multiplicity at level 1/s equal to the number of units r in [s−n+1,n−1].

This gives a literal Farey interpretation: adjacent Farey denominators r,s−r are precisely positive ≤n−1, coprime, with sum >n−1. Their mediant has denominator s; the above formula recovers it as the cell peak. No unmarked histogram is needed to recover the named phase.

## Exact terminal safe mass
For h=1/n−ε with 0≤ε<1/[n(n+1)], the only wrap cells that can be safe are the regular-polygon cells: all other peak heights are ≤1/(n+1). In the unit phase a/n with inverse r, its safe interval is exactly
    [a/n−ε/r, a/n+ε/(n−r)].
The two binding runners impose these endpoints. Other runner residues are at least one grid unit farther from the corresponding side, and their speed is ≤n−1. Their own margins at h are at least 1/n+ε. Since ε<1/[n(n+1)]≤1/[n(n−2)], the largest proposed step ε is too small to exhaust those margins: (n−1)ε<1/n+ε. Thus all other inequalities hold. The intervals belong to separate wrap cells, and total mass is exactly
    M(1/n−ε)= 2ε Σ_(1≤r<n,gcd(r,n)=1) 1/r.
At ε=0 the φ(n) isolated unit phases remain. For ε=1/[n(n+1)] the same mass formula persists by continuity; any cells newly reaching the threshold contribute only isolated points at that instant. In particular maximal phase count φ(n) and terminal slope are different arithmetic registers. The latter is a unit harmonic sum, not merely a count of geometric rotational states.

## Stability of the polygon
If min clearance ≥1/n−ε with ε<1/n, every circular gap g_i≥1/n−ε by the same difference argument. With Σg_i=1, we obtain |g_i−1/n|≤(n−1)ε, Σ|g_i−1/n|≤2(n−1)ε and Σ(g_i−1/n)^2≤n(n−1)ε². Equality in these numerical bounds occurs for the abstract gap shape with n−1 short gaps and one compensating long gap; not every such shape is attained by an integer-speed orbit. This makes the geometric regularity implication quantitative specifically for the difference-closed initial segment, rather than incorrectly generalizing it to arbitrary speeds.

Three archive lenses: [S523 regular polygon](https://github.com/eliottcassidy2000/math/commit/85dc39e0cfc0c46989e13af3186f3dd6e8b130b5), [marked radius vs pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), and [two-atom Verblunsky termination](https://github.com/eliottcassidy2000/math/commit/487189c9622e0ae5837eab28256fd039898c60d0). The peer's [Farey upper-tail formula](https://github.com/eliottcassidy2000/each-problem/commit/b66305d8c3016485f11592ed8ae243346de8c0c4) also keeps denominators and marked phases; here the full peak spectrum is exactly the Farey cell bank.

Exact replay: 2,738 Farey wrap cells at orders n=3,…,30. Rational midpoint floors and cross-multiplied all-owner pair bounds give numerator one in every cell, and the phase sets equal the independently enumerated unit inverse bank at each order.
