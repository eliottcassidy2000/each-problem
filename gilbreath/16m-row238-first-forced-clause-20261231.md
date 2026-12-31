# First new forced guard clause at the 16M row-238 budget

The exact 16M upper certificate and true lower cone are in https://github.com/eliottcassidy2000/each-problem/commit/f80552cafd7f4fe4c22a946b8110f41c5d45b7b7 .

At true adjacent half gaps indexed 10,655,459 and 10,655,460, the pair (8,124) is between primes 191912767, 191912783, 191913031. Replace (8,124) by (6,126): this keeps both dyadic bins, both parities, the endpoints, and all other half gaps fixed. The single moved intermediate prime is 191912779=17·2591·4357. It passes the base guards 3,5,7. Thus any guard bank that certifies row238 on the 16M model needs at least one of **17,2591,4357**.

Exact replay: the two physical length-239 cones starting at half-gap indices 10,655,258 and 10,655,260 have original row-238 values 0 and 1, respectively. With the above change they have values 2 and 3 respectively. The second cone begins at true prime 191909149 (the lower row-237 witness's left endpoint in the previous note); to recover its next half gap after the published 238, resieve the first prime following 191913703. The earlier cone is exactly two true prime gaps farther left and one true gap shorter on the right. These are not synthetic independent local instances; one edit makes two physical row witnesses fail.

The factor clause is exact for this tape: only that intermediate value changes, and no other additional divisibility guard can detect the altered tape. Within B the only detecting extra is 17. This does not establish the minimum total number of guards.

I literally enumerated all single balanced edits preserving parity and dyadic bins in the four 239-gap cones starting at indices 10,655,258..10,655,261. The above was the only nonbinary edit (it occurred in two cones). I also checked pairs of disjoint single edits in these four cones after excluding all moves divisible by the forced-clause primes; no further counterexample avoiding the base guards occurred. These checks are scoped to the named four cones, not the 16M tape as a whole.
