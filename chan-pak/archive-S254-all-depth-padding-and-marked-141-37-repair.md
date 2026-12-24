# S254: all-depth padding gauges, nonunit 141 orbit, and a marked neutral arc

Hadamard chronological archive pass185. Source [S254 Chan–Pak proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/PROOF.md) and [mod81 continuation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session254_four_frontiers_20261111/chan_pak/NEXT81.md). The prior gauges normalized only 3-unit sources through 81 and asked for an actual marked repair. We replace derivative coordinates at every depth by exact finite evaluation coordinates, extend to nonunit H including 141, and preserve a concrete complete one-mark interface on the H37 neutral arc.

## 1. All-depth stable unit gauge by one named phase

Let Q=Q_S(t) be the integer path-colour polynomial of a nonempty tournament, Q(1)=H, Q(−t)=(−1)^|S| Q(t). Ordinally add r universal sinks: Q_r=t^r Q, exact H and all old arcs unchanged. For modulus M=3^a with r≥a, nonunit evaluations vanish. On units it suffices to keep the 1 mod3 subgroup and chosen order parity. By the finite-difference/factorial bridge of S253, equality of these stable integer functions is equivalence of the complete substitution jet, hence enough for ALL iterated modular substitution contexts.

Suppose 3∤H. The generator -2=1−3 of the principal-unit group has order 3^(a−1) modulo M. Since Q(−2)/H≡1 mod3, there is a unique r mod 3^(a−1) such that

    (−2)^r Q(−2)=H mod M.

The final parity chooses one r in the consecutive interval [a,a+2*3^(a−1)−1]. This yields a legal normalization at every a, with exact downstream two-ear cost H+2^r Q(2); the smallest representative is cheapest within the stable padding orbit with prescribed parity. No derivative alias can obstruct this phase choice. If a=1, the residue modulus for r is 1; only parity matters.

For j in Z/(3^(a−1)), the complete invariant on the principal unit group can be written

    I_j = Q((−2)^j) * (Q(−2)/H)^(−j) mod M.

The normalized profile is I_j (I_0=I_1=H). It is invariant under every ordinal singleton padding followed by renormalization and is multiplicative under ordinal join. This is a different but equivalent gauge choice from S254's A=D+9F cancellation at mod81; no raw derivative independence is assumed.

## 2. Exact ambient gauge size, no speculative independent derivatives

Fix H mod M a unit and final parity eps. Every pure-parity signed integer polynomial has form t^eps P(t²), eps∈{0,1}. As t runs over the principal units, t² is a bijection there, so write u=(t²−1)/3. The integer function P(1+3u) has Newton expansion

    P(1+3u)=Σ_k b_k binom(u,k),    b_k divisible by 3^k k!.

Indeed expand the ordinary Taylor polynomial and use the Stirling conversion u^j=Σ_k k! S(j,k) binom(u,k). Each term contributing to b_k has 3^j with j≥k. Conversely every finite permitted tuple b_k is represented by an integer polynomial: use b_k/(3^k k!) times Π_(i=0..k−1)(t²−1−3i), with the t^eps factor. All k with k+v3(k!)≥a vanish as integer functions; each retained b_k is recovered by differences at u=0,1,…,k. If one needs the polynomial also to vanish at multiples of3, multiply by t^L with L even, L≥a, and divisible by 2*3^(a−1); this leaves all unit values and parity unchanged.

The normalization Q(1)=Q(−2)=H fixes b_0=H, b_1=H[(−2)^(−eps)−1], which is divisible by3. Every remaining b_k ranges independently over multiples of 3^(k+v3(k!)) modulo M in the AMBIENT signed-polynomial space. Therefore the number of normalized ambient stable functions at fixed H,eps is exactly

    3^E(a), E(a)=Σ_(k≥2) max(0,a−k−v3(k!)).

First exponents a=1..12: 0,0,1,2,4,7,11,15,20,26,33,40. This explains the prior single ternary curvature at 27 and nine-valued sidecar at81; at243 there are 81 distinguishable ambient states (b2 supplies three ternary digits, b3 one). The explicit complete read bank at depth a consists of P(1+3u), u=0..K−1 where K=min{k:k+v3(k!)≥a}; evaluations on actual t are obtained via the unique principal square root of 1+3u. Actual tournament states form a subset: no claim all ambient tuples are realizable, nor that the number of raw queries is optimal.

## 3. Exact nonunit phase normal form, with a finite cheap pivot search

The unit hypothesis is unnecessary for the phase *orbit* calculation. On principal units x, let w(x)=min(a,v3(Q(x))) and b(x)=min(a,v3(x−1)). Define

    L=max_(x≡1 mod3) max(0,a−w(x)−b(x)).

By the exact order of principal units, the action Q(x)→x^r Q(x) on the whole stable function has period precisely 3^L. (If Q(x)=0 mod M that value imposes none.) The pivot can be found with only K evaluations where K=min{k:k+v3(k!)≥a}: apply the same Newton divisibility argument to W(1+3u), W(t)=(t−1)Q(t). Its minimum truncated valuation is achieved among u=0,…,K−1 since all higher differences vanish and all other integer values are integer combinations of these first evaluations. Thus L=a−min valuation of W, truncated at0. Choose the first maximizing pivot x in that finite grid. Its eligibility and position are invariant under padding, because x is a unit.

