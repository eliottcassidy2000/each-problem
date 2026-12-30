# Exact two-step energy obstruction for the signed Syracuse Fourier recursion

This is a signed-operator result complementary to [the absolute-transfer countermodel](https://github.com/eliottcassidy2000/each-problem/commit/76134b61ccf21190805e03819725ff4b0c14da9b) and the peer's primitive-unit singular-factor computation. It does not bound actual Syracuse starting rows.

Let E_n be the complex space of functions on U_n=(Z/3^nZ)^× with normalized counting norm. Write P_nf(u)=f(2u), M_nf(u)=e(−u/3^n)f(u), e(t)=exp(2πit), and H_n f=M_n lift(f), where lift reduces u modulo3^(n−1). For a unit twist z and a=z/2, the signed recursion operator is B_n=a(P_n−aI)^−1H_n. This follows immediately from the exact recurrence G_n(2u)=a[e(−u/3^n)G_(n−1)(u)+G_n(u)].

Physical Fourier energy uses *unnormalized* unit counting; hence its transfer is A_n=√3 B_n on the normalized spaces. The following proves that even two consecutive physical transfers cannot be uniformly strictly contractive on arbitrary input vectors.

Put J_n=M_n P_n². We have P_n²H_n=H_nJ_(n−1). The two embeddings H_n and P_nH_n are orthogonal, since their relative phase varies by a nontrivial cube root across the three lifts of each lower unit. Since P_n²−a²I is invertible,

    B_n=(aP_nH_n+a²H_n)(J_(n−1)−a²I)^−1.

It follows by orthogonality that

    A_n* A_n = g_z(J_(n−1)),     g_z(λ)=15/|4λ−z²|².

This is the Poisson kernel at radius 1/4; for unit λ,

    g_z(λ)=1+Σ_(j≥1)4^(−j)(z^(−2j)λ^j+z^(2j)λ^(−j)).

All expansions converge absolutely in operator norm. Here J_s is unitary. For a unit-modulus eigenvalue λ of J_(n−1) choose a normalized eigenvector f and set w=A_nf. The intertwining implies P_n²w=λw. Since the units form one doubling cycle (2 primitive modulo3^n), this eigenspace is the span of two multiplicative characters whose P_n eigenvalues differ by sign. Their ratio is the nontrivial parity character modulo3 (the unique order-two multiplicative character of U_n).

For any positive integer j,

    J_n^j = M[e(−u(4^j−1)/3^(n+1))] P_n^(2j).

The additive phase has conductor 3^(n−v₃(j)) whenever v₃(j)<n, by LTE. In evaluating ⟨w,J_n^j w⟩, each summand after expanding the two-character combination is an additive sum on U_n against either the trivial character or the parity character modulo3, times a constant factor from P_n^(2j). Both vanish whenever that additive conductor is at least 3²: split by unit residues modulo3 and sum the nontrivial additive character along each class. Consequently

    ⟨w,J_n^j w⟩=0   if 3^(n−1) does not divide j.

This is exact and does not require independence of consecutive conductor frequencies. Combining with the Poisson expansion and Cauchy–Schwarz gives

    | ||A_(n+1) w||²/||w||² −1 |
       ≤ 2·4^(−3^(n−1))/(1−4^(−3^(n−1))).

The first transfer has energy ratio ||w||²=g_z(λ). The spectrum of J_(n−1) contains primitive 3^(n−1)th roots arbitrarily close to1 as n increases: P_n²H_n=H_nJ_(n−1), and in either parity orbit of length L=3^(n−2), multiplication by the accumulated phase in J_(n−1)^L is e(−u(4^L−1)/3^n), a nontrivial cube root by LTE. Thus at z=1 choose λ=e(±1/3^(n−1)). The exact two-step lower bound is

    ||A_(n+1)A_n||² ≥ [15/|4λ−1|²]·[1−2·4^(−3^(n−1))/(1−4^(−3^(n−1)))].

It tends to 5/3, proving liminf of the two-step squared operator norms is at least 5/3. In particular a uniform strict two-step contraction cannot follow on the full primitive-unit function spaces from the exact signed recurrence alone. Ironically, the incoming two-mode bank is so flat relative to the next phase operator that its energy multiplier is 1 up to an error superexponentially small in conductor depth, preserving the first-step amplification rather than necessarily damping it.

This does not exclude strict contraction on the actual recursively generated G_n, nor stronger blocks of three or more steps, nor eventual energy decay proved with nontrivial phase coherence. It says the needed information cannot be replaced by a blanket two-step operator norm contraction. The precise cancellation register is that every short moment j with 3^(n−1)∤j vanishes on the two-mode output.
