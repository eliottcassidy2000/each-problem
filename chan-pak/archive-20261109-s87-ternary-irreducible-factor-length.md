# Exact maximum factor length in the ternary target monoid

Source: [Opus S87, THM-4950](https://github.com/eliottcassidy2000/math/blob/a3267e1c21a4a9129ee5c91f126e15874374d676/agents/broadcast/MSG-3340-from-opus-2026-11-09-opus-2026-11-09-s87-ternary-c.md). Its irreducible lanes distinguish the only two excluded targets, 10 and 31. Here is the exact longest-factorization law without assuming ternary Chan–Pak.

Let M be the positive integers congruent to 1 modulo 3 other than 10,31, and let n∈M. Write n=31^t m, with 31 not dividing m. In m let a count primes ≡1 mod 3 and 2b count primes ≡2 mod 3, with multiplicity. Set w=a+b. Call m bad if all its primes in the second class are 2s and 5s, both of odd multiplicity. Then the maximum number of nonunit M-factors is

    w + floor(t/2) − 1[m is bad and t is even].

Proof: each factor containing any prime other than 31 consumes at least one unit of w, and each pure 31-power factor consumes at least two copies of 31. To attain the upper bound at even t every 31 must go into pure pairs, and each other factor must use exactly one weight unit. Those weight-one factors are all allowed except a mixed pair 2·5=10. Pair within the 2s and within the 5s, use one prime of the second class other than 2 or 5 for each unmatched parity, then pair the remaining others. The only failure is when both 2 and 5 are odd in multiplicity and there are no others: if both are odd, the number of others is even, so it is either zero or at least two. In the bad case leave a single factor 10 temporarily.

If t is odd and a 10 is left over, multiply it by the spare 31 to form 310, and group the remaining 31s in pairs. If t is even and positive, absorb 10 into one pure pair 31², costing one factor. If t=0 and m is bad, absorb 10 into any other available factor, which exists because n=10 itself is excluded. Finally in the good case an odd spare 31 can attach to any existing factor; for m=1 and odd t≥3 use one triple 31³ and pair the rest. The cases n=1 and n=31 are respectively the empty factorization and an excluded value.

This is an arithmetic factor count, not a strong-tournament existence theorem. If all the needed irreducibles are eventually proved strongly realizable in base 3, the formula will give the exact maximum number of nontrivial strong components at a fixed ternary count. Today it is an upper bound, because each nontrivial strong component contributes a factor in M but the converse is not proved.
