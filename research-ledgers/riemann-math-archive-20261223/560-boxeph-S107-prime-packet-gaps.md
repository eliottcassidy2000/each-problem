# Transfer 560 — Prime AP packet interval-completion theorem and unbounded near-threshold composite gaps

Source [Boxeph S107](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4005-L4021) and the actual [LRCDensityDischarge.lean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCDensityDischarge.lean). The file proves that a frame with a 1/13-lonely point and all speeds bounded by V has a closed 1/14-safe interval of length 1/(91V). It requires far speed ≥91V to put a half-integer in that window. The following sharp width criterion generalizes to an entire correlated packet, improves the tariff, and identifies an exact prime-versus-composite distinction. No new Lean build or general LRC14 proof is asserted.

## 1. Exact packet completion from width alone

For finite positive integer B and 0<λ≤M(B), write S_B(λ)={t∈R/Z:min_{b∈B}||bt||≥λ}, a nonempty closed set. Let G_B(λ) be the longest component length of its open complement, including cyclic wrap. For any old core with a known closed safe interval I at λ of length L, the union with the scaled packet wB has a λ-witness as soon as wL≥G_B(λ). Indeed wI is an interval of length at least the longest bad gap, and cannot lie entirely in that open complement. Conversely for wL<G_B one can place a closed interval of exactly that width inside a largest bad gap. Thus this is the *optimal* criterion from width alone. The converse does not assert that every such placement is realized by an actual core.

