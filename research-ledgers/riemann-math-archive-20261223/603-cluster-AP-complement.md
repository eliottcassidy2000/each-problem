# Transfer 603 — prime-wheel cluster collapse and the missing arithmetic progression identity

Source [KPS S128c53](https://github.com/eliottcassidy2000/math/commit/ca2b8d470beb7888fd76778aee88faa42fc8dd7d) says that near-equal killers, not small reduced ratios, defeat the archived global component-discrepancy estimate. Rather than bound that discrepancy, we give a direct marked witness at a rational core time. This extends the previous local clustered block result to r=8..12 under a residue hypothesis.

## 1. General midpoint compiler

Let C be a nonempty core of slow positive integer speeds, H=max C. Let a fast block of r distinct speeds have endpoints v_min and v_max, width D=v_max−v_min, midpoint w=(v_min+v_max)/2 (possibly half integral). For any time t0, write each fast speed v_i=w+b_i, |b_i|≤D/2. If the core clearance at t0 is μ>ρ, and the largest circular gap among the offsets b_i t0 is G>2ρ, then

** w>max(H/[2(μ−ρ)], D/[2(G−2ρ)]) **

implies a strict common ρ-witness. To prove it translate the offset sites so their largest gap is centered at the origin; ideal clearance is G/2. Choose t' nearest t0 with wt' equal to that translating phase modulo 1, so |t'−t0|≤1/(2w). Core loss ≤H/(2w), fast loss relative to the ideal translated sites ≤D/(4w). Both remain strictly safe. Using the midpoint rather than the smallest fast speed halves the cluster-width tariff. This proof allows arbitrary initial phases on the core and fast names if μ,G are measured at the actual marked time.

At a rational time j/q, the gap depends only on the integer offsets v_i−v_min modulo q, since half-integral midpoint offsets translate all sites equally. For q≤13, if no slow speed is divisible by q and j is a unit, then μ≥1/q. If the largest modular gap is g, so G=g/q, the sufficient condition at ρ=1/14 becomes
w>max(7q H/(14−q), 7q D/[2(7g−q)]), provided 7g>q.
The formula works for any q with the given margin; no independent-phase hypothesis is needed.

## 2. Exact prime-wheel gap/AP duality

For a nonempty set S⊆F_p, let G_p(S)=max_{j∈F_p^*} max cyclic gap of jS, counted in integer sites. If S≠F_p, then

G_p(S)=1+max length of a nonzero-step arithmetic progression contained in F_p\S (length≤p−1).

Indeed g−1 missing sites between consecutive jS are a consecutive run in j(F_p\S); multiplying back gives a progression. Conversely a progression of length L is sent by the inverse of its nonzero step to L consecutive missing sites, so it lies in a gap of size ≥L+1. For S=F_p take the empty progression and G_p=1. This is an exact identity, not a statistical analogy with prime runs. It turns the cluster safety margin into an arithmetic progression extremum on the missing residue support.

For p=13, enumerate all nonempty S containing 0 of size r≤12 (4095 sets); units j=1..6 suffice since sign reversal preserves gaps. The sharp minimum G_13(S) for r=1..12 is:

13, 12, 9, 7, 6, 5, 4, 4, 3, 3, 3, 2.

Number of S attaining each min:
1, 12, 12, 16, 120, 180, 112, 408, 117, 160, 66, 12.

Every listed minimum has an explicit support from the exact replay. If actual cluster residues collide, they form a smaller S, and enlarging it to r sites only decreases gaps, so the r-slot lower bound remains valid. For r=8 the gap floor 4 is precisely that every 5-site subset of cyclic F13 contains a 3-AP; for r=9 the 4-site complement can avoid 3-AP, and the gap floor drops to 3. This is a literal finite AP-threshold transition.

## 3. All r≤12 clustered branch under a modest residue hypothesis

Assume no core speed is divisible by 13. At every unit j/13, core clearance≥1/13; choose j maximizing the offset gap. Let g_r be the table above. The midpoint criterion gives strict joint clearance >1/14 whenever

w>max(91H, 91D/[2(7g_r−13)]).

For r=7,8 the width coefficient is 91/30≈3.0333; for r=9,10,11 it is 91/16≈5.6875; for r=12 it is 91/2=45.5. Unlike the previous seven-fast proof, r≥8 is possible because residue holes, not the number of continuous sites, create the margin. This works with arbitrarily large actual integer speeds and offsets; only their residues enter the choice of t0.

## 4. Trade core clearance against gap width

For total 13 moving speeds split with r≥8 fast names, there are at most 5 core names. In the antipodal low-digit wheel of six multipliers, each core residue forbids one j via ||cj/13||=1/13. There is always a j attaining μ≥2/13. Since r≤12 at least one missing offset site remains, hence G≥2/13 even at this restricted multiplier. The midpoint criterion now gives

** w>max((91/15)H,(91/2)D) **

for every r=8..12 with no core multiple of13. This is a different branch of the tradeoff, allowing a much smaller separation from the core but demanding a narrow cluster. The exact 17,639 joint cases of maximum-size core sign-class bank and r distinct residues verify that the worst restricted gap really is 2 for each r=8..12 (so an unconditional simultaneous improvement to both margins would need a different argument). The counts attaining g=2 are respectively 336/4752, 351/7425, 400/4400, 330/990, 72/72; see replay. If the core has fewer distinct sign classes, extend them to 13−r to get a valid worst bound, and likewise extend the offset set to r sites.

Thus near-equal cluster failure in the archived BG-K ledger does not itself imply a hard family: in this named rational-core region even a 12-name cluster can pass by a missing residue. This is a sufficient condition, not a classification or proof of all clustered killers.

## Archive and peer bridges
- [codex S383 above-14 favorites](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59761-L59769) retains actual endpoint/gap pressure at n=18; the prime-wheel/AP identity is available at other p, for example p=17, with 16 moving phases.
- [opus S441 spectral variance versus c3](https://github.com/eliottcassidy2000/math/commit/edeeedbcacc551803b30b830e0a4c153a991febf): the extremal gap is not determined by the number of occupied residues or aggregate moment; its named progression complement is essential.
- [session33 continuation states](https://github.com/eliottcassidy2000/math/tree/main/05-knowledge/results/session33_continuation_states_20261023) suggests retaining a continuation label (the selected multiplier) before restoring the physical fast phase. This is an exploratory comparison rather than use of an archived theorem.
- [Hardy's marked modular AP matching](https://github.com/eliottcassidy2000/each-problem/commit/d309400e5782f417272140ee0e3016c11ef56e25) uses genuine APs on residue supports to constrain lifts. Here a complement AP yields a *positive* gap certificate, so the same missing multiway incidence is useful in the opposite direction.

Next: let core multiples of13 force a change of anchor to 13², preserving the missing-progression complement. Can the marked joint gap table then be combined with the sharp ten-owner unit wheel? No conclusion for the full 13-speed problem follows.
