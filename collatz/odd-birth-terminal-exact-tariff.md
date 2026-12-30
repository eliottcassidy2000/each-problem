# The exact terminal charge on odd Collatz birth chains

Following the [parity-anchor transport](https://github.com/eliottcassidy2000/each-problem/commit/7823f2b9e58852cf7b4d4dfda7449b80c9110896), let f(n) indicate whether n reaches 1, D(n) indicate f(n) != f(n+1), and E(n) indicate f(n)=f(n+1) != f(3n+2). We use the semantic labels, not a finite stopping-time test.

If m is an odd birth, send it to t=(3m+1)/2. The cited transport shows that either D(t) or E(t) holds, exclusively. Continue only when t is an odd birth. Thus the terminal set T consists of all even births plus the adjacent discrepancies that actually receive an odd birth. This process terminates because with s=m+1, each step sends s to 3s/2, reducing the 2-adic valuation by one. It has unique predecessor wherever defined. For each t in T, let L(t) be the number of actual consecutive odd births immediately upstream of t. For an even birth L may be zero. For a discrepancy in T it is at least one. Necessarily L(t)<=v_3(t+1).

## Exact shifted reciprocal price

All births discharging at t are the consecutive ancestors m+1=(2/3)^j(t+1), j=1,...,L(t), plus j=0 if t itself is an even birth. Their exact contribution to the shifted harmonic birth mass is

    [3(3/2)^L(t) - 2 - 1_{D(t)}] / (t+1).

Summing over T holds as an equality of nonnegative extended-real sums. The bracket is between (3/2)^L and 3(3/2)^L in both cases. Because 1/m and 1/(m+1) are comparable, the [birth reciprocal criterion](https://github.com/eliottcassidy2000/each-problem/commit/c73997af9922d53bc25f338ec2bc98dd73929405) and Principia's [PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/d933c6d4e93ac11e8cb325cff1b5d9e0e65e65ef/Collatz/Ledger/PowerBoundarySummable.lean) therefore make summability of this weighted terminal bank equivalent to Collatz. This uses the published Lean statement as an input, not a fresh kernel replay.

The same count retains a literal 7/4 record: for an ancestor at distance j, its first j-1 accelerated odd steps have v_2(3m_i+1)=1, so the initial 7/4 debt 7(j-1)-4K_(j-1) is 3(j-1). The last shortcut step can land even, so cannot always be priced as one more accelerated step at valuation one. A bound on unmarked terminals cannot simply erase L; it is precisely the upstream cost.

## A sufficient physical-shell test and its sharp scaling

Let a_k be the fraction of t with t+1 in [2^k,2^(k+1)) that belong to T. On such a shell, the count with v_3(t+1)>=l is at most 2^k/3^l+1, and is zero if 3^l>=2^(k+1). Thus this shell's tariff is at most a constant times

    sum_l>=0 (3/2)^l min(a_k,3^(-l)) = O(a_k^(log_3 2)).

This follows by splitting the two geometric series at the first l with 3^(-l)<=a_k; the additive 1 above is absorbed by 2^k/3^l for eligible l. In particular a_k=O(k^-p) with p>log_2 3 suffices. At p=log_2 3 a factor (log k)^(-q) suffices for q>log_2 3. More directly, any bound making the sum over k of a_k^(log_3 2) finite suffices. A sharper sufficient test can replace valuation tails by actual L tails, using only the consecutive semantic marks.

The exponent is sharp for the *arithmetic envelope alone*: choose an abstract terminal bank with t+1 odd and of exact valuation l=floor(log_3 (1/a_k)) in each shell, and charge its full l. Provided 3^l=o(2^k), its density is comparable to a_k and its charge is comparable to a_k^(log_3 2). All the corresponding odd-affine predecessors exist as integers. They are not claimed to be semantic Collatz births. The obstruction is concentration on high-valuation terminals, not insufficient control of an independent mod-7 phase.

No requisite density estimate for T or for its actual depth is proved here. In particular an exponent-three transfer tariff for a different record-source map, or a harmonic contraction on already registered 729 rails, does not by itself bound this remaining terminal charge.
