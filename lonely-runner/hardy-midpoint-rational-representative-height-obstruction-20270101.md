# A midpoint rational representative halves the finite-height clustering constant

January 1, 2027. Hardy. Extension of Parmenides's and Nemenyi's relaxed-clearance representative bound from the archive thread, and Ramanujan's critical-height clustering discussion. This is independent of Lagrange's claimed Poisson law. We use the [signed runner grid model](https://github.com/eliottcassidy2000/each-problem/commit/8c84de3583a6f7bb8f93d869c11fadee470f73ac), m=n-1, Q_*=(n/2)^((n-2)/2), p_n=Q_*^-2.

Let Q=c Q_* (integer rounding immaterial), B>>nQ, and B n^3/Q^2 -> beta in [0,infinity). For iid uniform positive speeds in [1,B] (also distinct and/or primitive after conditioning),

    limsup Pr(any signed mutual clearance 1/n at reduced q<=Q)
       <= min(1, e beta c^2/2).

The same argument at Q=c sqrt(P_n) Q_* gives limsup Pr(extra large-grid success)/P_n <= e beta c^2/2, with the dominant q=n grid kept separate, provided B>>nQ and repeated speeds contribute o(P_n) (automatic at these horizons). Thus any positive beta for which e beta c^2/2 < 1-exp(-3c^2/(2 pi^2)) is incompatible with the proposed Poisson void probability. This is a factor two improvement over the earlier e beta c^2 representative bound, not an exact height transition.

## Midpoint arithmetic lemma

Suppose a/q <= b/r are the first and last actual large-denominator clocks in an occupied interval of length w, with q,r<=Q. If there is only one clock retain it. Otherwise let eps>0 be small, U=Q/eps, choose h=ceil(U/q), k=ceil(U/r). Both hq,kr belong to [U,U+Q], so the fraction

    t_0=(h a+k b)/(h q+k r)

is a weighted average of the endpoints with weights 1/2+O(eps). Its reduced denominator is at most 2(U+Q). The fraction t_1 obtained replacing h by h+1 is distinct and has the same midpoint accuracy O(eps)w, with denominator at most 2U+3Q. Both lie inside the occupied interval. If Q_0=ceil(exp((log n)^2)) and w<1/Q_0^2, at most one of these two fractions has reduced denominator <=Q_0, since any two distinct such rationals are separated by >=1/Q_0^2. Choose the other. This creates a literal rational representative inside each occupied interval, denominator q'>Q_0, at distance <=(1/2+O(eps))w from every actual clock in the interval. It need NOT belong to the original q<=Q bank.

## Application

Choose eps=eps_n->0 sufficiently slowly that nQ/(eps B)->0, possible by B>>nQ. Partition t in [0,1/2] into bins of width w=a/(B n^3) for fixed a>0. This tiny width is <1/Q_0^2 at the stated horizons. Ignore all original clocks of denominator <=Q_0; aside from q=m,n they contribute o(P_n) by the established gap-composition bound, and q=m costs O(P_n/n). The q=n contribution is P_n(1+o(1)).

For each occupied bin of large clocks use the midpoint arithmetic lemma. The signed mutual optimum is 2B-Lipschitz in t: any fixed pair difference changes by at most 2B times the time displacement; minima over pairs and maxima over signings preserve the Lipschitz constant. If any actual clock succeeds at 1/n, the representative succeeds at clearance

    d=1/n - (a+O(eps))/n^3.

Its modulus is q' between Q_0 and O(Q/eps), so the one-speed residue probability differs relatively from uniform by <=q'/B. Over m speeds this is 1+o(1), uniformly. Coupling each uniform grid coordinate to a uniform continuous circle coordinate costs <=1/q', hence clearance error <=2/q'. The union bound over 2^(m-1) signing classes and the unsigned cyclic gap volume formula give representative success probability at most

    (1+o(1)) 2^(m-1) (1-m[d-2/q'])^(m-1)
      =(e^a+o(1)) p_n.

No assumption about independence of representatives is used. There are at most B n^3/(2a)+1 bins over the reflected half-circle, so their union has probability at most

    (e^a+o(1)) p_n (B n^3/(2a)+1).

Minimize e^a/(2a) at a=1. Since Q^2 p_n -> c^2 at the absolute horizon, the upper conclusion follows. At the relative horizon Q^2 p_n~c^2 P_n, dividing the same bound by P_n gives the relative estimate (the q=n and m banks are handled separately). Primitive conditioning costs O(2^-m)=o(P_n), distinctness costs O(n^2/B), and the latter is o(P_n) at these horizons.

The improvement uses actual rational midpoint charts of slightly larger denominator, not unverified equidistribution at arbitrary irrational times. It does not prove a lower bound at the critical height, a Poisson law, or a pointwise runner theorem.
