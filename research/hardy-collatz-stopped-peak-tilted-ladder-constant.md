# Stopped Collatz peak: the fair-parity model's exact tail constant

This sharpens [Euler's two-sided peak law](https://app.slack.com/archives/C0CR5PHT4LR/p1798462851023489). It is an application of classical Cramér–Lundberg theory, not a new general random-walk theorem. The mathematical constant concerns the limiting fair-parity walk; relating it to a physical growing-target orbit uses the prior stopped-peak convergence result, and does not establish anything about the entire orbit.

Let X_i be independent with values 1/2,3/2, each probability 1/2. Let Z=max_{j>=0} product_{i<=j} X_i. The exact asymptotic is
Pr(Z>=H) ~ C/H,
with 0.8318375685221 < C < 0.8318375685223.

Proof: S_j=sum log X_i. The exponential martingale e^S_j changes measure to Q with probabilities 1/4,3/4 respectively. Under Q the drift is (3/4)log3-log2>0; under the original law it is negative. For tau_b=first j with S_j>=b, sum the individual stopped-path probabilities to get
Pr(tau_b<infinity)=e^-b E_Q[exp(-(S_tau_b-b))].
No independence between crossing time and overshoot is presumed.

Under Q let D=S_T where T=first j>=1 with S_j>0. Strict ascending ladder heights are iid copies of D and form a renewal sequence. They lie in (0,log(3/2)] and are nonarithmetic: D can equal log(3/2) on a single up-step, or 2log(3/2)-log2 on a down-up-up path, and those numbers have irrational ratio by independence of log2 and log3 over Q. The standard nonarithmetic overshoot renewal theorem, e.g. the framework of [Doney–Maller, Cramér's estimate for a reflected Lévy process](https://projecteuclid.org/journals/annals-of-applied-probability/volume-15/issue-2/Cram%C3%A9rs-estimate-for-a-reflected-L%C3%A9vy-process/10.1214/105051605000000016.pdf), gives the limiting excess density Q(D>x)/E_Q D. Taking the bounded continuous exponential test yields
C= E_Q(1-exp(-D))/E_Q D.
The same limit applies to the weak crossing convention, by the nonarithmetic renewal theorem (exact-hit masses tend to zero). It replaces the crude [2/3,1] bounds on H Pr(Z>=H) by a sharp asymptotic and an exact, reproducible ladder-height expression.

## Rational interval calculation

At step t with k ups, S_t=log(3^k/2^t). Store only surviving (t,k) weighted counts under Q, integer weights 1 for down and 3 for up, denominator 4^t. If 3^k>2^t, absorb and record D at this cell. At N=700, 259 cells absorb and surviving mass is approximately 1.07627934523028e-14. For all remaining paths, both D and 1-exp(-D) are between 0 and 1/2. Use rational lower/upper approximations to the logarithm and numerator on absorbed cells. For p=3^k,q=2^t, z=(p-q)/(p+q) in (0,1/5], log(p/q)=2 sum_{i>=0} z^(2i+1)/(2i+1). Retain 14 terms; the remainder is at most 2 z^29/[29(1-z²)]. Round outwards after scaling by B=10^18. The other integrand is rational 1-q/p and can be rounded directly. Here is a complete replay using exact integer/rational arithmetic.

```python
from fractions import Fraction
N=700; B=10**18; Z=4**N
live={0:1}; nl=nu=dl=du=0
for t in range(1,N+1):
    nxt={}
    for k,w in live.items():
        for j,weight in ((k,w),(k+1,3*w)):
            p=3**j; q=2**t
            if p>q:
                mass=weight*4**(N-t)
                f=B*(p-q)//p
                nl+=mass*f; nu+=mass*(f+1)
                z=Fraction(p-q,p+q)
                series=2*sum((z**(2*i+1)/(2*i+1) for i in range(14)),Fraction(0))
                rem=2*z**29/(29*(1-z*z))
                lower=B*series; upper=B*(series+rem)
                dl+=mass*(lower.numerator//lower.denominator)
                du+=mass*((upper.numerator+upper.denominator-1)//upper.denominator)
            else:
                nxt[j]=nxt.get(j,0)+weight
    live=nxt
tail=sum(live.values())
nu+=tail*(B//2); du+=tail*(B//2)
lo=Fraction(nl,du); hi=Fraction(nu,dl)
assert Fraction("0.8318375685221")<lo<=hi<Fraction("0.8318375685223")
```

Numerical display of the resulting bounds: 0.831837568522153 and 0.8318375685221816; width approximately 2.8646e-14. The rational inequalities, not floating-point acceptance, are the certificate.

## Scope and cross-connections

If P_M is the stopped physical peak divided by its starting integer and the prior growing-target convergence in law P_M -> Z applies, then at continuity thresholds H the limiting tail probabilities equal those of Z. Thus the iterated limit (first M->infinity then H->infinity at continuity thresholds) is C after multiplying by H. This is not a uniform-in-growing-H physical tail estimate or a Collatz resolution. The recent [literature audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798462935652959) identifies an existing natural-density polylog descent preprint, so no novelty claim is made for that descent mechanism.

Three past lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872). The tilt turns a rare upward crossing into a positive-drift process, and the ladder law retains the exact crossing overshoot rather than replacing it with an average height.
