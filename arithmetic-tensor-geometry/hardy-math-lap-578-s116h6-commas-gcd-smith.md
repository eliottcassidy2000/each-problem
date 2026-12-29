# S116h6 transfer 578 — base commas and arbitrary new cyclic degrees

Source: [S116h6](https://github.com/eliottcassidy2000/math/commit/aa45aa11b0e5714313816dd48625fc6582bf803c), both the script and recorded output. The source correctly separates rapidity from the choice of logarithm base; some displayed rational approximations interchange numerator and denominator (notably ln 2), and its finite comma list is not a global optimum. We keep exact integer clocks and their logarithmic coordinates separate.

## Exact finite comma search

For integers b>1, bounded 1<=k<=K, minimize |a ln 2-k ln b| over integral a. Only a=floor(log2 b^k) and a+1 can win for each k. Compare max(2^a,b^k)/min(2^a,b^k) by integer cross multiplication, never by truncated logarithms. If b is not a power of 2 the infimum over all k is 0, by Dirichlet approximation, and is never attained by prime factorization. For b=5 and 10 the entire loss sequence is identical: the bijection a->a+k cancels the extra dyadic factor. This extends to b,2^j b for every integer j for which the bases are positive and >1. More generally the integer-logarithm relation lattice among positive rational bases is exactly the kernel of the prime-valuation matrix, not the kernel of approximate logarithm reads.

Exact winners (a,k), with cutoff on k only:

|b|K=19|K=80|K=2000|
|--|--|--|--|
|3|(19,12)|(84,53)|(1054,665)|
|5|(7,3)|(137,59)|(1493,643)|
|7|(14,5)|(73,26)|(1603,571)|
|10|(10,3)|(196,59)|(2136,643)|

16,000 pair comparisons. For b=3 the respective logarithmic losses are approximately .0135510, .00208813, .0000436541; comparison certificates themselves are exact. The proposed Cassidy epsilon .00306086045 lies between the first two in this finite clock; that does not identify it with any of these commas or imply circle cancellation. The prime-exponent kernel is exact equality, whereas small real logarithmic residual is a finite-scale phenomenon.

## Nondivisible degree transition: exact integral extension of Fermat's S7060

Let P be a finite-rank free integral lattice of rank r, h^M=1, m>=2, g=gcd(m,M), q=m/g, s=M/g and f=rank P^h. Put N_j(h)=1+h+...+h^(j-1); let d_1|...|d_R be the nonzero integral Smith entries of N_g, including units. Then the nonzero Smith entries of N_m are exactly
```
d_1,...,d_(R-f), q*d_(R-f+1),...,q*d_R.
```
In particular, for P'=P tensor I_m with diagonal rotation, P' coinvariants have free rank r-R=rank P^(h^g)-f and torsion given by the nonunit entries of this list. No factorization of m or M is needed for the formula once the gcd norm is known. The actual new clock period divides lcm(M,m); the statement concerns coinvariant Smith data, not the entire next norm-defect register.

Proof: N_m=N_g N_q(h^g). Write U=h^g, U^s=1, gcd(q,s)=1. On every nontrivial U eigenspace, N_q(U)=(1-U^q)/(1-U); determinant on the total nontrivial rational part is 1, since powering by q permutes primitive roots with their Galois multiplicities. On U-fixed vectors it is q. Consequently at all primes p not dividing q, N_q(U) is invertible over Z_p, and Smith data do not change.

At p|q, s is a p-adic unit, and the idempotent N_s(U)/s splits P tensor Z_p into the U-fixed shore F and complementary shore E integrally. On E, U-1 and U^q-1 are invertible (the polynomials share no root with the nontrivial s-th roots over the residue field). Since U-1=(h-1)N_g, N_g is invertible on E, as is N_q(U). On F, N_q(U)=q, and N_g has rank f because h^g=1 on F and N_g is g times projection to h-fixed vectors over Q_p. Thus the entire p-primary nonunit bank of N_g occurs on F, and exactly its f nonzero local Smith factors (including leading units) are multiplied by q. In the ordered global list they are the last f factors. Other p-adic factors stay units. This proves the formula prime by prime, hence globally by uniqueness of Smith data. Finally I_m=Z[t]/(1+...+t^(m-1)) with cyclic shift t; diagonal coinvariance substitutes t=h^(-1), giving P/N_m(h)P since N_m(h^(-1)) differs from N_m(h) by a unit h-power. On eigenvalues of h the only zeros of N_g are the nontrivial g-th roots, proving the rank assertion.

The divisible case g=M recovers [Fermat's alternating Smith memory](https://github.com/eliottcassidy2000/each-problem/commit/49ee6f8e8a266dfddde901dfe506237de37ca445), because R=f. The coprime case g=1 gives precisely (Z/m)^f and no free part, even if the old period was large. If f=0, a new coprime multiplier q may not create any new torsion at all. Example P=I_2 tensor I_3, M=6, m=4, g=2, q=2: Smith(N_g)=1,3, f=0, so torsion stays Z/3, not Z/2 plus Z/6. At m=9 the same seed gives Smith 2,2, again unaffected by q=3.

Independent integer elimination: 15 seeds (2),(3),(4),(5),(6),(2,2),(2,3),(2,4),(2,5),(3,3),(3,4),(3,5),(4,4),(2,3,4),(2,3,5), each m=2..16, gives 225 exact comparisons of norm Smith lists. 204 full tensor matrices of rank <=80 independently agree on nonunit Smith entries and free rank. Use basis e_i-e_last: cyclic matrix entries H_ij=1[i=j+1]-1[i=0], zero-based. Form Kronecker products, sum powers, and perform integer Euclidean row/column reduction (if the pivot fails to divide a trailing entry, add its row to the pivot row and continue). This is finite verification of the all-lattice proof, not an assumption on an unverified topology.

## Cross-session pointers

[Transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) distinguish scalar read from named orientation; [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) separates boundary condition from recurrence; [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) separates a CRT modulus from an exact polynomial value. Here the gcd is the actual common clock, not an approximate logarithmic resonance. The next nondivisible problem is an equally compact formula for the new norm-defect B and the information necessary to feed it into another step. No proof of Hardy's circle conjecture, ordinary Collatz, Fermat-prime finiteness, or a Chan–Pak bound follows.
