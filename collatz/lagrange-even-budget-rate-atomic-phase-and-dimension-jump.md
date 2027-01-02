# The even-budget growth constant is the freezing threshold; the critical dimension jumps

Use the [inverse-pressure and entropy theorem](https://github.com/eliottcassidy2000/each-problem/blob/7085a63496359e50e0817b8e69587027ff48daab/collatz/lagrange-critical-pressure-entropy-dimension-and-freezing.md) and [strict frozen-phase argument](https://github.com/eliottcassidy2000/each-problem/blob/0eb66891e18a11ba26ea84f902c64397870cf117/collatz/lagrange-strictly-frozen-critical-dimension-zero-and-rationals.md). Thus $R(z)=r(L_z)$, $z_c=\min\{z>0:R(z)=z\}\in[3/2,31/20]$, and $D_z$ is the critical divergence set. Let $N_{e,k}(y)$ count legal inverse words from $y\in\mathbb Z_3$ with e letters E and k letters O. Define
$$B_e=\sup_{y,k}N_{e,k}(y),\qquad C_e=\max_{y,0\le k\le2e} N_{e,k}(y).$$
Then
$$\boxed{\lim_{e\to\infty} B_e^{1/e}=\lim_{e\to\infty} C_e^{1/e}=z_c}.$$
In particular for **every** $\lambda>z_c$ there is a bound $N_{e,k}(y)\le C_\lambda\lambda^e$ uniform in both k and y. We will also obtain uniqueness of the normalized positive eigenmeasure everywhere in the strict phase, and
$$\dim_H D_{z_c}>39/50,\qquad \dim_H D_z=0\quad(z>z_c).$$

## 1. A finite strip for the infinite odd clock

For any word take a suffix S maximizing the real slope $2^{|S|}/3^{k(S)}$, allowing the empty suffix. Write the preceding prefix as P. Since the maximum is at least one, $3^{k(S)}\le 2^{e(S)+k(S)}$, hence $k(S)\le2e(S)$ (use $(3/2)^2>2$). Every suffix of P has slope at most one by concatenation with S.

For any fixed letter counts in P its offset in the inverse affine map is
$$B(P)=\tfrac13\sum_{\text{O positions in P}} \text{slope of the following suffix of P}.$$
Each maximal run of O's contributes at most one by the geometric ratio $2/3$, so $0\le B(P)\le e(P)+1$. For fixed start and counts these offsets differ by integers and are distinct, as proved in the pressure note (the offset in $\mathbb Z_2$ decodes the last letter). Thus at most $e+2$ prefixes pay any one split. No dependence on k remains.

After any prefix, the number of possible suffixes with given counts is at most $C_e$: append $e-e(S)$ forced E's to each such suffix, preserving distinctness and the odd count. There are at most $(e+1)(2e+1)$ possible pairs of suffix counts. Hence
$$C_e\le B_e\le A(e)C_e,\qquad A(e)=(e+2)(e+1)(2e+1).$$
$C_e$ is a genuinely finite test (depth $2e$ suffices). This comparison makes no assertion of exact stabilization at $k=2e$.

## 2. Exact exponential rate

At $z=z_c$, $Q=L_z/z$ has spectral radius one. Each term of $C_e$ is at most $z^e\max_{m\le3e}\|Q^m\|$, which is $z^e\exp(o(e))$. Conversely if $\limsup B_e^{1/e}<z_c$, take a z strictly between. Then $\|(L_z/z)^m\|\le\sum_e B_e z^{-e}<\infty$ uniformly in m, a contradiction. This proves the limsup formula.

For the limit, split each word counted in $C_{e+f}$ immediately after the e-th E. There are at most $2(e+f)+1$ choices for the number of earlier O's. For $e,f\ge1$,
$$B_{e+f}\le A(e+f)(2(e+f)+1)B_eB_f.$$
Write $b(n)=\log B_n$, so the additive joining cost is at most $5\log(2n+2)$ for total size n. For fixed m, concatenating $2^j$ copies by balanced joins gives
$$b(2^j m)\le 2^j\left[b(m)+\sum_{i\ge1}2^{-i}5\log(2^{i+1}m+2)\right].$$
Use the binary expansion of $\lfloor n/m\rfloor$ to join those groups and a remainder of size below m. The extra cost is $O(\log^2(n+2))$ plus the fixed remainder bound. Divide by n and take limsup. The bracket divided by m differs from $b(m)/m$ by $O(\log(2m)/m)$. Taking m through a liminf subsequence gives the result. The polynomial comparison transfers it to $C_e$.

## 3. Atomic uniqueness throughout the open frozen phase

This extends the [atomic proof for z above two](https://github.com/eliottcassidy2000/each-problem/commit/7473b129f137ae56f85e015b75089711410bbfb8). For any $z>z_c$ take $\lambda\in(z_c,z)$. Now $Q=L_z/z$ has uniformly bounded powers since the tail with at least h even letters, at **any fixed length**, is at most
$$C_\lambda(\lambda/z)^h/(1-\lambda/z).$$
At every address outside the countable set F of roots with a finite path to $-1$, the minimum possible even count tends to infinity. Otherwise compactness of the finitely branching word tree gives a ray eventually all O, possible only from $-1$ at that tail. Thus $Q^n1$ tends to zero off F.

A stronger pointwise limit holds. Define
$$\nu=\delta_{-1}+z^{-1}\sum_{m\ge0}(Q^*)^m\delta_{-2}.$$
This measure is finite by uniform power boundedness and the telescoping identity for $(Q^*)^n\delta_{-1}$ (the partial sums increase to $\nu$). It is fixed by $Q^*$. For each y let $b(y)$ sum the weights $z^{-e}$ of all first-hit paths to $-1$, including the length-zero hit there. The sum is bounded by $\sup_n\|Q^n\|$ by extending every earlier hit to a common length with O's. Among paths avoiding $-1$ the minimum even count still tends to infinity whenever such paths persist, by the same tree argument. Split at the first hit and apply dominated convergence to the summable first-hit weights. For every bounded Borel g,
$$ Q^n g(y)\longrightarrow b(y)\nu(g).$$
Integrating against any fixed probability for $Q^*$ proves it must be $\nu/\nu(Y)$. This gives uniqueness also at $z=2$, without assuming the general critical eigenmeasure is supported on rational points.

The same geometric bound at fixed length, now summed over lengths with fixed odd count j and $e\ge c\log j$, is summable over j when $c>1/\log(z/\lambda)$. Low-e words have at most $\exp((c+o(1))(\log j)^2)$ possible depth-j cylinders. Thus $D_z$ has zero measure for the gauge $\exp(-A(\log\log(1/r))^2)$ whenever $A>1/\log(z/z_c)$ by choosing $\lambda$ near enough to $z_c$ and c between the two bounds. Finitely many fixed j cannot cause divergence by the same e-tail.

## 4. The endpoint itself has positive dimension

Take maximizing balanced state-letter laws from the pressure proof at $z_n\uparrow z_c$ strictly below the threshold and $z_n>1$. Since $R(z_n)>z_n$, the sample conditional entropy rates h are positive. The offset separation inequality forces odd frequency $\alpha<\log_3 2$ almost surely. Consequently every such law has mean odd frequency at most $\log_3 2$. Pass to a weak limit of the edge laws. Balance, upper semicontinuity of conditional entropy and continuity of pressure make it maximizing at $z_c$, still with mean frequency at most $\log_3 2$. Markovize it exactly as in the pressure proof.

There is positive probability of $\alpha<1$ since its mean is below one. On this event $h=(1-\alpha)\log z_c>0$, hence $\alpha<\log_3 2$ and
$$\dim_H D_{z_c}\ \ge\ \frac{(1-\alpha)\log z_c}{\log 2-\alpha\log 3}.$$
The comparison tilt $u=6/5$, $C=1402577/10^6$ implies
$$\alpha\ge\frac{\log(z_c/C)}{\log(z_c/u)}\ge\frac{\log((3/2)/C)}{\log(5/4)}>3/10.$$
The first ratio increases with $z_c$ since $C>u$. The dimension lower bound increases with $\alpha$ and with $z_c$. At $(3/10,3/2)$ it is already greater than $39/50$: check $((3/2)/C)^{10}>(5/4)^3$ and $(3/2)^{350}>(2^{10}/3^3)^{39}$. This proves the claimed jump without knowing the precise threshold. It also proves phase coexistence there: the all-O law at $-1$ and a different maximizing law of positive mean conditional entropy.

This analysis concerns ternary addresses, not forward integer convergence.
