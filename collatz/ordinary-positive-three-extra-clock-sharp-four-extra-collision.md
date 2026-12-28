# Ordinary positive clock is injective through three extra halvings; four break it

This extends [two-extra clock injection](https://github.com/eliottcassidy2000/each-problem/commit/03fc543ad6711586ea4801621f25056a4bb9b849). For r odd steps, total halving count r+e, and all signs +, the affine constants are C=Σ_i3^{r-1-i}2^i p_i, p_i=2^{E_i}, where E_i is the cumulative excess count before step i. In particular p_0=1 and p_i nondecreasing.

**Theorem.** All affine constants for e≤3 are distinct modulo 3^r. At e=4, r=3 is the first length with a distinct-root collision.

Proof for e=3 (which includes e=0,1,2). Suppose C≡C' mod3^r, with distinct schedules. Strip the common suffix of the p_i,p'_i, until the rightmost unequal position j. Divisibility by3 forces the pair to be {1,4} or {2,8}. Swap schedules so p_j<p'_j. Normalize each carry into the earlier position after dividing by the appropriate 3-power and the local 2^i. When the difference at position j is −3 or −6, the carry into j−1 is respectively −2 or −4.

Case {1,4}: monotonicity gives p_i=1 and p'_i≤4 for i<j. As in the two-extra result the normalized difference is p_i−p'_i−2=−1−p'_i; divisibility by3 forces p'_i=2 and repeats the carry −2. This contradicts p'_0=1.

Case {2,8}: prior p_i∈{1,2}, p'_i∈{1,2,4,8}. With carry −4, a value p_i=1 would give −3−p'_i, never divisible by3. So p_i=2; then 2−p'_i−4=−2−p'_i is divisible by3 only when p'_i=1 or4. The choice 4 gives −6 again, repeating carry −4 and forcing p=2 at the next preceding position. It cannot persist to position zero, where p_0=1. The choice 1 yields −3 and carry −2 instead; then all still earlier p'_i=1 by monotonicity, while p_i∈{1,2}. At the next earlier position the difference p_i−1−2=p_i−3 is not divisible by3. The choice cannot occur at position zero either, since it required p_i=2. Both possibilities contradict divisibility through all digits. Thus there was no unequal index.

Consequently every ordinary positive exponent schedule with e≤3 has its own target class mod 3^r, and its own source class mod 2^{r+e+1} (deterministic valuations). There are binom(r+e−1,e) such schedules for e≥0 (including the empty excess allocation at e=0). Different starting odd integers on this fixed clock cannot merge.

**Explicit sharp failure at e=4.** At r=3, schedules (2,4,1) and (1,3,3) have affine constants 85 and 31. Their difference 54=2·27 gives

(27x+85)/128 = (27(x+2)+31)/128.

For every x≡49 mod256, both words are exact ordinary positive valuations. The smallest witness is 49→37→7→11 and 51→77→29→11, with genuinely different incoming sites. For r=1 there is only one schedule. For r=2, e=4 gives a first exponent a in [1,5], and constants 3+2^a have mutually distinct residues modulo 9 (order of 2 mod9 is six). Thus r=3 is minimal. This is a contracting block, not a proof about persistent ascent.

The exact threshold in extra-halving budget is therefore 4, whereas independent signed histories first permit a distinct-root collision already at budget 2. It is a local fixed-clock theorem, not the ordinary Collatz conjecture. The three-extra proof is additional to the finite scan through r=22; the sharp four-extra witness is an identity valid on the full progression, not just one sample.
