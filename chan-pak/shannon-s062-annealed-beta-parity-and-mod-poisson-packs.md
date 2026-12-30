# S62 transfer: exact annealed beta law, late parity switch, mod-Poisson number of odd-cycle packs

Source [S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) mixes sampled phase changes at n=7 with the beta basis. Here I counts vertex-disjoint packs of *all simple odd directed cycles of length >=3*, and H=I(2) is the Redei-Berge identity. The expectation below is over uniform independent fair orientations on labelled vertices. These are probability laws, not unrestricted Chan-Pak coverage.

Let I_T(x)=sum alpha_j x^j, and beta_j=[y^j]I_T(y-1). Use formal variable z for size, rescaled by 2. For a given directed cycle permutation of odd length l>=3 its l arc signs have probability 2^(-l), independently across disjoint cycles. Singleton weight after rescaling is 2z; an odd cycle has weight z^l/l in the labelled exponential formula. Hence
```
F(z,x)=sum_n (2^n/n!) E I_T(x) z^n
      =exp(2z+x(atanh z-z))
      =exp((2-x)z) ((1+z)/(1-z))^(x/2).
```
The powers use branches analytic at 0. At x=2 this is (1+z)/(1-z); the expectation is n!/2^(n-1) for n>=1. At x=0 the expectation is 1.

## Exact beta coefficient recurrence

Let V_n(y)=2^n E I_T(y-1). Differentiating F in z gives
```
(1-z^2)F_z=[2+(y-3)z^2]F,
V_(n+1)=2V_n+n(n-1)V_(n-1)+(y-3)n(n-1)V_(n-2)
V_0=1,V_1=2,V_2=4.
```
This is an integer recurrence for every coefficient, hence exact arithmetic with no simulation. At n=7, (V_7[0],V_7[1],V_7[2])=(-3168,2736,560) and the ratio E alpha_2/E alpha_1=560/3856=35/241, not 1/2. The S62 triangle-only approximation cannot be used as the all-odd-cycle expectation. At n=8 beta_0 expectation is -18432/256=-72 and beta_1 expectation is 11520/256=45: even the mean signs do not follow a claimed single transition. Sampling sign proportions are a separate statistic. In n>=9 the higher alpha_j also affect beta_1; beta_1=alpha_1-2alpha_2 only when degree <=2.

Exact recurrence through n=1000: last observed failures of sign(E beta_j)=(-1)^(n+j), for j=0,...,5, were 106,61,37,78,123,170. This is a finite check, not an assertion that those are globally the last exceptions.

## Eventual parity at every fixed beta degree

For fixed j, use x=-1+y. The two possible dominant singularities are z=+-1. At z=-1 the local leading term is
```
e^(-3+y) 2^((1-y)/2) (1+z)^((-1+y)/2).
```
Extracting y^j gives leading logarithm (log(1+z)/2)^j/j!. At +1 the leading power is (1-z)^((1-y)/2). Its coefficient order is n^(-3/2) times a fixed-degree logarithm. By algebraic-logarithmic coefficient transfer ([Flajolet–Odlyzko](https://algo.inria.fr/flajolet/Publications/FlOd90b.pdf)), the negative singularity dominates:
```
(2^n/n!) E beta_j
~ (-1)^(n+j) e^(-3) sqrt(2/pi) n^(-1/2) (log n/2)^j/j!.
```
Indeed the coefficient of (1+z)^(-1/2) is asymptotic to (-1)^n/(sqrt(pi n)); logarithms differentiated in the power give (-log n)^j as the leading part. The analytic factors and lower log powers contribute relative O_j(1/log n) for j>0; j=0 has relative O(1/n). Transfer is legitimate on a disk enlarged around the unit circle excluding slits at the two algebraic singularities. The conclusion gives genuinely *infinitely many* later sign reversals, not the one finite crossover in the archive.

## Positive evaluation: a typical random weighted pack has logarithmically many cycles

Define an annealed experiment by giving each pair (T,P) of tournament and actual pack weight 2^|P|, normalized by 2^(binom(n,2)) E H(T). The marginal of T is size-biased by H; conditioned on T, P has weights 2^|P|/H(T). Let J be the number of cycles in this pack. For n>=1 its pgf is
```
E_ann u^J = [z^n] exp((2-2u)z)((1+z)/(1-z))^u /2.
```
Uniformly near u=1 in a fixed complex disk, the +1 singularity dominates and the -1 term is relatively O(n^(-c)) for some fixed c>0. The leading coefficient is
```
E_ann u^J = n^(u-1) * 2^(u-1) e^(2-2u) /Gamma(u) * (1+O(n^(-c))).
```
The analytic transfer error remains uniform on a slightly smaller disk, so its derivatives converge too. This is mod-Poisson with parameter log n. Differentiation of log pgf and conversion from factorial to ordinary variance give
E_ann J=log n+log 2-2+gamma+o(1),
Var_ann J=log n+log 2-2+gamma-pi^2/6+o(1).
Substitution u=exp(it/sqrt(log n)) and centering shows (J-log n)/sqrt(log n) => N(0,1).

Now instead first choose a uniform tournament T and then choose its weighted pack with the same conditional weights, without size-biasing T. Total variation between these joint laws is exactly TV of the two tournament marginals = (1/2) E|H/EH-1|. The [earlier all-degree Walsh bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives Var(H)/(EH)^2=O(1/n), so TV=O(n^(-1/2)). Hence the CLT for the pack survives in this unweighted-first experiment. This does not claim a quenched CLT in each fixed tournament or the constant-order moment correction for that experiment; TV alone is insufficient for unbounded moments.

This exact law contrasts with the [one-marked-quadrangle staircase EGF](https://github.com/eliottcassidy2000/each-problem/commit/3a0f7d411f8d1e5b23290d42a5005ebcd81a416d), which keeps actual attachment sites and a deterministic structured tournament. The annealed law averages all edge orientations and cannot recover the named c7 collision. S61's [spectral equivalence](https://github.com/eliottcassidy2000/each-problem/commit/7bfad2f47f614491536f656e098bbe0e1920f5f5) is another illustration that a distributional scalar is not a named reconstruction. No claim of priority over classical permutation/assembly asymptotics.
