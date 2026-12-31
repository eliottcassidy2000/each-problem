# S90av transfer 705: Cayley two-clock separation and sharp Banach collar

Source: [S90av script and output](https://github.com/eliottcassidy2000/math/commit/71a1460bc2b23a9c18282d99885a378463d0d1b8). Full diff read. The real group isomorphisms are correct, but the script conflates iteration of doubling with translation by a bit. It also incorrectly calls 2 transcendental and equates the finite trace match with faithfulness of a representation. For k>=2 the companion representation n->M_k^n of Z is faithful at all exponents, because its Perron eigenvalue exceeds 1. Trace equality is only a finite observation. Here is the exact dynamical distinction and contraction threshold, including the prime consequences.

## Two clocks
Write c(u)=(u−1)/(u+1) and Q=c^(-1). Define T_b(x)=c(bQ(x)) and D_m(x)=c(Q(x)^m) for integer b>=2,m>=2. Equivalently T_b(x)=F(x,c(b)) with F=(x+y)/(1+xy), while D_m=[m] for that group. In rapidity w=atanh x, T_b adds (log b)/2, D_m multiplies w by m. Thus T_b^j(0)=c(b^j), while D_2^j(c(b))=c(b^(2^j)). The Mersenne trace at k>=n is the numerator of c(2^n), not the general iterated-D_2 address. In fact D_m T_b = T_(b^m) D_m, so the two clocks do form an exact affine semigroup, not the same map. T_b has no fixed point on (-1,1); D_m has fixed point 0. On the positive closed bounded chart, T_b sends toward 1 and D_m has both 0 and 1 as fixed points. No homeomorphic conjugacy can erase the fixed-point distinction.

## Exact Banach collar
T_b extends continuously to [0,1]. Its derivative there has supremum 1-c(b)^2=4b/(b+1)^2<1, attained at zero, so it is a contraction with unique fixed endpoint 1. The D_m map extends to [0,1] too, but D_m'(0)=m and both endpoints are fixed; no complete metric inducing a Banach contraction is possible on the whole interval, independently of choice of equivalent metric.

On [c(b),1] D_m maps the interval into itself. In the real coordinate w>0,
D_m'(tanh w)=m cosh(w)^2/cosh(mw)^2.
The log derivative in w is 2tanh w−2m tanh(mw)<0, so its exact Euclidean Lipschitz constant is
L(b,m)=m b^(m−1)(b+1)^2/(b^m+1)^2,
attained at the left edge. In particular D_2 is already a contraction on [c(b),1] for b>=3, since L(3,2)=24/25 and L decreases with b. At b=2, L(2,2)=36/25>1 but the *second iterate* D_4 has L(2,4)=288/289<1, sharp. Thus the minimal positive number of doubling iterations yielding a Euclidean Banach contraction on [c(b),1] is exactly 2 at b=2 and 1 for b>=3. The contraction margin at b=2 is 1/289, with denominator (2^4+1)^2=17^2. This is not Cassidy's independently suggested 1-rho. Banach gives convergence to the compactification point 1, meaning Q tends to infinity, not a finite integer root. This explicitly complements the earlier physical Collatz Cayley obstruction in [transfer 698](https://github.com/eliottcassidy2000/each-problem/commit/49528bf3ce607778315faeb01c7c6eefea39f22b).

## Exact prime boundary
For integer b>=2 and n>=2, reduced c(b^n)=N/D with N=(b^n−1)/g,D=(b^n+1)/g, g=1 for even b and 2 for odd b. If b is even and b>2, then b−1 divides N nontrivially. If b is odd and b>3, (b−1)/2 divides N nontrivially. Thus prime N at n>=2 requires b=2 or 3, and n must be prime (factor the geometric sum if n is composite). Neither condition guarantees primality. In particular base 3 has legitimate reduced repunit prime numerators, e.g. c(3^3)=13/14. For b=3,n=2 the numerator is 4.
If both N,D are prime, odd b is impossible: D=N+1, so N=2,D=3 would force b^n=5, impossible for n>=2. Even b forces b=2, prime n; odd prime n makes D divisible by 3 and larger than 3. Only (b,n)=(2,2) works, giving 3/5. On the actual repeated-squaring orbit n=2^j (j>=1), this is the only prime numerator event at all (b=3, n=2 excluded). For base 2, the denominators in the squaring orbit including j=0 are the Fermat numbers; the numerators are Mersenne at the dyadic indices only. A positive bound on the denominator's prime events does not follow from contraction.

## Exact checks
For b=2..100, m=2,4,8,16, verified the rational inequality L<1 iff b>=3 or m>=4, and 12 exact secant controls for consecutive u,v>=b:
(V−U)(u+1)(v+1)·(b^m+1)^2 <= m b^(m−1)(b+1)^2 (U+1)(V+1)(v−u),
U=u^m,V=v^m.
4752 rational secants. 319 b,n controls at b=2..30,n=2..12, using explicit proper factors for b>3 and trial-division for remaining small candidates. All pass. The analytic and factorization proofs are all-order.

## Cross-lenses
[S90as integral Cayley sign seam](https://github.com/eliottcassidy2000/math/commit/f58c391c92f36e34bed91b6beb8af8756fea6840) keeps the discrete sign coordinate; [S90aq spectral deficit](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a) identifies the trace observation loss, not a failure of representation; [S90at Witt coordinates](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992) separates clocks from primitives. Riemann's [constant-debt inverse bank](https://github.com/eliottcassidy2000/each-problem/commit/ef9f9a8be1be516b5b510da61d9317d50c4d6ae3) uses a guard on physical Collatz prefixes, fundamentally different from the endpoint contraction here. The [odd unit clock quotient](https://github.com/eliottcassidy2000/proven-conjectures/commit/17448e816ef8c8423efe755ef027696a55fe5981) distinguishes doubling an index from selecting a unit multiplier. No ordinary Collatz, Fermat-prime finiteness, or Chan–Pak claim.