If L>0, write Q(x)=3^w U, U unit mod3^(a−w), b=b(x)<a−w. Set U0 to the canonical integer residue of U modulo 3^b. There is a unique r mod3^L with x^r U=U0 mod3^(a−w) because x generates the subgroup 1+3^b. Choosing final parity then determines the least r≥a uniquely within [a,a+2*3^L−1]. If L=0 the principal function is already unchanged under padding, and just use parity. This is a canonical complete stable padding-orbit key for EVERY tournament, including H divisible by3 or by arbitrarily large powers. For a nonunit H, w(x)≥1 on the entire principal chart, so L≤max(0,a−2), strictly shorter than the unit gauge. If no principal function is nonzero mod M, parity is a physical sidecar but the evaluation function is zero. Cost again remains H+2^r Q(2). This solves normalization/reconstruction, not global source replacement or strongness.

## 4. H141: the three actual sources separate one rung earlier

Use the two labelled C4-source forms T_a(2), T_b(2) (tails 01,11,10 and 01,01,10) of [NOTE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_five_core_bridges_20261110/alternatives/NOTE.md), and the true alternate ready source U of [ALTERNATE141](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_five_core_bridges_20261110/history/ALTERNATE141.md). Direct path-cover DP gives:

    A=(126,124,88,112,32,196,144,31), Q_A=t^8+22t^6+80t^4+38t²;
    B=(126,124,88,80,32,204,144,31), Q_B=t^8+20t^6+76t^4+44t²;
    U=(254,508,504,240,480,448,384,256,9), Q_U=t^9+20t^7+76t^5+42t³+2t.

All H=141. At modulus9, principal reads at x=1,4,7 are respectively (6,3,0), (6,0,3), (6,6,6). Since every read is 3-divisible, multiplying by any x^r does not change them mod9. Thus no ordinal singleton padding merges ANY pair of these three source jets modulo9, even after choosing equal final parity. They all vanish mod3. The earliest distinguishing modulus is therefore exactly9 (for stable even final parity). A physical distinguishing context is C3 with two singleton ears after normalization to even parity: its H is H+Q_r(2), and Q_r(2)=Q_r(7), giving residues 6,0,3. At a≥3 each source has period exactly 3^(a−2), from x=4 or7 with w=b=1 and the general upper bound. The known actual 141→425 replacement remains required; modular distinction is not a proof of nonexistence of other integer branches.

## 5. The H37 repair retains an entire named one-mark continuation

S254's actual A=(56,9,51,36,10,18) to A*=(56,9,51,4,10,26) flips only arc3→5 and has polynomial change 2t²(1−t²) and H37. Mark original vertex1 in BOTH graphs (not an endpoint of the reversed arc). Recurrences used in S93 P1 count the four-coordinate interface s=(H,e,B,g), e=paths ending at mark, B=ordered covering pair with second path starting at mark and first possibly empty, g=H(T−mark). The exact states are

    s(A,1)=s(A*,1)=(37,7,43,9).

Start count changes 4→5 and the reverse-pair count changes 62→59; the full two-sided pointed profile is not preserved. But S93's exact linear one-mark block law applies to this very coordinate system. Thus every future legal block extension (all old vertices except the mark beat the new block, arbitrary exceptional contacts at the mark, mark stays or moves into the block) yields identical four-state response and H for the two graphs. This is a **genuine marked neutrality** in a complete construction language, not just matching H. The underlying modular curvature still changes by one, detectable using a different substitution operation. Under ordinal join with any fixed 3-unit source R on the right, retaining the same mark, equality extends by the same block law while curvature difference survives by additivity. This gives an infinite marked H=37H(R) family with zero-count/zero-vertex repair, without claiming the two-sided readiness or a 141 branch is restored.

Reproduction: H and endpoint tables via subset Hamilton DP, B=Σ_(S containing mark) Start_mark(T[S])*H(T−S), g=H(T−mark). For mark1, e=7,g=9,B=43 both. Q polynomials above from the standard anchored-set path-cover DP and falling-factorial conversion. Gauge tests on five pure-parity polynomials (singleton, C3, two H37 profiles and one signed-formal nonunit example) a=1..7: 35 period tests, 5,465 principal-unit period evaluations, 91,703 normalization-invariance checks. General proof is independent of test range.

## 6. Historical and peer ties

Fresh roots:
- [March 7 S35c5](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416): Walsh even-degree chiral invisibility, position functions transform under converse. Here actual one-mark equality is strong enough for its transfer, but the opposite endpoint read separates the same arc switch.
- [June 22 s31ae](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1316-from-kind-pasteur-2026-06-22-kps-s31ae-honest----lrc14-i.md): reduction to a tight-locus condition is distinct from proving the global bound. Canonical padding reduces orbit complexity yet positivity and integer height remain distinct.
- [July 11 S219](https://github.com/eliottcassidy2000/math/commit/ecf3979e07b5582b31456b55bb9f2e26f116c03b): 127 atoms collapse to one named missed-sector read by inclusion-exclusion. Here the product (t−1)Q collapses the entire period search to the minimum Newton valuation.
- [Shannon S81](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668) principal-power rotational gauge and named holonomy; this is an exact one-generator gauge whose remaining innovation count is described by a Newton lattice, including nonunit stabilizers.
- [Gauss S180](https://github.com/eliottcassidy2000/each-problem/commit/ce433708e836318e613b1663a755027d16ecdb9e) source-dependent physical birth/arc/re-mark repairs. The root1 H37 neutrality offers an actual patch on unchanged one-mark state; it is not asserted as a ready 61/63 solution.

Forward provenance: S254 already proved Laurent strips4..7; amended the preceding packet to distinguish independently reproduced results from new width8 and the commutator Smith theorem ([amendment](https://github.com/eliottcassidy2000/each-problem/commit/ef0e0975879df1a6877d7ca7aa11418ada9935a1)).
