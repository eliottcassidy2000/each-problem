# Plasma two-sided clock uniqueness: improve coefficient 1/(2 ln 100) to 1/(2 ln 55)

Read [clock_mixtures.tex L801–1000](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/clock_mixtures.tex#L801-L1000), finishing the large-index meeting estimate, the family growth proof of the two-sided moment theorem, and beginning the coprime-period cancellation construction with Möbius and primitive directions. The following sharpens the *sufficient* coefficient within exactly the paper's proof mechanism. It uses the source's stated exponent-five lower bound for nonzero linear forms in log_3 2, not an independently improved irrationality estimate.

Let G(P)=exp(delta (ln ln(3+P))²). Under the same hypotheses as decode_two_sided, the atomic parts agree for every
    0<delta<1/(2 ln 55) = 0.1247712573...,
rather than 1/(2 ln 100)=0.1085736205.... If either mixture is countably supported, both probabilities agree. This does not establish the critical coefficient, nor a new uniqueness assertion without the source moment bound.

## 1. Counting phases in the correct thin strip

Use the source notation: A_i signed coefficient, P_i=b_i+a_i alpha, alpha=log_2 3−1; M=sum |A_i|2^(z_i)/(P_i G(P_i)) finite; a selected family at scale R has P_i≤2R, z_i≤D, and integer ordinate v_i=O(R) in the root coset. Write −z_i=−z_0+c_i+alpha v_i, c_i integral. For each of O(R) ordinates v_i, the phase restriction z_i∈[0,D] allows only O(D+1) choices of c_i. There are O(R²) allowed periods, so

    |F_j|=O((D+1) R³),

instead of the paper's O(R⁴) upper bound. All selected prefixes land in the exact same coset; no distribution of phases is assumed. The ordinate bound continues to hold with any fixed scale ratio B>1 replacing 100: each earlier interval ends at R_{j+1}, and accumulated coordinate increments are bounded by a geometric sum, including the root once n is large.

## 2. Parameterized separation of the three slopes

Choose an index-power p>3, with p−3<1. Consider the two approximate relations in decode_three_slopes with l_i≤R^p and P_i≤2R. If three distinct periods satisfy the first relation, eliminate intercept and slope with coefficients l_2−l_3 and cyclic variants. They have size O(R^p); in the second relation multiply these coefficients by l_i, giving O(R^(2p)). As in the source, equal l_i would give nearly identical h_i, impossible by the slope gap ≥1/(4R²) if the approximation errors below are small.

After multiplying by P_1 P_2 P_3 the resulting nonzero linear form u+v alpha has coefficients O(R^(p+3)) for the first, and O(R^(2p+3)) for the second. The source's exponent-five lower bound yields respectively, after division by the three periods, lower bounds Ω(R^(-5p−18)), Ω(R^(-10p−18)) for the eliminated sum. The elimination increases approximation errors by O(R^p) in both alternatives. Therefore the first relation cannot hold for three distinct periods with error o(R^(-6p−18)); the second cannot with error o(R^(-11p−18)). Nonvanishing is the same two-period-ratio irrationality argument as in the paper. Constants may depend on fixed p.

## 3. Run the family construction at smaller scales

Use D=n³, K=exp(D), R_j=K^(B^j), fixed exponents A,B with

    p>3, p<4,  A>12p+19,  B>A.

At scale R=R_j use interval I=[R^A,R^B] and all the same family selection rules, choosing q≤K. Replace cutoff R^5 by R^p.

For the intercept estimate N_j, the tail k>R^p has at most O((D+1)² R³) relevant parent/index choices (each parent permits O(D+1) integers m). Thus its harmonic sum is O((D+1)² R^(3−p)). For k≤R^p, the source's normalized first relation in h_l has error O(R^(1−A)) since qP≥R^A. By step 2 and A>12p+19>6p+19, only two distinct parent periods are possible. Freezing one such period and an allowed m reduces to the same exact previous affine-intercept progression as in the source. It follows

    N_(j+1) ≤ C[(D+1)² R^(3−p)+(D+1)N_j].

Writing eta=p−3 in (0,1), induction gives N_j≤(C'(D+1)²)^j/K^eta, with constants enlarged if necessary; N_0≤1/K and R≥K. No near-integer spacing beyond the source's exact recurrence is assumed.

For the large-index meeting cost, k>R^p contributes O((D+1)R^(3−p)) because a distinct opposite-sign progression can meet each parent at most once. At K<k≤R^p, meeting in I forces P_w≥R^(A−p), and the source's second relation has error O(R^(p+1−A)). Our choice A>12p+19 gives p+1−A<−11p−18, so at most two distinct parent periods occur. Each reduces exactly to the N_j bound as before, hence large-index harmonic cost ≤2N_j+O((D+1)R^(3−p)).

## 4. Close the original growth comparison

The remainder of the source's growth proof now runs with the same cost M and G. In detail, the weight 1/t sum from the selected family is ≥c_(A,B) S_j ln R since ln(R^B/(R^A+2R))~(B−A) ln R, where S_j=sum |A_i|/P_i. The z>D contribution remains o(1) by the original exponential phase bound. The z≤D, k>K contribution is now

    O(M G(2R_n) (C'(D+1)²)^n / K^eta)=o(1),

since eta is fixed positive, ln K=n³, ln G(2R_n)=O(n²) and n ln(D+1)=O(n ln n). The k≤K charge is bounded by O(ln K) times the maximum next family's S. Hence exactly as in the paper

    S_j ln R_j ≤ C S_(j+1) ln K+o(1),
    S_n ≥ S_0 c^n B^(n(n−1)/2).

The assumed moment bound yields S_n≤M G(2R_n) and ln G(2R_n)=delta(n ln B+O(ln n))². Contradiction whenever delta<1/(2 ln B). For any fixed delta<1/(2 ln55), choose B>55 sufficiently close to 55 that this strict inequality holds; choose p>3 close enough to 3 and A between 12p+19 and B. This proves the improved coefficient. Endpoints remain strict; no assertion about delta at equality. One cannot use the larger cutoff R^p with unparameterized approximate slopes without the exponent check above.

Archive lenses: [Smith ceiling precision reads irrationality exponent](https://github.com/eliottcassidy2000/math/commit/02d454e1a4622f6553476d47c4fff5247695ec0a) keeps the actual separation measure; [growing dyadic phase register](https://github.com/eliottcassidy2000/math/commit/5d6207ef5508882ef0069d65ad228e816decbbb0) retains named phase addresses; [aligned period-three logarithmic boundary growth](https://github.com/eliottcassidy2000/math/commit/e1fdaafedbcdbafeea5bb168f415e3e185cc0b11) charges each scale separately rather than counting unrestricted addresses. Lagrange's actual alias construction at finite proposed-lattice reads illustrates why this theorem needs iterative opposite-sign families, not just a strengthened one-sided receiver. No independent Lean proof or ordinary Collatz convergence asserted.
