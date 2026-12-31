# Transfer 2250 — Uniform global phase-density floor without bounded spread; exact Haar shadow transfer

Source [kind-pasteur June18 S5](https://github.com/eliottcassidy2000/math/commit/172ce5925293f3841a5a59d75c4b9203fe9bb316), THM-527/529 renumbering and the fixed-small-part cluster closure. Its statement of the limiting phase-window intersection as one arc suppresses disconnected fibers. The more ambitious >2/7 gap criterion must also be distinguished from the actual global >1/7 gap condition. The following proves a uniform floor for the latter, even with unbounded offsets, using the lower-order LRC theorem [arXiv:2604.23906v3](https://arxiv.org/abs/2604.23906v3) and [the ideal rank-two lemma of transfer 2249](https://github.com/eliottcassidy2000/each-problem/commit/a04df77fe2692a55db10c1c582c38698a59ca754).

## Uniform Haar fattening theorem

For any 13 nonzero integral linear forms c_i·x on a torus T^d, with coefficient vectors of rank≥2, the normalized Haar measure of

G={x: min_i ||c_i·x||>1/14}

is at least **182^(-13)**. This positive lower bound is independent of the degree, coefficients, widths, rank above two, or any bounded-spread conjecture.

Proof. The adjacent-projective-direction lemma gives a point x0 with min_i ||c_i·x0||≥1/13, since a suitable line identifies the absolute speeds of a named pair and leaves at most twelve distinct positive speeds. Partition the target torus T^13 into 182^13 half-open equal boxes. Let p_B be the mass of the linear image of Haar in each box B. For independent Haar X,Y the probability that both images are in the same box is Σ p_B² ≥182^(-13) by Cauchy–Schwarz. On that event all coordinate differences have distance STRICTLY less than 1/182. Since X−Y itself is Haar, the simultaneous strict neighborhood of zero defined by these distances has mass at least 182^(-13). Translate by x0 and use 1/13−1/182=1/14. This proves the claim without assuming the image Haar distribution is product. Rank one does not satisfy the premise in general: the 13 consecutive speeds can have no strict 1/14 witness.

## Exact cylindrical fiber and the relevant uniform global floor

Let P be nonzero slow speeds and E be integral fast offsets, |P|+|E|=13, with rank≥2 of the forms u x (u∈P), y+e x (e∈E). For each fixed x, order the points −e x mod 1 cyclically with multiplicity, giving gaps g_1,...,g_r, where r=|E|; include zero gaps for coincident points. The allowed fast-phase set is the complement of the union of forbidden-radius-1/14 intervals around these points. Its total length is EXACTLY

$$
 F_E(x)=\sum_{j=1}^r (g_j(x)-1/7)_+.
$$

The longest component length is max_j(g_j−1/7)_+, potentially much smaller than the total. For example P={1,3,5,7,9,11,13}, E={0,1,2,3,4,5}, x=1/2: P is strictly safe and the two distinct offset points are antipodal. There are two components of width 5/14, total 5/7: the intersection is not a single arc.

Let G_P be the strictly P-safe x-set. The theorem gives
- ∫_{G_P} F_E(x) dx ≥182^(-13);
- measure{x∈G_P:max gap>1/7} ≥182^(-13);
- ∫_{G_P} max_j(g_j−1/7)_+ dx ≥182^(-13)/r.

In particular some P-safe interval has positive limiting volume, and the global offset floor needs no compact bounded-spread reduction. It is not asserted that the *widest* P-safe interval necessarily has such volume. Nor does this imply a gap >2/7, which is the source's stronger one-runner-deletion certificate rather than the actual global safety condition.

A stronger-margin variant comes from 364 rather than 182 subdivisions: the Haar measure with clearance strictly above 1/14+1/364 is at least 364^(-13). Hence a positive uniform set of slow x phases admits a fast gap strictly greater than 1/7+1/182.

## Exact measure transport, not just existence

Use the divisibility ladder B_0|...|B_D and q_j=B_(j+1)/B_j of transfer 2249. For independent uniform torus coordinates X_0,...,X_D, set X'_D=X_D, then choose X'_j the nearest of the q_j equally spaced circle preimages of X'_(j+1) to X_j. Ties have measure zero. Conditional on the downstream state each preimage is selected with probability 1/q_j, by equal Voronoi arc lengths and independence of X_j from downstream data. Thus inductively every X'_j is Haar: a uniform random preimage of Haar is Haar (by change of variable on the q_j equal arcs). In particular T=X'_0/B_0 is uniform on [0,1/B_0), a common period of the actual integer speeds v_i=Σ c_ij B_j, so the normalized good-time measure there equals that on [0,1).

The deterministic phase-distance error satisfies
 ε_i=Σ_{j<D}|c_ij|/(2q_j),  || v_i T − Σ c_ij X_j ||≤ε_i.

Consequently the actual strict-good-time measure differs from its ideal Haar value by at most min(1,4Σ_i ε_i): the classifications can differ only when some ideal coordinate is within its ε_i of one of the two boundary points ±1/14, and every ideal coordinate omitting the others is individually uniform because its integral form is nonzero. No independence between ideal linear forms is needed.

More strongly, at max_i ε_i≤1/364 the shifted-box lower bound at margin 1/14+1/364 transfers literally and gives the **actual strict safe measure ≥364^(-13)**. For an ordinary fixed polynomial family this holds at m≥182W, where W=max_i Σ_{j<D}|c_ij|. It includes every fixed-shape one-cluster family whose forms have rank≥2 and can accommodate growing coefficients when the deterministic error stays small. The independent audit verifies the strict endpoint comparisons, conditional uniformity, common-period normalization, and scope.

The distinction from a global proof of LRC is essential: the unconditional Haar result (using the published lower-order theorem) controls arbitrary rank≥2 *ideal* forms; physical shadowing still requires the error tariff. Arbitrary speed tuples may have no accessible low-error mixed-radix representation. The stronger >2/7 offset criterion remains unproved.

Other relevant archive connections: [uniform mass transfer for lower-order speed sets](https://github.com/eliottcassidy2000/proven-conjectures/commit/6dfb718f2132b59bbebea5c2ad3a778dca5425e2), [exact pair danger components](https://github.com/eliottcassidy2000/each-problem/commit/387f8732e62f5330039b8fb462402f6c4e02fa20), and [six-stranger discrepancy cutoff](https://github.com/eliottcassidy2000/each-problem/commit/eb5de2595be0c320f9c05ef7284b113ba1f9c708).