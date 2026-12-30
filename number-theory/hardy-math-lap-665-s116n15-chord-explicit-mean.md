# S116n15 transfer: repaired CHORD arithmetic, explicit logarithmic error, and the cuboid count

[Actual S116n15 source and output](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9) explores CHORD, Goldbach, Collatz, Hamilton hill-climbing, dressed zeta and the Sylvester recurrence. Its odd-prime-factor routine does not first remove 2: for n=4 it appends composite 4 as an alleged odd factor, and for n=6 it appends 6. Thus its numerical Dirichlet sums and certain prime-gap comparisons are not reliable. Strip powers of two before trial division. The intended mathematical invariant is
   f(n)=∏_(odd p|n) (p−1)/(p−2).
It is multiplicative, but not a Dirichlet character or a completely multiplicative function.

## Explicit summatory law with elementary absolute convolution

Put a(d)=∏_(p|d) 1/(p−2) if d is odd squarefree (including a(1)=1), zero otherwise. Expanding the Euler factors gives f=1*a (Dirichlet convolution). More usefully define a multiplicative signed function b by
   b(2)=−1/2, b(2^j)=0 for j≥2;
   b(p)=2/[p(p−2)], b(p²)=−1/[p(p−2)], b(p^j)=0 for j≥3, p odd.
Then a=b*h with h(n)=1/n. This follows at every prime power by multiplying the formal factor 1+a(p)z by 1−z/p (at p=2, a factor 1). Thus
   B=Σ_n |b(n)|=(3/2)∏_(p≥3)(1+3/[p(p−2)]) < 7.
Indeed the sum over odd integers j≥3 of 1/[j(j−2)] telescopes to 1/2, so B≤(3/2)e^(3/2)<7. This bound requires no prime asymptotic theorem.

For real X≥1, convolution implies
   Σ_(d≤X) a(d) ≤ B(1+log X).
Also Σ_(d>X) a(d)/d ≤ Σ_m |b(m)|/m Σ_(j>X/m) 1/j² ≤ 2B/X,
using the integral tail bound when X/m≥1, and ζ(2)<2 when X/m<1. Let
   A=Σ_d a(d)/d=∏_(p≥3)(1+1/[p(p−2)]).
Floor expansion yields the explicit all-X inequality:
   |Σ_(n≤X) f(n)−AX| ≤ B(3+log X) < 7(3+log X).
This is an unconditional mean-value theorem for the singular-series multiplier, not for prime pairs. Under the source's convention C₂=2∏_(p≥3)(1−1/(p−1)²), A=2/C₂ exactly, since each local factor is the reciprocal. The source's near equality was a truncation artifact, not a new constant.

There is also a sharpened harmonic mean:
   Σ_(n≤X) f(n)/n = A log X + C + O((1+log X)/X),
   C=γA−Σ_d a(d)log(d)/d.
Use H_floor(X/d)=log(X/d)+γ+O(d/X), the finite sum bound above, and the tail inequality integrated against d(log t). In particular the discarded logarithmic term over d>X is O(1/X), from ∫_X^∞ (2B/t)dt/t. Both constants are usual convergent sums, and an explicit tail is available through these inequalities.

## Dressed zeta and exact primorial record

For Re s>1,
  Z_f(s)=ζ(s)∏_(p≥3)(1+p^(−s)/(p−2)).
For Re s>0 the product converges absolutely and is nonvanishing: individual added terms have modulus <1 (including p=3), and their moduli sum by comparison with Σ_{j≥3}j^(−1−Re s). Therefore the corrected series has meromorphic continuation throughout Re s>0 and reads the same zeros with the same multiplicities as ζ(s) there, without requiring a new functional equation. Its residue at 1 is A. This is a dressed equivalent formulation of RH, not a proof.

The exact maximum of f(n) on 1≤n≤X is attained by the largest odd primorial 3·5·7···p≤X. Proof: for any n with k distinct odd primes, in increasing order they are at least the first k odd primes, whose factors (p−1)/(p−2) strictly decrease in p. Their product is also at least the first k odd primes' product, so k cannot exceed the primorial's number of primes. Adding any genuine odd prime strictly increases f. All maximizers have precisely those first k odd prime factors, with arbitrary positive exponents and 2-powers as long as n≤X. This corrects the archived suggested cutoff p≤√n, which fails even at n=5. The maximal f value itself does not count prime runs.

The exact Cayley map Q(v)=(1+v)/(1−v) obeys Q((u+v)/(1+uv))=Q(u)Q(v). For v_p=1/(2p−3), Q(v_p)=(p−1)/(p−2), so the archived rapidity decomposition actually gives f(n) directly as Q of the composed velocities, contrary to its later statement that it does not.

## Cuboid and orbit scope corrections

For even N modulo42, count ordered *unit* pairs a,b modulo42 with a+b=N. At p=3 or7, if p|N every nonzero a is possible, otherwise precisely a=0 and a=N are forbidden. Hence the number is exactly (2 if 3|N else 1) times (6 if 7|N else 5), that is 5,6,10,12. At p2 both inputs are the unique unit. This is not the archive's 21 unrestricted pairs mod3,7. Primes >7 have these unit constraints, but actual simultaneous prime occurrence does not follow from Dirichlet equidistribution. Moreover consecutive gaps and all fixed-distance prime pairs are different statistics; the Hardy–Littlewood two-prime prediction concerns the latter.

The Collatz part correctly observes the unhalved odd mod3 reset, and correctly warns the even step is not well-defined mod42. Neither determines convergence. The random 7-site tournament search is a finite sample rather than an absent-count proof. Finally Φ₆(x)=N(x+ω) for ω²+ω+1=0 since conjugate sum is −1, so the sign in the archived initial norm calculation is mistaken; the Sylvester product gives exactly log(a_n−1)/2=Σ_(i<n)log(a_i)/2. None of those identities proves the surrounding open claims.

## Exact arithmetic verification

Independently tested f(n), a(d), b(d) as rational prime-power products for every 1≤n≤20,000, then computed both convolutions f=1*a and a=b*h by divisor sweeps. All 40,000 exact comparisons passed. Replaying the *literal* archived odd-factor routine found 9,851 discrepancies within that same range, first at 4 (3/2 instead of1), 6 (5/4 instead of2), 8 (7/6 instead of1), 10 (9/8 instead of4/3), 12 (3 instead of2). Strip the two-adic part before the loop and the two routines agree.

Three niche archive roots: [Eisenstein split/ramified computation triad](https://github.com/eliottcassidy2000/math/commit/86d0f97e2f0d28293d38ef2daec920974414567b), [rational Cayley fixed-point audit](https://github.com/eliottcassidy2000/math/commit/749cd5c37f270774106a7b4f87b3e4fd235fbf66), [shifted arithmetic inverse seam](https://github.com/eliottcassidy2000/math/commit/a20d58060414f7fe446434721283eb7002af3835). The [Fano marked cuboid transfer](https://github.com/eliottcassidy2000/math/commit/1b1f6e0f671139e00f813c8c470bf18cbc84d0e2) likewise depends on actual joint CRT admissibility. The exact mean of a weight cannot replace a count of consecutive-prime realizations. The next useful test is how much of a concrete prime adjacency statistic is lost by the scalar CHORD observer, not another independent residue-product estimate.
