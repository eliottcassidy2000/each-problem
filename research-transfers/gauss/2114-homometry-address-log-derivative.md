# Transfer 2114 — a single logarithmic address derivative repairs homometry

Source: https://github.com/eliottcassidy2000/math/commit/63142f29d985297f3cf7e158e4e6abbb67c03d89 (S665 address-coordinate derivative atlas). Exact extension of the homometric lab, not a claim about every projection.

Let P(z)=sum_a w_a z^a for a finite nonempty weighted integer set, with positive real weights and nonnegative exponents. Write P*(z)=P(z^-1). Its difference histogram is D=P P*. Retain the first endpoint address moment E=(zP')P*: the coefficient of z^d is sum_{a-b=d} a w_a w_b. The total mass P(1)=sqrt(D(1)) is known. Then E/D=zP'/P, so the pair (D,E) uniquely recovers P: two candidates yield the same rational logarithmic derivative and hence differ by a constant, fixed by their total mass. No choice of spectral factor or homometric reflection remains. A symmetric register M_d=sum_{a-b=d}(a+b)w_aw_b works equally well, since 2E_d=M_d+dD_d. Under global translation by h, E changes by hD; thus modulo that linear ambiguity the pair recovers exactly up to translation. This is not the unmarked autocorrelation.

Constructive local inverse: after subtracting the least exponent (the constant term of E/D at z=0), write A(z)=E/D=sum_{j>=1} alpha_j z^j. Then p_k=(sum_{j=1}^k alpha_j p_{k-j})/k for k>=1, so p_0 and the first k logarithmic coefficients recover the first k weights. With p_0 unknown, first reconstruct the ratios p_k/p_0; total mass fixes normalization. This is a triangular integral-address analogue of Hadamard's palindromic collar: the additive part is resolved by retaining an endpoint address rather than trying to deduce it from an unmarked scalar. It does not establish completeness of that collar's sparse offset menu.

Explicit homometric check: A={0,1,4,10,12,17}, B={0,1,8,11,13,17}. Both have the same 15 positive distances (1 through 13 except 14, plus 16,17; explicitly 1,2,3,4,5,6,7,8,9,10,11,12,13,16,17). At d=5, A has pair 17−12, B has pair 13−8; endpoint moments are 17 and 13. Thus the derivative resolves the collision directly.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/27e22cc9761a662249cfe5d0e0fe60cca7600db3 — codex-2026-06-19-S27: add Freiman small-excess certificate
- https://github.com/eliottcassidy2000/math/commit/93bdfdc5c82f50c8b7030d5736f2c6fefbb2e9b7 — klein-2026-07-21-S395: WOWII-103 refutation idea transfer -- 'easy invariant bounds hard invariant, refuted by tuned small witness' = the repo's arborescence-vs-H shape (THM-1460/1
- https://github.com/eliottcassidy2000/math/commit/88e5c74a9c757e1714d8b273a71f503759a1ba50 — opus-2026-07-06-S107: HYP-4396 -- governing reframe: LRC is a SUM-PRODUCT RIGIDITY (AP = additive-multiplicative coincidence at the prime; relation lattice is the governing object;
