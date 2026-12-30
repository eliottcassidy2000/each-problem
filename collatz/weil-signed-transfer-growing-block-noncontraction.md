# The signed ternary transfer has growing-block noncontraction for engineered high-depth inputs

AI-assisted extension of the actual signed resolvent in [Shannon's two-phase fence](https://github.com/eliottcassidy2000/each-problem/commit/0d8ed3169b40d7736238d16fc3e9dba7236dbfba) and [Euclid's reciprocal interval](https://github.com/eliottcassidy2000/each-problem/commit/44f34cea73059fc75eed6674740664e0d3b1ca25). The peer's one-predecessor sharpness packet isolates two nontrivial phases. We keep all subsequent ternary sheets to produce a growing-window barrier. Neither this construction nor the formal L1164 countermodel identifies the real initial Syracuse vector.

Use physical (unnormalized) l² norms, U_s=(Z/3^s)^*, P_s f(u)=f(2u), H_s f(u)=e(−u/3^s) f(u mod3^{s−1}), and B_s=(1/2)(P_s−I/2)^(-1)H_s (twist z=1). For any fixed 0<ε<1 and r≤(1−ε)log_3 n, there is a unit input f_n to the depth n system such that
    ||B_(n+r)...B_(n+1) f_n||_2 ≥ 1−o(1)
uniformly as n→∞. In particular no uniform contraction below one for every fixed block length can hold across arbitrary large starting depths. Even restricting the starting input to one preceding resolvent image does not give a uniform exponential-in-block-length contraction, as shown below.

## Same small physical packet, all new sheets
Put M=3^n, L=floor(n/2), and A={2^j:0≤j≤L}, a set of units below M/2 for n large. For each s≥0 define an isometric injection J_s from l²(Z/3^s) into l²(U_(n+s)) by
    (J_s ψ)(2^j+t M)=ψ(t)/sqrt(L+1), j=0,...,L, t mod3^s;
    zero elsewhere.
At s=0 the domain has one element. Injectivity of the labels and preservation of the unnormalized norm are immediate.

The target model on all residues (including zero) is Q_s ψ(t)=ψ(2t), K_s ψ(t)=e(−t/3^s)ψ(t mod3^{s−1}) and D_s=(1/2)(Q_s−I/2)^(-1)K_s. Q_s is a permutation, K_s has norm sqrt(3), and D_s has norm ≤sqrt(3). Define ψ_0(0)=1 and ψ_s=D_s ψ_(s−1). At t=0 the permutation fixes zero and the exponential is one. Hence ψ_s(0)=ψ_(s−1)(0)=1, exactly. Consequently ||ψ_s||_2≥1 at all depths. The zero of this model is a sheet coordinate of a packet around **nonzero units**, not a zero frequency in U_(n+s).

The doubling operator P_(n+s) intertwines J_s and Q_s except at the two endpoint sites of the finite chain in j. In fact
    ||P_(n+s)J_s−J_s Q_s|| ≤ sqrt(2/(L+1)).
For j<L there is no carry into the sheet: 2(2^j+tM)=2^(j+1)+2t M. The one lost endpoint and one new preimage endpoint each have norm ||ψ||/sqrt(L+1). Any wrap at the new preimage does not change its norm. Similarly
    ||H_(n+s)J_(s−1)−J_s K_s|| ≤ sqrt(3)·2π 2^L/M
because precisely the factor e(−2^j/(M3^s)) is omitted; reduction of t on the previous sheet is exact.

Resolvent identity: for any intertwiner J and unitaries P,Q,
    (P−aI)^(-1)J − J(Q−aI)^(-1)
       = (P−aI)^(-1)(JQ−PJ)(Q−aI)^(-1).
Both inverse norms are ≤2 at a=1/2. Therefore
    ||B_(n+s) J_(s−1)−J_s D_s|| ≤ C / sqrt(L+1)
with one absolute C uniformly in s≥1 and n large. The actual B maps also have norm ≤sqrt(3) (no singular-spectrum estimate is required).

## Telescoping the growing window
Set f_n=J_0 ψ_0, a unit vector. If F_s=B_(n+s)...B_(n+1)f_n, telescoping gives
    ||F_s−J_s ψ_s|| ≤ C s (sqrt(3))^s / sqrt(L+1).
For s≤(1−ε)log_3 n this is O(log(n)n^(−ε/2))→0. Since J_s is an isometry and ||ψ_s||≥1, the asserted lower bound follows. In particular taking s=r+1 on a slightly enlarged starting window, F_1 is genuinely in a B image and ||F_1||≤sqrt(3), while the remaining growing-length product has output norm ≥1−o(1). Its ratio to ||F_1|| is ≥(1−o(1))/sqrt(3). Thus no uniform exponential decay bound C₀θ^r (θ<1), even with an arbitrary input known to be in one preceding image, can hold at arbitrarily late starting depths. This does not contradict a negative drift for the specific fixed initial vector from depth one, nor the physical 9/7 upper fence. The engineered input changes with starting n and concentrates on a sparse nonzero-unit doubling packet.

## Why this is stricter than a one-step sharpness observation
The two nontrivial phases and exact 4:1 energy ratio at the first output are inherited automatically. Every further output remains a genuine signed image; the proof does not independently choose optimizing states after each step. Keeping all 3^s sheets gives an exact embedded finite model with a conserved root value. The price of truncating the doubling chain appears only at its endpoints and controls a logarithmically growing horizon. The argument uses no positivity, prime independence, random phases, or unverified transport of arbitrary Fourier arrays.

Archive anchors: [Fano sign-gauge polarity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arithmetic_braids2_20260917_fano_code.md) keeps the named coordinate in a linear quotient; [eight-bit common-future completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_eight_bit_completion_20261007c.md) keeps the intermediate clock rather than assuming two slope receipts compose; [three-row reverse-tree fiber law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_mod6_20260917_reverse_tree_pieces.md) keeps the exact lift sheet. Here the conserved zero sheet is no claim that positive Collatz visits zero. No convergence theorem is established.
