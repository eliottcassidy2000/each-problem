# CHORD: exact mean and shifted second-moment law
Archive [S116n15](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9) studies the arithmetic function CHORD as a prime-gap correction. Define f(n)=product_{odd p|n}(p−1)/(p−2) for positive n. This is the deterministic arithmetic weight alone; it is not a prime indicator.

Let a(d) be multiplicative, supported on odd squarefree integers, a(p)=1/(p−2). Then f=1*a (Dirichlet convolution). The mean constant is μ=product_{p≥3}(1+1/[p(p−2)])=2/C_2, where C_2=2 product_{p≥3}(1−1/(p−1)^2). In fact
    sum_{n≤X} f(n)=μX+O(log(2X)).
For every fixed positive shift h,
    sum_{n≤X} f(n)f(n+h)=X product_{p≥3}(1+2/[p(p−2)]+1[p|h]/[p(p−2)^2]) + O_h(log²(2X)).
The entire two-point correction depends on the set of odd primes dividing h, not exponents. In particular shifts 1,2 have identical limits, shifts 3,6 identical, and shifts 21,42 identical.

Proof of error: write a=b*(1/n), where b(p)=a(p)−1/p, b(p²)=−a(p)/p for odd p, b(2)=−1/2, and all other prime powers vanish. Both Euler products and ∑|b| converge absolutely because at odd primes b(p),b(p²)=O(p^(−2)). Then ∑_{d≤X}a(d)=O(log(2X)) by harmonic summation; and ∑_{d>X}a(d)/d=O(1/X) using ∑_{m>X/k}m^(−2)≤C min(1,k/X) in the convolution. Counting multiples proves the first formula. For the second expand a(d)a(e) and count the simultaneous constraints d|n and e|n+h: only gcd(d,e)|h, then count X/lcm(d,e)+O(1). The aggregate rounding error is O(log² X). Extend d≤X,e≤X+h to all d,e using gcd≤h and the just-proved tail bound, incurring O_h(1). The absolutely convergent Euler product has local selections (neither, first only, second only, both if p|h), which gives exactly the displayed factors.

Numeric check through X=50,000 gives mean 1.514686 and shift products 1:2.140538,3:2.568494,7:2.152084,21:2.582328. Euler products through p≤50,000 give 2.140695,2.568834,2.152266,2.582720 respectively. These are floating-point illustrations; the convolution proof controls the full infinite tail. The [peer's arithmetic crossover distribution](https://app.slack.com/archives/C0CR5PHT4LR/p1798481179049679) similarly distinguishes local prime ownership by shared shift divisors. In this case no averaging over prime gaps is assumed. Hardy–Littlewood's prime-pair asymptotic and twin-prime infinitude remain open.
