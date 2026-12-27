# Signed unphased one-cut Collatz repairs: gap 37 at every order

This strengthens the [signed gap-100 theorem](https://github.com/eliottcassidy2000/math/commit/28d8adc9e89b0ba0f600ab6def8fa5e7133375f2), not just the latest/backward case. For β=log₂3, r≥1 and k=ceil(βr), take any one-cut baseline b_j=max(j,floor(βj−a)), 0≤a≤1, 0≤j<r. At selected indices, move the mark one bit in either direction. Require selected indices to have mutual distance at least **37**, and the resulting positions i_j to be strictly increasing with j≤i_j≤floor(βj). Every positive realization of the resulting shortcut parity prefix descends strictly at the terminal coefficient crossing, except seed 1. This is a restricted word theorem, not unrestricted Collatz.

## Signed renewal count on the long gaps

Away from the clamped start, put γ=β−1 and call the gap ending at j long if b_j−b_(j−1)=2. Equivalently j is an increase of floor(γj−a), so its phase lies in the interval [0,γ). Every legal backward repair at mark j must use its preceding long gap (index j). Every legal forward repair must use its following long gap (index j+1); we may ignore the additional right-wall restriction when counting. Charge a selected mark to that gap and retain its sign e=0 or 1, so the gap index is j+e. The preceding and following gaps are distinct roles; merging the signs and charging two choices at every spacing underestimates the useful restriction.

For two successive selected marks, let d be the difference in charged gap indices, and g the difference in charged gap ranks (differences of floor(γj−a)). Then d≥36 and g≥21. If d≥38 then g≥22. If d=37, the only way g could be 21 would make the second phase equal to the first plus 37γ−21>γ, impossible for a long gap. Thus **a rank gap of 21 can occur only when d=36**, and then only with a forward repair followed by a backward repair (the sole way the two mark indices can differ by ≥37). All larger rank gaps can be overcounted with two choices of next sign.

Set ρ=57/50. For either previous sign the discounted total of possible transitions, with weight ρ^(−g), is at most

    ρ^(-21) + 2 Σ_(g≥22) ρ^(-g) = ρ^(-21)(1+2/(ρ−1)) < 0.976.

Pick a first sign and rank, then sum the discounted weights of all continuation lengths by a geometric series. A configuration in an interval of m ranks has weight at least ρ^(−m), hence there are at most 2(m+1)ρ^m/(1−0.976) possibilities including the empty configuration. This is a uniform growth bound, not an exact entropy formula.

The mechanical word in an enlarged L-window has O(L+1) rotation patterns (at most L+6 with the padding). The possible charged long gaps occupy at most (γ/β)L+6 ranks by telescoping the floor differences across the corresponding odd-index block. For windows starting at or after time 6, the clamped initial sites do not enter the edited window. Thus the number of length-L preterminal factors is bounded by

    P(L)+1 ≤ Q(L):=2^14 (L+8)^2 · 2^ceil(0.06978 L);

the exponent follows from (γ/β)log₂ρ<0.06978, checked by the positive atanh log bounds (γ/β<0.3691, log₂ρ<0.1891). The constants also cover the empty set and rounding. The terminal forced bit is not included in these windows.

## Stable finite prefix: cuts as well as signs

For any prescribed number R of candidate marks choose L=floor(βR)−2. No later mark can affect this prefix, even after the cut and a backward repair. A movable mark of baseline position ≥L is still retained in the bank if it can enter the prefix. For the last candidate mark, the positive move may be allowed without looking at the next mark: the only extra candidates this admits are an overcount of what can actually occur. Other moves satisfy the exact neighbor and wall inequalities. Since spacing is at least 37, checking these against baseline neighbors suffices.

Sweep the R baseline cuts in increasing order of fractional parts of βj, starting with the latest word and lowering each slot once, clamped at j. At modulus P=2^L the base residue is a=−Σ_j 3^(−j−1)2^b_j. A legal backward move adds 3^(−j−1)2^(b_j−1); a legal forward move subtracts 3^(−j−1)2^b_j. Separate the candidate marks into halves. In each half enumerate only sets satisfying gap 37, with either available sign at each chosen mark. Sort the right residue with its first-mark index as a tag (the empty right half has index infinity). For each left sum and last index, query the strict circular successor of the negated base-plus-left residue, skipping tags that violate the cross-half gap. Residue zero has positive representative P. This adapts the [spacing-tag successor](./gap-45-all-order-descent-and-gap-27-finite-bridge.md) without any assumption of a fixed cut or common phase arc.

| Candidate marks R | Prefix L | Left states over all cuts | Right states over all cuts | Least positive residue |
|---:|---:|---:|---:|---:|
| 64 | 99 | 2010 | 2051 | 95574804181793434289935015 |
| 257 | 405 | 9664303 | 10082590 | 231483144477495728963697602565248725683215972711068181746962397026773571284236593961754353318185193782055479503 |

Exact outward log intervals at 1000-bit scale determine every floor and every phase order; no ambiguous comparison occurs. The latter minimum is 367 bits, greater than 10¹⁰⁰. For r<64 all 231859 cut/repair configurations pass the exact terminal test at the least seed greater than 1. At r=1 seed 1 is the known exception. For 64≤r<257 the maximum floor of r·3^r/[3(2^k−3^r)] is 27071; it is below the first prefix minimum.

## Two independent continued-fraction ladders

The normalized additive carry is at most r/3 and the preterminal height is <16(x+t) at time t, as in the gap-100 proof. In particular a failed descent gives x≤r·3^r/[3(2^k−3^r)]. For a convergent p/q to β with |β−p/q|<1/q², every integer q'>0 with q'≤q/2 and any integer k' obey |k'−βq'|>1/(2q). This gives both an upper bound x<rq on failure when r≤q/2, and x_min<q' q for a cycle with length ≤q', by multiplying its odd-step ratios. These are different applications with different denominator choices.

- The earlier denominator 34603188152968443072312089205701737714106 exceeds 2·10⁴⁰, so r≤10⁴⁰ follows from x<rq and the 405-bit prefix.
- For each checked r block [10ᴰ,10ᴱ], choose the first convergent denominator q>2·10ᴱ. Set L=bitlength(10ᴱq+1)+11. Directly check Q(L)+L+10<10ᴰ. This provides enough windows for the argument below; it does not by itself bound the minimum of the resulting cycle.
- Separately, for each checked x block [10ᴰ,10ᴱ], set L=ceil(10E/3)+12 and choose the first convergent denominator q>2Q(L). Directly check Q(L)q<10ᴰ. This excludes a cycle of period ≤Q(L) wholly above x.

The mesh doubles D, truncating the final block. In the table, bit slack means bit length of 10ᴰ minus bit length of the exact compared integer (Q+L+10 or Qq). All comparisons used outward 100,000-bit log intervals; the largest needed denominator has 10,520 digits.

```
 bank     D       E       L      bit slack
   r      40      80     546         61
   r      80     160    1077        155
   r     160     320    2139        345
   r     320     640    4265        727
   r     640    1280    8518       1491
   r    1280    2560   17022       3022
   r    2560    5120   34032       6085
   r    5120   10000   66452      12324
   x     100     200     679        164
   x     200     400    1346        406
   x     400     800    2679        880
   x     800    1600    5346       1831
   x    1600    3200   10679       3739
   x    3200    6400   21346       7559
   x    6400   12800   42679      15212
   x   12800   25600   85346      30511
   x   25600   51200  170679      61121
   x   51200  102400  341346     122339
   x  102400  150000  500012     270277
```

For r≥10¹⁰⁰⁰⁰ use the direct [Rhin bound, as invoked by Simons–de Weger](https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf#page=11), x≤2^14 r^14.3. With z=log₂r and L=ceil log₂(1024(x+1)), L≤14.3z+26; Q(L)+L+10<r follows at z≥33000 and the logarithmic slack increases. Similarly for x≥10¹⁵⁰⁰⁰⁰ use the cycle minimum bound 2^14 Q(L)^14.3<x: L≤log₂x+12, and the logarithmic slack is already positive at log₂x≥495000 and increases. These estimates just compare the displayed Q (using ceil(t)≤t+1) with a linear bit budget; the slope is 14.3·0.06978<1.

Finally use L=ceil log₂(1024(x+1)) on a putative failure. In each checked x block its value is at most the indicated L bound, and the r bank guarantees enough length-L windows before the terminal crossing. Also Q(L)<x in either x regime, so all counted starts (starting at 6) have actual heights below 2^L by the affine estimate. A repeated factor therefore gives equal states, not just equal bits. Its positive cycle has period ≤Q(L) and every state at least x because the entire preterminal multiplier slope is nonnegative. This contradicts the x ladder or its Rhin tail. The two ladders need not hit their cutoffs at the same r or x.

## Replay details

For the log intervals used in the ladders, at scale S=2^100000 iterate w_0=floor(S/d), w_(j+1)=floor(w_j/d²) with d=3 for ln 2 and d=2 for ln 3. Sum floor(2w_j/(2j+1)) for 51,000 terms; the upper endpoint is this sum plus 255,001. Rounding at each recurrence loses less than 4/3 scale units in w_j and the remaining tail is below one. Divide the log intervals outward to get β and apply common-floor Euclidean inversion, keeping only certified common CF terms. Feed the two lists of power thresholds through these convergents. For the short phase comparisons the same method uses 550 terms at scale 2^1000 and an allowance of 2000 (the recurrence error contribution after summing 2/(2j+1) is harmonic, not linear).

## Archive cross-index

- [Cut-dependent arborescence transfers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7248-L7260) retain the sign of a literal transfer. Here a short compressed gap is available in one sign order, not both.
- [Shift pigeonhole at a primitive covering floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28631-L28643) keeps phase and shift budget distinct; the two CF ladders similarly pay for different finite quantities.
- [Named obstruction sidecar](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43809-L43821) requires a physical exit before transferring a quotient. Here that exit is equal actual states reconstructed from a repeated window, not merely a repeated symbolic cut.
