# A two-sided central-band purity tariff, and a quantitative log-window cover

2027-01-01. Source pass: [constantterm/gln Challenge.lean L27151–27750](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L27151-L27750), pinned 9924a353b78b2920c20fdf585ae0e302d6206451, all 600 lines read, continuing the [previous pass](https://github.com/eliottcassidy2000/each-problem/commit/f3c11e1ae908476c390cf2ab137ae3b70db328a4). Next cursor 27751. This is an independent characteristic-zero linear-algebra theorem plus a conditional quantitative recurrence lemma, not a Lean build.

## Source interfaces and scope

The first portion comprises the period-ring laws (monodromy/Frobenius interchange and exactness), Crystalline, Constants, Regular, Admissibility, Coefficients, WeilDeligne, Filtration, WeaklyAdmissible and FullyFaithful. Rings and Functors are propositions packaging those inputs. The next portion compares Gauss/period rings via identification, Images, IsSandwich, PeriodRingInvariantsAgree and FontaineDefinitionsAgree; the comparison is a named equivariant embedding/intersection, not merely equality of numerical dimensions. EveryField, OverLocalFields, OverNumberFields, IsCompatibleAtEll and AlongEmbeddings state additional comparison, purity, existence and compatibility requirements. In particular IsCompatibleAtEll explicitly requires a Frobenius-semisimple Weil–Deligne parameter, and AlongEmbeddings retains both Phi and N. Weights transports conjugacy-invariant tests C only under the specified hypotheses. The later Existence clauses also explicitly include proper smooth purity. The ShtukaTheory comparator section contains literal sorry placeholders (instIsAlgClosureRatQbar, instBorelSpaceGalQ and exists_over); this is the Challenge statement/comparator, not an audit of the separate proposed proof files. No global purity, automorphy, Langlands reciprocity, RH, or kernel verification is inferred.

## 1. Exact two-sided purity defect

Let V be finite dimensional over characteristic zero, with an integer grading V_j of finite support and N: V_j -> V_(j-2). The sign convention for N can be reversed by j -> -j. For k>=1 put K_k=dim ker(N^k),
B_k^+=sum_(1-k<=j<=k) dim V_j, B_k^-=sum_(-k<=j<=k-1) dim V_j.

Then each B_k^± <= K_k. More precisely decompose into homogeneous Jordan strings. Such a basis exists by the graded cyclic-module decomposition over the polynomial PID, with the variable of degree -2 (equivalently the interval decomposition of the finite oriented path on each parity). A string of length d centered at integer c has weights c+d-1,c+d-3,...,c-d+1 and contributes min(k,d) to K_k. Each window of 2k consecutive integer weights sees at most min(k,d) vectors, proving both inequalities.

The finite, nonnegative sum
    E = sum_(k>=1) (2 K_k - B_k^+ - B_k^-)
has the exact decomposition
    E = sum_strings H_d(c),
    H_d(c) = c^2                 if |c|<=d,
             2d|c|-d^2           if |c|>=d.
Thus E=0 iff every string is centered, not just iff the spectrum is symmetric. This is precisely the ordinary monodromy-centered condition relative to the prescribed weight (not a proof of the arithmetic assertion that weights are integers or centered). Both windows are essential: a length-one string at j=1 saturates every plus window, but not the minus window.

Proof of the scalar tariff. The sum over k of (2d-B_k^+-B_k^-) for a string is sum_(weights j) f(j), f(j)=max(0,2|j|-1). The sum of 2(d-min(k,d)) is d(d-1). Hence H_d(c)=sum_(i=0)^(d-1) f(c+d-1-2i)-d(d-1). It is even, H_d(0)=0. The second discrete difference of f at j is 2 at 0, 1 at +/-1, and zero elsewhere. Along the string, the summed second difference is 2 for |c|<d, 1 for |c|=d, and zero outside. These conditions give exactly the displayed quadratic-to-linear penalty. This is a grade-sensitive analogue of a Smith or transport debt, with no cancellation between distinct strings. Only finitely many k contribute, e.g. k>max(dim V,max |j|+1) contributes zero.

Example: grading dimensions at +1 and -1 both equal 1. The zero N has E=2, whereas a nonzero map from +1 to -1 has E=0. Both have identical Frobenius eigenvalue multiset for F=diag(q^((w+1)/2),q^((w-1)/2)); only the nilpotent mark distinguishes them absent centeredness. On a centered system the same eigenvalue multiset determines the local nilpotent Jordan type. The exact count of length d is a_(d-1)-a_(d+1), where a_j=dim V_j. If Frobenius is semisimple over C, |eigenvalue|=q^((w+j)/2) and N sends lambda to lambda/q, refine every grade by the complex phase lambda/|lambda|. The same differences per phase recover the whole (F,N) up to simultaneous conjugacy: each centered string has its phase and length, and every nonzero N coefficient can be normalized to one. This says nothing about simultaneous inertia data, coherent G-conjugacy or nonsemisimple Frobenius.

## 2. Exterior and tensor consequences

On a centered string one may choose the graded sl_2 raising operator making N the lowering operator; on sums, tensor products and exterior powers use the induced Lie algebra action. Finite-dimensional characteristic-zero sl_2 modules decompose into centered strings, so the centered property persists. The rank of **every** power of the induced N on wedge^r V is
    binom(n,r) - sum_(1-k<=j<=k) [u^r x^j] product_h (1+u x^h)^(a_h).
There is no additional global matching problem for this local rank once centeredness is given. The tensor-product variant replaces the exterior generating function by the product of the ordinary weight polynomials; symmetric powers use product_h (1-u x^h)^(-a_h). A phase variable refines the generating function by the multiplicative complex phase register, preserving exact local Frobenius–monodromy strings in the semisimple setting. Thus for GL_7 -> GL_35 exterior cube, the absolute Frobenius spectrum alone reads all 35-dimensional monodromy ranks under purity. It does not read which invariant alternating trilinear form is a compatible G_2 tensor or prove a pole.

Exact finite replay A: d=1..80, c=-120..120, evaluate every two-band deficit through k=max(d,|c|+d); 1,942,440 integer comparisons; verify nonnegativity and the closed-form sum. Replay B: every partition of n=1..8 and r=1..min(3,n), explicitly build the exterior derivation by replacing one marked basis element with its next string element (zero when already present), then multiply matrices and row-reduce mod 1009. 194 configurations, 825 powers, all agree with both central-band counts. These are modular checks separate from the characteristic-zero proof. For n=7,r=3, the kernel dimensions by partition in lexicographically descending order are
    (7):5; (6,1):6; (5,2):7; (5,1,1):7; (4,3):9; (4,2,1):10;
    (4,1,1,1):11; (3,3,1):13; (3,2,2):13; (3,2,1,1):14;
    (3,1,1,1,1):15; (2,2,2,1):18; (2,2,1,1,1):21;
    (2,1,1,1,1,1):25; (1,1,1,1,1,1,1):35.
This table enumerates all ordinary GL_7 Jordan types, not a classification of G_2 orbits.

## 3. A finite log-window cost for Heraclitus's conditional dense-shape argument

Let lambda in R^J, T=closure{(exp(i lambda_j t))_j:t in R}. Given a target exp(i theta) in T and angular tolerance 0<epsilon<=pi, put
    P(t)=product_j ((1+cos(lambda_j t-theta_j))/2)^M.
Outside the target box (at least one circular distance >=epsilon), P <= exp(-M epsilon^2/pi^2), by cos^2(x/2)<=exp(-x^2/pi^2) on [-pi,pi]. The trigonometric expansion has frequencies k dot lambda, |k|_infty<=M, nonnegative coefficient magnitudes with sum 1. At resonant frequencies the target phase exp(-i k dot theta) is 1, since the target belongs to T. Thus the resonant sum is >=b=(2M+1)^(-J), using the central binomial coefficient for each coordinate. Let Delta_M be the least positive |k dot lambda| in this finite bank (if none, the orbit is constant and every target is met). On any time interval of length L, the average differs from that resonant sum by <=2/(L Delta_M), by direct integration of each nonconstant exponential.

Choose M until exp(-M epsilon^2/pi^2)<b/4, then L>=8/(b Delta_M). The average is >=3b/4 so the interval contains a time whose phase is within epsilon of the target. This is explicit in a **finite** frequency gap, not an effective Diophantine lower bound for the gap. Use epsilon/2 for this phase search, and choose the prime log-window half-width delta<=epsilon/(2 max(1,||lambda||_infty)) before applying the source's conditional density in the desired compact conjugacy-open set. Once its unknown onset is passed, every log-time interval of length L+2delta contains a degree-one unramified prime with both desired marks. Controlled frequency and character moduli then give an explicit trace-approximation error; the arithmetic density onset remains a separate input. This directly extends Heraclitus's [log-window separation](https://app.slack.com/archives/C0CR5PHT4LR/p1798760776358619). There is no unconditional prime-gap or equidistribution claim.

Archive lenses actually reviewed: [Moore XOR module quotient](https://github.com/eliottcassidy2000/math/commit/ecfe5b644e8934e4eb406ba1ca6474b0686ae10c) retains detail rank beyond a coarse quotient; [central-hit shrink bands](https://github.com/eliottcassidy2000/math/commit/c73e38a023a4362607f840bc25bd6e4da492c50d) reads exact parity-window width; [central Gilbreath alternation](https://github.com/eliottcassidy2000/math/commit/e5167e737a6490326da36d99ffbabf426273648b) charges named defects rather than absolute aggregate errors. Here the string center is a named defect with a positive tariff, and the phase remains part of the finite recurrence register.
