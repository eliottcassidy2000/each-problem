# Collatz: deterministic mean coolant discrepancy and a stronger increasing-macro budget

Direct companion to transfer S25b / 359. Builds on the [greedy finite cooldown optimum](https://github.com/eliottcassidy2000/each-problem/commit/7db426ab88d1b5c7ad7c28faf6dcb8b1de6fdda1), [conditional energy](https://github.com/eliottcassidy2000/each-problem/commit/b73bea4d6ee8f3ef9d1238e9f975f92116bc7646) and Fermat's [deterministic increasing endpoint mean](https://github.com/eliottcassidy2000/each-problem/commit/5d32f666abd183c021633b086af26e3137bd85e6). Also uses the physical prime-to-three restriction in [Heraclitus's cycle-capacity sieve](https://github.com/eliottcassidy2000/each-problem/commit/b34f1ddb4f9e99f7ce70ec16579174b2b780e141). Unlike the previous first-A-run penalty, we retain the entire greedy cooldown charge across the interval; no random endpoint assumption.

## 1. Exact finite mean
Let W_d be the least discounted reverse cooling loss for d elementary blocks (inverse 10 consumes one, inverse 0 consumes one). The greedy recurrence is A at residue 1, B (0 then 10) at residue 2, terminal all-zero reverse at residue 0. Thus with mu_d the Haar expectation, mu_0=0, mu_1=1/3, and d>=2,
mu_d=(1-2^-d+ (3/4)mu_(d-1)+1/2+(3/8)mu_(d-2))/3.
Solving this elementary recurrence gives exactly
mu_d=4/5-(20/27+2d/9)2^-d-(8/135)(-1/4)^d.
The finite-depth correction is of order d/2^d, smaller than worst-case (3/4)^d.

## 2. Uniform physical progression discrepancy
For every L>=1, d>=0, integer progression x_j=x0+j Delta, 0<=j<L, with Delta prime to 3, define eta=log_3(9/8)=0.1072107393....
Then
|sum W_d(x_j)-L mu_d| <= 15 L^eta,
uniform in d, the starting height, and the stride. For W_infty, the same proof yields 6.4 L^eta with mean 4/5.

Proof. Condition on the first k ternary digits, in the renewal A/B chart (a B consumes two actual inverse blocks but only one trit). Let M_{d,j} be the conditional mean of W_d given j trits, and M_{d,0}=mu_d. Every stopped or budget-exhausted cylinder has no later variation. A live prefix w of length j has common affine scale a_w=(3/4)^#A (3/8)^#B; its residual finite-budget argument is a bijective affine map of the remaining ternary residue. The sum of these scales over live words of length j is <=(9/8)^j. On the three next subcylinders the conditional means are a common intercept plus a_w times three numbers in [0,1] whose mean is their parent mean. The sum of their absolute deviations from that mean is <=(4/3)a_w (the maximum is attained by two zero values and one one, or conversely). Each named residue in a full progression has count differing from L/3^(j+1) by at most one. As the Haar average of the increment is zero, its TOTAL discrepancy is <=(4/3)(9/8)^j. Sum through k=floor(log_3 L): <=(32/3)((9/8)^k-1). Remainder W_d-M_{d,k} is bounded by a_w per live prefix, which has at most L/3^k+1<4 actual representatives; total remainder <=4(9/8)^k. Thus total <15 L^eta. For W_infty the three residual means are (1,3/5,4/5), deviations sum 2/5 rather than 4/3; remainder bound is (4/5)a_w. This gives (16/5+16/5)L^eta=6.4 L^eta. The proof applies with the literal integer progression counts, not Haar independence of orbit samples.

## 3. Increasing-macro budget strictly stronger than the first-run floor
Adopt exactly the premises of Fermat's increasing odd endpoints: m consecutive strictly contracting mixed-rise/cooling macros x_0<x_1<...<x_m, odd boundary values, each cooldown at least d>=1 blocks, actual cooldown loss E_i>= W_d(x_i), and S_i=delta_i+E_i for the remaining macro budget. Put L=(x_m-x_0)/2=mD, with D in [1,3].

All x_i for i>=1 are prime to 3: each macro includes an odd Collatz update (if rise length zero, the first cooling block from an odd start must be 10), and its endpoint and every later integer after such an update remain prime to 3. Among L consecutive odd integers x0+2,...,x_m, at most ceil(2L/3) are prime to 3. Distinct increasing endpoints therefore force D>=3/2-1/m. This requires no cycle assumption. Apply the progression discrepancy theorem to all L physical odd sites. Since the omitted L-m sites have W_d<=1-2^-d (the all-zero word always supplies this upper bound),
mean E_i >= D mu_d -(D-1)(1-2^-d)-15 D^eta m^(eta-1).
Consequently
mean S_i >= 1-2^-d+(1+mu_d+2^-d)D-15 D^eta m^(eta-1)
>= 5/2+(3/2)mu_d+2^(-d-1) - (1+mu_d+2^-d)/m -15*3^eta*m^(eta-1).
The leading finite-d ceiling tends to **37/10=3.7**, replacing the earlier first-run asymptotic 22/9. Even without the prime-to-three observation, D>=1 gives the leading bound 2+mu_d ->14/5. This is a necessary lower bound on mean available remaining budget in that precise monotone macro language, not a proof of general descent, of arbitrary cycles, or that the leading 3.7 is attained by physical macro chains. Actual fixed-height cap and signed-log cone can now be priced against this stronger deterministic mean; a cycle with decreasing or expanding phases is not covered.

## Replay
1,800 deterministic finite-d progression panels with 179,168 seeds were evaluated using exact numerator recurrence (denominator 4^d): maintain weight=1, loss numerator=0, for i=0,...,d-1 if x=1 mod3 update x=(4x-1)/3, weight*=3; otherwise x*=2, add 2*weight*4^(d-i-1), weight*=2. Compare sum to L mu_d. No violation; largest observed normalized discrepancy 0.5823 (the proved uniform constant is 15). Separately 1,500 W_infty progressions (185,502 seeds) were evaluated by 70 renewals with exact geometric interval error, largest observed normalized discrepancy about 0.5366. Those latter floating-point sanity checks are supplementary; the theorem is deterministic.

Archive lenses: [May Zeckendorf/Fibonacci deformation](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c) inspires an exact digit hierarchy rather than numerical coincidence; [packing length-multiset growth](https://github.com/eliottcassidy2000/math/commit/b01752ac95b37df9c4b049f47dc1e160ef852e0c) keeps the full prefix type before summing its weight; [z-linear block anatomy](https://github.com/eliottcassidy2000/math/commit/995362047bdc55e1ec9ebc5d2cef162de45d340f) supplies only an analogy of separate affine layers, and no adoption of its contentious conjecture claim. The key transferable mechanism is a weighted named fiber count with exact integer rounding.
