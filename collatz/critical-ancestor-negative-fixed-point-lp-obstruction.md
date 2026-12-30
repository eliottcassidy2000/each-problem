# The negative fixed point forbids bounded critical Collatz ancestor potentials

The previous [finite-trit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1e432107ff5e02ad49d52ec8c7b44910160e8d09) can be strengthened to arbitrary bounded measurable memory at exponent 1. It uses the negative point -1 in Z_3^×, not an actual positive counterexample.

As in that proof, any nonnegative integrable nonzero critical potential h on the 3-adic units satisfies mu<=P_1 mu after normalization, with alpha=1. The inequality between probability measures is equality. Thus mu is the unique stationary probability pi of f_a(w)=(3w+1)/2^a with probabilities 2^-a. At s=1 no finite delay truncation can work by the earlier Haar integral bound.

## Sharp regularity obstruction from one cylinder

The branch f_1 fixes -1, and f_1(w)+1=(3/2)(w+1). For E_k={w≡-1 mod 3^k}, f_1(E_k) is contained in E_(k+1). Stationarity gives pi(E_(k+1))>=pi(E_k)/2. At level one f_a(w)≡2^-a mod3, so pi(E_1)=sum_{a odd}2^-a=2/3. Consequently

    pi(E_k) >= (2/3) 2^(-(k-1)),
    Haar(E_k) = 1/(2*3^(k-1)),
    pi(E_k)/Haar(E_k) >= (4/3)(3/2)^(k-1).

Thus no essentially bounded density exists. More generally, no nonzero nonnegative critical potential in L^p exists for p>=p_*:=log(3)/log(3/2), approximately 2.709511. For such p, Hölder restricted to E_k gives

    pi(E_k) <= (integral_{E_k} h^p)^(1/p) Haar(E_k)^(1-1/p).

At p=p_*, the Haar power is a constant times 2^-k, but the restricted L^p norm tends to zero by absolute continuity of the integral. This contradicts the lower bound. For larger p the exponent inequality is already strict.

This is an obstruction to *all bounded 3-adic state potentials* at exponent 1, including infinite-memory ones. It does not decide whether the stationary measure is absolutely continuous with an unbounded L^p density for p<p_*, whether the sharp global exponent is 1, or ordinary Collatz. The special cylinder is centered at -1 only in the compact residue space; finite congruence classes contain positive units, and no negative orbit is used as a positive counterexample.

The result separates the physical uniform lower-bound method from a mere limiting drift claim: to reach the critical exponent by a stationary density argument would require a singular or genuinely unbounded register. The finite-trit certificate at .895 and the .90 candidate are unaffected.
