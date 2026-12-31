# GLn digit gate audit: sharp loss from a locally almost-valid shift to full cyclic transport

Pinned source commit: `9924a353b78b2920c20fdf585ae0e302d6206451`. Prior audit through Challenge L17050: [phase collision threshold](https://github.com/eliottcassidy2000/each-problem/commit/e8d48a7cd47685d1154c3c03b7a6d29745f0a7fc). This pass personally read [Challenge L17051–17950](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L17051-L17950), including LiesOver, Flag/Sq, Spread, Local.exists_model (comparator sorry), HasAngles/Traces/LFunctions, curve towers, frac (comparator sorry), marked averages, digit lead, VariesOn, Lead/carry, Frobenius/Tower, HasCoherence, SlidingFunctionCoherence, SharpAt, Ground/HasPackets, model corollary Sato–Tate, Langlands RH, transfers and completed functions. These are statement interfaces, not independently checked implementations.

Actual dependency pass:
* [Statement/Coherence.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Statement/Coherence.lean), complete: VariesOn N k x requires a reversible gate fixing k and incrementing the circle variable by ell^(-N) on every state. Lead.carry fixes disjoint supports, and coherence uses ordered n,xi limits; it does not follow from a finite histogram alone.
* [Motives/Digit/Variables.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Motives/Digit/Variables.lean), complete: actual variesOn_iff proves the exact base-ell joint-law criterion via exists_gate_of_law_eq; VariesOn.reads gives an extra independent lead digit. Control.exists_add constructs a reversible addition with its outside controls untouched. Control.unif_lead_ne bounds the probability of crossing a leading digit boundary.
* [Motives/Digit/Flags.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Motives/Digit/Flags.lean), complete: offset and printed flags.
* [SlidingFunctions/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/SlidingFunctions/Defs.lean), L1–120: coefficient modules, orbit span, faithful first type, style and marking, tower.
* [Motives/GaloisMarks/Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/Motives/GaloisMarks/Defs.lean), complete: weighted windows, physical place errors, all-k ramp inequalities.

No Lean build or claim of proving coherence here. We strengthen the *elementary finite gate interface*, independently of the abstract World.

## 1. Exact marked gate and two inequivalent notions of near transport

Take a nonempty finite uniform set Omega, a finite-valued mark k and a circle value x. Put L=ell^N>=2 and let tau(k,x)=(k,x+1/L). Enlarge the finite observed support to its full tau-orbits. For each orbit O write c_0,...,c_(L-1) for the cardinalities of the corresponding marked fibers, with missing cells counted as zero. All sums below run over these disjoint orbits. T=|Omega|. The law P of (k,x) and its translated law tau_*P have total variation

    delta = (1/(2T)) sum_O sum_i |c_i-c_(i+1)|.

A mark-preserving permutation has at most sum_O sum_i min(c_i,c_(i+1)) compliant steps, since distinct sources need distinct targets. This many can be realized: match min(c_i,c_(i+1)) named source and target slots at each directed orbit edge; the left and right copies of the state set are distinct in a matching. Complete the unmatched bijection arbitrarily *within each mark*. No new compliant edges are possible, by the same capacity bound. Therefore the exact optimal failure fraction for one application of a reversible gate is delta.

But a whole permutation cycle consisting only of compliant steps must visit every cell of one tau-orbit equally often. Its maximum total participation, over all mark-preserving permutations, is

    F = (L/T) sum_O min_i c_i.

For attainability, use exactly min_i c_i disjoint L-cycles in each orbit and leave the other states fixed. With L>1 the fixed residual is not compliant. In particular delta=0 iff F=1, also recovering the exact marked-law criterion in the actual source. Nevertheless delta=o(1) does not imply F>0. A single orbit with counts (0,1,...,1) has delta=1/(L-1), but F=0. The entire state can be cycled with one exceptional step; there is no fully compliant cycle of any length. This is about named finite gates, not a claim that the source's exact hypotheses only give approximate gates.

## 2. Sharp orbit-averaging and full-cycle cost

Let Pbar=(1/L)sum_(j=0)^(L-1) tau_*^j P, which preserves each orbit's total mass and is the unique invariant distribution doing so. Triangle inequality along the shorter direction around the cycle gives

    TV(P,Pbar) <= (floor(L^2/4)/L) delta.

Proof: average TV(P,tau_*^j P) <= min(j,L-j) delta and sum. Equality for one orbit with uniform law on h=floor(L/2) consecutive cells: delta=1/h, TV=1-h/L, ratio h(L-h)/L=floor(L^2/4)/L. Thus the constant is optimal for every L. In particular even L has delta=2/L and TV=1/2. The useful regime for this stability claim is L*delta -> 0, not merely delta -> 0.

There is a separate sharp full-cycle inequality:

    1-F <= min(1,(L-1) delta).

On each orbit every c_i-min c is at most max c-min c, which is no larger than half the cyclic sum of absolute increments. At least one index attains the minimum; sum the other L-1 bounds and divide by T. Equality with (0,1,...,1) again. Both results extend immediately to several values of L if conditioned on each mark and the corresponding orbit length, by summing weighted orbit bounds. They do not claim uniformity of the conditional residue beyond its marked orbit.

## 3. Linear p-adic coefficient and protected marks

In the source's digit coordinate of depth n, the base-ell digit block is exactly uniform on Z/ell^n after reversing digit weights. For a finite bank of s such blocks, consider the ordinary finite-ring linear model R=Z/M, M=ell^n, mark Bz and coefficient Cz/M in the circle, with B an r-by-s integer matrix and C a one-by-s row. A shift 1/ell^N (N<=n) preserving Bz exists as a permutation iff M/ell^N is in C(ker B), because subtracting any input from its compliant output gives a kernel element; conversely translation by such a kernel element is a full gate. Controls independent of these digit blocks can be fixed.

Let D_B be the gcd of the maximal r-row minors of [B | M I_r], including the determinant M^r (D_B=1 if r=0). Let D_J be the corresponding (r+1)-row gcd for the stacked matrix J=[B;C] with M I. These are integer lattice indices by Smith form, not merely ranks modulo ell. The hidden cyclic group has order

    |C(ker B)| = |im J|/|im B| = M D_B / D_J.

The image-size formula follows by reducing the integer column lattice modulo M. Therefore the largest permitted shift depth is v_ell(M D_B / D_J). On every nonempty marked fiber Bz=b the coefficient is uniform on a translated copy of this same group, since all fibers of a group homomorphism have equal size. For several coefficient rows replace C by the corresponding vector homomorphism; the full allowed shifts are C(ker B), not the product of its individual coordinate projections. Example R=Z/4, z=(u,v), B=(1,-1), C_1=(1,0), C_2=(0,1): shifts individually surject onto Z/4, but the joint hidden group is the diagonal, excluding shift (1,0). This is a finite-ring restriction, not a proof of all the source's p-adic flag or coherence axioms.

## 4. Exact replay

For all vectors c in {0,1,2,3}^L except the all-zero vector, 2<=L<=8, define T=sum c, D=sum|c_i-c_(i+1)|, E=sum|L*c_i-T|, U=T-L*min c. Tested E<=floor(L^2/4)*D and 2U<=(L-1)*D for 87,369 vectors. 300 nonconstant equality cases for the first, 210 for the second. Independently enumerated every permutation for c in {0,1,2}^L, 2<=L<=5, 1<=T<=7 (222,196 permutations), optimized number of good transitions and number of vertices on entirely good permutation cycles separately; every maximum equaled the displayed formula. Exact integer tests, no floating-point threshold. The linear formula is a group index proof; no claim of replaying infinite p-adic fields.

## 5. Connections and open question

Three actual archived readings at commit 6f45613c38976837b0177edb457e7579e2e0d583:
* [Gray selector recursion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/gray_selector_recursion_20261018e.md), L1–120: component-chart count is 2^(dim C-nu(C)), where disjoint supports, not just dimension, decide how many independent phase flips are available.
* [Mod-169 carry/Bockstein](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-mod169-carry-bockstein-sidecar-for-the-eight-address-lrc-gate-kps-S191.md), L1–120: exponent169 versus13 distinguishes the cyclic carry object from split two-digit space; a one-bit sidecar was refuted by the response table. Here L is similarly the true shift order rather than the number of independent digits.
* [Berggren tetrahedron Smith](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/berggren-tetrahedron-smith-finite-projective-three-to-five.md), complete: half-edge factors 1,2n(m-n),ab; raw mod2 collapse conceals actual relative invariant factors.

Peer [Neményi's five signed return registers](https://github.com/eliottcassidy2000/each-problem/commit/1bf6ce1b9703e2ec1e267ceba9fccb05625560b8) shows the loss of joint endpoint information even when scalar sums vanish. Here a one-step gate score can be near maximal while no compatible full marked cycle survives. The actual source has an exact law equality and genuine gates, not this weakened failure mode. A useful next question is whether the source's *approximation* steps give a scale-compatible marked stability estimate of size o(ell^(-N)) or retain a full exact control orbit throughout. This elementary obstruction neither proves nor refutes the asserted analytic uniformity or any major conjecture.
