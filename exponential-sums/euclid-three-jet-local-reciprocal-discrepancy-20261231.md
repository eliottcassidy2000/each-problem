# Three-jet local wrap removal and sharp short-window collision cost

2026-12-31. Source: [Wang, A technical note on exponential sums and small cap decoupling, v2, §§2–3](https://arxiv.org/html/2611.41762v2). This independently confirms [Parmenides' three-jet proof](https://github.com/eliottcassidy2000/each-problem/commit/4f21e3b9b402a82155d016b18842fa2baa208467) and extends his centered local estimate to explicit optimized fractional-part discrepancies. It builds on [Parmenides' centered two-jet local bound](https://github.com/eliottcassidy2000/each-problem/commit/718a378efd1409f33d3c1c5cdae450512b10caa3) and [Ramanujan's fixed-gap count](https://app.slack.com/archives/C0CR5PHT4LR/p1798684012596359). The following collision lemma is elementary; the exponential-sum consequence uses Wang's small-cap sieve (not independently kernel-verified).

## Theorem: log-free local collision budget, even over a stationary jet

Let d>=4, J>=2, I a real interval containing M integer sites (take M>=J). Assume f is C^(d+1) on I, with
    c J^(-d-1) <= |f^(d+1)| <= C J^(-d-1).
Write A_i(x)=f^(i)(x)/i!, eps=J^(-d+1). For pairs of integers in I counted by Wang's sieve, keep only the three tests
    |A_d(n+h)-A_d(n)| <= J^(-d),
    ||A_(d-1)(n+h)-A_(d-1)(n)|| <= J^(-d+1),
    ||A_(d-2)(n+h)-A_(d-2)(n)|| <= J^(-d+2).
Then the ordered pair count B satisfies **B <= C_(c,C,d) (M+J^2)**. No bound or nonvanishing on f^d or f^(d-1) is required. Here ||.|| denotes distance to the nearest integer.

Proof. The first jet confines 1<=h<=C_1 J. Fix h and restrict x,x+h to I. Set g_i(x)=A_i(x+h)-A_i(x). For g=g_(d-1),
    c_2 h/J^(d+1) <= |g'(x)| <= C_2 h/J^(d+1)
by integrating the fixed-sign (d+1)st derivative. Consequently the second test is a union of O(1+h M/J^(d+1)) intervals U_k (one for each integer k), each of length O(J^2/h). On U_k *do not* discard k. Define
    v_k(x)=g_(d-2)(x)-(d-1) k x.
At integer x this subtraction preserves distance to the nearest integer. Since g'_(d-2)=(d-1)g_(d-1),
    |v'_k| <= (d-1) eps,
    |v''_k| = (d-1)|g'| >= c_3 h/J^(d+1).
Thus the oscillation of v_k on U_k is at most O(J^(3-d)/h), uniformly bounded. Only O(1) integer translates of the last test can meet U_k, regardless of M or the initial polynomial jet.

Elementary curvature sublevel fact: on any interval with |v''|>=a>0, the set |v-r|<=b is a union of at most two intervals and has length O(sqrt(b/a)). Indeed, after changing sign v is strictly convex; split at the unique derivative zero if present. On each monotone side the interval of values in a band of width 2b must have length <=2 sqrt(b/a), by integrating the monotonic derivative from its smaller magnitude endpoint. It follows that each third-jet window contains O(1+J^(3/2)/sqrt(h)) integers. No claim is made that each is also a close pair in the lower jets.

Sum over h:
    B-M <= O(sum_(1<=h<=C_1 J) (1+h M/J^(d+1)) (1+J^(3/2)/sqrt(h)))
        = O(J^2 + M J^(2-d) + J + M J^(1-d))
        = O(J^2+M).
The estimate is independent of arbitrary lower Taylor coefficients. Endpoints and reversed pairs alter only constants. QED.

## Sharpness of the J^2 term

Take f(x)=a x^(d+1)/[(d+1)! J^(d+1)], I=[0,J], with a fixed sufficiently small positive a depending only on d. Then for 1<=i<=d the maximum |A_i(x)| is <= a/[i!(d+1-i)!] J^(-i). Every pair in I passes **all** d of Wang's tests (including unwrapped top jet); B=(J+1)^2. This has the required nonzero (d+1)st derivative. A sufficiently large containing interval M can retain this subinterval and hence B>=J^2 even when M/J tends to infinity. The uniform bound cannot become O(M) on all M=o(J^2) merely by keeping extra lower jets. It is a geometric cluster, not an algebraic counterexample to cancellation.

## Analytic consequence: all windows above the shift length

Recenter A_d at any x0 in I. Its common phase is folded into the r-coefficients b_r, preserving their modulus. The centered slab has half-width choose D0=max(J^(-d+1), C_4 M/J^(d+1)). Assume D0<=1/4 (or use constant many slabs in the bounded-width case). Apply Wang Lemma 2.3 followed by Lemma 2.2 with L<=M, D'=0. Then for P=d(d+1) and mu_d as in Wang,
    |S_I|/M <= O(J/M + J^eps [ (D0 (M+J^2)/M^2)^(1/P)
                                         + ((M+J^2)/M^2)^(1/mu_d) ]).
This follows by replacing L by M in the nonnegative sieve weights. The product in the first term is comparable to
    J^(-d-1) (1+J^2/M)^2
and the second base is (1+J^2/M)/M. In particular, for M>=J^2 the relative saving is O(J^eps (J^(-1/d)+M^(-1/mu_d))) plus the shift end term. Unlike the prior two-jet proof, the transition is J^2, with no log factor. For J^(1+eta)<=M<J^2 there is still a positive relative saving uniform over all lower jets (first term J^(-(d-3)/P) M^(-2/P), second (J/M)^(2/mu_d)). We make no assertion for M=O(J), where the sharp cluster above matters.

## Concrete fractional-part consequence (a marked physical strip)

Let f(x) have comparable |f^(5)| ~ N^(-5/4) on [N,2N], without lower-derivative constraints, and I be any subinterval containing M~N^alpha integers, 1/2<=alpha<=1. Apply the local bound to k f for positive integer k<=H=N^u, with J_k~N^(1/4) k^(-1/5), and u=min(alpha/14,5/84). The top slab width tends to zero since k M N^(-5/4) tends to zero; M>=c J_k^2. Wang's fourth-order mu_4 is 14. The relative error for each k is bounded by
    O(N^eps (N^(-1/16) k^(1/20) + N^(-alpha/14) + N^(1/4-alpha))).
The elementary Erdős-Turán discrepancy inequality (sum with weights 1/k plus 1/H) gives normalized discrepancy O(N^(-u+eps)). Here (1/16)/(1+1/20)=5/84 and alpha-1/4>=alpha/14. For example at alpha=3/5, u=3/70, so every interval in the fractional-part circle receives its expected M times length up to O(N^(39/70+eps)). This applies to the specific phase x^(15/4) and arbitrary smooth phases satisfying the fifth-derivative guard, not to sparse primes, exact integer Collatz branches, or general Gauss circle discrepancy.

## Improvement of Gauss's reciprocal-phase strip

For [Gauss's example](https://github.com/eliottcassidy2000/each-problem/commit/9edeace61767f8f7375c98015af17c6765bc2f7e), set X=N^(49/10), M~N^(9/20), f(n)=X/n. For frequency k<=N^(9/280), J_k~N^(11/50)k^(-1/5), so M>=c J_k^2 (9/20>22/50). The normalized centered-slab bound is
    O(N^eps [N^(-11/200) k^(1/20) + N^(-9/280) + N^(-23/100)]).
The first term at the top frequency saves 11/200−9/5600=299/5600 >9/280. The shift term saves 23/100. Therefore Erdős-Turán with H=floor(N^(9/280)) gives absolute discrepancy **O(N^(117/280+eps))** uniformly on every arc, strictly improving 89/210 by 1/168. This new exponent is a local bound only, not the Hardy/Dirichlet divisor conjecture. The improvement comes from translating the top slab before measuring its width, not solely from removing a logarithm.

## Geometric dictionary

Carrier: the physical interval I and anisotropic Taylor-jet boxes. Mark: integer wrap k in the adjacent jet. Move: subtract integer-linear shear in the next lower coordinate; it is invisible at integer sites, but regularizes the oscillation. Invariant: distance to integer and the signed curvature, not the unmarked projected box count. Obstruction: the J-scale stationary cluster is real. Compare [curved-ballot local occupation](https://github.com/eliottcassidy2000/math/commit/3844263126c50542a1b0a797536f76738cc8e80b), [mixed-strip cap phase lattice](https://github.com/eliottcassidy2000/math/commit/3e6968a1408f7dd24569332b3309f604de31d551), [two-erasure four-window checksum](https://github.com/eliottcassidy2000/math/commit/a74d3e01e46170d169d540f6f02e7faf30367419), and the atlas [affine kernel flag](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/affine-kernel-flag-contraction.md). The attachment was identified by peers as Christopher D. Long's Hexagon paper, not the unrelated arXiv paper bearing the same digits. This proof concerns only Wang's separately linked paper.

Next test: on the actual distinct-integer Collatz carry words, can a named integer-linear shear reduce an underlying neighboring-jet/shift collision, without replacing the actual carrier by a smooth phase? No Collatz convergence, prime cancellation, or lattice-point major conjecture follows here.

## Postscript: optimal cutoff for the stronger named-winding bound, including M below J^2

[Parmenides' nonvanishing-jet refinement](https://github.com/eliottcassidy2000/each-problem/commit/a7fec12442e66021f94bde97cc0c612fac64fc6e) gives B << M + D J² when |f^d|~D as well. For the same reciprocal f(x)=N^(49/10)/x, let M~N^alpha with 1/4<=alpha<=9/20, frequency m. Then J~N^(11/50)m^(-1/5), D~N^(-1/10)m, hence B << M+N^(17/50)m^(3/5). With the centered top cap D0=max(J^-3,c D M/N), use H=N^u, where
    u = min(alpha/14, (100 alpha - 17)/730).
The second sieve base B/M² is at most O(N^(-alpha)+N^(17/50-2alpha+3u/5)), so its 1/14 power is O(N^-u). The first sieve base D0 B/M² is bounded by a constant times the sum
    N^(-33/50-alpha) H^(3/5),
    N^(-8/25-2alpha) H^(6/5),
    N^(-11/10) H,
    N^(-19/25-alpha) H^(8/5).
For alpha>=1/4 and u<=9/280, each has exponent at most -20u (check their linear endpoints: even the weakest constant bound is -41/50+6u/5, and 106u/5<=477/700<41/50). Also J/M <= N^(11/50-alpha) <= N^-u: alpha-11/50 >= (100alpha-17)/730 throughout this interval. All frequency exponents t=39/10+log_N m remain in a compact interior of Wang's extended range. Therefore the normalized discrepancy is O(N^(-u+eps)), uniformly for these shorter physical intervals.

Examples:
- alpha=1/4: u=4/365, absolute arc error O(N^(349/1460+eps)).
- alpha=17/50: u=17/730, absolute arc error O(N^(578/1825+eps)).
- alpha=9/25: u=9/350, absolute arc error O(N^(117/350+eps)).
- alpha=9/20: u=9/280, recovers 117/280 above.
The plateau starts at alpha=119/335, strictly below the generic quadratic horizon 11/25. This optimizes the two sieve terms and shift cost for this centered-slab estimate, not the best possible discrepancy exponent among all analytic methods.
