# Sharp first covering overtaking in every order n≥6

Generalizes the [order-14 exact transfer](https://github.com/eliottcassidy2000/each-problem/commit/104aee8feae8a287f18aa2665c6812f9ca8dfd90) and answers its final cross-order question without requiring even n.

Let n≥6, let S consist of n−1 distinct positive speeds, and impose the covering pins: for each q=2,...,n some v∈S is divisible by q. Among these banks with a negative slope jump of Λ_S(r)=meas{t mod 1:min_{v∈S}||vt||≥r} in (1/(n+1),1/n), the minimum diameter is 2n+1 and the minimum height is 2n+3. The same bank

S=([2,n] \ {3}) ∪ {2n+3}

attains both, with a jump −(2n+1)/(2n+3) at r=2/(2n+1). Here [2,n] denotes all integers in that range. Gcd(S)=1. This is an all-order exact obstruction to the no-overtaking strategy, not to the Lonely Runner conjecture.

Proof. A downward radius-derivative jump in this positive-height window requires an exposed same-sign switching pair w>v at r=d/(w−v). Positive minima of the lower envelope cannot occur: all active tents are affine except their downward top corners at height 1/2. Peaks produce upward jumps; only monotone switches contribute negative jumps. The arithmetic band nd<w−v<(n+1)d rules out d=1 and forces diameter at least 2n+1.

If max S≤2n+2 then only pair {1,2n+2} can switch, and only at r*=2/(2n+1), t*=±2/(2n+1) mod 1. The compulsory multiple of n is either n or 2n. The former submerges the candidate: ||nt*||=1/(2n+1). If only the latter is present, then ||2nt*||=r* with opposite derivative to the two switching speeds. If exposed, this is a local peak rather than a monotone switch. The reflected phase gives the same outcome, and there are no other eligible same-side pairs. Thus there is no negative net jump below height 2n+3.

For the displayed S, all pins are covered: every q except 3 is present, and 6 covers 3. It has n−1 elements, diameter 2n+1 and height 2n+3. At t=1/(2n+1), the only binding speeds are 2 (phase 2/(2n+1)) and 2n+3 (one turn plus that phase); all other speeds in the bank are between 4 and n and have strictly larger distance. The lower envelope has left slope 2n+3 and right slope 2: an exposed monotone switch. The reflected point doubles its contribution −(1/2−1/(2n+3)). There is no other same-side crossing at that radius because the only difference divisible by 2n+1 is (2n+3)−2. Nor is there an opposite-side peak: its sum would be divisible by 2n+1, impossible for two distinct small speeds (sum≤2n−1) or the large speed plus a small one (sum between 2n+5 and 3n+3<4n+2). Single-speed peaks occur at height 1/2, not here. So no positive jump cancels the two reflected terms. This gives the exact result.

The sharp first band already contains at maximal height a genuine exposed switch, not just a critical residue equation. The method separates the local survival mark from the aggregate derivative and retains every covering pin.
