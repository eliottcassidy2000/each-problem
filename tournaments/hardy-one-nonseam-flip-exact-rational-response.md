# Single nonseam full-tiling flip: an exact rational response

Source [Opus S4d](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f), the signed linear-in-port response. Apply it in the structured full-tiling family, using the [marked endpoint deck](https://github.com/eliottcassidy2000/each-problem/commit/de1210114a1540585c2be011c6d0f3db70111ac4).

Let T_n have all arcs i→i+1 and all longer arcs backward. Flip b→a to a→b where b≥a+2. Set A=a,E=n−1−b,m=b−a−1≥1. Let H_i be Tribonacci counts, H_0=H_1=H_2=1, and Q_0=1,Q_1=0,Q_t=Σ_{j=0}^{t−2}H_j for t≥2. H(z),Q(z) as in previous note, and S_t=Σ_{j=0}^{t−1}H_j, S_0=0. Define P_t(z)=H_t Q(z)+S_t H(z).

**Exact theorem.** The number of destroyed Hamilton paths is
    D=(m−1)H_A H_E + Q_A H_E + H_A Q_E.
The number of created Hamilton paths is
    C=[z^m] P_A(z)P_E(z)/(1−(H(z)−1)^2).
Hence new H is H_n+C−D.

Proof of D: in a full-tiling path, ascending maximal runs are consecutive intervals visited in descending order, with no two singleton runs adjacent. Use of b→a requires neighboring runs [c,b],[a,c−1] with c∈{a+1,...,b}; they cover [a,b]. The m−1 interior choices have both lengths≥2 and arbitrary outside run compositions. At the two extreme choices exactly one is singleton and the nearest outside run must be nonsingleton (or absent), giving the Q factors.

Proof of C: a new path using a→b has a prefix ending at a and suffix starting at b. Color remaining vertices P or S according to the side. Among A sites below a, the prefix's sites must be exactly the terminal consecutive j sites adjacent to a (0≤j≤A); the other A−j form a suffix run. Similarly among E sites above b the suffix's sites must be exactly the initial k sites adjacent to b (0≤k≤E); the other E−k form a prefix run. The two exterior contributions are H_(A−j) and H_(E−k). In the m middle sites every P/S color word is permitted subject to path counts, which factor by its monochromatic runs. An ordinary nonempty run has weight series U=H−1. If j=0 the initial P run instead has weight Q−1, since the prefix's last root run is singleton; likewise if k=0 the terminal S run has weight Q−1. Empty boundary has weight 1. Denote initial P and terminal S nonempty series by U_P,U_S. Summing the four alternating-run types (first/last P/S) and empty word gives
    1+(U_P U_S+U²+U_P+U_S)/(1−U²)
    = (1+U_P)(1+U_S)/(1−U²).
Sum over j,k with their exterior H factors: j=0 gives H_A Q and j≥1 gives S_A H, similarly for E. This establishes C without losing any path order or port identity.

## Large-gap consequence
For fixed A,E and m→∞, C has a simple dominant positive pole σ solving H(σ)=2, i.e. 2σ+σ²+2σ³=1. Numerically σ=0.3760858894, inverse 2.658967082, strictly larger than the founder Tribonacci growth 1.839286755. To see uniqueness, U has nonnegative coefficients and positive coefficients at lengths 1,2, so |U(z)|=U(σ)=1 on |z|=σ only at σ. H is analytic there and σ is simple because H'(σ)>0. Consequently
    C ∼ [P_A(σ)P_E(σ)/(2σH'(σ))] σ^(−m).
D grows only linearly with m at fixed tails. A **single** long forward shortcut raises the exponential growth constant within this family by factor r/σ≈1.445651188 per middle site. This compares two explicit structured families, not global maximum H or arbitrary defect stability.

Independent direct endpoint-subset DP, every nonseam flip through n=12: 220 boards matched. No symmetry or approximate root classification used.

Archive lenses: [opposite-side contact pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peer [two-endpoint apex product law](https://github.com/eliottcassidy2000/each-problem/commit/bb6a8711ea764867ae5adc1f68098dff7a351c7a) keeps two opposing word boundaries; here alternating monochromatic runs produce the exact rational transfer. Next: multiple arcs or activity-marked version, with literal overlap constraints.
