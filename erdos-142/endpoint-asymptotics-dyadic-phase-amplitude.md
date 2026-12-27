# Endpoint asymptotics of the sharp scalar dyadic phase amplitude

This extends the [dyadic phase-envelope theorem](https://github.com/eliottcassidy2000/each-problem/commit/065de9d8b84f8ef647cf79a078950a58ea74401c). Let U be the least cost of covering length t with dyadic lengths, where a length 2^j costs 2^(αj), 0<α<1. The theorem identifies M_α=max_(1≤t≤2) U(t)/t^α with the largest normalized phase ratio allowed by monotonicity, subadditivity and exact dyadic scaling. Put q=2^α and x=(q−1)^(1/α). Then

    q/(1+x)^α ≤ M_α ≤ (2−x)^α.

In particular as α↓0, M_α−1∼α ln 2, and q−M_α is of order α(2^α−1)^(1/α), not merely o(α). At the other endpoint, as ε=1−α↓0,

    M_α = 1 + 2ε ln 2 + O(ε² ln(1/ε)).

At α=1/2 this gives an explicit upper bound sqrt(2−(sqrt(2)−1)^2), weaker than the earlier certified mesh near 1.33203 but valid in closed form without any mesh. The high-α endpoint concerns the abstract class, not a claimed value of the actual progression-free exponent.

## The one-step envelope closes on itself

First carry duplicate dyadic denominations: two equal coins can be replaced by a double-length coin at smaller cost. A finite set of distinct lengths below one has total length less than one. Any carried cover of 1+y, 0<y≤1, must therefore either use a coin of length at least two, or use the length-one coin and still cover y. Conversely both constructions are allowed, taking an infimum for the remainder. This gives the exact recursion (also valid at y=0)

    U(1+y)=min(q,1+U(y)).

Concavity of s^α gives U(y)≥y^α, so U(1+x)=q and evaluation at 1+x gives the lower bound. In the other direction, dyadic scaling yields U(y)≤M_α y^α at all positive y. For 0≤y≤1,

    U(1+y)/(1+y)^α ≤ min(q,1+M_α y^α)/(1+y)^α.

The second branch of the right side is increasing before its crossing with q, because the derivative has the sign of M_α y^(α−1)−1; the constant-numerator branch is decreasing. The crossing is at y=x/M_α^(1/α), so taking the maximum and raising to the power 1/α gives M_α^(1/α)+x≤2.

For α↓0 the two bounds imply

    q[1−(1−x/2)^α] ≤ q−M_α ≤ q[1−(1+x)^(−α)].

These two quantities are respectively (1/2+o(1)) αx and (1+o(1)) αx. Since x→0 faster than any power of α, the first-order expansion follows.

## Binary entropy reaches the other first-order constant

For ε≤1/32 take a dyadic h=2^(−J) in [8ε,16ε] and t_J=2−h. Put C=Σ_(j=0)^J 2^(−αj), the cost of its literal binary prefix. Any carried cover of t_J whose total length is less than 2 has all these first J+1 digits, and any cover of total length at least 2 costs at least q by concavity. Therefore U(t_J)=min(q,C).

By the mean-value inequality,

    C−t_J ≤ ε ln(2) Σ_(j≥0) j 2^(−3j/4) < 3ε,
    2−q ≤ 2ε ln 2.

Thus C<q and the binary prefix is an optimal cover. Its normalized masses p_j=2^(−j)/t_J are a truncated geometric probability vector. Their ordinary entropy satisfies

    H(p)=ln(t_J)+(ln 2)[2−(J+2)h]/t_J
       = 2 ln 2−O((J+1)h).

The ratio at t_J is Σ p_j^(1−ε)≥1+εH(p) by exp(u)≥1+u. Since (J+1)h=O(ε ln(1/ε)), this proves the lower expansion. The previously proved upper (2−x)^α equals 1+2ε ln 2+O(ε²) by expansion at α=1. No floating-point extrapolation is used.

## Three archive bridges

- [The March binary-decision dossier](https://github.com/eliottcassidy2000/math/commit/5e3e71e238361733c0bf2aebd12a432631801676) isolates ln 2 as one bit. The coefficient here comes from the ordinary entropy of a specified geometric distribution (two bits), not from the dossier's wider conjectural analogies.
- [Exact dyadic bonus tails](https://github.com/eliottcassidy2000/math/commit/77731ccb84d7346ae3254999a385afe31c082d1c) distinguish stabilization of the finite test from the mass still sitting in the omitted tail. Here that error is explicitly O(h log(1/h)).
- [The grid-free LRC moment certificate](https://github.com/eliottcassidy2000/math/commit/434f94b78e3944b990941f7dc076fe0f54878121) uses a named boundary before throwing away a positive tail. Here the dyadic boundary t_J forces a specific set of prefix coins, so the lower witness is known analytically.

The [actual signed-mean problem](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) still requires a progression-specific restriction excluding nonconstant phases. Neither signed mean nor the fixed-length asymptotic has been proved here.