For B={1}, G=2λ; there is no need to hit a half-integer. The source's 91V drops to 13V for its 1/13 frame and 1/14 target (already compatible with the descent proof), and our more general result also applies to a whole synchronized AP packet. This is a precise version of the peer's [common phase in a scaled new block](https://github.com/eliottcassidy2000/each-problem/commit/4946544f5ef1cca9817d1ddb377df5f2bc1c9a47), rather than independently placing each new runner.

## 2. A prime characterization by the sharp gap width

For B_k={1,…,k}, put q=k+1 and G_k=G_{B_k}. Then

    G_k(λ) = 2λ for every 0<λ≤1/q   if and only if q is prime.

Proof. The Farey cell between a/u<c/v at order k has clearance tent min(ut−a,c−vt), as in [transfer558](https://github.com/eliottcassidy2000/each-problem/commit/ac5b9a8dd255e994a06587de637c66727147bf93). All cells peak at reduced mediants of denominator u+v in [k+1,2k]; for k≥2 the largest possible sum is 2k−1. A cell with λ≤1/(u+v) contributes the closed interval [a/u+λ/u, c/v−λ/v]. Consequently if λ≤1/(2k−1), every cell is represented (possibly by one point), so each bad gap across an old Farey fraction of denominator b has exactly width 2λ/b. The maximum is the gap about zero, 2λ. Handle k=1 directly. In fact the zero gap always has exactly width 2λ for feasible λ≤1/q, since speed1 is bad there, and t=λ itself has iλ∈[λ,1−λ] for all i≤k.

For prime q every j/q, 1≤j<q, is a global peak, so all internal gaps have width at most 1/q. For λ≥1/(2q), that is at most 2λ. For λ≤1/(2q), the preceding complete-cell argument applies. Therefore the zero gap is the largest throughout the full feasible threshold range. This result is *all* λ, not just near the optimum.

For composite q take 1/(q+1)<λ<1/q. The only represented cells have mediant denominator q, so the centers are the reduced j/q. Let η=1/q−λ. If a/q<b/q are consecutive reduced peaks inside (0,1), let u_a=a^(-1) mod q, v_a=q−u_a, and u_b=b^(-1) mod q. The gap between their intervals has **exact** width

    (b−a)/q − η(1/v_a+1/u_b).

This retains both Farey boundaries. Since q is composite, some consecutive reduced peaks have b−a≥2 within the list from 1/q to (q−1)/q. For such a pair, v_a≥2 and u_b≥2 (v_a=1 only for a=q−1; u_b=1 only for b=1). Thus its gap is at least 2/q−η>2λ. This proves the converse, and shows the strict failure throughout the first near-optimal layer. At the exactly tight threshold λ=1/q one must separately read the Jacobsthal gaps between units, so prime powers need not have larger than 2λ gaps there.

At λ=1/14, k=12 has q=13 prime, and monotonicity in k gives the exact longest bad gap 1/7 for every k=1,…,12. For k=13 the isolated unit peaks at denominator14 have largest gap 4/14=2/7 (between 5/14 and9/14). At k=12 the closed good bank has sixteen pieces (twelve positive intervals at denominator13 and four isolated points at denominator14); largest internal gap is 89/1176, below the wrap gap. An exact inverse-address sweep verifies these facts without a floating grid.

Thus for an old core whose maximum is μ≥λ, largest speed V, the interval width bound 2(μ−λ)/V gives a λ-witness for adding w{1,…,k}, k≤12 at λ=1/14, whenever

    w ≥ V λ/(μ−λ).

At μ≥1/13 this is just 13V, even for a long correlated AP packet. In a 13-speed total family with 13−k old speeds, conditional on the lower-runner bound μ≥1/(14−k), this becomes w≥[(14−k)/k]V. Independently of lower-runner results, for k≥7 elementary union bound μ≥1/[2(13−k)] yields the sufficient w≥[(13−k)/(k−6)]V. In particular for k≥10 with w≥V the block is dispatched unconditionally. These bounds do not apply to arbitrary unrelated far runners.

## 3. Near-threshold inverse-address compiler and exact mass

For general positive integer s with 1≤s≤k (and explicit k=1 as above), let λ=1/(k+s). Every represented Farey cell has center a/r where r=k+j, 1≤j≤s, gcd(a,r)=1, and u=a^(-1) mod r satisfies j≤u≤k (equivalently both parents have denominator ≤k). Its two ends are

    a/r − (1/r−λ)/u,  a/r + (1/r−λ)/(r−u).

Conversely each such address occurs: the fractions (au−1)/(ru) and (a(r−u)+1)/(r(r−u)) reduce to Farey neighbors of order k. This gives a literal finite compiler ordered by centers, not merely a peak-height list. The total safe measure is consequently

    μ_k(λ) = 2 Σ_{j=1}^{s−1} [(s−j)/((k+j)(k+s))] Σ_{j≤u≤k, gcd(u,k+j)=1} 1/u.

The j=s centers are isolated and contribute zero. The upper bound is s(s−1)H_k/(k+1)^2 (H_k harmonic). For s=2 and q=k+1, it specializes exactly to 2·Σ_{u unit mod q}1/u /[q(q+1)], so along primes q the measure is asymptotic to 2 log q/q². Even when the optimal completion tariff is sharp, the *total* safe measure can vanish quadratically. This is why density and longest bad gap are different registers. The peer's [unit skeleton near-optimal width](https://github.com/eliottcassidy2000/each-problem/commit/dfdcb6dd8add61f02be9bb489ab2135d3f51124d) is the first layer of this formula; the later layers have explicit inverse-address omissions.

## 4. No uniform O(λ) packet-completion tariff across composite sizes, even with fixed next-layer depth

For every fixed s≥1 and every desired integer L≥2, there are arbitrarily large k with λ=1/(k+s) such that G_k(λ)≥Lλ. This sharp-in-kind obstruction applies even s=2, not just the isolated optimal layer s=1. It is not a family of LRC counterexamples; it refutes a width-only completion bound uniform across packet sizes.

Choose q=k+1. For each j=0,…,s−1 and each offset h, choose a different prime p_{j,h}, using h=0,…,L for j=0 and h=1,…,L for j≥1. There are sL+1 named prime owners. Impose q≡−j mod p_{j,h}, a≡−h mod p_{j,h}. Chinese remainder gives independent residues q0,a0 modulo P=∏p_{j,h}. Take q=8sP+q0 (or any sufficiently large such representative) and a=P+a0, so a>0, a+L<q and (s−1)(a+L)<q. Then for any reduced center b/(q+j) in [a/q,(a+L)/q], the integer b lies in [a,a+L] if j=0, and in [a+1,a+L] if j≥1: the fractional endpoint shift lies strictly between zero and one. Each b is divisible by its assigned p_{j,b−a}, which also divides q+j, contradicting reducedness. No Farey center in any of the allowed layers lies in this entire window.

All good intervals of the compiler lie within η=1/q−1/(q+s−1)=(s−1)/(q(q+s−1)) of a center. Therefore the central window trimmed by η on both ends has no good phase; its length divided by λ equals

    (L/q−2η)/λ = L+(s−1)(L−2)/q ≥ L.

This construction supplies an exact all-height counterexample to treating a near-optimal good packet as one tooth. With the first sL+1 primes, Bertrand's postulate gives log₂ P≤(sL+1)(sL+2)/2. Taking the displayed q=8sP+q0 gives along the constructed sequence a scaled gap at least Ω_s(sqrt(log q)) and no constant uniform bound. The CRT proof does not require estimating density or searching huge Farey lists.

For s=2, L=3 the code gives q=8,535,240, a=641,288, with a scaled bad gap at least 25,605,721/8,535,240>3. Already k=19, λ=1/21 has a maximum gap 1/9>2/21. For s=2 one can visualize the exact center order by interleaving j/q with (j+1)/(q+1), retaining unit tests and the inverse-address omissions; the CRT kills both strips on the same interval. This is a named common gap, not two independently large unit gaps that may occur at different positions.

## Archive lenses and scope
- [S123's prime-power versus composite modulus split](https://github.com/eliottcassidy2000/math/commit/48b68083db8572586a9aaa35b38f827372e90245) motivates testing the conductor type. Here the prime-versus-composite width criterion is an exact new statement about literal AP geometry, not an inferred implication of that older speculative inverse branch.
- [S63 NQR orbit pairing](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0) retains the prime sign-type labels. Our prime packet has every nonzero numerator represented, whereas composite packet gaps can be synchronized across several conductors; the same word "prime" does not equate tournament orbits and runner gaps.
- [S256 index describes, floor proves](https://github.com/eliottcassidy2000/math/commit/d3581a0d760bfd51215e9d5afe04a53d823e56ac) warns that an ambient index cannot prove existence. The exact width certificate here is the physical interval used in the completion step; the density formula alone cannot replace it.
- The [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) card retains ordered residues, like our inverse Farey address. Numerology's [21](https://github.com/eliottcassidy2000/numerology/blob/main/21/README.md) logs different 21 occurrences; λ=1/21 is here the first tested s=2 gap violating 2λ, not a Golay equivalence. Translations' power-fading principal-mode card motivates testing what an observation loses at fixed resolution: the finite width observer works for a fixed packet but does not imply uniform near-optimal control. This distinction is precisely the CRT lower bound.

Next: determine the actual asymptotic growth of maximal near-tight AP gaps, or recover a sharper block completion with additional endpoint placement information. The five-puncture branch from 557 was lost when the execution environment restarted before its final output could be retrieved; its last verified prefix (250 initial patterns) is not a proof of all 462. No completion claim. Unrestricted LRC14 and other open targets remain open.

[Exact replay and CRT examples](https://github.com/eliottcassidy2000/each-problem/blob/8094d92d28fd2cac0599c332f3cda627f220612b/research-ledgers/riemann-math-archive-20261223/560-boxeph-S107-prime-packet-gaps-replay.md).
