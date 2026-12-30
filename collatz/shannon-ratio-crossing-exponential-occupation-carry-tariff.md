# Ratio-crossing carry has an exponential absolute counting tariff

Extend the physical [logarithmic ratio compiler](https://github.com/eliottcassidy2000/each-problem/commit/9d201b57ea90770192fa7c8ae912b5d1c6912cca), not the different normalized reverse-first-crossing packet law (whose stationary carry is Pareto). In an input shell [X,2X) let an actual no-drop crossing have y, n odd letters, N shortcuts, and normalized carry U=2^N y/3^n-x. There exist absolute constants C,c>0 such that for every L>=0 and X>=1001,

    #{actual no-drop crossing sources in [X,2X) with U>=L}
       <= C exp(-c L) X^sigma / (log X)^(3/2),

where sigma=H_2(1/log_2 3). This is an upper bound against the formal ballot count, not a relative bound against the actual crossing population (no lower count presumed).

## 1. Exact occupation read of the physical carry

Let alpha=log_2 3, S_t=alpha*j_t-t, where j_t is the odd count in the first t shortcuts. On a no-drop phase, source proof gives S_t>=-b with b=log_2(192/191), and v_t/x = 2^(S_t) product_{odd i<t}(1+1/(3v_i)) >=2^(S_t). The product is at most 192/191. Telescoping that product, x(P_N-1) <= (192/191) sum_{odd t<N} x/(3v_t) <= C0 sum_{t=0}^{N} 2^(-h_t), h_t=S_t+b>=0. This is the entire actual carry, not merely the endpoint clock excess.

## 2. Exponential occupation transform for a killed centered walk

Artificially give the odd letters iid probability p=1/alpha. Then S is a centered walk with two bounded increments. We use exactly the elementary three-block ballot estimate from the source theorem, from arbitrary nonnegative start a and to arbitrary nonnegative endpoint z:
    K_t(a,z) <= C1 (1+a)(1+z) (1+t)^(-3/2).
Here K is the probability of staying nonnegative and arriving at the exact endpoint z; an endpoint interval of length one obeys the same bound up to an absolute constant. Proof: first-third survival O(min(1,(1+a)/sqrt t)), reversed last-third survival O(min(1,(1+z)/sqrt t)), independent middle local binomial mass O(t^-1/2). Use trivial bounds for t<3. The source's stopped centered first/squared martingale proof gives the survival estimate for all a,z (the time-reversed increments are also centered and bounded). At each fixed time the possible heights lie in a translate of alpha Z, so at most two heights per unit band.

Put A_t=(1+t)^(-3/2). Directly split any convolution at t/2: (A*A)_t <= C2 A_t, since sum A<infinity. Inductively its (k+1)-fold convolution is <= C2^k A_t.

For 0<lambda<=1 expand
    exp(lambda sum_{t=1}^{N-1} 2^-h_t)
    = product_{t=1}^{N-1} [1+(exp(lambda 2^-h_t)-1)].
The second summand is <= e lambda 2^-h_t. A term with k chosen times 0<t1<...<tk<N is bounded by the product of k+1 killed kernels, with factor (e lambda)^k product_i 2^-h_ti. Sum each intermediate height in its unit bands. Each internal kernel endpoint brings at most a factor (1+h)^2 and thus the height sum is bounded uniformly by a constant C3, since sum_{j>=0}(j+2)^2 2^-j<infinity. The two outside endpoints contribute (1+b)(1+z). Summing the positive clock gaps is bounded by A convolution, hence the coefficient with k marked times at a fixed endpoint is <= C1(1+b)(1+z) A_N (C4 lambda)^k. Choose lambda<1/(2C4). Sum geometric series, absorb time 0 and N (each weight <=1 under guard), to obtain
    E[exp(lambda sum_{0<=t<=N} 2^-h_t); all h_t>=0, h_N=z]
       <= C5 (1+z)(1+N)^(-3/2).
This proof needs neither a Brownian limit nor spectral assumptions.

## 3. Translate back to physical word count

Each word with N letters and n odds has tilted probability p^n(1-p)^(N-n). Inverse weight is 2^(sigma*N) ((1-p)/p)^(n-pN). For final z=b+alpha*n-N>=0 this is 2^(sigma*N) times a constant times exp(-gamma*z) for gamma>0, since (1-p)/p<1. By exponential Markov and the physical carry read, weighted number of words with U>=L is at most exp(-lambda L/C0) times the occupation transform. Sum over all possible endpoint heights z spaced by alpha: sum (1+z) exp(-gamma*z) is uniformly bounded. Hence count <= C exp(-c L) 2^(sigma*N) N^-3/2. At fixed N each exact parity word specifies one residue modulo 2^N; N differs from log_2 X by a bounded integer on the crossing shell and each class has O(1) actual sources. Summing those few lengths proves the stated bound.

## Consequences and limits

* At any fixed actual output y and clock pair, retaining carry U<=L forces all starts into a length-L interval, so at most floor L+1 starts. This is deterministic.
* A cutoff L=A log X makes the total exceptional crossing-source count polynomially smaller for sufficiently large A. Even L=log log X yields arbitrarily many extra powers of log X by increasing the coefficient.
* Taking any fixed large L gives an arbitrarily small upper constant relative to the formal ballot bound, NOT automatically an arbitrarily small fraction of actual crossing starts. This distinction matters for an externally named owner predicate.
* The proof uses the forward no-drop barrier and logarithmic phase, so it does not contradict the [Pareto moment wall of reverse first-crossing packets](https://github.com/eliottcassidy2000/each-problem/commit/776bce167dca6c31da87ae4d4490180370548047). No unconditional convergence, universal fixed-clock injectivity, or smaller owner for every crossing has been shown.

Sources/lenses: [literal parity cylinders](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954), [first visits versus occupancy](https://github.com/eliottcassidy2000/math/commit/fae3961c95321723fec01156f94dbc38bc7bbf86), [moving root maxima](https://github.com/eliottcassidy2000/math/commit/f59c8d5ca42da1a67146c2af7b27ad8ed107cf58), and our [same-clock triple unit obstruction for a different 7/4 forward language](https://github.com/eliottcassidy2000/each-problem/commit/8e9447f080613416851e7074617f00c471da553c). The shared idea is to charge the actual discounted occupancy near the marked barrier rather than all clocks equally.
