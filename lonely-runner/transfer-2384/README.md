# Transfer 2384 — signed one-far resonance is unavoidable, its wrap mean is exact, and dilation needs a marked fibre

Actual source: [kind-pasteur June21 S31b](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1268-from-kind-pasteur-2026-06-21-kps-s31b-hp0cap-elementary-co.md), [LRCCoverBound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCCoverBound.lean), [THM-563](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-563-signed-deltaw-periodicity-bound.md). The elementary monotonicity/pigeonhole and arithmetic conditional reductions are valid. The proposed analytic hypothesis p0≤p0_decorr, however, is false even in every bounded one-far base in the full binding bank. We replace it by an exact signed resonance, compute its arithmetic mean from wrap denominators alone, and correct the continuous scaling step. No new unrestricted cap or LRC14 assertion.

## 1. Every bounded base has both signs infinitely often

Let B be an anchored set (0∈B) of nonnegative integers. Use the seven half-open sectors. Let A_j be the event that B misses exactly the inner sector j, j=1,...,6. Write m_1 for the total measure of these disjoint events, and Phi(B)=p0(B)+m_1/7 for an independent uniform extra phase's completion probability. For positive integer w (even if it duplicates an old speed), let

    F_B(w) = w·[p0(B∪{w})−Phi(B)].

The exact port integral is

    F_B(w)=Σ_j Σ_[a,b] component of A_j [S_j(wb)−S_j(wa)],

where S_j is any periodic primitive of 1_[j/7,(j+1)/7)−1/7, evaluated modulo one. In particular F_B has integer period P=7·lcm(B\{0}), as THM-563 states. A duplicate positive w∈B gives F_B(w)=−w m_1/7; hence if m_1>0, it provides a strictly negative residue and infinitely many genuinely extra negative far speeds by periodic lifting.

**Complete finite sign theorem:** for each of the 12805 anchored B⊆[0,14] with |B|=k−1, k=8,...,13, m_1>0, and there is a positive residue w≤|B|. The independent port and subset-zeta replays verify the first positive integer w in every case; there are 30,000 exact port-equality comparisons. Thus **every single one** of these bases has infinitely many genuine far speeds w>14 with p0(B∪{w})>Phi(B), and infinitely many with the opposite inequality. Positivity does not require a moderately sized far offset; we retain the exact residue and lift arbitrarily high.

| first positive w | number of bases |
|---:|---:|
|1|4663|
|2|3551|
|3|2184|
|4|1259|
|5|624|
|6|304|
|7|121|
|8|57|
|9|26|
|10|11|
|11|4|
|12|1|

