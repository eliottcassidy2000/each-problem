# Sharp bound of three for homology-gaining vertex deletions

**Theorem.** If the integral first path homology of a finite tournament (T) is zero, at most three vertex deletions have nonzero first path homology. This is also true over every field and for the transitive-triangle (flag) first homology. The bound is sharp at each order at least five.

Use the [rooted criterion and four-set reduction](https://github.com/eliottcassidy2000/each-problem/commit/d11761de3c50426a086f91f80df97306031aa692), the [paired-exceptions theorem](https://github.com/eliottcassidy2000/each-problem/commit/b025da8d97847d3bfb1cdbf72dcb14894f0fbcaa), and the [degree-one boundary comparison](https://github.com/eliottcassidy2000/each-problem/commit/653eb5ba6f2041e896122125b8f98e475a362cc4). These hypotheses put a hypothetical set B of four gaining vertices in the unique strong four-site tournament, with every exterior vertex beating precisely two members of B. The strong four-site tournament itself has first homology Z (cycle rank three and two independent transitive triangle boundaries), so an exterior vertex exists.

Fix an exterior root r. Write its outgoing bad vertices as a,b and its incoming bad vertices as c,d, with a and c the unique strictly largest good row and good column, respectively. A good row has a nonempty outgoing neighborhood in the incoming shore that dominates its complement. The dual condition defines a good column. Write U' for the union of the other good row neighborhoods and V' for the union of the reverse neighborhoods of the other good columns. The paired-exceptions theorem gives:
- b has no outgoing neighbor in U', and d has no incoming neighbor in V'.
- There is another good row y and another good column x, with b→y→a and c→x→d.

If b→c, the good column c must also receive y, since b→y. This puts c in U', contradiction. If a→d, the good row a must also send to x, since x→d. This puts a in V', contradiction. Thus c→b and d→a.

Now y cannot send to d, by nesting inside a's neighborhood. Since y beats exactly two of B, and b→y→a, it follows that y→c. In particular a→c. Likewise x cannot receive b by nesting inside c's reverse neighborhood; hence x beats b, and by balance and c→x→d it receives a. Thus y has outgoing set {a,c} on B, and x has outgoing set {b,d}. These conclusions do not require y and x to be adjacent in any particular direction.

Label B by 0→1→2→3→0 with diagonals 0→2 and 1→3. Encode an exterior type by its outgoing bit mask, with weight 2^i for vertex i. For each mask, choose a from its two set bits, c from its two unset bits; b and d are the remaining bits of those shores. Checking a→c, c→b, d→a gives the following complete table.

| Root outmask | Allowed (a,b,c,d) | Mandatory witness outmasks |
|---|---|---|
| 3, 6, 9 | none | none |
| 5 | (0,2,1,3), (2,0,3,1) | 3 and 12 |
| 10 | (1,3,2,0), (3,1,0,2) | 6 and 9 |
| 12 | (3,2,0,1) | 9 and 6 |

Thus no possible root can have both required witnesses, since each assignment demands a forbidden type. This eliminates four gaining deletions. The cited rooted criterion and degree-one comparison justify the integral and all-field formulations. [The independent family with three gaining deletions](https://github.com/eliottcassidy2000/each-problem/commit/ec93c21c85a23919cf243b0425b38169905d17a2) gives sharpness. No assertion about higher homology is needed.
