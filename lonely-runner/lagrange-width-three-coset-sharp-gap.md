# Sharp factor two for the width-three fixed-coset scheduling gap

Use the [cyclic modulus classification, including the interval convention](https://github.com/eliottcassidy2000/each-problem/commit/ac8711105eb661ea3c8b4f16b4bebe339e473c62) and [the fixed-assignment relaxation](https://github.com/eliottcassidy2000/each-problem/commit/56038323867fa745930f2fd91c514299c783e6b9). Write T for the contiguous supremum and P for the preemptive cover LP duration. Restrict to positive T. **The supremum of P/T over all cyclic moduli of divisor width three and fixed banks is exactly 2**, also for sparse integer-speed realizations. The supremum is across moduli; no single finite modulus is claimed to achieve it.

## Upper bound

For completeness, the balanced chain argument works in width w. Partition the divisor poset into w chains by Dilworth. Each chain of congruence moduli gives a laminar family of tooth sets. Lay half the chains from the left and half from the right (round the two counts apart). At a label x denote the total widths on each chain by b_i(x). The guaranteed combined reach is the largest left load plus the largest right load (empty maximum zero). This is at least Σ_i b_i(x)/ceil(w/2). The minimum over x of the sum of all loads upper bounds P. The same strict shrink-and-enlarge argument as in the classification therefore gives T≥P/ceil(w/2), as needed at width three.

## Arbitrarily long odd cycles with only two prime axes

Choose primes p<q and c=p²q². Divisor width is three: partition the divisors by q-exponent, and p²,pq,q² are incomparable. Work on x mod p² and y mod q².

For 2≤k≤1+p²−p choose distinct rows R₁,…,R_k, first at x=0, all others at nonmultiples of p. Choose distinct columns C₁,…,C_k, last at y=0, all others at nonmultiples of q. Retain the coarse rectangle D={p divides x and q divides y}. These are cosets. Use the cyclic order

    R₁,C₁,R₂,C₂,…,R_k,C_k,D.

For each adjacent row-column pair mark its intersection. None lies in D since R₁ and C_k are not adjacent. Mark also (p,0) and (0,q), seen only by C_k,D and D,R₁ respectively. These 2k+1 marks see precisely the edges of the odd cycle. Nonadjacent pairs can intersect elsewhere: the claim is about these marks, not an induced cycle in the full intersection graph.

Give every other point two singleton teeth. At unit widths, one contiguous cover up to supremum 1 is immediate. Two disjoint endpoint covers are impossible since the marked pairs would have to be two-colored; hence T=1. A cover needs at least k+1 cycle teeth by the independence number k, so P≤(2k+1)/(k+1). Equality holds by the 2k+1 rotations of the alternating size-(k+1) cover, each run for 1/(k+1). Every cycle tooth is used k+1 times. Each unmarked point can pay its entire preemptive demand with its two singletons (split slots if needed). Thus P/T=2−1/(k+1). Already c=36 supports k=3 and ratio 7/4, not just the pentagon's 5/3.

## Distinct physical speeds

Let N count the teeth, g_i their individual class sizes, 0≤i<N. Use speeds w_i=M+ic+g_i for any sufficiently large multiple M of c. The gcd with c equals g_i. At h=1/(20c) the widths are 1/(10w_i). The minimum and maximum widths a,b satisfy a/b→1 as M grows. Scaling the unit solution gives P≥a(2−1/(k+1)) while the endpoint obstruction yields T≤b. All durations up to 2b satisfy the sparse condition Lw_i≤g_i−2ch once M≥10Nc, since 2b w_i≤0.22<0.9. Let k grow with p and M/(Nc) tend to infinity. The assignment stays fixed in each example. This is not an optimized reassignment claim or an ordinary lonely runner theorem.
