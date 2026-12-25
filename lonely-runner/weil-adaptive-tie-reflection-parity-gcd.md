# Adaptive half-integer tie bank: parity, reflection, and gcd compression

Direct sequel to [seven-clock integer-offset failure](https://github.com/eliottcassidy2000/each-problem/commit/6e745bd9b9ce9b578154f01cf2df362805a5647d). Let q be odd prime; the q−1 unit centers see the same displacement δ, threshold 1/(2q). Restrict to one given connected carrier-clear interval I and put t=qδ. Assume exactly q−1 noncarriers v (if fewer, unit witnesses are automatic). No assumption that this carrier-clear interval contains the entire good set.

## Closed and positive-interior witnesses are different

At t=(2k+1)/(2v), blocker v forbids no unit label by the source's wrapped-mask lemma. To find a *closed* witness in I, compute directly the first such tie in I for each v using integer ceiling and compare endpoints; if any exists the remaining at most q−2 blockers cannot cover all q−1 units. Thus one needs at most q−1 first-tie arithmetic calculations plus one named mask, independent of height. If no tie occurs, mask is constant on the connected interior, so one interior sample suffices. For closed endpoints include endpoint checks; degenerate isolated carrier components need their own mask.

For positive interior there is an exact extra reflection. Write 2t=u/d in lowest terms at a simultaneous tie; q∤d, since each tied speed v is a noncarrier and d divides v. Tied speeds v have u v/d odd integral. Their left/right forbidden labels are
   a_v^- = -(uv/d−1)/(2v),  a_v^+ = -(uv/d+1)/(2v) mod q.
In particular a_v^-+a_v^+=−u/d mod q, and a_v^-≠a_v^+. Every simultaneous tied label is switched by the *same reflection* a↦−u/d−a. Untied labels stay fixed. If both adjacent open components fail (all units covered), the q−1 blockers on either side must be bijections to the q−1 units. The tied subset of old labels must be invariant under that reflection. No tied label is fixed, so the number of simultaneous tied blockers is even. Therefore **every odd-multiplicity tie strictly inside a carrier-clear interval forces a neighboring positive open witness**. This is sufficient, not necessary; many even groups also survive.

The even case is a real obstruction: q=7, t=3/4, noncarriers {30,26,25,5,11,12} and carriers 7·{1,2,3,5,6,7,9}. All carriers are strictly safe at t since the clearance of multiples of 3/4 not divisible by 4 is >=1/4. The tied labels of 30,26 swap 3↔6; other four labels are 4,2,5,1. Both nearby open masks fail, but exactly labels 3,6 survive at the tie itself. This is an exact locally isolated unit witness, not a failure of global LRC.

## Find an odd tie without scanning the comb

Let J be an open interval in t coordinates. For nonempty subset S of blockers, let g=gcd(S). The common tie set is empty unless every v∈S has v2(v)=v2(g); when that holds it is exactly {(2k+1)/(2g): k∈Z}. Proof: write x=2gt and b_v=v/g. Necessity follows by Bezout from b_v x odd integral, hence x integral and all b_v odd; sufficiency immediate. Let C_g(J) count these odd half-grid points in J, by floor/ceiling arithmetic.

Then the exact number of distinct *odd-multiplicity* ties in J is
   O(J)=sum_{nonempty S, same v2} (-2)^(|S|-1) C_gcd(S)(J).
At a point with m ties, this inclusion-exclusion coefficient sums to (1−(−1)^m)/2. The terms group by gcd within each 2-adic valuation class, so one can merge equal divisor states while processing the blockers. For fixed q this is O(2^(q−1)) arithmetic reads per interval (or gcd dictionary size), independent of the number of comb teeth. For rational endpoints O(J)>0 locates an odd tie by bisection, using the same exact count on halves and testing the shared midpoint when necessary. Distinct ties of integer speeds <=Vmax are separated by at least 1/(4 Vmax²), so O(log Vmax + log(1+|J|)) bisection steps isolate one tie, after which the first-tie formula identifies it. The reflection lemma then selects a safe neighboring mask. This is a constructive compressed bank for finding positive witnesses when an odd tie is present; no claim that absence of odd ties rules out positive witnesses, or that all carrier-clear intervals can be compressed uniformly.

## Exact checks and links

46,900 generated rational phases and distinct noncarrier banks q=3,5,7,11, including 105 failures on both sides with nonempty tied set; all had even tied multiplicity and the common reflection identity held for every tied label. Independent direct gcd-grid union control: 2,000 banks of 1..8 distinct speeds through60 on (0,1), comparing literal reduced rational knots with the inclusion-exclusion formula (C_g=g on this interval). The example was checked by literal label lists.

* [Multiplicative dihedral orbits](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52) is the source's permutation lens; here the actual switching involution is affine reflection instead of multiplication.
* [Odd-eighth affine complement](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session115_odd_eighth_classifications_20261030/switching/ODD_EIGHTH_GROUPS.md) warns against discarding the fixed-space mark; absence of fixed tied labels gives the parity obstruction.
* [Second-band owner promotion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/lrc/SECOND_BAND.md) retains the literal local interval owner.
* Peer's [reflection penalty for matched arcs](https://github.com/eliottcassidy2000/each-problem/commit/3901f278b3b31a4216185e6b73771cfd5822edc8) is a different observable but also depends on preserving each reflected partner. No general runner theorem follows.
