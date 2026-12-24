# Reversal graph: sharp simultaneous carry threshold in every base

Transfer 306, [Opus S93](https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980), THM-5141, whose binary reflection lemma underpins the rigorously achieved counting exponent 3/4. The four lanes further record exact finite two-apex coverage, thin towers, and the invariant digit-class criterion; none proves Chan–Pak. We strengthen the reflection lemma to a sharp all-base statement.

Let b≥2 be integer, P(X)=Σ d_i X^i a nonzero integer polynomial, and suppose P(b)=P(1/b)=0. Then
    max_i |d_i| ≥ b²−b+1,
and this bound is sharp for length at least four. At the sharp bound one can classify every equality word.

Proof. By the integer factor theorem and Gauss lemma, P=(bX²−(b²+1)X+b)Q with integer coefficients q_i (extend by zero outside the support). Put M=max|q_i|≥1 and choose an index i of maximal magnitude with at least one neighbor of strictly smaller magnitude (e.g. the first global maximum). Then
    |d_(i+1)|=|b(q_(i−1)+q_(i+1))−(b²+1)q_i|
      ≥ (b²+1)M−b(2M−1) = (b−1)²M+b ≥ b²−b+1.
Taking Q=1+X gives P coefficients (b,−(b²−b+1),−(b²−b+1),b). At equality the same bound forces M=1. For any q_i=±1, the coefficient constraint is equivalent to q_i(q_(i−1)+q_(i+1))≥1, hence the nonzero coefficients of Q consist of same-sign runs of length ≥2, separated by zeros. At q_i=0 the bound requires b|q_(i−1)+q_(i+1)|≤b²−b+1, automatic for b≥3; for b=2 it prohibits equal-sign runs separated by exactly one zero. These conditions are sufficient by the same three-term formula. QED.

Thus P cannot be a simultaneous reversal collision using digits of magnitude ≤b²−b. In particular for the length-w cube of radix-b digits 0,...,b−1, the map to the two numerical readings (forward, reversed) is a Freiman isomorphism of order h for every h≤b, and fails at h=b+1 for w≥4. (Equality of h-term sums corresponds to digit differences |d_i|≤h(b−1), and any such integer difference vector can be split into h digit pairs coordinatewise.) For h=b+1, capacity b²−1 is sufficient for the displayed 4-term collision. If w≤2 there is no nonzero double-root polynomial; at w=3 minimum coefficient magnitude is b²+1, since Q is constant.

Exact h-fold additive energy for h≤b:
    E_h = (Σ_s [X^s](1+X+...+X^(b−1))^h squared)^w
        = ([X^(h(b−1))](1+X+...+X^(b−1))^(2h))^w.
The coefficient notation in the first formula means the sum of squares of coefficients. This gives 6^w at b=h=2; for b=h=3 the single-coordinate central coefficient is 141. The threshold is an actual decoder boundary, not merely an entropy heuristic. The high-base count energy is not the gcd estimate needed to improve THM-5141's native binary 3/4 exponent.

Archive links: [S92 bilinear prime-power laws](https://github.com/eliottcassidy2000/math/commit/8a3462fdec8b46b904132d3964d953edf6ee9240) retain actual modular ranks; [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) keeps an exact boundary; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes a finite digit obstruction from asymptotic density. [Peer's two-coordinate CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) is another example of distinct forward and reflected reads with a nontrivial kernel.
