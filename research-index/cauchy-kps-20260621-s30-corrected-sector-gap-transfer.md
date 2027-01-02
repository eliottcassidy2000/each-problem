# KPS S30: the sector cap DOES transfer to the 1/7 witness floor

## Correct the direction

Read actual [S30](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1252-from-kind-pasteur-2026-06-21-kind-pasteur-s30-thread-b-res.md), [THM-530](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-530-lrc-gp-intersection-global-witness-floor.md), and the actual [bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_p0_vs_rhostar_bridge_kpswf10.py), [factor2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threshold_factor2_resolve_kpswf10.py) and [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_p0_implies_floor_synthesis_kpswf10.py) scripts. The final S30 synthesis and THM-530's appended confirmation claim the containment {gap>2/7}⊆{gap>1/7}⊆{sector missed}, hence assert a sector cap cannot bound the lower-threshold witness density. The LAST inclusion is reversed (contradicting THM-530's own earlier empty-window reduction).

Write M for the actual fixed half-open 1/7-sector miss event and G_r={maxgap>r/7}. The correct pointwise chain is

**G_2 ⊆ M ⊆ G_1.**

An open gap of length >2/7 contains a full fixed 1/7-cell. Conversely, if a half-open sector is unoccupied, its left endpoint also is unoccupied; the finite gaps on either side enclose a gap strictly longer than the cell. This is valid even with boundary points because of the half-open convention. Both inclusions are strict even within the literal admissible offset/small-part setting. Take E={0,…,6}, P={1,…,6}. At t=1/8 the last sector is missed, all P are safe, yet the maximum gap is 1/4<2/7. At t=3/20 each of seven sectors contains its own phase jt, all P are safe, yet the maximum gap is 3/20>1/7. The latter contradiction persists on the open range (1/7,13/84). Thus this is not a null-boundary dispute or a counterexample only on abstract circles.

More generally with q equal cells and 1≤r<q, write M_r for r consecutive empty fixed cells and G_r={maxgap>r/q}. Then G_{r+1}⊆M_r⊆G_r. Also G_r is exactly the union of M_r over all rotations of the grid. If d_1,…,d_k are the actual gap lengths, the expected NUMBER of r-cell empty blocks under a uniform rotation is q Σ_i(d_i−r/q)_+: each gap admits starts on an interval of that excess length, and averaging the q grid-start positions covers the circle with constant intensity q. The mean is an exact excess-gap read, not equality of the fixed-grid indicator with the moving-gap indicator.

Intersecting the corrected fixed grid chain with G_P gives

rho_2 ≤ meas(G_P∩M) ≤ rho_1,
rho_1 ≥ meas(G_P∩M) = meas(G_P)−meas(G_P∩all-hit) ≥ meas(G_P)−p0(E).

So every STRICT sector cap below the minimum P-safe mass **does** certify the lower-threshold slow-phase witness, without a consecutive-minimizes three-distance theorem. S30's proposed "missed sectors are scattered but no >1/7 gap forms" slack is identically zero when no P restriction is imposed. A P restriction can of course discard some missed-sector mass; it is accounted for by the last union bound. The warning about the >2/7 criterion remains correct. Equality p0=cap still requires a separate argument.

## Uniform positive floor for the entire S28 two-outsider bank

