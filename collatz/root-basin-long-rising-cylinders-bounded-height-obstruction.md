# Root-basin rising cylinders obstruct bounded corrections to physical height

The [finite residue poset obstruction](https://github.com/eliottcassidy2000/each-problem/commit/950f8adc7d940704b139bcbc184a60270b287843) says fixed congruence labels cannot alone provide descent; the [Fermat congruence quotient](https://github.com/eliottcassidy2000/each-problem/commit/28cb57aa0e008a5fc320c9e3783dfd992d2e94b5) has exact orientation clocks. A stronger obstruction holds even when the rank may read true integer height, restricted entirely to proven convergent integers.

Let T be shortcut Collatz. For every j≥1 and any positive odd multiple b of 3^(j−1), put
    x=2^j(2^b+1)/3^j−1.
This is a positive odd integer. By v3(2^b+1)=1+v3(b)≥j, the quotient is integral (the identity follows by factoring odd powers and the elementary cubic lifting calculation). Direct iteration gives
    T^i(x)=2^(j−i) 3^i (2^b+1)/3^j−1, 0≤i≤j.
For i<j the coefficient times 2^(j−i) is even, so the claimed odd branch applies. At i=j the value is exactly 2^b, and repeated halving sends it to 1. Thus all starts and every intermediate site lie in the actual root basin, and the prefix of length j is strictly increasing. Taking b arbitrarily large gives arbitrarily high such starts. In particular the net height ratio y/x=(3/2)^j (1+1/(2^b))/(1−1/[2^j(2^b+1)/3^j]) up to the equivalent exact inverse formula; the simple identity y+1=(3/2)^j(x+1) suffices.

For any fixed c>0 and B<∞, there cannot exist a real-valued weakly decreasing rank P along all sufficiently high shortcut steps in the known root basin with |P(n)−c log(n+1)|≤B on that basin. Pick j>2B/(c log(3/2)), and then b large enough that the whole rising segment is above the exceptional cutoff. The net rank gain is at least cj log(3/2)−2B>0, contradiction. This includes a fixed residue correction to log height, and even arbitrary bounded nonperiodic corrections. More generally any finite-memory rank of this bounded-correction form fails if it must be monotone on every physical step.

This does not obstruct variable-time descent, an unbounded stopping-time rank, or a state coordinate growing with the length of an adverse prefix. Unlike an abstract parity cylinder, each witness has a certified terminal root history. The obstruction comes from exact divisibility in the same exponent-clock principle as the Fermat lift, while the toy divisor lattice uses no integer magnitude. A viable hierarchy must charge precisely these unbounded rising prefixes rather than posit that every step contracts actual height.
