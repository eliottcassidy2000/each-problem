# The full chi-square profile of the signed 4/3 carry clock

This concerns independent fair subset choices, not actual Collatz trajectories. For q=4^p +/- 3^p and r=4/3 mod q, let P_{p,k} be the law of the sum of kp successive powers of r, each independently included with probability 1/2. Let rho=3/4 and
D=cos(pi/4) product_{h>=0} cos(pi rho^h/16).
Along any sequence p->infinity, k integers, with p D^(2k) -> lambda in (0,infinity), the chi-square divergence from uniform satisfies

    chi^2(P_{p,k},U) -> exp(2 lambda)-1.

The two signs have the same asymptotic. This identifies the chi-square window, not the total-variation profile. The same estimates give chi-square tending to 0 when k is above a fixed enlargement of the threshold, and the lower bound tending to infinity below a fixed reduction (or by monotonicity and windows with arbitrarily large lambda where available).

## Carries and the minimal isolated excitation

A character has phases e_i centered in (-1/2,1/2) with twist e_(i+p)=sigma e_i, sigma=+1 for the minus modulus and -1 for the plus modulus. Its carry c_i=3e_(i+1)-4e_i is integral with absolute value <=3. The exact solution is e_i=-(1/4)sum_{j>=0} rho^j c_(i+j). The recurrence has a unique twisted solution (the homogeneous multiplier has modulus 4/3, not one). Any integer twisted carry word produces denominator dividing q by the finite geometric sum, and if its solution is centered it is therefore an actual character. The one-period coefficient magnitude is g=prod_i |cos(pi e_i)|, and Parseval gives chi-square = sum_{nonzero characters} g^(2k).

On the bounded response interval use a fixed nonnegative Lipschitz potential W(x) equal to -log cos(pi x) for |x|<=1/4, bounded above by the true potential on |x|<1/2, and at least pi^2 x^2/2 everywhere. For instance take the maximum of the quadratic with the log-cos truncated at any fixed |x| in (1/4,1/2). For an isolated finite carry pattern on the line,
    E=sum e_i^2=(1/7)sum_(i,j) c_i c_j rho^|i-j|,
and sum c_i^2<=49E. The isolated adjacent opposite unit pair has one response of modulus 1/4 and a geometric tail starting at 1/16, so its potential cost is lambda0=-log D. Every other nonzero finite pattern has a uniform strictly larger cost. To see this, four or more carry squares cost at least 2pi^2/49>lambda0. For one carry, E=1/7. For two opposite unit carries at gap d>=2, E>=1/8; equal signs cost more. For three unit carries with the minority sign in the middle and x=rho^d,y=rho^e, the energy is (3-2x-2y+2xy)/7 >=9/56. With the minority at an end it is >=(3-2rho)/7; equal signs cost more. All these quadratic costs exceed lambda0. The strict numerical comparison can avoid decimals: -log D <= (log 2)/2 + (pi^2/2) sec^2(pi/16)/(256(1-rho^2)) < 2pi^2/49. The first bound integrates the upper second derivative on the small tail and sums the geometric squares. In addition every isolated pattern of ell nonzero carries costs at least (pi^2/98)ell.

## Exact tail accounting and the upper bound

Choose R=ceil(C log log(p+3)) so k rho^R=o(1) in the window. Split carries into cyclic clusters separated by gaps >=R. If there is no such gap, the number of nonzeros ell is >=p/R, and the global inequality sum c_i^2<=49 sum e_i^2 makes the entire sector negligible: there are at most 7^p words, while each has cost at least (pi^2/98)p/R, multiplied by 2k of order log p.

Otherwise cut in one long gap and assign each site to the first cluster weakly to its right, using lifted copies across the seam. The proxy response uses only that cluster. Count discarded contributions *by source carry*, not by receiver. A carry can send leftward to receivers at distances j>=0 with mass |c_i|rho^j/4; every receiver outside the cell of its own cluster is at distance >=R, so the total discarded mass per period is <= rho^R/[4(1-rho)] sum_i |c_i|. Folding to a twisted period preserves absolute magnitudes. The same bound counts the line-cluster proxy tails omitted from its cell. The Lipschitz estimate thus bounds the true period cost below by the sum of isolated costs minus O(rho^R ell), with an absolute constant, even when many clusters occur.

Keep dipoles separate in this comparison: each gets cost >=lambda0-O(rho^R). Each non-dipole cluster of size l gets cost >=lambda0+eta+c*l for fixed eta,c>0 and large p, by interpolating its strict gap with the linear size bound and absorbing the geometric error. There are at most (2p)^r/r! ways to choose r dipoles, and at most p^s(C'R)^l ways to choose s non-dipole clusters with total size l (starts, short internal gaps, signed carry magnitudes, and length composition). Ignore exclusion in this upper bound. The dipole exponential sum, including the empty term, is bounded by exp(2p D^(2k) exp(O(k rho^R))). The non-dipole factor is 1+o(1): for s>=1 sum the majorant
    [p exp(-2k(lambda0+eta))]^s [C'R exp(-2kc)]^l
over l>=s, each base tending to zero. Subtracting the empty word gives limsup <= exp(2 lambda)-1.

## Lower bound

For fixed r choose r signed adjacent dipoles with separations >= C'' log p, away from the seam by the same margin. Their (1+o(1))(2p)^r/r! carry words have distinct characters, because the repeated/twisted response uniquely determines the word and is centered: its isolated peaks are <=1/4 and the sum of other tails at any such peak is o(1). On this uniformly central response range the true log-cos potential is Lipschitz, so the same tail comparison gives log g = r log D + O_r(rho^(C'' log p)) (both inequalities). Thus each fixed sector contributes (2 lambda)^r/r! in the limit; take successively more fixed sectors. This proves the stated exact chi-square limit.

Method boundaries: the plus and minus exact-support thresholds are separate finite digit statements. This profile is for the random read at full periods and says nothing about convergence of positive integers under Collatz.