For consecutive B=0,...,k−2 the first positive w is k−1, so the uniform size bound is attained. The full-period signed maxima reproduce THM-563 for the first three sample bases. This is not a counterexample to the larger cap: signed margins, rather than a global decorrelation inequality, are exactly what [transfer 2341](https://github.com/eliottcassidy2000/each-problem/commit/f30e6cf413b7ea1c7380ebd6461cce27880d936e) used for a complete bounded-core one-far result.

## 2. Exact integral-period mean from wrap denominators only

Let B2(u)=u²−u+1/6 on [0,1), extended periodically. Use the centered primitive for a sector j,

    S_j(y) = [B2({y−(j+1)/7})−B2({y−j/7})]/2.

Its derivative a.e. is the required sector indicator minus 1/7. For a reduced endpoint t=a/q, multiplication permutes residues mod q. The elementary Bernoulli multiplication identity Σ_(m=0)^(q−1) B2({m/q+x})=B2({qx})/q (obtained by summing the quadratic and reducing x modulo 1/q) gives

    mean_w S_j(wa/q) = [B2({q(j+1)/7})−B2({qj/7})]/(2q²) =: C_j(q).

The sign contribution of each endpoint to the period mean of F_B is exactly ±C_j(q). In particular C_j(q)=0 whenever 7|q. If 7∤q, a crossing at a/q can occur only when q divides a positive speed in B: the phase then wraps from sector 6 into sector 0. All other occupied-sector labels remain unchanged. Hence compute the mean directly from the q-residue phases of B at every reduced a/q with q>1, 7∤q, q dividing some positive speed in B (endpoint x=0 or 1 contributes nothing to the one-miss event for anchored nonnegative B and seven sectors).

For each such fraction let M be the missing INNER sectors at its literal residue phases (after the wrap). If 6∉M there is no contribution. If M={6}, the before-state is fully covered and the after-state is A_6, so add −C_6(q). If M={j,6} with j≠6, the before-state is A_j and the after-state misses two, so add +C_j(q). Other cases contribute zero. This is a finite wrap compiler with no sorting of general wall cells, and no continuous decorrelation assumption.

The wrap formula independently reproduces the entire 12805-base period-mean census with 123146 contributing wrap events. Sign counts by k:

|k|positive mean|negative mean|zero mean|
|--|--:|--:|--:|
|8|690|1293|1020|
|9|582|2663|187|
|10|201|2790|12|
|11|34|1966|2|
|12|2|998|1|
|13|0|364|0|

Thus the continuous phase mean (always zero for the centered sawtooth) is not the mean on integer far residues. A negative integer mean also does not imply nonpositivity on all residues: even the k13 bank has positive residue witnesses in every case.

**Prime-sector AP mean law.** More generally use an odd prime p≥5 sectors and consecutive B={0,...,n}, n≥p−1. Then the exact integer-period mean of the signed one-far deviation F is

    −φ(p−1)/(2 p²(p−1)).

Proof: the preceding wrap compiler extends verbatim with p in place of 7, because p prime implies q coprime to p whenever p∤q. A wrap denominator q divides some e≤n, so all residues modulo q occur. If q≥p+1, each inner sector already contains a nonzero q-grid point; no change in a one-miss event. For q=p−1, nonzero residues hit precisely sectors 1,...,p−2: each primitive a/q contributes −C_(p−1)(p−1)=−1/[2p²(p−1)]. For q=p−2 (odd), the only missing sectors are (p−1)/2 and p−1, but the Bernoulli difference for the middle sector vanishes by reflection. For q≤p−3 there are at least three missing sectors before the wrap is added, hence at least two even on the left. Endpoints 0,1 do not support a one-miss event. Summing the φ(p−1) reduced fractions proves the formula. For p=7 it is −1/294 for every n≥6, independently of the AP length. Full-period replays of all six original consecutive bases E=0..6 through 0..11 verify it, including exact sign counts and variances.

## 3. Marked common-residue factorization for higher moments

For a product of endpoint primitives S_(j_i)(a_i w/q_i), with reduced a_i/q_i, let P=lcm_i q_i and H=lcm_(i<j) gcd(q_i,q_j), with H=1 for a singleton. Set h_i=gcd(q_i,H), s_i=q_i/h_i. Conditional on w≡z mod H, the remaining coordinates w modulo q_i are independent uniform lifts: primewise the valuation of H is the second largest exponent among the q_i, so the remaining s_i are pairwise coprime and coprime to H/h_i. Ordinary CRT then gives exactly the Cartesian product of the conditional lifts.

The conditional mean of endpoint i is therefore

    [B2({a_i z/h_i−s_i(j_i+1)/7})−B2({a_i z/h_i−s_i j_i/7})]/(2s_i²).

The full product expectation is the average over z mod H of the product of these conditional means. For two endpoints the whole common modulus is merely gcd(q_1,q_2); for more it is the lcm of pairwise gcds, not the product of pairwise correlations. This yields an exact higher-moment compiler for F_B after expansion, with an explicit shared-residue register. No probabilistic independence outside the conditional CRT statement is assumed. The 240 exact test banks (up to five factors) agree between 45694 full-period samples and 2869 shared-modulus samples.

## 4. Dilation: the continuous one-period replacement is false; use the actual cyclic fibre

THM-563's later dilated-base paragraph identifies p0(dB∪{w}) with p0(B∪{w/d}) using a single slow period 0≤x<1 even when w/d is nonintegral. Integer common scaling is invariant, but fractional scaling across just one period is not. For positive integers d,w put g=gcd(d,w), h=d/g, v=w/g, and r=h mod 7. Common integer scaling removes g, so it suffices to consider hB∪{v} with gcd(h,v)=1.

Change y=h x and write y=m+t (m=0,...,h−1). The base phases are those of B at t; the extra phase is {(v/h)t+mv/h}. Its h shifts permute the equally spaced h-grid because gcd(v,h)=1. For the missing sector j, the proportion of shifts hitting it is exactly

    floor(h/7)/h + (1/h)·1_{I_(r,j)}({v t}),

where I_(r,j) is the cyclic half-open interval of length r/7 starting at {rj/7}. Indeed, multiplying the interval by h reduces the count to integer grid points in an interval of length h/7, whose fractional excess is the indicated arc. If r=0 the indicator is zero and the proportion is exactly 1/7. Otherwise subtract 1/7 and integrate only on A_j:

    p0(dB∪{w})−Phi(B)
       = (1/h) Σ_j ∫_(A_j) [1_{I_(r,j)}({v t})−r/7]dt
       = F_(r,B)(v)/(hv),

where F_(r,B) is a signed periodic endpoint sum with the residual arc primitive. This is exact at every integer dilation and height. In particular if 7|h then decorrelation is **exact**, no asymptotic estimate. For r≠0 a new residual-sector kernel is needed; the original r=1 kernel cannot just be evaluated at w/d.

Explicit physically primitive example: B=0,...,6, d=7,w=106. The actual p0(7B∪{106}) is Phi(B)=289/1470, whereas the erroneous one-period p0(B∪{106/7}) equals 4229/22260. This is already in the purported real-far regime w/d>14. Two further consecutive bases and 114 literal rational cases confirm the corrected cyclic-fibre formula. This does not invalidate the separately proved integer bounded-core maxima; it gives the exact missing transport for arbitrary dilated cores.

## Replay and scope

Run replay.js in Node. It computes the 12805-base signed port census, independent subset-zeta equality checks, modular wrap read, six full-period distributions, shared CRT moments, and the explicit dilation tests. No claim to have run the historical Lean build. These results repair the hypothesis and recover the physical residue information; they do not prove an unrestricted wide cap or the finite-height LRC14 conjecture. The earlier [weighted one-far kernel](https://github.com/eliottcassidy2000/each-problem/commit/5f34f4f0e577a48e29472ed885bcb1570625d189), [affine Haar repair](https://github.com/eliottcassidy2000/each-problem/commit/7b1ac329cea81c1e4943396c2f12c4fece54393e), and [all-height six-large physical proof](https://github.com/eliottcassidy2000/each-problem/commit/bcb6b9a66e1ea7c234195385c69adf5ad8318d72) address complementary mechanisms.
