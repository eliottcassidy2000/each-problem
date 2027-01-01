# Transfer 2383 — repaired LRC14 specification and an all-height physical solver for zero through six large speeds

Source: [kind-pasteur June21 S31 actual commit](https://github.com/eliottcassidy2000/math/commit/d635ec0b37d7d77e7c73b020904f7792365018ce), including its [actual Lean build handoff](https://github.com/eliottcassidy2000/math/blob/d635ec0b37d7d77e7c73b020904f7792365018ce/agents/mac-mini/inbox/MSG-227-from-kind-pasteur-2026-06-21-kind-pasteur-2026-06-21-s31-t.md) and [original skeleton](https://github.com/eliottcassidy2000/math/blob/d635ec0b37d7d77e7c73b020904f7792365018ce/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean). We independently read the actual historical skeleton and its later concrete definitions in the pinned snapshot. The original file explicitly used sorry for open analysis, and S31's successful-build report is not a proof of these obligations. Here we repair two missing domain guards, replace the sample bounded-leg rows by a complete literal finite certificate, and solve the entire physical zero-through-six-large-speeds branch by a different exact interval argument. No claim of a fresh Lean kernel build: the attached computer did not have Lean installed. The mathematical proof and independent executables are complete.

## 1. Missing anchor: the concrete WideBound is literally false as stated

In the later [pinned skeleton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFourteenSkeleton.lean), WideBound(k) quantifies over every list E of length k. Its p0 is now the concrete [six-inner-sector cover probability](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCP0Concrete.lean), built from coverSet in LRCDenseCovers. The six required sectors are [j/7,(j+1)/7), j=1,...,6. There is no requirement that 0 occurs.

Two exact counterexamples to that *statement*:

| E | concrete p0(E) | capRat(k) |
|---|---:|---:|
| 1,...,8 | 2447/5880 | 2243/5880 |
| 1,...,9 | 8899/17640 | 1979/4004 |

Both lists are distinct and positive, with span below 14. The point is not a new LRC counterexample: the physical offset set always contains 0. Since zero hits only sector zero, p0(E)=p0(E∪{0}); forgetting the anchor effectively gives an extra slot. Also translating the offsets does not preserve the *anchored* p0: p0(0,...,7)=481/1470, different from p0(1,...,8), even though the maximum-gap event is translation invariant.

The needed guard for the actual residual is at least 0∈E, with the normalized physical nonnegative shape (using distinct offsets). On the original source's opaque formulation the issue was not visible; it appears upon concretization. The original gK8_concentration_extremality also quantifies over an arbitrary LyVal, so its alleged upper bound is false with k=8, boundedMax=0, LyVal identically 1. Its original R-tail statement does not mention any Rtail(M) at all, so Rsup=0 satisfies the numerical existential without bounding a tail. The later pinned file properly carries those as obligations rather than proofs. [Transfer 2380](https://github.com/eliottcassidy2000/each-problem/commit/e5f07871ea95a0796e4230863f79c226d5f33ea8) gives the exact bounded-width interaction correction, and an obstruction to asserting a count-only tail bound in arbitrary width.

## 2. Complete bounded-leg certificate, including all signed anchored shapes

For max E−min E≤14 and 0∈E, every signed shape is uniquely assigned to the window [-a,14−a] where a=−min E∈{0,...,14}. In the a=0 window any subset of the 14 nonzero sites is allowed; in a>0 the site −a must occur. This gives exactly 2^14+14·2^13=131072 distinct sets, of which 16384 are nonnegative.

Let D=7·lcm(1,...,14)=2522520. The 448 open cells of the union of all j/(7e), 1≤e≤14, resolve every signed sector occupation. For a cell of integer length w over D, let B_j be the bitmask of sites in sector j (j=1,...,6). The cover indicator on a chosen nonzero-site mask S is

    Σ_{J⊆{1,...,6}} (−1)^|J| 1{S∩(∪_{j∈J}B_j)=∅}.

Accumulate coefficient w(−1)^|J| at the union mask M=∪B_j across every cell and J. Then the cover mass for S is the ordinary subset-zeta sum of those coefficients at the complement of S. This uses only exact integer lengths and masks, requires no measure approximations, and provides a direct finite arithmetic replacement for sampleBoundedRows. The original source stored two toy rows. Here is the complete binding bank:

| k | nonnegative max p0 | all signed anchored max p0 | signed shapes | signed maximizing sets |
|---|---:|---:|---:|---:|
| 7 | 31/210 | 31/210 | 21021 | 4 |
| 8 | 481/1470 | 481/1470 | 27456 | 4 |
| 9 | 2447/5880 | 2447/5880 | 27027 | 2 |
| 10 | 8899/17640 | 8899/17640 | 20020 | 2 |
| 11 | 3419/5880 | 1318/2205 | 11011 | 2 |
| 12 | 11381/17640 | 1424/2205 | 4368 | 2 |
| 13 | 12023/17640 | 26501/38808 | 1183 | 2 |

For k≤6 the probability vanishes by the anchor and the six required nonzero labels. All signed anchored rows clear the skeleton caps for k8..12, although signed configurations at k11..13 give new maxima over the larger bank. At k11 a maximizing shape is {-3,-1,0,1,2,3,4,5,6,7,9}; k12 adds −5; k13 has {-3,-1,0,1,2,3,4,5,6,7,8,9,11}. Sign-reflection gives the other maximum. All maxima, tie counts and shape counts were computed by the zeta replay, and independently reproduced by literal cell-mask enumeration in C++ without the zeta method. This is bounded width, not an unrestricted cap theorem. The JS arithmetic uses signed integers bounded in absolute value by 64D, and exact cell comparisons. The two explicit unanchored counterexamples were also checked by the independent agent.

## 3. Missing small-cluster branch: m_P is not a universal floor

The later skeleton's witness_floor_from_cluster_cases quantifies over every family of 13 nonzero integer speeds, with hsmall including k=0,1,2. Its concrete goodSet is the [union over a∈E of empty arcs after a](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCGoodSet.lean). At E empty it is literally empty. At 1≤k≤6 it is the whole circle by pigeonhole, so witnessG2=meas G_P. The intended m_P=14249/252252 was only the minimum over |P|≤10, i.e. k≥3 for distinct actual speeds.

Exactly enumerate all 8192 subsets of {1,...,13}, using D'=14·lcm(1,...,13)=5045040, the 177 rational danger-wall cells, and the superset zeta transform of per-cell safe masks. In addition to recovering every recorded cap, the extra minima are:

| |P| | minimum meas G_P | minimizing P |
|---|---:|---|
| 11 | 313/9702 | {1,2,3,4,5,7,8,9,11,12,13} |
| 12 | 7/858 | {1,2,3,4,5,7,8,9,10,11,12,13} |
| 13 | 0 | {1,...,13} |

The k=1 example P of size 12 above plus speed 14 is a primitive covering-saturated 13-set (every q=2,...,14 divides a speed). Its witness floor is 7/858, smaller than m_P. The k=2 example P of size 11 above plus {14,20} is also primitive and covering-saturated; its witness floor is 313/9702<m_P. When k=0 the actual entire small set is lonely at t=1/14, even though the indicated good-set measure is zero. Thus one must discharge k=0,1,2 independently, rather than attempting the literal hsmall proposition for all inputs. The following physical result does this and substantially more, without the density-to-reach hypothesis.

## 4. Uniform all-height physical branch, with a maximum-subarray tail certificate

**Theorem.** Let S consist of thirteen distinct positive integer speeds, at most six of them greater than 13. There is a common 1/14-safe time. The only equality cases M(S)=1/14 in this branch are S={1,...,13} and S={1,...,11,13,24}; every other S in the branch has M(S)>1/14.

This is an independent exact all-height proof, not a height-limited test. We use contiguous hulls of current physical safe intervals and a finite prefix recursion. All infinite tails are settled by a uniform local measure bound.

**Tail lemma.** For an interval W of length L and one speed v, the bad set ||v t||<1/14 has measure in W at most

    L/7 + 6/(49v).

To see this, split v W into floor(vL) whole intervals of length 1 plus a remainder of length z∈[0,1). The bad mass in the remainder is at most min(z,1/7), since reduction modulo one is one-to-one off endpoints. Subtracting z/7 leaves at most 6/49; divide by v. Closed-threshold endpoints have zero measure.

Fix the already-chosen speeds, and let J_1,...,J_m be their disjoint closed safe intervals on [0,1/2]. If W is the hull of consecutive components J_i,...,J_j, put T=Σ length(J_l) over that run and H=7T−r·length(W), where r≥1 is the number of future speeds. For any distinct future bank with least speed a, its union of bad sets inside W has mass at most r·length(W)/7+(6/49)Σ_{l=0}^{r−1}1/(a+l). Consequently

    (6/7) Σ_{l=0}^{r−1} 1/(a+l) < H

guarantees a positive measure of safe times, hence a strictly safe time for the entire bank. This applies regardless of the future speed span or gcd. H is maximized over consecutive hulls by the following elementary recurrence: each component contributes (7−r) times its length; joining consecutive components costs r times the intervening gap. This is the maximum-weight consecutive subarray (Kadane) recurrence, retaining the actual interval geometry rather than just total safe mass. Since r≤6, any nonzero-length component gives a positive H, so a finite tail cut exists. Compute exact integer cut floor(6r/(7H))+1 using the coarse r/a bound, then decrement using the exact harmonic inequality until the preceding integer would fail (never go below the least possible next speed). When r=1 there is a second exact certificate: if a component length L>1/(7a), it cannot be contained in one bad tooth for any v≥a; hence some open subinterval is strictly safe. Take the better cutoff.

**Complete recursion.** Start with every P⊆{1,...,13}, |P|=13−k, for k=1,...,6. Intersect the literal closed safe intervals [(14j+1)/(14v),(14j+13)/(14v)] with [0,1/2] and with the current interval bank. At a prefix of ordered large speeds, compute the above cutoff. Every future bank whose next speed is at least the cutoff is covered by the all-height tail lemma. For each smaller possible next speed, intersect its literal intervals and recur with r−1. Thus every sorted completion belongs to one tail or one finite terminal leaf; there is no missing-height assumption. If a terminal bank has a positive interval, test its rational midpoint against every named speed with integer arithmetic. If it has only points, test them individually. Every nonterminal bank encountered had a positive interval. Every terminal bank was feasible.

The combined C++ replay, run as an actual process, reports:

| k | root P banks | nodes by remaining r=0,...,k | terminal strict / equality |
|---|---:|---|---:|
|1|13|88,13|87 / 1|
|2|78|498,784,78|498 / 0|
|3|286|1774,12717,4779,286|1774 / 0|
|4|715|4814,100884,115134,19647,715|4814 / 0|
|5|1287|9104,631801,1722640,720736,63173,1287|9104 / 0|
|6|1716|15648,3323799,23441522,26089126,4882500,192761,1716|15648 / 0|

Total 4095 root banks, 61,358,024 visited nodes, 61,326,098 certified infinite-tail nodes, 31,926 terminal leaves, and 415,064 literal named-speed integer witness checks. The largest computed cut by k is 53,55,88,104,149,320; k6 cuts by remaining r are [0,119,144,197,264,320,320]. No nonterminal failure, no terminal failure. The one equality leaf k1 is {1,...,11,13,24}, whose only safe times on the half-circle are 1/14,3/14,5/14. This independently recovers the archived [THM-708 non-AP tight point](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-708-nonAP-tight-point-clean-ruler-scope.md). The k0 case is S={1,...,13}, safe at 1/14 and with M≤1/14 by the 14-point circular pigeonhole argument.

The JavaScript BigInt window implementation independently reproduces k1..5; an independent agent audited the source/domain defects and tail proof and completed a differently cut k1..4 replay without failures. The C++ uses exact 128-bit integer arithmetic for common-denominator hull masses and harmonic cuts. Endpoints are rational with denominator at most 14·2048, so endpoint products and width comparisons fit signed 64 bits. In harmonic cross-multiplication, the product of prefix LCM and remaining speed denominator product is bounded by 5045040·(2048+6)^6; the total number of added speeds never exceeds six. This is safely within unsigned 128 bits. A cutoff assertion at 2048 was never close to binding. The early termination certificate is the same tail inequality on a single component, and cannot lose any finite cases. Terminal checks use the exact midpoint (strict) or exact point (closed); no floating approximation enters the proof.

The new hull method unifies the root-tail and first-return viewpoint: exact **live mass** is accumulated across adjacent components but every intervening gap is charged r times, so a single optimal interval can contain many live islands. It does not extend by this argument to r=7, since H≤0 for seven remaining independent bad budgets. The previous [width18 branch](https://github.com/eliottcassidy2000/each-problem/commit/c404cbdf1a41a103ba4dc6c0a1d17640e5ea4fc5) covers a different regime with at least seven large speeds, and [transfer 2382](https://github.com/eliottcassidy2000/each-problem/commit/afcefd73ada413e11cdcadb236abee79fb8f2583) gives a ratio-based bridge. None of these proves unrestricted LRC14.

## Replay

- Compile physical.cpp with `g++ -O3 -std=c++17 -fopenmp physical.cpp -o physical`, run `OMP_NUM_THREADS=8 ./physical 1 6`. Optional arguments select the first and last k.
- Run sector-zeta.js (Node) for all signed bounded cover maxima, unanchored counterexamples, and the small-part cap table.
- Compile sector-literal.cpp with `g++ -O3 -std=c++17 sector-literal.cpp -o sector-literal` and run it. This independently checks all 131072 shapes by literal cell masks.
- Run physical-window.js for the independent hosted arithmetic replay k1..5. The C++ process is the full k1..6 replay.

All results concern distinct positive actual speeds; taking absolute values and reducing repeated magnitudes is a separate standard LRC reduction. No hidden premise on covering saturation, primitivity, or a density-to-finite-height theorem is used.
