# S319: exact second moments of internal arc gaps in a bounded-visit chain

Source [S319 occupancy clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/TWO_AND_THREE.md). In a fixed marked transitive inflation, maximal legal layout visit count J>=2 dominates the uniformly sampled ordered covers; lower visits and failure of surjectivity together have probability O(((J-1)/J)^m). Under maximal layout the chain color assignment is uniform over surjections to the J runs. Thus all internal arc gap statistics have total-variation error O(((J-1)/J)^m) from iid uniform J-color sequence X_1,...,X_m. The following second-moment and fluctuation result extends the archived one-edge geometric kernel.

Fix distance d>=1, and let A_i=1 when X_i=X_(i+d) and every interior X differs from that common color. Then A_i means precisely that i->i+d is used inside a run. Let N_d=sum_(i=1)^(m-d) A_i. Write a=(J-1)/J, b=(J-2)/J and p=a^(d-1)/J. For 1<=k<d the exact joint probability is
    q_k = (J-1)/J^3 * a^(2(k-1)) * b^(d-k-1),
where 0^0=1. For k>=d the joint probability is p^2. The latter is immediate for disjoint windows; at k=d condition on their common endpoint, under which the windows are independent and each has unchanged probability p. For overlapping windows each forces the other starting/ending color to be different from its own. Four endpoints have probability (J-1)/J^3 of these two differing color equalities. There are k-1 interior sites exclusive to each window and d-k-1 common ones, which must exclude one and two colors respectively. This proves the formula.

Consequently, with M=m-d,
    E N_d = M p,
    Var N_d = M p(1-p) + 2 sum_(1<=k<min(d,M)) (M-k)(q_k-p^2).
The actual ordered-cover law differs in mean by O(m a^m), in variance by O(m^2 a^m). Its asymptotic variance per vertex is
    sigma_d^2=p(1-p)+2 sum_(k=1)^(d-1)(q_k-p^2)>0,
and the centered count divided by sqrt(m sigma_d^2) converges to standard Gaussian.

Positivity follows directly by conditioning outside disjoint blocks containing d+1 free consecutive sites and at least d fixed guard sites on each side. With positive constant probability the guards are all one color A. Inside a free block, compare all A with A B^(d-1) A for d>=2 (B another color). The first has no distance-d used arc meeting the block, the second exactly one: the long A gap over the B run; no B gap at distance d is possible. For d=1 instead changing a single internal A to B removes two adjacent matches. The blocks can be spaced more than d apart, so conditional variances add and give Omega(m). Bounded d-dependent sequences satisfy a scalar CLT by splitting into long independent blocks separated by d discarded positions, taking block lengths tending to infinity but o(sqrt(m)); the discarded centered contribution has variance o(m), and Lindeberg applies to the independent blocks. Total variation transfers the limit to literal samplers. For d=1 the indicators are exactly independent Bernoulli(1/J), since assigning colors along the path with a prescribed equality pattern gives J times (J-1) per inequality; thus N_1 is exactly Bin(m-1,1/J) in iid model.

Examples J=2: d=1 variance rate 1/4; d=2 p=1/4, q1=1/8, variance rate 5/16; d=3 p=1/8, q1=0, q2=1/32, variance rate 7/64. The complete run register retains deterministic total internal-used-arc count m-J when every color is used, so separate gap counts cannot be jointly independent even when distant individual windows are. The result is a physical labelled-inflation law, not a full Hamilton Gaussian law on all tournaments nor a proof of Collatz.

Crosslinks: S314 cyclic seam covariance, S316 odd-only seam occupancy, S311 neutral tower automorphism/transversal fluctuations.