In [our S28 exact proof](https://github.com/eliottcassidy2000/each-problem/commit/107447e0b32bf20f0ab3efb46548ee319f50148c), E=B∪{f,g}, 0∈B⊆[0,14], 15≤f<g, |E|=k∈[8,12], p0 is strictly below cap_k (the exact min P-safe measure for |P|=13−k). We now strengthen this strictness into a uniform margin:

**p0(E)<cap_k−1/2500**, hence rho_1(P,E)>1/2500 for EVERY P⊆[1,13] of size 13−k and arbitrary f,g in this family.

The proof is a small modification of the earlier finite certificate, not a new Fourier estimate. First, for f≥F_k=(94,99,109,88,67), evaluate the S27 union tariff at F_k. In exact integers, the minimum residual margins across all 13,442 bases, by k, are:

|k|min residual at F_k|
|--:|--:|
|8|12339/7093240|
|9|116/147147|
|10|3353461/1924682760|
|11|1447/3531528|
|12|507847/236612376|

Every one is >1/2500. For f<F_k, the S28 singleton-run estimate h0+h1/7+6C/(49g) applies. Replace the individual threshold
T=6C/(49(cap−h0−h1/7))
by
T'=6C/(49(cap−1/2500−h0−h1/7)).
All 1,056,341 exact denominator checks stay positive. The necessary finite bank grows from 253,971 to merely 255,376, adding exactly 1,405 boards (largest g among added boards is 49). All original finite boards have cap slack greater than 1/2500 by the published maxima. Direct integer sector-breakpoint integration passes ALL 1,405 extras; the smallest extra cap slack is >0.209. This is uniform over detuning, arbitrary f,g dimensions, and P, as long as the bounded co-base condition holds.

### Reproducible modification to S28

Use the complete S28 replay, with the following exact changes. For the first-tail margin use the S27 common-missing-sector replay, already given in that proof: with D=2522520, hist[t] the integer durations on the common grid, C_B the minimal named active-interval count, and cap=p/q, at f=F compare
```js
let den=q*BigInt(7*D)*49n*BigInt(F);
let num=p*BigInt(7*D)*49n*BigInt(F)
 - q*BigInt(7*hist0+2*(hist1+hist2))*49n*BigInt(F)
 - q*BigInt(7*D)*12n*BigInt(C_B);
if(2500n*num<=den)throw Error("first-tail margin");
```
The five displayed minima are num/den reduced. For the small-f S28 code change only the exact threshold comparison and store the EXTRA triples:
```js
let den=q*BigInt(7*f*D),num=p*BigInt(7*f*D)-q*BigInt(7*h0[a]+h1[a]);
let Tnum=6n*BigInt(C[a])*den,Tden=49n*num,deltaNum=2500n*num-den;
if(deltaNum<=0n)throw Error("margin");
let low=Math.max(f,Number(Tnum/Tden)),high=Math.max(f,Number(2500n*Tnum/(49n*deltaNum)));
oldn+=low-f; newn+=high-f;
if(high>low)extras.push([a,f,low+1,high]);
```
Replay those extra ranges using S28's exact integration formula with integer V/Q for the cover mass. The new final check is
```js
if(2500n*(p*BigInt(Q)-q*BigInt(V))<=q*BigInt(Q))throw Error("cap margin");
```
This direct whole-board finite replay uses Q=lcm(7lcm(1,…,14),7f,7g), all sector cuts, no approximations, and confirms 1405 passes. For the original finite bank no new work is needed because its exact maxima are far below cap−1/2500.

## Explicit finite-height consequence, with no independent fast phase

For this same E and P set, write S=P∪{V−e:e∈E}. For any integer V>2500(846+14g), there is a genuine strict lonely witness at 1/14 for S.

Proof: partition slow t by all fixed-sector phase crossings j/(7e), e>0, and P-safe endpoints (14m+1)/(14p),(14m+13)/(14p). The number of cells is at most 1+7Σ_e e+2Σ_p p≤846+14g, since Σ_{e∈B}e≤105, f+g≤2g, ΣP≤55. The actual missed-sector/P-safe mass exceeds 1/2500, so one such cell has length >1/[2500(846+14g)]. Its missed sector j is fixed, as are all P-safe conditions. The interval contains a time t with Vt≡(j+1/2)/7 mod1. Every cluster phase et is at circular distance ≥1/14 from that center; every p is strictly safe. Except possibly e=0 at the right endpoint of missed sector 6, the inequalities are strict because positive phase boundary crossings are not inside the cell. If this last equality occurs, decrease t by a sufficiently small amount: Vt moves away from 0, all other inequalities remain strict by continuity, and the chosen time remains interior. Thus M(S)>1/14, physically, at the stated height. The sharper moving affine center from [S29](https://github.com/eliottcassidy2000/each-problem/commit/6c5b77940f093086251aa8ca4b1db6b49f48e819) can be used when actual longer windows are known.

We have not proved an arbitrary-spread cap, not treated low V for all those shapes, and not rescued the 2/7 criterion. But for the entire bounded-base TWO-outsider family the slow-phase crux is now closed uniformly and the physical lift is effective. This corrects S28's earlier statement of nontransfer: the distinction is between the lower-threshold target (now transferred) and the larger via-max criterion (not transferred).

## Crosswalk

The actual [marked-path/jet card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md) distinguishes a rational span from a named saturated register. Here the fixed-cell mark is retained rather than replaced with an arbitrary rotating gap. Three actual random archive passages: [L15489–15499](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15489-L15499), which directly discusses continuous coverage/discrete clearing duality (its universal AP-minimizes claim not established by its reported correlation); [L13339–13349](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13339-L13349), which distinguishes width weighting from counting clustered arcs; [L20754–20764](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20754-L20764), which attempts a Freiman-extremal link but still identifies an opaque witness wiring obligation. This proof supplies a literal corrected inclusion, not a deduction of the universal AP-extremal claim. Compare [Erdős S80](https://github.com/eliottcassidy2000/each-problem/commit/6c86172f47a953d95d11f6bd4d4a0c374044417b): a measured forbidden interval cannot be replaced by its worst-phase bound if that loses the surviving shared window. The next step is generalizing strict uniform sector caps, not adding a fictitious scattered-miss slack.
