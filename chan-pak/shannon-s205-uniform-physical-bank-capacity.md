# Uniform parity-shift capacity for growing one-apex join banks
Rotation 133/5413, S205 (Nov06). Source [S82 scope audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session205_apex_scope_audit_20261106/S82_SCOPE_CORRECTION.md) and [finite O/Z arithmetic reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session205/finite-oz-tail-bank/ARITHMETIC_REDUCTION.md). The dated audit inspected the historical 2^30 run; the later S82 addendum reports coverage to 2^35 (not independently rerun here). This is a stronger uniform first-moment theorem, not all-order coverage.

Write g(0)=1, g(2v+1)=g(v), g(2v)=g(v)+v+(v mod2), e(v)=1 if v is even, else 0. Let a,c>=1, b>=0, X>=1, and Phi(v)=a g(v)-b e(v)+c(1+v).
Define
M_o=(X/a) ln(1+a/(2c)),
M_e=((X+b)/a) ln((c+a)/(c+a/2)).
These are the exact leading contributions from odd and even input lanes, respectively.

## Theorem A
Uniformly in all these parameters,
#{v>=0:Phi(v)<=X}=M_o+M_e+O(1+sqrt(X/c)+sqrt((X+b)/(a+c))).
One also has the alternative bound on the error
O( 1+sqrt((X+b)/(a+c)) + (1+sqrt(X/(a+c))) log(2+X/c)).
Both implied constants absolute; take the better. In particular, for the physical range b<=a we recover the archived unshifted main X/a ln(1+a/c) with error O(1+sqrt(X/c)), *uniform in a*, and with the sharper alternative O((1+sqrt(X/(a+c))) log(2+X/c)) when a dominates c.
The S205 b/c counterexample is repaired not by an error-charge proportional to b, but by transporting the full shift into the even main term.

## Proof: solve the even lane at its physical slope
For v even and positive, let rho(v) be the complemented radical inverse of the bits below its top leading 1. The archived S82 digit identity gives
1/2<=rho(v)<1, 1<=g(v)-v rho(v)<=O(log(2+v)).
The lower bound on rho is exactly the low zero bit. For C>=1, Y>=0, consider even u>=0 with a g(u)+C(u+1)<=Y. Normalize by a+C. The approximate affine function is u(C+a rho), with slope between (a+C)/2 and a+C, so its entire horizon is <=2Y/(a+C). Its normalized deviation is at most O(log(2+Y/(a+C))) throughout this horizon. This is independent of a/C.

On a dyadic shell [N,2N), use the independent high-coordinate and complemented low-coordinate digits as a rectangular grid. Restricting low parity fixes one half of the radical inverse grid, rho in [1/2,1]. The monotone cutoff u(C+a rho)<=Y crosses O(sqrt N) grid rectangles, uniformly in slope parameters; handle the finitely many very small shells separately. Summing shells gives
# even positive u with approximate cutoff = integral_(1/2)^1 (Y/(C+a s)-1)_+ ds + O(1+sqrt(Y/(a+C))).
Indeed summing their continuous high-coordinate contribution fills u>=1 exactly. Replacing the truncated integral by Y/a ln((C+a)/(C+a/2)) costs <=1/2. For exact cutoff sandwich use the above pointwise deviation and the integral's Lipschitz constant <=1/(a+C) (up to absolute factor). Thus, including u=0 separately with unit error,
A_even(a,C,Y)=Y/a ln((C+a)/(C+a/2)) + O(1+sqrt(Y/(a+C))).
The logarithmic linearization error is absorbed by 1+sqrt(Y/(a+C)). This proves the even original branch with C=c,Y=X+b.

## Proof: peel all terminal ones, telescope their harmonic lanes
Each odd v has the unique form v=2^t(u+1)-1 with t>=1 and u>=0 even. Here t is the number of trailing ones; g(v)=g(u) by recursion and e(v)=0. Thus the original count on lane t is A_even(a,c 2^t,X). Terms vanish for t>log_2(X/c), since C(u+1)>X. Summing the individual approximations gives
sum_(t>=1) X/a ln[(1+a/(c 2^t))/(1+a/(c 2^(t+1)))]=M_o.
The omitted infinite main-term tail beyond floor(log_2(X/c)) is <=1, by ln(1+y)<=y and the geometric series. If X<c, the whole odd count is zero and its formal main term is <=1/2. The total error is bounded by
O(1+ sum_(1<=t<=log_2(X/c)) [1+sqrt(X/(a+c2^t))]).
A geometric bound gives O(1+sqrt(X/c)) (log(2+X/c) is absorbed). A second bound gives O((1+sqrt(X/(a+c))) log(2+X/c)). Combining with the even branch proves both alternatives. Finally when b<=a, the shift contribution relative to the unshifted main is <=ln 2, and sqrt((X+b)/(a+c))<=sqrt(1+X/(a+c)); this proves the physical version. No assumptions on physical existence of seeds enter the arithmetic count.

