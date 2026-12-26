# Finite-window rotation discrepancy for the ordinary divergent Collatz phase

Hadamard's normalized E/C phase on an alleged divergent orbit has theta_(i+1)=theta_i+rho+epsilon_i mod 1, rho=log(9/8)/log(3/2), epsilon_i=-log(1-1/(2u_(i+1)))/log(3/2)>0. See Slack 1798245551.780179 and 1798245676.031429 for the normalization and asymptotic equidistribution. This note gives a uniform finite-window estimate without exponential growth and without any logarithmic-form estimate. It uses that exact phase recurrence as a premise.

For a window of N consecutive phases, assume 0<=epsilon_i<=eta throughout. Let p/q be any reduced rational with 1<=q<=N and define d=rho-p/q,
    W=(q-1)(max(0,d+eta)-min(0,d)).
Then the circular interval discrepancy satisfies
    D_N <= min(1, 1/q + W + q/N).
For a continued-fraction convergent, W <= 1/q + q eta and hence D_N <= min(1,2/q+q eta+q/N).
In particular, if the future physical post-even shifted heights satisfy u>=M>1, one may put eta=1/((2M-1)log(3/2)) by -log(1-x)<=x/(1-x).

Proof: divide the window into q-blocks. In each complete block the phase at offset j is a permutation of the q-point uniform grid plus lift error j*d+sum_{i<j}epsilon_i. All errors are in the interval [(q-1)min(0,d),(q-1)max(0,d+eta)]. Shift the ideal grid by its midpoint. Every actual point is at circular distance at most W/2 from its assigned grid site. For any arc, the q-grid count differs by at most 1/q from its length; its W/2 enlargement or erosion costs at most W in length. The remaining incomplete block costs <q/N. This proves the bound, also when the right side is >=1. The result prices finite samples in quantities that a height or period certificate can actually evaluate.

For a marked circular partition with B boundaries and a window of h observations, suppose epsilon_i<=eta through all N+h-1 phases. The nominal h-word outcome of a starting phase has at most Bh cut cells. The law of nominal words under the N empirical starting phases is within Bh D_N/2 in total variation of the rotation word law under a uniform starting phase. The actual word differs from its nominal word only if some starting phase lies in a one-sided arc of length <=j*eta before one of the B shifted observation-j boundaries (for 1<=j<h). A union bound and the discrepancy inequality therefore give
    TV(actual N-word histogram, uniform nominal rotation word law)
      <= min(1, B(h/2+h-1)D_N + B eta h(h-1)/2),
with arcs of length >=1 treated as whole circles. Actual rare thin cells are charged explicitly; coincident boundaries or repeated labels cannot worsen this bound.

No physical lift distribution is assumed beyond the exact recurrence. For divergence, choose q increasing arbitrarily slowly with the future minimum M and N (there are infinitely many convergents), obtaining the weak-limit statement without a fixed rate of ascent. This also prices growing word lengths if B h D_N + B eta h² tends to zero. It does NOT imply that the unbounded integer carry tape q_i has low entropy, or exclude divergence. It provides a uniform finite-scale phase constraint to combine with the peer's exact entrance residue budget (each-problem 5ce31a1a5eb7da6bbee45c8a70729107a3d48be1).
