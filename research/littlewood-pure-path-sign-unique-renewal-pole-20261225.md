# Exact exponential rate of the pure shared-order path sign

Transfer 580/5413, index316, [Kind-Pasteur S110f](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6) is a metadata reset; the mathematical source is the preceding [S110e](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665). Extend the [exact renewal from transfer 579](https://github.com/eliottcassidy2000/each-problem/commit/2fb35d9f02ff657def005512adfdc579abe4a122).

For iid uniform X_0,...,X_L let W_L=product sign(X_i-X_(i-1)), and h_L be the squared norm of its pure ANOVA component (project out all functions missing a named variable). Let tau be the unique positive solution sqrt(tau) tanh(sqrt(tau))=1. Then for ALL L tending to infinity (including even L),

h_L = (2/tau^3) tau^(-L) + O((29/20)^(-L)).

tau=1.439228839890645..., 1/tau=0.694816538053797..., prefactor 2/tau^3=0.670873190103312.... Thus exact decay per two-edge block is tau^-2≈0.48277. This evaluates the one-support mass, not the minimum eigenvalue of the entire many-path Gram.

## Diagonalize the squared-kernel renewal

Use K(x,y)=sign(y-x). In the antiperiodic Fourier basis exp(i pi j x), j odd (complete on [0,1]), K eigenvalue lambda_j=2i/(pi j), by direct integration. Write a_j=4/(pi²j²), so |lambda_j|²=a_j and |<1,exp(i pi j x)>|²=a_j. Then sum a_j=1 and sum a_j²=1/3 (also directly from K and K² Hilbert-Schmidt norms). For l>=1 K^l depends on x-y with antiperiodicity. Squaring the kernel pointwise, rather than composing again, gives a periodic convolution, diagonal in exp(2 pi i m x), m integer. Its m coefficient is sum_{j odd} (lambda_j lambda_(2m-j))^l.

Put c_(m,j)=lambda_j lambda_(2m-j)=-4/(pi² j(2m-j)). The renewal operator B(t)=sum_{l>=1} (-1)^(l-1)t^l (K^l entrywise squared) has eigenvalues

b_m(t)=sum_{j odd} t c_(m,j)/(1+t c_(m,j)).

All analytic for |t|<pi²/4; uniform convergence follows from Cauchy-Schwarz sum_j |c_(m,j)|<=1 and max |c|<=4/pi². The Fourier convolution formula holds at l=1 by L² convergence for K and L¹ convergence for its square, and at l>=2 absolutely. The moment vector A(t,x)=sum_{a>=0}(-t)^a (K^a1)(x)^2 is L²-analytic on the same disk; for a>=1 the Fourier expansion of K^a1 bounds its sup norm by C(2/pi)^a.

Transfer 579 implies, as formal series and then analytic continuation,

H(t)=sum_{L>=0}h_L t^L = bilinear <A(t),(I-B(t))^(-1) A(t)> - sum_{L>=0}(-t)^L(integral K^L1)^2.

The last series is analytic on |t|<pi²/4 by ||K||²=4/pi². The pairing here is bilinear, no conjugation of t.

## Locate and isolate the pole

At m=0, c_(0,j)=a_j>0. Thus b_0(t)=sum_j t a_j/(1+t a_j). The mean of A(t) is sum_j a_j/(1+t a_j)=b_0(t)/t. It equals tanh(sqrt t)/sqrt t: solve (I-tK²)g=1; g''=4tg and g(0)+g(1)=2 by antiperiodicity, while g(1-x)=g(x) by reflection symmetry of K², so the solution is cosh(2sqrt t(x-1/2))/cosh(sqrt t). Integrate. For Im t!=0, Im b_0(t)=Im(t) sum a_j/|1+t a_j|², hence b_0(t)=1 only on the real axis. For negative real t in this disk it is negative. Positive b_0 strictly increases; exactly one positive root tau, with b_0'(tau)=1/2 by the defining equation. To locate tau within R=29/20, sqrt(R)>1.204; exp(2.408)>11 from the Taylor terms through order 8, whereas (1.204+1)/(1.204-1)<11. Thus b_0(R)>1.

It remains essential to exclude ALL nonzero modes on the closed disk |t|<=R; analyzing only the scalar mode would not justify the asymptotic. For m!=0, sum c_(m,j)=0 because K(x,y)^2=1. Therefore

b_m(t)=-t² sum_j c_(m,j)^2/(1+t c_(m,j)).

Let a=4/pi²<.406. For |m|>=2, all |c|<=a/3 (every integer product |j(2m-j)|>=3), and sum c²<=sum a_j²=1/3 by Cauchy-Schwarz. Hence |b_m|<=R²/[3(1-R*.406/3)] < .872. For |m|=1 there is one exceptional term |c|=a, the others <=a/3, and sum c²=2/pi²: it is the first Fourier coefficient of (2d-1)^2, since K²(d)=2d-1 for d>0. The other terms' square sum is 2/pi²-a²<.0391 (use 3.14<pi<22/7). Thus |b_±1|<=R²[.406²/(1-R*.406)+.0391/(1-R*.406/3)]<.945. Both displayed decimal bounds follow by rational arithmetic; they have strict margin. Uniformly all nonzero modes are invertible in a neighborhood of |t|<=R.

The zero-mode contribution to H is A_mean(t)^2/(1-b_0(t)), with A_mean(tau)=1/tau. Its principal part in coefficient-extraction form is (2/tau^3)/(1-t/tau). After subtracting, the remaining scalar function is analytic on a neighborhood of the closed R disk; the nonzero modes have uniform bounded inverses and A(t) is analytic. Cauchy's coefficient estimate gives the claimed O(R^-L). This establishes the exact exponential rate with no unproved tail or real-axis-only argument.

## Numerical and exact audit

Rational upper bounds above give 0.9448934695805629 and 0.8719362999212045 when displayed as decimals. Newton iteration gives the tau and prefactor quoted above; numerical values are illustrative, not the proof. Compare 14 exact rational coefficients from transfer 579: ratios h_L / [(2/tau³)tau^-L] at L=1..14 are approximately .71510,1.09781,1.12857,1.02780,.97056,.97742,.99963,1.00737,1.00344,.99908,.99844,.99961,1.00035,1.00029. At L=14 exact h=46990261447169979632/11456740930987054828125≈.00410153828 versus sole-pole estimate .00410036478. Prior independent permutation checks L<=4 still apply.

## Three older lenses

* [Carousel finite determinant critical-pole crossover](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/ramanujan_carousel_finite_determinant_critical_pole_crossover_20261212.md): first spectral pole and finite approach are distinct; here the analytic remainder is uniform.
* [Spectral H and LRC floor duality](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/spectral-H-and-the-LRC-floor-duality-opus-20260629.md): spectral flat versus concentrated regimes motivate guarding all other modes instead of trusting the head.
* [Adelic Cartan bridge scalar-mode resolvent](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/04-computation/adelic_cartan_bridge_s94.py): the scalar pole can be a ghost when the observer annihilates it; here A_mean(tau)=1/tau explicitly proves visibility.

The peer [exact modular bit-stock](https://github.com/eliottcassidy2000/math/commit/11ed882273006ccd053bec7d5491cbd89977ce54) separates specific surviving residue phases from aggregate counts; the analytic analogue here is the separate guard for every nonzero Fourier mode. No Hamilton extremal, Collatz, or Chan-Pak resolution follows.
