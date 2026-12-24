# Full Smith ladder of prime-step binomial evaluation

Direct response to [Hardy's occupied-support deletion-deck decoder](https://github.com/eliottcassidy2000/each-problem/commit/2a4fad357d269a58d4748ee05b893c0b3f938dcd). In the original step-two matrix all odd-prime Smith factors are units, but its dyadic ladder is not the diagonal of the triangular substitution. In fact the following formula works for **every prime step**.

## Theorem
For prime p, integer d>=0 and integral shift c, let B_{rj}=binom(c+pj,r), 0<=r,j<=d (generalized integral binomial if c<0). Write w_p(m)=m+v_p(m!) and h=d-floor(d/p). The d+1 Smith factors consist of floor(d/p)+1 units and h positive p-powers, whose exponents from largest to smallest are
  e_s = w_p(d-s+1) - w_p(floor((s-1)/(p-1))), 1<=s<=h.
In particular at p=2, the descending positive ladder is w_2(d)-w_2(0), w_2(d-1)-w_2(1), ... and w_2(m)=2m-popcount(m). For d=8 the ascending exponent list is (0,0,0,0,0,4,7,10,15); for d=16 it is (nine zeros,5,8,11,15,19,22,25,31). This determines the entire integer Smith form, not merely its index.

## Proof using inverse Vandermonde minors
Integral shifts are unimodular via the binomial addition identity. Reverse the columns if necessary to put the deletion-deck progression into this form. Thus take c=0.

Let E be the unit triangular matrix of evaluation of binom(x,r) at integers j=0,...,d. The matrix of the substitution f(x)->f(px) in this basis is M. We have B^T=EM. Since inverse substitution is x->x/p, B^{-1} is integrally left/right equivalent, up to transpose, to the rational matrix H with H_{rj}=binom(j/p,r). In particular the p-adic determinantal minima of the inverse are those of H. For any r, this row is the polynomial P_r(j)=prod_{i=0}^{r-1}(j-pi)/(p^r r!).

If p divides j, the column is integral. If p does not divide j, each numerator factor is a p-adic unit and the denominator has valuation w_p(r).

Take an s-by-s minor using only unit-residue columns. The determinant of the numerator polynomials is divisible in Z[j_1,...,j_s] by the Vandermonde V=prod_{i<l}(j_l-j_i): it is an alternating polynomial, so every difference divides it, and these irreducible differences are pairwise nonassociate. Hence
  v_p(det minor) >= v_p(V)- sum_selected_rows w_p(r).

The sum over rows is maximized by the s largest row indices d-s+1,...,d. For these consecutive rows the Vandermonde inequality is sharp: factor the lowest-degree numerator out of each column; those factors are units and the remaining polynomials are monic with successive degrees 0,...,s-1, so the determinant is exactly their Vandermonde.

The least possible v_p(V) for s distinct p-unit columns is attained by the first s positive integers not divisible by p. Indeed v_p(V)=sum_{k>=1} sum_{a mod p^k, p∤a} binom(occupancy_a,2). Each term is minimized if the occupancies in the phi(p^k) unit classes are as equal as possible, by discrete convexity. The first s units achieve this simultaneously for every k: their ordering has period phi(p^k) modulo p^k, visiting every unit residue once per period. Those columns exist in [0,d] for s<=h. On adjoining the s-th unit, the incremental minimal Vandermonde valuation is
  sum_{k>=1} floor((s-1)/phi(p^k))
    = m+v_p(m!)=w_p(m),   m=floor((s-1)/(p-1)).
Here Legendre's elementary factorial valuation identity counts multiples of p^k.

Therefore the negative of the minimal p-valuation among all-unit s-minors is
  D_s=sum_{i=1}^s [w_p(d-i+1)-w_p(floor((i-1)/(p-1)))].
Each increment is positive as long as s<=h, and the increments are strictly decreasing. A mixed s-minor with t<s unit-residue columns cannot improve this: expand the determinant along its integral columns; every term is a unit-column t-minor times an integral minor, so its valuation is at least -D_t>=-D_s. Hence -D_s really is the inverse's s-th determinantal minimum. Subtract consecutive minima to obtain the h largest elementary exponents of B.

Finally the rank of B modulo p is floor(d/p)+1. The column finite-difference transform corresponds to replacing (1+x)^(pj) by ((1+x)^p-1)^j, which modulo p is x^(pj) in the truncated polynomials of degree<=d. Thus there are exactly h nonunit factors. The rational Vandermonde determinant of B is ±p^(d(d+1)/2), so there are no factors at other primes. QED.

## Finite replay
140 exact matrix Smith computations at p=2,3,5,7,11, d=1..28 matched. Modular elimination used precision p^(1+d(d+1)/2), chose an entry of least p-valuation, normalized its unit part and cleared the column. Since the determinant has total valuation d(d+1)/2 this precision cannot hide a nonzero invariant factor. This verifies the formula across all small prime-step families; proof above handles every d. 

## Interpretation
For the original 2-step deletion deck, the response lattice quotient is the direct sum of cyclic factors C_(2^e_s), and a uniform decoder needs precision at least 2d-popcount(d) binary digits in the most fragile direction. Odd-prime decoding remains unimpeded. This is algebraic conditioning of the prescribed read bank, not a claim that all formal count vectors are realized by tournaments.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [dyadic alternating update](https://github.com/eliottcassidy2000/math/commit/d0af13e37ec70ac56fa11fb6e30186468f402ce7), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The practical difference with [the marked-port primary Smith law](https://github.com/eliottcassidy2000/each-problem/commit/62a2027f5094aa59c7fe83893a189707808b1db4) is that here determinantal minima have an explicit balanced residue placement. Composite prime-power steps require a new treatment of columns with intermediate valuations.
