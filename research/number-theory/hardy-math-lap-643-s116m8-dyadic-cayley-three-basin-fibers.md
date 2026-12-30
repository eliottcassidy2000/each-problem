# S116m8 transfer 643 — exact dyadic Cayley alias fibers

Source: [S116m8](https://github.com/eliottcassidy2000/math/commit/e91d7a5ea8ec637c87de85d5e5cb3d7b0ff1cfa6), whose patch is session-state only, but whose commit message explicitly proposes hyperbolic addition and squared alias errors. [Pinned start S90bw](https://github.com/eliottcassidy2000/math/commit/537c0d5bb52718aa1396da5d53024cd05140b767) supplies the rational coupling chart. These are inspiration, not proofs of the alleged equivalence of Cassini, forbidden Hamilton counts and Lucas–Lehmer.

## Theorem
For k≥2, define f on Z/2^k by the 2-adic integral rational rule f(x)=2x/(1+x²), canceling a factor 2 on odd inputs before inverting the denominator. There are exactly three basins: even x tend to 0, x≡1 mod4 tend to +1, x≡−1 mod4 tend to −1. The exact r-step fiber sizes are:

* Even target y: 2^min(r,k−1) if 2^min(k,r+1) divides y, else zero.
* Odd target y: put s=+1 when y≡1 mod4 and s=−1 otherwise, m=k−1, z=(1−sy)/(1+sy) mod 2^m (cancel 2 before division). For d=2^r, if z=0 the size is 2^(m−ceil(m/d)).
* For z≠0, w=v₂(z), L=m−w, u=z/2^w. The fiber is zero unless d|w and, for r≥1, u≡1 mod 2^min(L,r+2). Otherwise its size is 2^(w−w/d)K(L,r), where K(1,r)=1, K(2,r)=2^min(r,1), and K(L,r)=2^(min(r,1)+min(r,L−2)) for L≥3. At r=0 there is no unit restriction.

Proof. The identity
f(x)−f(y)=2(x−y)(1−xy)/[(1+x²)(1+y²)]
shows the map is well-defined on residue classes: for even x,y it increases the valuation of the difference by one, for odd x≡y mod4 it increases by at least one. Even x preserve their rail, and v₂(f(x))=v₂(x)+1. The r-step difference valuation for even inputs is v₂(x−y)+r, which gives equal fibers and then the full image by counting. For each odd rail, z=(1−sx)/(1+sx) is a bijection onto the even residues modulo 2^(k−1), inverse x=s(1−z)/(1+z); the formula conjugates f to squaring exactly. For z=0 the inputs have valuation at least ceil(m/d). Otherwise the input valuation must be w/d; its odd unit solves the power equation modulo 2^L and has 2^(w−w/d) lifts to its actual precision. The odd unit group is trivial at L=1, C₂ at L=2, and C₂×C_(2^(L−2)) at L≥3. The d-th power image and kernel give the displayed conditions. This also proves the three basins and precludes other periodic orbits. The even hitting time for nonzero x is k−v₂(x); odd hitting time is the least r with 2^r(v₂(x−s)−1)≥k−1 (zero for the already fixed residue). Thus the squared error is literal only in the two odd Cayley rails; on the even rail precision grows linearly.

## Exact replay
Enumerated k=2..12, r=0..8, all target residues (73,692 fiber comparisons). For each k form f by odd-denominator inverses modulo 2^k, iterate on every starting residue, histogram endpoints, and compare against the theorem. Zero differences. This is an arithmetic finite-state theorem, not Collatz convergence or Chan–Pak.

Archive bridges: [S90bw multiplicative coupling](https://github.com/eliottcassidy2000/math/commit/537c0d5bb52718aa1396da5d53024cd05140b767), [norm-seven radix carry](https://github.com/eliottcassidy2000/each-problem/commit/3987ded41430097590ce6c5e25e20b43098c05c0) (whose residue labels differ), [circulant primary nullity](https://github.com/eliottcassidy2000/each-problem/commit/cfebd14febe276dde83928dadf7ad88d721d54d7) (contrasting factorwise labels). More directly, Littlewood's [fixed-budget radix collision](https://github.com/eliottcassidy2000/each-problem/commit/0a2172abd43b1f91bf3904c413610b145a8b29d3) also asks which original addresses merge. These exact dyadic fibers locate a genuine precision loss rather than infer one from a numerical echo.

Next: combine distinct odd and even rail observers without discarding the sign and precision shift; a mixed dyadic–ternary Collatz address is not governed by the same squaring map.
