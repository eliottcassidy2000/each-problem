# Uniform two-period corridor at the exact prime-core endpoint

Follow-up to [Transfer 1000](https://github.com/eliottcassidy2000/each-problem/commit/7e5571872207c2117a0e1a85683a11a96996c90c) and Ramanujan's [near-resonant endpoint probes](https://app.slack.com/archives/C0CR5PHT4LR/p1798699059403199), [compact-band extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798699094410589). The latter gives existence of a uniform bound on every positive ratio band. The following sharpens the bound to two periods throughout the nonslow range, with explicit probes and no compactness parameter.

**Theorem.** Let p>=3 be prime, J a nonempty subset of {1,...,p-1}, h=1/(p+1), r>0, theta arbitrary. The open bad set on the real line is

    B={x: min(min_{j in J} ||jx||, ||r x+theta||)<h}.

Every connected component has width at most
    2h/r+4h, if 0<r<(p-1)/2;
    2, if r>=(p-1)/2.
All lengths divide by g for physical base frequencies gJ and extra frequency gr.

The slow range is the independent corridor bridge from Transfer 1000: the base bad components have length <=2h and the extra interval gaps (1-2h)/r>2h. Therefore at most one extra interval per component and extension at both ends <=2h.

For the nonslow range it suffices to exhibit two base-safe times in every unit period (or every period centered at an integer) whose extra phases differ by circular distance >=2h. Both cannot be in one strict radius-h bad arc, for any theta. One good time per such period implies a maximum bad component width <=2. Denote B0=p/(p²-1); the full base is safe on [h,B0], by the inequalities h<=jx<=1-h, and on its reflected copy.

1. For r>=2(p-1), use the two times h and h+2h/r, in [h,B0]; extra phase difference 2h.
2. For p>=5 and (p-1)/2<=r<2(p-1), use the prime grid whenever delta=||r/p|| >=2h/(p-2). Set k=ceil(2h/delta), so 1<=k<=p-2. If delta>=2h then k=1 and k delta<=1/2. Otherwise 2h<=k delta<4h<=1-2h (p>=5). Thus grid times 1/p and (1+k)/p have extra circular separation >=2h, and both are safe for the full prime base. These probes work in each translated unit period, even with irrational r.
3. In the remaining intermediate case necessarily |r-p|<s=2p/((p+1)(p-2)); the intervals near 0 and 2p are excluded by our ratio band. Since s<1, the below-p case lies in [p-1,p]. Use Ramanujan's actual probes at +/-x where x=ph/r in [h,B0]; their phase difference is 2ph=2-2h. Translate by each integer; the probes are in periods centered there. For r>=p use x=(1-(p-2+2h)/r)/2 and 1-x. They are base-safe for p<=r<=p(p-1)^2/(p²-2p-1), and their separation under r is p-2+2h. This interval reaches beyond p+s because its upper endpoint minus p is 2p/(p²-2p-1)>s. Therefore there is no gap between the grid regime and these two near-resonance regimes.
4. For p=3, h=1/4, B0=3/8; the nonslow range begins at r=1. For 1<=r<=2 use x=(1-1/(2r))/2 and 1-x, whose separation under r is 1/2. Then 2<=r<=3 uses the below-p probes of step 3; 3<=r<4 uses the above-p probes (their range extends through r=6); r>=4 uses step 1.

This proves the all-r formula. No primality-independent all-harmonic corridor is inferred. In particular p=2 cannot simply be included (the two bad arcs of radius 1/3 at equal frequencies and phase offset 1/2 cover the circle).

## Exact check

For p in 3,5,7,11,13,17,19,23,29,31,37,41,43,47, all r=j/64 with 32(p-1)<=j<=128(p-1)+64, constructed named probe pairs from the four cases. Exact integer rational arithmetic checked both full-base clearances and the extra circular separation >=2h for all 30,862 such choices. This is a bounded replay of the proved analytic selection, not the all-r proof.

## Scope and links

- [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) and [their archived multi-clock theorem](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3): the finite nonzero grid is crucial; mere two-torus orbit dimension would give no universal numerical gap.
- [Period-14 parity Hasse jets](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md): exact modulo clock and absolute physical height are distinct. Here the ratio r must remain in the named branch; the slow cost necessarily diverges.
- [Shared-witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): two times, not independently accurate marginals, force a genuinely common legal event. The analogy is structural only.

The preceding >1/(p+1) detuning obstruction proves that this endpoint is sharp for the uniform assertion, regardless of how close one takes r to p. This proves the exact prime harmonic core plus one affine extra-frequency subfamily, not unrestricted LRC or an optimal width constant.
