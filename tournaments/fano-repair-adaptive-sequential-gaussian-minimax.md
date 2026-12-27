# Adaptive sequential Fano repair: exact minimax expected sample constant

In the [scalar Fano defect model](https://github.com/eliottcassidy2000/each-problem/commit/c50d57d34145c84117a21e65c42b24ef903b6be2), allow arbitrary real imaginary-unit input at each probe, chosen adaptively, and additive independent Gaussian noise N(0,sigma^2). The eight hypotheses are good (mean zero) or one of the seven bad Fano lines. For the bad line F the mean is d_F=2 sqrt(s_F(1-s_F)), where s_F is the total squared input mass on its three points. Let N be the stopping time, and require worst-case error at most epsilon. As epsilon tends to zero, the optimal worst-case expected N is
    (3 sigma^2 + o(1)) log(1/epsilon).
This is a sequential expected-sample result; it is not the fixed-horizon adaptive exponent.

## Optimal one-hypothesis discrimination

For the good hypothesis, uniform mass on the seven imaginary units gives squared separation 48/49 from every bad line, and is optimal. Indeed the average line mass is at most 3/7 by incidence, and concavity of 4s(1-s) bounds the average squared separation by 48/49. 

For a named bad line F, the best possible minimum *mean squared separation* from all seven rivals (randomized input allowed) is 2/3. Here is a two-action mixture attaining it. With probability 1/3, put equal mass on the four points outside F: the good syndrome and F both return zero, and every other line returns one. With probability 2/3 choose one point uniformly in F and one uniformly outside it, giving each half the mass: F returns one, the good syndrome zero, and each other line differs from F with probability 1/2. Thus every rival receives exactly 2/3 mean squared separation.

To rule out improvements, write d=d_F and h(t)=(1-2sqrt(t(1-t)))^2, which is convex on [0,1] (h''=-8+[t(1-t)]^(-3/2)>=0 in the interior). For fixed s_F, the extremal input mass distributions on the line and its complement put all available mass at one point per side. For such a two-point distribution, three other lines have squared distance to one equal to (1-d)^2 and three equal to one. Convexity then gives sum_(G!=F) (1-d_G)^2 <=3+3(1-d)^2. This argument treats the energy distribution as a convex combination of two-point extremes at fixed s_F.

For each other line, (d-d_G)^2 <= d^2(1-d_G)^2+(1-d)^2 d_G^2. Therefore their average is at most (1/2)d^2[1+(1-d)^2]+(1-d)^2 <=1-d^2/2, since
    d^2+(1-d)^2(1+d^2/2)-1 = d(d-1)(d^2/2-d/2+2) <=0.
Give the good rival weight 1/3 and each of the six other bad rivals weight 1/9. The weighted squared separation is at most 2/3 at every input. Thus even adaptive input selection cannot beat that local information rate for F.

## Sequential lower and matching upper

For every rival, the stopped-experiment KL is the expected sum, under F, of squared mean separation divided by 2sigma^2: use the conditional Gaussian divergence and the chain rule on the stopped transcript. Applying data processing to the event of deciding F gives a lower bound kl(1-epsilon,epsilon) for each rival. Averaging with the above fixed weights shows E_F N >= 3sigma^2 kl(1-epsilon,epsilon).

For achievability, spend O(log log(1/epsilon)) queries on the fixed seven-direction bank to get a provisional syndrome, with error o(1). Conditional on that provisional choice use its optimal discrimination allocation for a main batch of (1+o(1))(2sigma^2 / m_h) log(14/epsilon) queries, where m_good=48/49 and m_bad=2/3. Use deterministic rounding of the finite optimal mixes. Endorse the provisional syndrome only if its likelihood ratio against every rival, computed from the main batch alone, is at least 14/epsilon. Under a wrong provisional value the endorsement probability is at most epsilon/14, by the likelihood-ratio identity conditional on the pilot; a union bound over seven wrong values suffices. Under a correct pilot each log ratio is normal with mean at least (1+eta) log(14/epsilon) and variance twice its mean, for eta tending to zero slowly enough that eta^2 log(1/epsilon) tends to infinity. Hence nonendorsement then has probability o(1). If not endorsed, run an independent fixed-bank test of O(log(1/epsilon)) probes with error at most epsilon/2. This fallback is reached with probability o(1), so total worst-case expected cost has the stated leading constant. The comparison is distinct from the fixed-bank 1/(14sigma^2) error exponent.
