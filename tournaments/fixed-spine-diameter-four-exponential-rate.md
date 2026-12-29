# The strong fixed-spine diameter-four rate and its one-port witness

Answer the exponential-rate part of the [fixed-spine two-step question](https://github.com/eliottcassidy2000/each-problem/commit/a3000b6e8a9e9e95cd20fe5cd85f6cf3aedcbbba). Take the uniform labeled tournament conditioned to contain the named forward Hamilton spine. Let E4 mean strong and diameter at least four, and E3 mean strong and diameter greater than two. Then
```
Pr(E4)^(1/n) -> 3/8,
Pr(E4 | E3)^(1/n) -> 1/2.
```
Conditional on E4, with probability tending to one every ordered pair (u,v) with distance at least four has either exactly one out-neighbor at u or exactly one in-neighbor at v. This is a statement about the rare-event exponent and dominant endpoint type, not an asymptotic prefactor or a claim about probability conditioned on an abstract isomorphism class.

For fixed u,v at distance at least four, v→u; put A=N^+(u), B=N^−(v), and let C be the other n−2 vertices. The sets A,B must be disjoint and every edge on A×B must point B→A. In a strong board a=|A| and b=|B| are each at least one. An exact assignment of these three sets has probability at most
```
2^(5+2 min(a,b)) 4^(−(n−2)) 2^(−ab)
```
in the fixed-spine model: the independent-arc probability is (1/2)4^(−(n−2))2^(−ab); conditioning frees at most five specified spine incidences at the two endpoints and at most 2 min(a,b) prescribed spine edges between A,B. Assignments conflicting with the spine have probability zero.

Write m=n−2, s=min(a,b). Group by the smaller shore and sum assignments (overcounting ties). For fixed s the bound is
```
64 * 4^(−m) * 4^s * binom(m,s) * (1+2^(−s))^(m−s).
```
For s=1 this yields the (3/8)^n upper bound up to a polynomial. For 2<=s<=m/100 one may bound the entropy and 4^s factor by exp([H(1/100)+(log 4)/100]m), where H is binary entropy in natural units. Multiplying by 5/4 gives a base strictly below 3/2. For s>m/100 retain 2^(-ab)≤2^(−m²/10000), making the contribution superexponentially small even after all assignments. Hence the contribution with both shores >=2 has strictly smaller exponential rate, including after the union over all ordered pairs.

For the matching lower bound use u=0,v=n−1 and force v→u, closing the spine and ensuring strong connectivity. Force A={1}; vertex 2 must be in C (the spine has 1→2), and n−2 lies in B (the spine has n−2→v). Fix the other finitely many required arcs incident with these marked sites consistently, including n−2→1. Each w among 3,...,n−3 can independently be in C with u losing to w and v beating w (probability 1/4), or in B with w beating u,v,1 (probability 1/8). No other constrained edge is on the spine. Thus this family alone has probability a fixed positive constant times (3/8)^(n−5). The announced endpoint conclusion follows from the strict upper rate for s≥2. The linked two-step result gives Pr(E3) of exponential rate 3/4, since nonstrong boards have exponentially smaller probability (a failed cut must align with one of the n−1 spine cuts and prescribes all cross arcs, except its one fixed spine edge). Division gives the conditional rate.
