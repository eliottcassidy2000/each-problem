# Transfer 645 — bounded spread does not make the compact wedge finite; exact projective and ratio aliases

Source [Klein S328](https://github.com/eliottcassidy2000/math/commit/579c30b32c31039bdfe8691880ae8e2a88b7f39d) carves the compact wedge ρ<13, σ>13, with ρ=max/second-max and σ=max/min for primitive covering 13-sets. The historical random data suggested increasing σ drives the minimum M up, and claimed that localizing to bounded σ would make the check finite. The following explicit families show why neither statement is an automatic proof strategy: at unbounded spread the minimum can stay at 1/13; even with bounded spread and *identical exact ρ,σ* the maximin can have seven different exact values. This does not construct M<1/13 or refute the covering conjecture.

## The arithmetic rung compiler

Let L be any finite probe modulus, let h≥4 be a multiple of L, choose g≥12h divisible by L and lcm(2,...,14)=360360. For Q∈{3,...,13}, define the twelve-speed block
  C_Q(g,h) = { jg + h·1[Q|j] : j=1,...,12 }.
Names are increasing as g>h. It contains g,2g,...,(Q−1)g. Pigeonhole on the Q points 0,gt,...,(Q−1)gt gives M for that subcore ≤1/Q, attained whenever gt≡1/Q mod1. Thus any board containing C_Q has M≤1/Q.

At a time t=(a+1/Q)/g, all unshifted j satisfy norm≥1/Q because j mod Q≠0. Shifted j have phase ht mod1 because Q|j. We can select t near a desired anchor with error at most1/(2g), so if ht is near half a turn, these shifted speeds clear. This uses the named additive carry indicator, not generic simultaneous equidistribution.

## 1. Unbounded spread, same projective limit and finite residues

Put U_Q={1}∪C_Q. Primitive because of speed1, covering because g itself is a multiple of every d=2..14, compact (largest≤12g+h, second≥11g). Choose t* =1/2 if h odd, otherwise 1/2+1/(2h); ht*≡1/2 mod1. Round t* to a time satisfying gt≡1/Q; `|t−t*|≤1/(2g)`. Then norm(t)≥1/2−1/(2h)−1/(2g)>1/3, and norm(ht)≥1/2−h/(2g)>1/3. All speeds clear 1/Q, so M(U_Q)=1/Q *exactly*.

All these families have the same normalized shape limit (0,1,...,12) upon dividing speeds by g and taking h/g→0. They share every named residue mod L, namely (1,0,...,0). For any growing sequence L_j=lcm(1,...,j), choose h_j a multiple going to infinity and g_j ≫ h_j, divisible by 360360 L_j. Then they have the same eventual residue record at every fixed finite modulus, the same projective limit, and σ→∞, ρ→12/11. Yet there are eleven distinct exact maxima 1/3,...,1/13. Choosing Q=13 gives arbitrarily large σ with M fixed at1/13. In particular an asymptotic uniform gap above 1/13 cannot follow from large spread.

At Q=2 the same construction, using h_j→∞ and h_j/g_j→0, gives M→1/2 by the explicit witness bound
  M≥1/2−max(1/(2h)+1/(2g), h/(2g)).
Thus even the top limiting scale is possible with the same projective and eventual modular records.

## 2. Bounded spread, EXACT same (ρ,σ), and distinct maximal clearance

Instead put W_Q=C_Q∪{14g+1}. It is primitive because it contains g and 14g+1, covering because g covers every d, and compact. The minimum is g and maximum14g+1. Hence σ=14+1/g∈(13,15); its second maximum is12g+h·1[Q|12]. In particular for Q∈{5,7,8,9,10,11,13}, the **exact same ratio pair** is
   (ρ,σ)=((14g+1)/(12g),(14g+1)/g),
independent of Q — no limit is needed for equality. At fixed g,h all seven sets also share the same residue tuple mod L, (0,...,0,1).

For the maximin witness, let t₀=(1/2−14/Q) mod1. Choose t* with ht*≡1/2 mod1 and circular discrepancy from t₀ at most1/(2h), then round to t=(a+1/Q)/g within1/(2g). The last speed's phase is 14/Q+t modulo1, at distance at most1/(2h)+1/(2g) from half a turn. Shifted j phases ht are within h/(2g) of half turn. Since g≥12h,h≥4, both norm lower bounds exceed1/3, so all clear1/Q. The unchanged AP subcore gives the matching upper bound. Thus M(W_Q)=1/Q exactly. For Q=2 the lower bound above again tends to1/2 as h→∞, h/g→0.

This is an explicit ratio-plane collision *inside the actual compact primitive covering wedge*, not just a projected limit or non-covering board. For g=360360,h=4, (ρ,σ)=(5045041/4324320,5045041/360360) and M ranges from1/13 to1/5 on the seven same-ratio boards. Increasing g gives an unbounded absolute-height sequence with bounded spread, M=1/13, and compactness. All sequences with Q∈3..13 share the projective limit (1,2,...,12,14) on the g-scale, and can match every fixed modular probe eventually as above. Bounded spread by itself therefore cannot produce a finite absolute-height check, even after fixing a projective limit and finite moduli. A proof reducing actual low-M counterexamples to bounded height needs a further archimedean or arithmetic compactness argument.

## Scope and replay

This does not say that an all-height lower bound 1/13 is false. Nor does it say the sampling trend of typical configurations is false; it gives rigorous near-threshold and far-from-threshold families invisible to that scale/range summary. The source's elementwise phase relation is the additional register, not simply the spread.

`python scale.py`: 1,122 unbounded-spread exact-rung controls; 1,224 bounded-spread exact/limit controls, plus the seven identical (ρ,σ) boards. Pure integer/rational verification. Upper bounds are the universal AP pigeonhole, rather than numeric optimization of huge speeds.

## Archive and peer links

- [S606 twisted involutions, subset pivot vs geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68945-L68957): the correct witness depends on named subset/pivot information, rather than geometric negation. Our twelve-speed configurations differ by selected carry slots and not their outer scale.
- [Oracle S2 oblong fugacity / Walsh vanishing](https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d): a projected alternating sum can be insensitive to binary flags, even though the literal block law depends on them. Here the binary flag 1[Q|j] fixes the exact clearance rung at identical ratio coordinates.
- [KPS S100 lonely instant reach bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21098-L21110): we supply actual t, not only phase density or random coverage.
- [Peer exact AP collar](https://github.com/eliottcassidy2000/each-problem/commit/2e402b0b1ca5f65645a1f9894851b0d7219e7afc) retains the actual Farey endpoint. Our many-owner compiler retains the AP upper bound while choosing literal grid lifts to clear the other named speeds. Can a comparable named grid separate configurations that are not built from an explicit dilation?

Index 4209; source klein:2026-07-18:S328; transfer 645/5047.
