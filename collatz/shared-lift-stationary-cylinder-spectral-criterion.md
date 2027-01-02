# Shared-lift weighted Collatz growth is equivalent to stationary maximal cylinder concentration

Credit [Hadamard's finite literal periodic-address obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798865191171369). Work on Z_3 with normalized Haar m, not a positive integer convergence claim. For z>0 put a=1+z/3 and define the weighted inverse-word operator
    Lf(y)=f(2y)+z 1_(y=2 mod3) f((2y-1)/3).
It acts positively on continuous functions and ||L^M||=||L^M 1||∞. Haar is an exact left eigenmeasure: integral Lf=a integral f. This alone proves r(L)>=a and rules out any nonzero nonnegative continuous subeigenfunction Lf>=lambda f with lambda>a (integrate).

## Markov forward dual and the stationary law

Let p=z/(3+z), q=1-p=3/(3+z). The normalized operator L/a is the Haar adjoint of the Markov affine iteration
    Pf(x)=q f(x/2)+p f((3x+1)/2).
This follows by change of variables in the two affine branches, the second carrying Haar factor1/3. Each random word of M steps applies an affine map x -> 3^j 2^(-M)x+b with j the number of contraction branches. Thus its pushforward of Haar is uniform on a named cylinder of depth j. The law nu_M starting from Haar has density f_M=(L/a)^M1.

Since the first affine map is an isometry of Z3 and the second contracts by 1/3, two coupled starts agree mod3^m whenever j>=m. A unique stationary probability mu exists (Feller on compact Z3 gives existence; coupling with binomial j gives uniqueness). It is supported on units. Define
    H_m=3^m max_(b mod3^m) mu(b+3^m Z3), gamma=limsup H_m^(1/m).
Then gamma in [1,3].

**Theorem.** Excess inverse spectral growth is equivalent to stationary exponential maximal concentration:
    r(L)>a iff gamma>1.
More precisely a*gamma^(1/K) <= r(L) <= a*gamma for any integer K satisfying 2(1-p/2)^K<=1/6. At z=22/15 we have p=22/67, q=45/67, a=67/45, and K=14 suffices (exact inequality 12*56^14<=67^14).

Proof of upper: group the random M-step branches by their exact j, with cylinder B_w and probability P(w). Then
    f_M(y)=sum_(j=0)^M 3^j sum_(w:j(w)=j, y in B_w) P(w).
All these same-path contributions to the stationary mixture put their entire mass in the named depth-j cylinder at y (since every possible start maps into B_w). Thus the inner sum is at most mu(C_j(y)), so ||f_M||∞<=sum_(j=0)^M H_j. The exponential rate of this nonnegative sum is gamma, proving upper.

For lower, at M=Km a coupling between Haar and stationary starts fails to agree mod3^m only if J~Bin(M,p) is less than m. By Markov's inequality on 2^(-J), this probability is at most 2^m(1-p/2)^(Km)<=6^(-m). Hence nu_Km on a maximal stationary cylinder is at least mu(C)-6^(-m)>=mu(C)/2, using mu(C)>=3^(-m). Then ||f_Km||∞>=H_m/2. Taking limsup and the norm spectral radius formula gives the stated lower bound. No equality of the two exponents is asserted.

## Exact finite stationary computation and observed scale (not a bound)

At modulus 3^m, B(x)=(3x+1)/2 pushes forward the level m-1 law to a known vector b_m with mass at y equal to mu_(m-1)((2y-1)/3 mod3^(m-1)) when y=2 mod3, zero otherwise. On the units the isometry x->x/2 is one cycle of length 2*3^(m-1). Along that cycle, solve the simple stationary recurrence
    u_i=q*u_(i-1)+p*b_i.
Its solution is an exact periodic geometric sum with denominator 1-q^(2*3^(m-1)), computable with rational arithmetic or a stable cyclic scan. This is not the adversarial max-lift recurrence.

A floating exploratory scan at z=22/15 (each distribution sum agrees with1 up to 10^-13) gives H_m for m=1,...,13:
1.794643,2.212586,2.614015,3.010716,3.387445,3.741822,4.073088,4.394251,4.710578,5.026200,5.336580,5.641471,5.946628.
The m-th roots decline from1.79 to1.147, compatible with subexponential growth; this is neither an upper bound on gamma nor a stronger spectral lower bound. The concrete next target is an all-m polynomial or exponential bound for the maximal stationary cylinder. If polynomial, Haar is already the exact exponential rate; if exponential above1, a genuinely infinite branching lower witness exists via the coupling theorem.

This changes the lower-bound task from a finite periodic-address bouquet to a stationary concentration problem with an exact finite marginal recursion. It remains separate from ordinary Collatz descent or convergence.
