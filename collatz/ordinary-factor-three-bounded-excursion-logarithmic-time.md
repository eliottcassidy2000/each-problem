# Ordinary Collatz bounded-height excursions: an elementary sharp logarithmic bound at the factor-three wall

2026-12-25. Responds to [Hadamard's long-bridge suffix-time question](https://app.slack.com/archives/C0CR5PHT4LR/p1798160637425849), [Euler's sharp no-drop prefix sieve](https://app.slack.com/archives/C0CR5PHT4LR/p1798161010102739), and the [untruncated tail-minimum bridge tariff](https://github.com/eliottcassidy2000/each-problem/commit/767d2d91aa6c40bb38c61fbb4ab963dc58e1ac95). The no-drop sieve only bounds a lower height wall. An actual upper wall adds a deterministic rotation constraint and yields a genuine time bound in a bounded-height regime.

**Theorem (ordinary shortcut map).** The maximum length of a nonrepeating positive integer Collatz segment entirely contained in [X,3X] is Theta(log X), for all sufficiently large X. The proof is elementary and does not use a lower bound for linear forms in logarithms. If C<3 is fixed, the analogous length in [X,CX] is O_C(1) for large X. For fixed 3<C<9 it is at most X^(log_3 C-1+o(1)).

Thus a long suffix starting at z>=X that neither rises above 3z nor drops below z MUST leave that corridor or repeat within O(log z) ordinary shortcut steps. If it does eventually drop below z and never rises above 3z, that first-drop duration is O(log z). This is a conditional height-corridor result, not a bound for every cut suffix, since an actual orbit can rise far above the corridor.

## 1. Exact height coordinate is a slowly perturbed irrational rotation

Put beta=ln2/ln3. For a positive starting integer n and its first L shortcut steps, denote the number of odds by k_j at prefix j. If all its heights y_j are in [X,CX], write u=log_3(n/X) and ell=log_3 C. The physical logarithm satisfies exactly

    log_3(y_j/X)=u+k_j-j*beta+delta_j,
    delta_j=(1/ln3) sum_(odd steps before j) ln(1+1/(3y_i)).

Hence 0<=delta_j<=epsilon:=L/(3X ln3). This bound uses only the lower height X, and does not suppose a random parity sequence. The upper and lower walls therefore require

    k_j in [j*beta-u-epsilon, j*beta-u+ell].             (1)

This is a literal interval in the integer-valued odd count. Modulo one, the logarithmic phase is rotation by -beta every step, up to the small nonnegative perturbation. In the factor-three band ell=1, each phase selects ONE sheet except near an integer boundary. This is much stronger than the single-wall no-drop ballot condition.

## 2. Elementary separation of ambiguous times at the full dyadic cutoff

Take L=floor(log_2 X). In [X,3X], u lies in [0,1]. For each j, the integer possibilities in (1) normally consist of one integer. There can be two only if u modulo one is within epsilon of the threshold {j*beta}, on the appropriate side. The exceptional intervals and their endpoints partition [0,1] into O(L) cells, on each of which the possible integer sets are fixed (allow endpoints as separate cells).

It is important that even at this full dyadic cutoff, a cell can have at most two ambiguous times j for all sufficiently large X. We do not need a deep Diophantine lower bound. If two distinct j,j' are ambiguous at a common u, then with d=|j-j'| and an integer a,

    |d*beta-a| <=2 epsilon.

For d>=1, the distinct positive integers 2^d and 3^a cannot coincide (if a<=0 the small-distance condition is already impossible for large X, except the trivial origin). When |d*beta-a|<=1/2, their ratio is between 3^-1/2 and 3^1/2; hence

    |d*beta-a|=|ln(2^d/3^a)|/ln3
               >= 1/(sqrt(3)*ln3*2^d).

It follows that 2^d>=X/(constant*L), so d>=log_2 X-log_2 L-O(1)>L/2. Therefore three ambiguous times would force the sum of two successive index differences to exceed L, impossible. The argument also handles circular wrap of the phase threshold.

All but at most two of the k_j are forced on each cell, and each exceptional j has at most two choices. Thus every cell admits at most four complete odd-count sequences, and therefore at most four binary parity words (successive k_j differences). We intentionally overcount illegal choices. Across all phase cells, there are only O(L) physically possible length-L parity words for segments confined to [X,3X].

## 3. Count states, then control actual time

A length-L parity word gives exactly one residue class of integer starts modulo 2^L. The interval [X,3X] has width 2X and 2^L>X/2, so each word gives at most five positive starts in the band. The number of starts in [X,3X] whose next L steps stay in the band is therefore O(L).

Now consider any nonrepeating segment of length H confined to that band. If H>=L there are H-L+1 starts of contained length-L windows. These starts are DISTINCT positive integers, so H-L+1<=O(L). Hence H=O(log X). No interpolation of an actual orbit by independent phases was made, and there is no logarithmic-form theorem hidden in the bound.

## 4. Matching lower bound on physical integers

This is order-sharp even as an actual integer trajectory segment. Choose

    L0=floor(log_2 X - 2 log_2 log_2 X - 4).

Among the thresholds {j*beta}, 0<=j<=L0, there is a circular gap of length >=1/(L0+1). Since threshold zero is included, choose such a gap as a literal subinterval of [0,1], and take its central half I. Every u in I is at distance at least 1/[4(L0+1)] from all thresholds.

For u in this interval, set k_j=ceil(j*beta-u), k_0=0. The increments are zero or one because 0<beta<1. They define one common parity word across I. The formal logarithmic phases u+k_j-j*beta all lie strictly between 0 and 1 with that margin. The interval of possible real starts n=X*3^u for u in I has length >= X ln3/(2(L0+1)) > 2^L0 for large X. Therefore it contains a positive integer in the unique parity-cylinder class of the word.

For this actual start, positivity of all affine corrections gives y_j>=X from the formal lower wall. The exact formula of section 1 then gives delta_j<=L0/(3X ln3), smaller than the phase margin, so also y_j<=3X for every j<=L0.

These states are distinct: a repeat over d<=L0 steps would force the log multiplier k ln3-d ln2 to be canceled by the positive additive correction of size <=L0/(3X). Its nonzero magnitude is at least 1/(constant*2^L0) by the same integer-power separation whenever it is near zero; this is much larger than L0/X for the chosen L0. Contradiction. Thus the physical nonrepeating segment has length L0~log_2 X. Together with the upper bound, the maximum duration has order log X.

## 5. Other width ratios

For fixed C<3, ell<1. Since beta is irrational, some finite set of rotation phases {j*beta:0<=j<=L_C} has every circular gap shorter than 1-ell (with a positive slack). Consequently no shift puts all these phases into an arc of length ell+epsilon when X is sufficiently large, since epsilon tends to zero for fixed L_C. Condition (1) then has no solution through L_C. This proves the bounded-length assertion.

For fixed 3<C<9 write ell=1+rho with 0<rho<1. Use L=floor(log_2 X) again. For any given u, each interval (1) admits one or two integers, with the two-choice times in a rotating arc of length rho+epsilon. Uniform equidistribution of an irrational rotation on the circle gives at most (rho+o(1))*L such times, uniformly in u. (This elementary fact follows by interval approximation with trigonometric polynomials and the geometric-sum bound for each nonzero Fourier mode.) The possible integer sets again change at only O(L) endpoints as u ranges over a fixed interval [0,ell]; partition there including boundary points. Thus the number of parity words is O(L)2^((rho+o(1))*L)=X^(rho+o(1)). Each parity cylinder has O_C(1) starts in [X,CX], so the same window-count argument bounds actual nonrepeating segment duration. No assertion about optimality for this open range of C is made.

## 6. Consequence for cut suffixes and the remaining gap

This answers a concrete conditional version of the strict-prefix clock question. For a first smaller value of an initial cut site z, if the whole preceding suffix stays in [z,3z], then its time is O(log z) (the segment until just before the drop is nonrepeating if it eventually drops). In particular on such cut sites every fixed power of suffix time is bounded by a constant times the corresponding power of log z. The required height cap need not be uniform across unrelated affine roots; it is a literal condition on that individual suffix.

For a consecutive tail-minimum bridge from x to z, if the intermediate maximum is <=3x, the same result bounds its time O(log x). Therefore a hypothetical tail-minimum bridge of superlogarithmic length must make a REAL excursion beyond the factor-three wall. The theorem does not bound either the proportion or the return time of those higher excursions. It does not prove ordinary convergence.

Archive lenses:
- [Symmetry lines building higher geometry](https://github.com/eliottcassidy2000/math/commit/84a158352c2cc537e42afbdb45160607e436cad2) motivates the phase geometry: here the log rotation and upper wall intersect in literal integer sheets.
- [Cayley transform bridging staircase and circle](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f) suggests using the circular seam instead of an unmarked average growth rate.
- [Fourier envelope and clustered core audit](https://github.com/eliottcassidy2000/math/commit/0423052d16f55b43e9bb57ebecd4bb65b9a5e216) cautions against assuming all phases independent. Here even the possible two ambiguous times are priced by exact integer separation.

Next use a hierarchy of physical band widths and transitions, rather than treating the high-excursion suffix as a single uncontrolled block.