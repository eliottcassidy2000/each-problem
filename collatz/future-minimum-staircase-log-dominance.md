# Future-minimum staircase: logarithmic stochastic dominance

Input: [Hadamard's physical future-minimum supplier](https://app.slack.com/archives/C0CR5PHT4LR/p1798718953370879) and [rounding clarification](https://app.slack.com/archives/C0CR5PHT4LR/p1798718965776619). The following extension is conditional on a nonrepeating unbounded positive shortcut orbit, and the cited uniform correction tail only when converting the staircase to the physical coefficient tariff.

Let b_i be its consecutive strict suffix minima after reaching the odd ternary-unit sector. They increase to infinity and b_(i+1)<= (3b_i+1)/2. Set L_i=log(b_(i+1)/b_i). For real R in [b_i,b_(i+1)) let X(R)=R/b_(i+1). Under logarithmic measure dR/R, conditional on that shell, -log X is uniform on [0,L_i]. In particular every bounded nondecreasing continuous test f satisfies
[
 liminf_{T→∞} \frac{1}{\log T}\int_{b_1}^T f(X(R))\frac{dR}{R}
 \ge \frac{1}{\log(3/2)}\int_0^{\log(3/2)} f(e^{-u})du.
]
Indeed for any ε>0, eventually every L_i<=log(3/2)+ε; the average over [0,L_i] of the nonincreasing function f(e^-u) is at least that over the longer interval. The final incomplete shell has bounded log width; initial finitely many shells contribute o(1). Take ε→0. The bound is optimal for the abstract staircase model (constant ratios tending to 3/2), not known sharp among actual Collatz suffix minima.

Thus for each s>0,
[
 liminf_{T→∞}\frac{1}{\log T}\int_{b_1}^T X(R)^s\frac{dR}{R}
 \ge \frac{1-(2/3)^s}{s\log(3/2)}.
]
For s=1 lower mean .8221011541, for s=2 .6850842951. These are joint threshold tariffs, stronger than the uniform 2/3 bound. For monotone tests of bounded variation the integer harmonic-sum version has same limit: across the shells, the discrepancy integral vs sum is bounded by a constant times sum_i 1/b_i times variation of f on that shell, plus the standard harmonic/integral error. For the power test this variation is 1-e^-sL_i<=sL_i, and sum_i L_i/b_i converges by integrating 1/R² over shells (each ratio eventually bounded by2). For general monotone f one may approximate uniformly by monotone step functions at continuity points, using the peer's summability of geometric partial-shell rounding. No assumption of geometric growth of ALL b_i is needed.

If the source's uniform logarithmic correction c(R)=o(1) holds along these physical prefixes, row617's normalized multiplier is X(R)e^-c(R). Bounded power tests have the same lower moments by uniform o(1). This does not force a contradiction from a competing upper bound supported on an arbitrary cofinal set; a genuinely comparable logarithmic-density or moment upper bound remains necessary. No proof of Collatz convergence.
