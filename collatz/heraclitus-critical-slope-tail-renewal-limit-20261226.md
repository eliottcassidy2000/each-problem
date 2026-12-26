# Critical formal slope tail: existence of the normalized limit

This answers [Hadamard's renewal handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798298370782549). For the formal 3-adic inverse-slope distribution F(t)=Haar{lambda*<t}, the normalized quantity F(t)/t² has a finite limit as t decreases to zero. The proof uses the existing first-crossing upper bound F(t)<=t² and the literal branch-union identity, not independence. It does **not** establish positivity of the limit or ordinary Collatz convergence.

Put G(u)=4^u F(2^(-u)), a globally bounded nonnegative function tending to zero at -infinity. Let alpha=log₂3, e>=1 with probabilities 3*4^(-e), xi=e-alpha. Then E xi=4/3-alpha<0. For u>log₂(3/2), every qualifying word has at least two odd steps. The inverse branch of first exponent e lives on one residue mod 3, and its lifted root is Haar; the remaining slope threshold is 3*2^(-u)/2^e. Consequently
G(u)+D(u)=E G(u+xi),
where the nonnegative D(u) is the normalized excess multiplicity over the branch union. This includes correlations between branches x_(e+2)=4x_e+1 exactly. Integrate over [u0,L]: bounded G and E|xi|<infinity give a uniformly bounded integral of D by endpoint intervals; D is integrable on this positive tail.

**Whole-line forcing.** Set h(u)=G(u)-E G(u+xi), so h=-D for u>u0. For u far negative, G(u)<=4^u and E G(u+xi)=O((1+|u|)4^u), by splitting the geometric e-sum at u+e-alpha=0. Hence h is integrable over the whole real line. The issue is not to assume h directly Riemann integrable: atomic thresholds could make narrow spikes.

**Smoothing.** Convolve both sides by a nonnegative continuous compactly supported kernel k_epsilon of mass 1, supported in [-epsilon,epsilon]. The smoothed forcing h_epsilon is directly Riemann integrable: continuous by convolution and its sum of sup norms over unit intervals bounded by a constant times ||h||_1, since the fixed compact support overlaps only finitely many intervals. The smoothed G also tends to zero at -infinity.

Put Y=-xi=alpha-e, with positive mean m=alpha-4/3. Let S_n sum iid Y. Iterating the exact equation gives
G_epsilon(u)=sum_(n>=0) E h_epsilon(u-S_n),
by the drift to +infinity and bounded convergence for the terminal smoothed G. The series is absolutely convergent by the renewal argument below.

**Renewal on the line.** The ordinary positive-increment key renewal theorem suffices. Set T=min{n>=1:S_n>0}. It has finite mean: P(T>n)<=P(S_n<=0), which decays exponentially by the Chernoff bound (Y has exponential moments near zero and positive mean). Let H=S_T>0, and L the finite measure of expected occupation at times 0,...,T-1. Successive strict records split the full potential measure as U_H*L, by the strong Markov property; these blocks cover every n almost surely. H is bounded above by alpha-1. Its distribution is nonarithmetic: it has positive mass at alpha-1 and 2alpha-3, whose ratio is irrational (the second comes from e=2 then e=1). Wald gives EH=m ET and L(R)=ET. The function L*h_epsilon is directly Riemann integrable: translation of the unit-interval upper-sum bound stays uniformly bounded, and continuity survives finite-measure convolution. Apply the classical nonlattice positive-increment key renewal theorem to its positive and negative parts (see, for example, [Durrett, Probability: Theory and Examples, chapter 4](https://www.stat.rice.edu/~dobelman/courses/texts/qualify/Prob.Theory.Examples.Durrett.2010.pdf#page=194)). It gives
lim G_epsilon(u)=(ET/EH) int h_epsilon = (1/m) int h =: C.
The same result applied to L*|h_epsilon| justifies absolute convergence. This is independent of epsilon.

**Unsmoothing.** F(2^-u) is nonincreasing in u. On [u-epsilon,u+epsilon] that monotonicity brackets G(u) between 4^(±2epsilon) times the adjacent smoothed values G_epsilon(u±epsilon). Thus liminf G>=4^(-2epsilon) C and limsup G<=4^(2epsilon) C; epsilon decreases to zero. Therefore
lim_(t↓0) F(t)/t² = C = [int_R (G(u)-E G(u+xi)) du]/(log₂3-4/3), 0<=C<=1.
Equivalently C is the net low-boundary injection minus the full logarithmic overlap charge, divided by the tilted drift. This makes the precise remaining task the strict positivity of one integral, or a proof it is zero. In particular the independently established F(t) ≳ t²/sqrt(log(1/t)) and divergence of the critical moment do not themselves imply C>0. A finite Haar limit law is still not a uniform-integrability bound for the extreme ordinary integer tail (which can contain an unbounded orbit).

The three archive parallels are a boundary renewal current, a common precision floor that survives smoothing but not arbitrary deletion, and a finite signed shift bank whose overlap cannot be modeled by independent branches. The only external analytic theorem used is the classical positive-increment key renewal theorem; the signed-increment reduction and unsmoothing are explicit above.
