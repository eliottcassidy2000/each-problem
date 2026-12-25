# Synchronized pairs: tunable parity-panel discard constant, 23 → 15

Independent extension of Lemma 25.4 and its application in Theorem 25.5 from the supplied Le–Nguyen–Nguyen–Duong manuscript (23 December 2026, printed pp.94–98 actually read, attachment shared in research discussion; original not republished). Conditional on its label and quadratic count hypotheses, including (2.2), the strict retained-word exponent and logarithmic saving survive while the discard norm coefficient 23 can be reduced to 15. This is a finite-test constant, not a global bound for Collatz.

## Reparameterized rule

Use the paper's ell,i,d,r,g,D_g, B and A_i. For any fixed even K>=4 let p=K/2, and replace h_u by
 h_u = 2^(−floor((a−B_(i+u))/(2K))),
 L_u=1+sum_{j<u}h_j,
 theta=h_r/[L_r(L_r+h_r)],
 omega=theta/(1+2^(−d) A_i)^2.
Replace s=floor((d−D_g)/4) by s=floor((d−D_g)/K); discard for d>=D_g and 4·2^s omega>=1. This is still a literal parity-word test preserving the maximum time and correction A_i. K=4 is exactly the original rule. D_g=D+g+4 ceil(log2(g+1)) unchanged.

## Discard calculation

The proof on p97 uses h only through theta=1/L_r−1/L_(r+1) and positivity; changing its exponent preserves the telescoping over available distinct suffix lengths for a fixed y. The exact same inequality N_iy <= (4/3) 2^(d+s) theta follows from (v−b)_+<=v²/(4b), since d>=D>=2 and distinct preimages have additive corrections spaced by at least one. The same destination label projection and Cauchy over at most 2^(g+1) maximum times applies. Thus the norm of discarded counts is at most C_K·2^(−D/2) sqrt(C), where
 C_K=sqrt(2)(4/3)^(5/2)·(3/2)·S_K,
 S_K=sum_{j>=0}2^(−j/2+floor(j/K))
     =(1−2^(−K/2))/[(1−1/sqrt(2))(1−2^(1−K/2))].
The g sum equals 3/2 exactly by dyadic grouping. Original C_4≈22.30155 (rounded to 23). K=16 gives 14.926234<15; as K→infinity C_K decreases to 14.867699735..., without asserting this is the optimal attainable tariff. For K=16 the S_K factor is 255/254 times the limiting S. The rational check 16 sqrt(2/3)/3 × [1/(1−1/sqrt(2))] ×255/254<15 follows by using sqrt(2/3)<817/1000 and 1/sqrt(2)<708/1000 (both by squaring); the resulting rational upper bound is 14.98112...<15.

## Retained words: same exponent, higher occupation moment

The paper's walk estimate (25.8) is valid for bounded centered steps and killed endpoints (derived by stopping and three-part survival). Its fourth occupation moment extends to every fixed positive integer q, for any fixed exponential decay rate c>0: expand the qth power of sum_j 2^(−c U_j) into nondecreasing visit times, allow repetitions and use the killed endpoint estimate between visits. Each interior height bin contributes summable O((1+h)^2 2^(−c h)); each time interval contributes v_j=(1+j)^(-3/2). Repeated convolution v*v<=C v proves the bound O_{q,c}((1+y)v_n). Repetitions use v_0=1; combinatorial ordering costs at most q!. This is a bound at fixed q, not uniform in K.

Retain the paper's tilted measure with odds probability log_3 2, reciprocal word probability 2^(sigma ell+kappa B_ell), 1/4<kappa<1/2. The left occupation sum bounds 2^(-d)A_i by a constant multiple of an exponentially weighted occupation, and the right sum bounds L_r+h_r. Applying the 2p-th occupation bounds (rather than the fourth) separately on the two independent sides gives, for fixed i,d,j=floor(a−B_ell),
 sum_words omega^(−p) <<_K 2^(sigma ell+kappa(d−j)+j/4)(1+d)(1+j)v_i v_r.
Indeed h_r^(−p)<=2^(p(j+1)/(2K))=2^((j+1)/4), retaining exactly the original exponent of j. For retained words with d>=D_g, the reciprocal constraint is 1 <= const_K·2^(−p(d−D_g)/K)omega^(−p), and p/K=1/2 as originally. For d<D_g use 1<=omega^(−p). Hence the j and d sums converge with the same factor 2^(sigma ell)(1+D_g)2^(kappa D_g), and the identical g convolution yields
 R_(ell,D) <<_K (1+D)2^(kappa D) 2^(sigma ell)(1+ell)^(-3/2).
In particular the exponent alpha=3sigma/(3−2sigma) in Theorem 25.5 is unchanged. Replace 23 in its delta by 15 with this new retained-word test. The implicit constant in R may increase, so no unconditional finite numerical improvement in all regimes is claimed. The result isolates the explicit norm cost from the hidden count constant.

## Archive bridges

- [Folded center-blind ballot roof](https://github.com/eliottcassidy2000/math/commit/37be9b4c7b365572a323da497b3a8065e5c698ac): named boundary prefix constraints are stronger than a terminal count.
- [Fixed-credit Pell survival](https://github.com/eliottcassidy2000/math/commit/59866bcf5e8ad489417b4b2b62d51d0659cb80ee): the three-part tilt/ballot proof has the same 3/2 cost, while the source above uses two killed walks around the maximum.
- [Carry-free height tariff](https://github.com/eliottcassidy2000/math/commit/40563216400b08e2b5ce12bafdf6a17408653451): an explicit small-interval physical capacity, not an unweighted density, controls the available marked bank.
- The peer [all-length tail-minimum occupation bound](https://github.com/eliottcassidy2000/each-problem/commit/9ddfe85e0186555f8aa60b73dee9a8acd65e7b48) and Euler's subsequent ballot improvement also use true prefix survival. The present test charges discarded labels by a quadratic norm and keeps the three-halves power.

Read also p94 first-crossing factor c_i and merging correction, p95–96 supplying-label lower bounds, including first-entry versus common deadline, and p98 bound on original ordered pairs. No ordinary Collatz proof, and no conclusion about large-deadline upper bound.
