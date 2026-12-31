# Sharp logarithmic correction for pair-owned CRT shift density at radius 1/6

For n>=3, consider a connected gcd-dependency graph of n periods p_i>=2, with each prime dividing at most two periods. Each runner has arbitrary phase and a unit multiplier modulo its period. Let F_n be the infimum of the fraction of common shifts, modulo the full lcm, at which all distances to the integers are >=1/6. Then
```
F_n = Theta( (2/3)^n / (log n)^(3/4) ).
```
The two constants are absolute. This sharpens the exponential rate; it does not claim the exact multiplicative constant or the unrestricted Lonely Runner conjecture.

## Lower bound

As in the [pair-owned prime tree reduction](https://github.com/eliottcassidy2000/each-problem/commit/cb59b1b712717e752fb8b92fddf2830ec32a9568), take a spanning tree and condition on the full prime-power coordinates whose owners form a discarded edge. Do this for every conditioning value. The remaining periods have the tree dependency graph with adjusted phases and unit multipliers. One-owner primes remain untouched. Root at an internal vertex. For each nonroot vertex i put g_i=gcd(p_i,p_parent), r_i=p_i/product of all its incident gcds, h_i=g_i r_i, here using the remaining periods. Incident gcds are pairwise coprime. Factors r_i can contain further digits of a shared prime, but for a fixed child tuple the h_i lifts form a uniform h_i-grid. Thus the subtree message total is at least (h_i-ceil(h_i/3)) times the product of child totals. An individual parent-edge residue can have at most r_i times that product, giving a normalized atom bound 1/(g_i-ceil(g_i/3)) (use ceil(h_i/3)<=r_i ceil(g_i/3)). These counts are literal CRT counts.

If the root has r_root>=2, it keeps a uniform positive fraction of all child configurations and private lifts. Otherwise choose an odd incident g>=3, which exists by coprimality and internal degree at least two. For any other child assignments, the root can erase at most ceil(g/3) atoms of that child's normalized message. The surviving fraction >=(g-2ceil(g/3))/(g-ceil(g/3)) is at least 1/4 for odd g>=3. Since the lcm of the remaining periods is r_root times product of the h_i, the surviving fraction is at least
```
(1/4) product_{i nonroot} (1-ceil(h_i/3)/h_i).
```
The bound applies after every freezing, hence also before conditioning.

Select any prime q_i dividing the parent edge gcd g_i. All q_i are distinct. Write d(u)=ceil(u/3)-u/3. Since q_i divides h_i, we have d(h_i)/h_i<=d(q_i)/q_i: equality if h_i=q_i; if 3|q_i both are zero; otherwise h_i>=2q_i implies d(h_i)/h_i<=(2/3)/(2q_i)<=d(q_i)/q_i. Thus each factor is >=c-d(q_i)/q_i for c=2/3. Taking logarithms introduces a total bounded quadratic remainder because the q_i are distinct and the factors stay uniformly positive.

Now d(q) is 2/3 on primes 1 mod 3, 1/3 on primes 2 mod 3, and zero at 3. By [Williams' Mertens theorem for arithmetic progressions, Theorem 1](https://people.math.carleton.ca/~williams/papers/pdf/057.pdf), their sum d(q)/q over primes q<=n is (1/2) log log n+O(1). The at most n-1 selected primes above n add only O(1). The product is therefore bounded below by a constant times c^(n-1)(log n)^(-1/(2c)), giving the claimed exponent.

## Matching upper bound

Use a star with n-1 distinct prime leaf periods q, and center period their product. Include all primes <=n and fill with extra distinct primes if needed (n>=3). For each leaf independently choose a phase making exactly ceil(q/3) residues bad; an open arc of length 1/3 achieves that maximum. The leaf events really are independent by CRT, and adding the center cannot increase the live fraction. Their product is at most a constant times c^(n-1)(log n)^(-3/4) by the same weighted Mertens sum; the sum over the additional primes is bounded. This is an extremal order result for the arbitrary-phase model, not a claim about phase choices in a particular physical core.

Three archive connections: [Helly entropy accounting](https://github.com/eliottcassidy2000/math/commit/16f9f48a61ec90aaa7179dbbdd9e55da698564aa) distinguished a sum over named prime channels from a witness-size count; here the average rounding weight, not just the channel count, sets the logarithmic exponent. [Tournament Euler product attempt](https://github.com/eliottcassidy2000/math/commit/25da5adacc9f3457a00fad254228c3d0760bb660) explicitly retains inter-cycle gcd orbits, in contrast to the leaf events whose product here is exact. [Cyclic Hasse-jet shells](https://github.com/eliottcassidy2000/math/commit/7f22521f4d670068b1ade825b7762350fc06fce9) distinguish aggregate size from the deepest retained digit; here excess powers on an edge cannot worsen the first-prime rounding loss.
