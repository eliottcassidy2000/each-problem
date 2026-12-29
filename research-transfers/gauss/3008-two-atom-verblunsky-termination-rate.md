# The two-atom Verblunsky limit has a quadratic termination defect

Source [klein S69](https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8). Work with the fixed construction S={1,...,n−2,V}, V=n(n−1), D=V+1, n>=4. Its maximum M=n/D occurs at exactly t*=n/D and 1−t* by the [literal dense-core construction proof](https://github.com/eliottcassidy2000/each-problem/commit/eeaf49164f71df948321c4e8a4e3725274a11c34). Let mu_eps be normalized Lebesgue measure on G>M−eps.

For sufficiently small positive eps, the component at t* is exactly (t*−eps,t*+eps/V): the only active tents are v=1, slope +1, and v=V, slope −V, because Vt* = n−t*. Other v=2,...,n−2 have strictly larger distances there. Compactness and the two unique maxima eliminate all other components. The reflected component has equal length ell=eps(1+1/V). Thus mu_eps is a symmetric two-interval mixture, and the distribution of X=cos(2pi t) is the same as on the one uniform interval. Use the usual monic OPUC convention alpha_j=−overline(Phi_(j+1)(0)). Write c_i=int cos(2pi i t) dmu. Solve the two-dimensional Gram system to get alpha_1=(c_2−c_1²)/(1−c_1²)=−1+2 Var(X)/(1−c_1²).

On the small interval, Taylor expansion gives Var(X)=4pi² sin²(2pi t*) ell²/12+O(eps³), 1−c_1²=sin²(2pi t*)+O(eps), with nonzero sine. Therefore
    1+alpha_1=(2pi²/3)(1+1/V)² eps²+O_n(eps³),
    1−|alpha_1|²=(4pi²/3)(1+1/V)² eps²+O_n(eps³).
A precise quadratic termination rate replaces a qualitative "approaching atomicity" claim. This is a fixed construction theorem, not a proof that some other speed family cannot have later atoms or a smaller maximum. Mixing of large multiplication maps is valid here for absolutely continuous measure; it is not true of arbitrary atomic measure.

Related [rotation-orbit synthesis](https://github.com/eliottcassidy2000/math/commit/646270ddd12a364d6ee4cf8b91cd9a8d19cbbea2).