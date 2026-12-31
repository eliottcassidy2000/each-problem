# The sharp 7/4 contact ratio, including the two-unit remainder bonus

A refinement of [the shifted first-donor estimate](https://github.com/eliottcassidy2000/each-problem/commit/f1e4d8fd0f55212d91aa2ad6ee0c763e49300cc7) in the [persistent-frontier setting](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3916_persistent_inverse_frontier/_proof.md). This is an extremum over first-crossing paths. The maximizing examples need not meet the actual orbit of the threshold.

Fix any integer B=3q+r≥3 with 0≤r<3. Vary the **odd** threshold n≥5 and any actual odd positive inverse path y₀=x≥n, y_(i+1)=(2^kᵢ y_i−1)/3 with k_i≥1, stopped on the first u=y_m<n. Put s=Σ(k_i−1), D=3m−4s. Then for D≤B

    sup x/n = (3/2)^q · {1 if r=0,1; 9/8 if r=2}.

The same supremum holds with the stronger requirement of debt ≤B on **every** contiguous subword. It is not attained. In particular B=36 gives x/n < 531441/4096 = 129.746337890625. For this cap the inequality also holds at even n≥6.

## Proof

Each extra unit of exponent costs at least R_n=(n+1/2)/(n+1) in the shifted correction product, so

    (x+1)/n ≤ ((u+1)/n) (3/2)^m (2R_n)^(−s).

Indeed (y'+1)/(y+1)=(2^k/3)(y+2^(1−k))/(y+1), and factoring the rightmost quotient in k−1 successive ratios gives this bound since y≥n. If m≤q we are done. Write m=q+h, h≥1. The minimal allowed s is s₀=ceil((3h−r)/4). The bound decreases with s. Increasing h by four increases s₀ by three, multiplying the bound by (3/2)^4/(2R_n)^3<1 since R_n≥11/12. Thus only h=1,2,3,4 need checking.

For odd n we have (u+1)/n≤1−1/n<R_n², paying for the first two losses. After extracting the common (3/2)^q, upper bounds for the four h are respectively

    r=0: 3/4, 9/16, 81/176, 243/352
    r=1: 3/4, 9/16, 27/32,  243/352
    r=2: 3/4, 9/8,  27/32,  243/352.

These use (3/2)^h·2^(−s₀)·(12/11)^max(0,s₀−2). At even thresholds and r=0 the unmodified four factors are at most (9/11)^h for h≤3 and (3/2)^4(6/11)^3 for h=4, all strictly below 1.

## Realizable paths

For r=0,1 use q consecutive k=1 steps. For r=2 use **forward** exponent list (1,2,1,…,1) with q final ones. In the latter case all nonempty forward prefixes have nominal multipliers exceeding one: first 3/2, next 9/8, then multiplication by 3/2 each time. Its debt list is 3,−1,3,…,3. The heaviest contiguous subword costs 3q+2 since q≥1. Reversing the list preserves that bound.

Each finite list has arbitrarily large odd starting values u with precisely these forward exponents: choose an odd terminal value and invert the steps in ℤ₂, dividing by the unit 3. The resulting residue of u modulo 2^(1+Σk_i) fixes all the required valuations, since each forward step loses k_i bits. Take n=u+2 and u sufficiently large in this residue. Every nonempty forward prefix lies above n, so the reverse path has its first crossing at u. Its contact ratio approaches the product of the nominal multipliers. If desired choose u prime to 3 by a further congruence; subsequent odd images are automatically 3-units.

Literal first-crossing families were checked for B=3,…,60 with u the least residue obtained from terminal 1 plus 100 times the dyadic modulus. This does not turn the existence of a large admissible local ratio into the existence of a smaller donor for any prescribed contact.