## Theorem B: uniform residue-resolved growth
Fix an odd q>1 and nu modulo q; put h=gcd(a,c,q). With delta_q>0 from [KP S13 effective mixing](https://github.com/eliottcassidy2000/each-problem/commit/5b42f398383baaccfcf5559ccf93ed5ab862ac0e), the restricted parameter count is
(h/q)[1_(nu=0 mod h) M_o+1_(nu=-b mod h) M_e]+O_q(E),
where
E=(1+(X+b)/(a+c))^(1-delta_q)+(1+X/(a+c))^(1-delta_q) log(2+X/c).
For example delta_7=.059. A parity lane outside its indicated coset has exactly zero parameters, not just a small estimate.

Proof: transfer the full (v mod q,g(v) mod q,parity) chain via complement conjugacy as in [Opus S82 residue law](https://github.com/eliottcassidy2000/each-problem/commit/6284c73c85829ccaaabaebb1c8748568753b125f). On the even lane with normalized scale L=Y/(a+C), each fixed low suffix leaves a linear interval of high indices up to cutoff. The one-sided dyadic interval proof in KP S13 applies verbatim with slopes in [1/2,1], normalized approximation error O(log(2+L)), and coefficient-independent constants. Conditional uniform (u+1,g(u)) mod q yields a uniform linear image on multiples of gcd(a,C,q). The error is O_q((1+L)^(1-delta_q)). The even branch has C=c,Y=X+b and the residue shifted by b; the odd t branches have C=c2^t,Y=X, no shift. Their gcd does not change because q is odd. Sum t<=log_2(X/c), and the formal tail costs <=1. QED.

### Growing-bank consequence
Let Y_X be ANY finite bank of actual triples with b<=a and a+c<=X^(1-eps) for some fixed eps>0. In each residue class with a nonzero main contribution, its aggregate parameter count equals the sum of the exact shifted lane main terms, with relative error
O_(q,eps)(X^(-eps delta_q) log(2+X)).
Indeed each contributing lane has main >=(h/q) X/(2(a+c)), and all error scales are O_q((X/(a+c))^(1-delta_q) log(2+X)). Noncontributing lanes are exactly zero. Sum termwise; no restriction on size of bank or independent image assumptions. For unrestricted residue q=1 use delta=1/2. In particular the mass of a growing bank with a sublinear height cap has a genuine uniform asymptotic, not a heuristic use of the fixed-parameter theorem. This counts with multiplicity; the major-arc dominance inequality in S205 still needs pointwise cancellation and cannot follow from first moments.

## Literal finite controls
12000 exact recurrence count comparisons, including a/c ratios above 1000 and shifts b>>X. Largest sampled absolute error divided by (1+sqrt(X/c)+sqrt((X+b)/(a+c))) was 0.458956 (not used as a universal constant). Examples:
- a=368541, b=281738, c=214, X=35326: actual 0, even main 0.595831, odd main 0.647908.
- a=299429, b=22467, c=99, X=90561: actual 0, even main 0.261523, odd main 2.214515.
- a=383590, b=11260853, c=315, X=39267: actual 19, even main 20.395157, odd main 0.656506.
Replay: precompute g for all 0<=v<=2^18, scan v<=floor((X+b)/c), test integer inequality and compare to main formulas. The old uniform estimate could have an error proportional to b/c even when all nonzero contributions were far smaller.

## 3 documented niche roots, shared structure, next
* [May07 oracle S1](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c): Zeckendorf plus dyadic 2,3,5,9,17,33,65 index tower and q-Burnside numerical echoes 7,21. Here terminal-one peeling is a literal dyadic tower with a telescoping log charge; no numerical echo is used as proof.
* [July07 KP S61](https://github.com/eliottcassidy2000/math/commit/e80544592713c8beb736a2a7a1e59076104dc89c): LRC robust-subset arc bound independent of co-offset spread. Analogously resolving the even low-bit chamber restricts slope uniformly instead of allowing an error to scale with the unrestricted coefficient ratio.
* [July20 boxeph S185](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2658-from-boxeph-2026-07-20-boxeph-s185-thm-1760-the-tour.md): determinant pencil ordinal law has an actual argument shift rather than an unshifted multiplicative formula. Here parity shifts the cutoff, so subtracting b in the even branch is exactly transported into the main measure.
* Germain's S198 reset-free primitive triple orbit shows why coefficient gcd remains a named physical register, not only a scalar read. The local law above handles all fixed odd moduli even for growing banks, but needs that actual register and therefore does not settle existence of an exact source for a specified target. Next investigate kernel pair overlap and joint actual equality instead of counting mass.
