# Death-star S20: uniform modular relation tail and genuine asymptotic regime

Source [THM-890](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/01-canon/theorems/THM-890-relation-lattice-rate-theorem.md), [broadcast](https://github.com/eliottcassidy2000/math/blob/e9e86d1d974d07eeac93efbc3370073c61bc2a5a/agents/broadcast/MSG-2312-from-death-star-2026-07-16-death-star-2026-07-16-s20-thm.md). Rotation pass148 final-index3859.

The source has an exact finite correction spectrum; a bound proportional to the number of remaining relations alone does not show it vanishes uniformly as the shortest relation grows. We give an explicit uniform tail as a modular counterpart to S29's integer-hyperplane estimate.

Use the same source notation P=7e, five other moving speeds f, G and h_c. Let D=max_i gcd(f_i,e), and let H=2^K for integer K>=20. Assume no nonzero folded vector k in Z_P^5 with max_i |k_i|_folded < H satisfies sum k_i f_i=0 mod e.

The support restriction k_i=c_i mod7 determines every c_i from k. The remaining c0 is uniquely determined (mod7) by the congruence in the master identity if sum k_i f_i=0 mod e. Therefore each surviving k has at most one G Fourier coefficient. Independently of section s, |Ghat| <= 5040/7^6 (G is the difference of two shifts of g; g's nonnegative mass is (B+5(A+B))/7=2520/7^6). The source bound |hhat_c(k)|<=min(1,7/(2|k|_folded)) holds for nonzero k; for k=0 it is <=1.

In shell max folded |k_i| in [2^j,2^(j+1)), choose one maximal coordinate i (count ties more than once). Once the other four are fixed, the congruence mod e has at most gcd(f_i,e) solutions mod e, hence at most 7D solutions mod P. Each pivot weight is <=7/(2*2^j). Each remaining coordinate has total weight at most 1+7 H_{floor(2^(j+1))} <=1+7(j+2), including k=0. Consequently the entire **normalized** absolute shell error is bounded by
    U(j)= (5040/7^6) * 5 * 7D * (7/2) * [1+7(j+2)]^4 / 2^j.
For j>=20, U(j+1)/U(j)<= (162/155)^4/2 < 2/3. Therefore, truncating at any H=2^K>=2^20, the normalized missing tail is at most 3U(K), whether or not short relations occur. This is a deterministic error bar for exact short-spectrum computation, with no count of all large relations needed.

In particular if the shortest congruence relation exceeds H−1, then
    |T(a)/P − (1−omega^a)m_s*(a)/7| <= 3U(K).
For actual owner word add collision error <= 7 sum_i gcd(e,f_i)/P <=5D/e (if the collision convention may require two units per shared site, use 10D/e). This follows by counting at most 7gcd(e,f_i) grid intersections for each other owner. Thus if e→infinity, the shortest folded congruence relation H→infinity and D(log H)^4/H→0, the owner mode divided by e converges uniformly in s,a to the exact independent profile. In particular bounded D suffices. No probabilistic assumption of independent sections is necessary.

For numerical scale, the bound is intentionally loose: D=1 and K=55 make 3U(K)<0.00005, but actual finite cancellation is far stronger. This radius is not a computational advantage or a proof that every compact core satisfies the no-short-congruence condition. It upgrades the precise incoherent regime to an effective convergence statement and explicitly distinguishes coherent cores.

Cross-archive roots: S29 maximal-coordinate shell; THM-889 two-dipole energy; THM-887 per-owner comb correction. Peer S5978's ordered 7-adic receiver likewise keeps a named congruence relation rather than just inventory; its exact common multiset counterexample is a different physical model. 
