# A finite-order certificate for H never 7 or 21

Source: [S71f](https://github.com/eliottcassidy2000/math/commit/628942df53e72d7ae15e5c37d1f383cb83555a6f). Its nesting metaphor and recurrence do not by themselves exclude a packing polynomial; here is an independent proof with a small exhaustive remainder.

The root-preserving extension bound of the preceding S71e transfer gives c_l>=n-l+1 in a strong tournament, hence H>=1+2 floor((n-1)^2/4). For H<=21, n<=7 (n=8 already gives 25). Enumerate all labeled tournaments of each order 3..7. Reject if 1+2 c3+2 sum_{odd l=5..n}(n-l+1)>21, then test strong connectivity in both directions; the retained candidates are computed by subset Hamilton DP. The triangle count is binom(n,3)-sum_v binom(d^+(v),2).

| n | all masks | after numerical filter | strong retained | strong H<=21 (labeled counts) |
|--:|--:|--:|--:|:--|
|3|8|8|2|3:2|
|4|64|64|24|5:24|
|5|1024|1024|544|9:240, 11:120, 13:120, 15:64|
|6|32768|32768|22320|15:1440, 17:1440, 19:1440|
|7|2097152|414624|99120|none (minimum among retained 25)|

Reproduction pseudocode (all integer operations):

    for n in 3..7:
      for mask in 0..2^(n*(n-1)/2)-1:
        orient each unordered pair according to its mask bit
        t = choose(n,3) - sum(choose(outdegree(v),2) for v)
        if 1+2*t+2*sum(n-l+1 for l in range(5,n+1,2)) > 21: continue
        if reachable(0) != V or reverse_reachable(0) != V: continue
        DP[{v},v] = 1 for all v; remaining entries 0
        for nonempty vertex subset S in increasing bitmask order:
          for v in S and w outside S with v -> w:
            DP[S union {w},w] += DP[S,v]
        H = sum(DP[V,v] for v)
        record H if H<=21

All H are positive odd by the odd-cycle packing identity. Hamilton paths concatenate uniquely across the ordered SCCs, so H(T) is a product of their counts. H=7 would force a strong component of count7; H=21 would force a strong component of count7 or21. Neither is possible, proving both exclusions globally. This does not rely on the archived enumeration of five possible conflict graphs, and proves nothing about every other odd value being attained.

The finite-order guard is the important distinction from the archive's pure 2/3 recurrence: 63 or 189 can have a different factorization mechanism. Compare the peer's [one-flip triangular grid](https://github.com/eliottcassidy2000/each-problem/commit/1e9ce45541a62ffaad472c8f65bac2f484017929), where the strong one-return block is a named component rather than a numerical factor.