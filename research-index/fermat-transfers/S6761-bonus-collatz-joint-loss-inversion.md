# Joint mixed-rise and cooldown loss certificate: exact weighted inversions

For ordinary positive shortcut Collatz let T(x)=x/2 if even and (3x+1)/2 if odd. Consider a *physically legal* macro consisting of j rises 110 or 101 followed by u blocks 0 and v blocks 10 in any order. Let Y=x+7, r=9/8, beta=2^(−u)(3/4)^v and alpha=r^j beta. Under 110, Y→rY−1/4; under 101, Y→rY. Cooldown blocks 0 and 10 act as Y→Y/2+7/2 and Y→3Y/4+2. Write epsilon_i=1 for the 110 letter, and
L=(1/4)sum_{i=0}^{j−1} epsilon_i r^(−i−1),
E=(1/2)sum_{zero blocks i} product_{cooldown blocks h>i} slope_h.
Then Y_exit = alpha Y + 8(1−beta) − alpha L − E exactly. In a strictly contracting macro alpha<1, non-descent requires
(1−alpha)Y ≤ 8(1−beta)−alpha L−E.
This combines both physical loss ledgers, rather than dropping cooldown order after reading the rises.

Let q be the number of 110 letters, I the number of inversions 110 before 101, J the number of inversions 10 before 0 in the cooldown word. Then
L ≥ 2(r^(−(j−q))−r^(−j)) + I r^(−(j−1))/36,
E ≥ (3/4)^v (1−2^(−u)) + beta J/8.
Proof: sorting all 110 to the end minimizes L. Each adjacent swap 110,101→101,110 saves r^(−i−1)/36, at least r^(−(j−1))/36. Sorting zeros to the beginning minimizes E. Each adjacent swap 10,0→0,10 saves exactly suffix_slope/8 ≥ beta/8. The displayed minima follow from geometric sums. Bubble sort uses exactly I or J exchanges. Thus the two inversion counts are charged in the same physical height fence. For a partially specified word with fixed symbol counts, keep exact weighted losses on the known prefix and suffix, then sort the still unknown middle to minimize both losses, including the slope of its known suffix (fixed by the counts). This yields the sharp minimum over formal completions of those marked words, and a necessary test for legal integer completions. If a fixed legal parity prefix restricts the physical entry to a residue class in a seed interval, use its smallest positive representative in that interval in the non-descent inequality; branches failing it are excluded irrespective of subsequent legality.

Replay: 4,092 exact integer checks through word length 10. For rises use denominator 4·9^j and accumulate epsilon_i 8^(i+1)9^(j−i−1); compare to the sorted word plus I·8^(j−1). For cooldown use denominator 4^m: update (E_num,D) to (2E_num+2D,4D) for 0 or (3E_num,4D) for 10; compare 8(E_num−E_sorted_num)≥J·2^u3^v. This verifies the stated lower tariffs, not an exhaustive macro exclusion above a specific height. Long mixed words with nonnegative remaining loss budget and expanding phases remain open. The historical methods are finite comparison-vector positivity, harmonic level weights, and marked run words; this is only a new necessary certificate for the explicitly segmented positive Collatz macros.
