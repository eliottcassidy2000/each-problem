# S106 continuation: sharp carry envelopes for first slope contraction

Source [S106 native upper-cutoff theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/recurrence/NATIVE_UPPER_CUTOFF.md). The source retains an original-source cutoff for each actual valuation word. Here the exact extremal cutoff is read directly from its two clocks, before testing the arithmetic cylinder. It does not prove Terras' coefficient-stopping-time conjecture or Collatz.

Fix odd b≥3 and θ=log₂ b. A word a_0,…,a_(J−1) of positive valuations first contracts in linear coefficient at step J iff H_i=Σ_(j<i)a_j≤θi for every i<J, and D=H_J>θJ. All finite valuation words have nonempty exact positive-odd cylinders. Their affine endpoint is (b^J n+C)/2^D with

    C=Σ_(i=0)^(J−1) b^(J−1−i) 2^H_i,
    K=floor(C/(2^D−b^J)).

Because every earlier slope is at least one and every affine intercept is positive, K is precisely the upper cutoff on the original source for avoiding first descent through J.

## 1. Exact all-word extrema, including equality

For every J≥1 and integer D>θJ, the maximum and minimum of C over words with these clocks and no earlier coefficient contraction are

    Cmax(J)=Σ_(i=0)^(J−1) b^(J−1−i) 2^floor(θi),
    Cmin(J)=Σ_(i=0)^(J−1) b^(J−1−i) 2^i=(b^J−2^J)/(b−2).

Every summand is strictly increasing in H_i, and the independent bounds i≤H_i≤floor(θi) hold for i<J. Both extremal prefix paths are attainable simultaneously: choose increments floor(θ(i+1))−floor(θi) for the maximum (all positive since θ>1), or all ones for the minimum, then assign the final last letter D−H_(J−1)>0. These are genuine prefixes with exact nonempty cylinders. Moreover strict monotonicity shows a unique carry-maximizing and a unique carry-minimizing word at fixed J,D (when coincident, one word). The cutoff extrema follow by flooring; different words can tie after flooring.

Thus the **sharp clock-only source-payment tariff** is

    Kmax(J,D)=floor(Cmax(J)/(2^D−b^J)).
    
Any original n>Kmax pays by step J, no matter what internal marked word has those clocks. No assertion is made that an integer of the particular maximizing cylinder actually lies below this cutoff.

At fixed J its maximum over all D is attained at D=ceil(θJ), since b odd ensures θ irrational (a rational θ would imply b^q=2^p). Let K_J denote that sharp envelope. For every exact valuation cylinder at these clocks, positive source spacing is M=2^(D+1). The number of nonterminal sources surviving without descent is at most ceil(Kmax/M). In particular if the positive gap 2^D−b^J exceeds J/(2b), at most one such source can survive: Cmax≤J b^(J−1), and M>2b^J. This is a height-independent proof of a one-candidate guard in that regime, not a proof that the candidate cannot exist.

## 2. An exact limiting phase law for its height budget

The normalized maximum carry is

    Cmax(J)/b^(J−1) = Σ_(i=0)^(J−1) 2^(−{θi}) ~ J/(2 log 2).

Indeed the fractional parts of iθ are equidistributed (every nonzero Fourier geometric sum divided by J tends to zero, then approximate the bounded Riemann-integrable phase function); its integral on [0,1] is 1/(2 log 2). Therefore

    K_J/J = [ (1/(2b log 2))+o(1) ] / [ 2^(1−{θJ})−1 ] + O(1/J).

This identity retains the possibly small denominator, rather than replacing it by an average. Across uniformly selected lengths J≤N, the distribution of K_J/J converges to the law

    Y = 1 / [2b log 2 · (2^U−1)],    U uniform on (0,1).

For y≥1/(2b log 2), its tail is exactly

    Pr(Y>y) = log₂(1+1/(2b log 2·y)).

At smaller positive y the tail is one. To justify distribution convergence despite the small-denominator phase, first restrict U≥ε; convergence of the carry average gives uniform control there, equidistribution gives the phase law, and the omitted fraction tends to ε. Since the limiting law is continuous, then let ε↓0. In particular y Pr(Y>y) tends 1/[2b(log 2)^2], so the limiting envelope has infinite mean. For b=3 it has minimum 1/(6 log 2) and exact long-tail coefficient 1/[6(log 2)^2]. This is a distribution across *lengths of worst-case clock envelopes*, not the distribution of actual Collatz integers or stopping times.

## 3. Why this matters, and what remains

S106's original-source interval recurrence now has a rigorous extremal cutoff and a sharp phase-sensitive tariff from length/total divisions alone. The geometric carry term is a visible irrational-rotation chamber, not random resampling. A slope-first strategy may use this global envelope to certify all sufficiently large sources at given clocks, then must test the actual cylinder and immutable mark. The exceptional near-integer phase is a quantitative residual, not an eliminated one.

Three source joins: [guarded macro intervals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/recurrence/GUARDED_MACRO_INTERVALS.md) distinguish arbitrary guard floors from native positivity; [width-three reverse forest](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/reverse/REVERSE_FOREST.md) retains both clocks to identify a marked source; [atomic Abel spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session106_collatz_transfer_20261029/spectral/NATIVE_SPECTRAL_BOUNDARY.md) requires actual source weight rather than a clock-average bound. The extremal word is a literal mechanical staircase, complementing S99's real moment threshold and the peer conditional carry envelope without conflating the auxiliary and native models.

Next test: quantify the intersection of the maximizing carry chamber with the actual exact source residues, rather than declaring coefficient contraction sufficient. No universal first-descent, GRH or Collatz claim is implied.
