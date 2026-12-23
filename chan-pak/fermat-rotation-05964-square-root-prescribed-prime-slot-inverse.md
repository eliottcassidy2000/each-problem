# Certified square-root inverse for the crossed-triangle prime slots

Rotation 29 / base 1262. Source: [prescribed primes 30011/30013](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prescribed_prime_30000_20261116/README.md) and OCTADS.md. The source's two arithmetical slots and recursive inverse already have exact correctness, but no short worst-case runtime guarantee. Here a fixed-depth low-bit split gives a deterministic sublinear inverse of the slots, including an independent arithmetic witness for the second prescribed pair.

Let f(0)=1 and f(2u+1)=f(u), f(2u)=f(u)+u+(u mod2). Define F_(a,b,c)(z)=az+bf(z)+c(z mod2), for fixed positive integers a,b and nonnegative c.

**Theorem.** All nonnegative integer solutions of F_(a,b,c)(z)=N can be found with O_(a,b,c)(sqrt(N) log(N+2)) integer arithmetic operations (and with polynomial logarithmic bit-cost per operation). There are at most O_(a,b,c)(sqrt(N)) candidates at the final stage. The algorithm does not enumerate all z up to N/a. This is an exact inverse for the stated slot family, not a general Hamilton-count membership test or a promise of a solution.

Proof. Inductively 1<=f(z)<=z+1: for odd z use f(u); for even 2u with u even use f(u)<=u+1, and with u odd use f(u)=f((u-1)/2)<=u. The existing exact bit transforms are

    F_(a,b,c)(2u)=F_(2a+b,b,b)(u),
    F_(a,b,c)(2u+1)=a+c+F_(2a,b,0)(u).

Choose d>=1 minimal with A_min=2^d a>=max(b,sqrt(Nb)). Enumerate all 2^d low-bit words by these transforms. Each branch stores offset r (its low-bit numerical value), remaining target T=N-offset, and new coefficients A,b,C. A>=2^d a, C is 0 or b, and T<=N because all subtracted offsets are nonnegative. Reject T<b. At depth d, every possible remaining integer u belongs to

    max(0, ceil((T-b-C)/(A+b))) <= u <= floor((T-b)/A).

The unreounded width is b(T-b)/(A(A+b))+C/(A+b)<=Nb/A²+b/A<=2. Thus at most three integers u per surviving branch require a direct evaluation of F. Each f(u) costs O(log(N+2)) operations by its recurrence. The complete solution is z=r+2^d u for every tested equality. There are O(1+b/a+sqrt(Nb)/a) branches and at most twice as many nodes; for fixed coefficients this proves the stated complexity. Exact rounding requires only integer division (replace sqrt threshold by testing A_min²>=Nb), not floating-point approximation. The original optional parity guards can further reduce the live branch count.

## The two literal slots at the prescribed anchors

The archive proved the following source-to-output identities when a directed triangle is ordinally prefixed to a one-apex word and one cross arc reversed:

- apex slot: output 3(z+f(z))+2 for positive even z, with word RC(bin z) and marked port 0.
- first spine slot: output 6z+5f(z)+4+2(z mod2) for z>=1, with word 1 RC(bin z) and marked port 1.

Here RC reverses and complements binary digits. Run the finite exact inverse on each requested prime with the corresponding coefficients and guard. The complete preimage tables for these two slots are:

| requested H | Apex z | First-spine z |
|---|---|---|
| 29989 | none | none |
| 30011 | 6246,6558 | none |
| 30013 | none | 4727 |
| 30089 | 5272 | none |
| 30091 | none | 3925 |

The first pair recovers the source's independent crossed-triangle witnesses. For the second pair the solver also gives literal separately obtained words 1110011011010 (apex slot) and 1010101010000 (first-spine slot), both total order 17. Replaying direct subset Hamilton DP gives exactly 30089 and 30091. Their actual outgoing rows, apex word with slot 0 and slot 1 respectively, are:

    131058 131068 131065 46705 131040 131008 130944 130824 130568
    130048 129024 126984 122880 114688 98312 65536 8

    131050 131068 131065 5456 131041 131016 130944 130824 130560
    130056 129024 126984 122880 114696 98312 65544 8

These are not minimal-order witnesses and do not replace the source's stronger common-order-eleven two-arc repair at these primes.

The decoder logic was compared against complete direct tables on z<=5000 for (a,b,c)=(1,1,0),(6,5,2),(4,17,8),(17,2,10), checking every represented target <=5000a (upper bound z<=N/a ensures the comparison is complete): 11,727 target controls passed. The five selected z above were independently replayed in their actual joined tournaments. At the first two anchors d=7 already gives at most 128 low-bit leaves.

## Why this does not settle absolute coverage

The square-root inverse is a worst-case search guarantee, not an arithmetic existence theorem. In particular the missing 29989 row shows that even the two distinct crossed-triangle channels do not furnish an automatic prime selector. Scaling these outputs preserves existing divisors and does not produce prime values. Counts with common-graph physical adjacent changes impose an additional midpoint and mixed-edge response constraint.

Three archive lenses: the mirrored palindrome bank's exact decimal-square anchors 10^(2j) with sub-square-root offset; the three signed Leech octad corrections at norms 30010/30012 and the separate order-25 equal-score lifts of the two primes; and the exact one-apex two-disjoint-swap inverse distinguishing touched versus reflected exteriors. These are typed: one is a quantitative arithmetic anchor, one is an independently constructed lattice comparison, and one is a local physical move. Gauss's [adaptive fixed-multiplier aliquot ray decoder](https://github.com/eliottcassidy2000/each-problem/commit/981517bdbe6b42bfc479516789e2da0a8f6bfa2f) similarly separates the unknown lower register from a bounded tail, though its multiplicative bases, query cost and source problem are different.

Status: exact deterministic inverse algorithm for two concrete prime-producing families, not Chan–Pak coverage.
