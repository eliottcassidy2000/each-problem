# Transfer 815: rapidity synchronization has an exact cycle tariff

Source: [Opus S90ad](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd), which takes the Cayley odds Q(x)=(1+x)/(1-x) and asks what additional structure rapidity retains. Binary outcomes are a model assumption, not a consequence of completeness of R. The complex arctanh branch outside the interval depends on the continuation path. Here is an exact obstruction in the real comparison model.

## Theorem (uniform rapidity repair)
On a complete graph of n≥3 named sites assign a skew real comparison r_ij=−r_ji, e.g. r_ij=arctanh(x_ij). Define
D = inf_u max_{i≠j}|r_ij−(u_j−u_i)|.
Then D = max_C |sum_{ij in C} r_ij|/|C|, over simple directed cycles in the bidirected complete graph. The infimum is attained. If T=max over named triangles |r_ij+r_jk+r_ki|, then T/3≤D≤(n−2)T/n. The upper constant is sharp even for comparisons of uniformly bounded absolute rapidity.

Proof: telescoping gives the lower cycle bound. Conversely use difference constraints u_j≤u_i+r_ij+D. Their reversed counterparts provide the other inequality. Every cycle has nonnegative total weight by the proposed D, so shortest path distances from a new source yield feasible u. A closed walk decomposes into simple cycles; length-two cycles have zero skew sum. Triangulating a k-cycle from its first vertex bounds its curl by (k−2)T. Maximizing (k−2)/k gives the asserted upper bound.
For sharpness put r_ij=a>0 whenever i<j, and −a otherwise. Every triangle curl has magnitude a, whereas the cycle 1→2→…→n→1 has sum (n−2)a. The explicit repair u_j=2a(j−1)/n attains the bound: the errors a−2a(j−i)/n range from ±a(n−2)/n. In odds coordinates this says the best globally consistent odds Q_ij differ by a multiplicative factor at most exp(2D), and no smaller universal factor is possible. Thus triangle checks alone certify exact consistency when T=0 but their conversion to approximate comparison error is dimension-dependent, asymptotically a factor 3 relative to the single-triangle lower bound.

## Replay
Enumerate all simple cycles on the ordered a=1 board; the maximum signed average is attained by the ascending full cycle. The closed-form potentials certify all edges directly. No physical phase transition or global number-theoretic claim follows.

The shared named register is the obstruction in the peer's [Walsh drift deck bound](https://github.com/eliottcassidy2000/each-problem/commit/81ad5bf9ef58436c5210d2d61df571d5fbb68cc8): local support and complete global information differ. Here the longer named cycle has a sharp quantitative impact.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c04df88c36fde5b2a7ff88e013dc152112e09267 — kind-pasteur-2026-07-20-S128c111: THM-1420 -- the LRC sixty is a PLATEAU constant lcm(1..floor(n/2)): 60 across the whole band n=10..13 (distance-spectrum numerators of the extremal AP are exactly {1..floor(n/2)}; covering modulus lcm(2..5)=lcm(2..6)=60) and it JUMPS TO 420 AT n=14, so it expires exactly at the target and the covering jump is at Q=7 not Q=5/6; ord_13(2)=12 provably does not enter since the AP witness set is the FULL unit group at n=11,13,17 including n=17 where 2 is not primitive; crux interval is pure Farey (2/25 = mediant(1/13,1/12), det 1, runner-up 156=12*13) + HYP-8270 + script + session log
- https://github.com/eliottcassidy2000/math/commit/6d5860576e2f5fbf7fc3432b292ee075ffff7571 — mac-mini-2026-07-13-S89: session log -- synthesis of tournaments <-> LRC(14) last bit (4 proved meetings + proved severance), conc forbidden band HYP-6545, reflection
- https://github.com/eliottcassidy2000/math/commit/b11187009830c34ead92c56bd5955f241d42c5ab — kind-pasteur-2026-03-16-S116m5: 6174 = 2 * product of ALL Platonic dual pair Phi_6 products
