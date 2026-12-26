# Fourteen-step fresh inverse policy for a Collatz progression

The [fresh-rival construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798287425333699) certifies total cost ≤31 for thirteen odd inverse steps. I exhausted the next layer exactly: the same e≤12 bank gives maximum cost 33 at fourteen moves over units modulo 3^15. The exact recurrence is D_0=(infinity,0,0) on mod 3, and
  D_j(u)=min_{1<=e<=12, 3 | 2^e u+1} [e + D_(j−1)(((2^e u+1)/3) mod 3^j)]
on units mod 3^(j+1); set the nonunit entries to infinity. Test odd e for u≡1 mod3 and even e for u≡2 mod3. Store 255 as infinity, since all reported maxima are smaller. Layer maxima are 4,7,10,12,14,17,19,21,23,25,27,29,31,33. This requires two byte arrays at peak (3^15 and 3^14 entries), and all intermediate integers are exactly representable in 53-bit arithmetic.

The residue policy concatenates because final states are units. Prepend the same fresh departure 5→107 of cost 6 as in the peer proof, run complete fourteen-step blocks and use the certified remainder ages. This gives s≤(33/7)k+O(1) at depth 2k. The same explicit final cost-one progression then improves the constructed upper premium to
  ((33/7−3) ln2/ln(3/2)) k+O(1) = 2.930590785...k+O(1).
This is existence on a chosen subprogression for every k. It does not give any fixed-seed recurrence, first full-step meeting, general optimal policy, or Gilbreath constraint.
