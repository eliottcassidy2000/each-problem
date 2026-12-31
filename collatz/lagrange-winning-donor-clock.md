# A uniform depth tariff on the actual endpoint-winning donor

Use the [Plasma unit source, odd-return winner and mark conventions](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/profile_endpoints.tex#L17-L90). Let y be a positive odd integer prime to 3. For the depth n winner z_n(y), let H be the total number of shortcut steps. Then

    H ≤ 4n,     z_n(y) ≤ y (16/3)^n.

The bound is on total clock, **not** on each individual gap. No orbit conjecture enters this part.

## Proof by suffix comparisons

Walk backwards from y along a winning path, writing y₀=y, y_i=(2^g_i y_(i−1)−1)/3 and G_i=Σ_{k≤i}g_k. Put w_i=3^i/2^G_i, w₀=1. Telescoping gives

    w_n y_n = y − (1/3) Σ_{i=1}^n w_i.

Maximizing Q_n amounts to minimizing w_n y_n/y, hence maximizing the sum. Every remaining backwards suffix is therefore optimal given its current vertex. From any unit, a legal unit predecessor with g≤4 exists: take 1,3 for residue 2 mod 3 or 2,4 for residue 1, discarding a candidate with numerator zero mod 9. At most one is discarded since the two multipliers differ by a factor of four modulo 9. All chosen predecessors are positive and odd.

Set a=3/16, B_j=1+a+…+a^j. At each index i<n greedy continuation certifies

    S_(i+1) := Σ_{k=i+1}^n w_k ≥ w_i a B_(n−i−1).

Hence S_i=w_i+S_(i+1) ≤ [B_(n−i)/(a B_(n−i−1))] S_(i+1). Multiplying for i=0,…,n−1 gives S₀ ≤ B_n w_n/a^n, whereas the initial comparison gives S₀≥B_n. Thus w_n≥a^n. The bounds follow from its definition and the telescoping identity. This also gives the same bound on every remaining backwards suffix.

## Consequences for physical mass and the clock

Take as inputs the [first-visit measure theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex#L1383-L1416) and [strict-arrival interval estimate](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L899-L918), with their absolute constants. At target x itself the latter gives d(x) ≫ 1/x using δ=1/4. Thus

    d(z_n(y))/d(y) ≫ (3/16)^n / (y d(y)) ≥ (3/16)^n / y

in the sense of lower bounds up to an absolute factor. This addresses a **named optimizing source**, not just some incoming vertex.

For nonperiodic y, write b=m(y), a_n=1/Q_n(z_n), e the mean normalized mark. Every visitor to z_n subsequently visits y with its original mark multiplied by a_n, and cannot have visited y earlier. Passing to the weak first-visit limits against nonnegative continuous functions gives μ_y ≥ (u ↦ a_n u)_* μ_(z_n). Hence the conditional mass of [b,a_n] is at least d(z_n)/d(y). By the source's [absolute interval estimate](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L535-L551) it is also at most const · (a_n−b)^η₀/d(y). In particular:

* At fixed nonperiodic y, the ratio **must tend to zero** since a_n decreases to b. A uniform positive lower bound independent of depth is impossible.
* The endpoint gap satisfies a_n−b ≫ [(3/16)^n/y]^(1/η₀).

For the [scalar clock inversion](https://github.com/eliottcassidy2000/each-problem/commit/eebc0e8dbd42714573e40df3c1101ce9b93b4fe1), write r=(1−e)/(Q−1) and E_Q=(1−e−D(Q))/r. When r≤b d(z_n)/d(y), the weighted tail reaches r throughout 1≤x<1/a_n. Thus

    0 ≤ 1/b−1−E_Q ≤ 1/b−1/a_n.

Since b≥27/40, a sufficient clock is Q−1 ≥ const · (1−e)y d(y)(16/3)^n. This controls the clock in terms of depth, not which depth guarantees a specified accuracy. The source's implicit constants are not evaluated here. There is no uniform descent claim.
