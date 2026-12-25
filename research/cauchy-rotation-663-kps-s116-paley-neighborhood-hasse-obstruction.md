# Transfer 663 — KPS S116: an exact Paley-neighborhood obstruction to the safe-prime tower

Source https://github.com/eliottcassidy2000/math/commit/840da2fead4b88b7d8411973cf8a0bbf4869652c connects the Thabit prime chain 2,5,11,23,47 to affine Paley automorphisms. Having a cyclic subgroup of the right order does not imply the smaller Paley tournament is realized on its natural orbit. The following theorem gives the precise obstruction via a Legendre elliptic trace and its Hasse polynomial.

The rooted-observation atlas emphasizes retaining the root name (https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md); here rooting the Paley tournament at zero is essential to identify its square orbit, then each named pair measures an elliptic trace.

## Theorem
Let Q be an odd prime power congruent to 3 modulo 4, let chi be its quadratic character (zero at zero), and let Paley(Q) have arc x->y when chi(y-x)=1. The out-neighborhood of any vertex is regular, but is doubly regular only at Q=7 (and the vacuous singleton Q=3). In particular for safe primes Q=2q+1 with q odd prime, the natural q-cycle affine orbit cannot be a copy of Paley(q) when q≡3 modulo 4, q>3. This rules out a direct iterated neighborhood tower of Paley_47→Paley_23→Paley_11, despite the divisibility of the affine group order.

## Proof
Translate the root to zero and let R be the nonzero squares of F_Q, m=(Q-1)/2. Multiplicative R acts transitively on the out-neighborhood, hence regularity. For two distinct vertices of R, scale the first to 1 and write the second as h in R excluding 1. The number of common out-neighbors INSIDE R is
C_h = #{z : chi(z)=chi(z-1)=chi(z-h)=1}.
Define S_h=sum_z chi(z(z-1)(z-h)), minus the local Frobenius trace of the Legendre elliptic curve y²=z(z-1)(z-h).

Expanding the product of the three (1+chi) factors over F_Q gives Q-3+S_h: the individual nontrivial characters sum to zero, each distinct pair sums to -1. The excluded roots z=0,1,h contribute respectively zero, 2(1-chi(h-1)), 2(1+chi(h-1)), totaling four. Thus
8C_h=Q-7+S_h.
For a doubly regular tournament on m vertices the common-neighbor count must be (m-3)/4=(Q-7)/8. So the neighborhood condition is exactly S_h=0 for every square h other than 1.

Let characteristic be p, and regard the integer S_h as its image in F_Q. Euler's character exponent m=(Q-1)/2 gives
S_h ≡ (-1)^(m+1) H_m(h) modulo p,
H_m(X)=sum_(i=0)^m binom(m,i)^2 X^i.
Indeed expand z^m(z-1)^m(z-h)^m; its positive degree is <2(Q-1), so the only term surviving summation over F_Q is z^(Q-1), whose coefficient is (-1)^m H_m(h) and whose power sum is -1. This is the elementary Hasse polynomial identity; no distribution theorem for elliptic curves is needed.

If every S_h vanishes on R minus {1}, the monic polynomial H_m of degree m must be divisible over F_Q by 1+X+...+X^(m-1), since these are precisely the m−1 distinct roots. The quotient is monic linear, and comparison of constant terms forces X+1. Therefore H_m=(X+1)(1+...+X^(m-1)). For m>=2 the X coefficient must equal 2, but binom(m,1)^2=m²≡1/4 modulo p. Hence p=7.

If Q=7^e>7, then m>4. The coefficient of X^4 is binom(m,4)^2≡0 modulo 7 (m≡3 mod7, and 4! is a unit). The required middle coefficient is 2, contradiction. Thus Q=7 is the only nontrivial possibility. For Q=7 the three-site neighborhood is a directed cycle, so it is doubly regular. For Q=3 there is only one site.

This includes extension fields of characteristic 7, not merely prime fields. For Q>7 there are at least TWO nonidentity square parameters with nonzero S_h: inversion h→1/h preserves R and the zero condition, and has no fixed points in R minus {1}, because -1 is nonsquare. (The identity follows by replacing z by z/h and scaling the character by a square.) These two are paired named witnesses, not an assertion about the density of ordinary members.

## Exact numerical controls and Thabit chain
Enumerate prime Q≡3 mod4 through 251; for each nonidentity square h compute C_h and S_h directly. All 1,632 checks passed the displayed count formula. At Q=23 there are six square parameters with zero trace and four nonzero (S=±8 twice each); at Q=47 there are ten zero and twelve nonzero (S=±8 six each). At Q=11 the neighbors have order five, which already cannot be doubly regular; the traces are ±4 twice each.

The affine subgroup x→a x+b with a square has order Q(Q-1)/2. When Q=2q+1, the cyclic multiplicative subgroup of order q fixes zero and partitions the remaining vertices into squares and nonsquares. This realizes the subgroup promised by the historical numerology but fails to realize the desired lower Paley tournament for Q>7. The number chain a_j=3*2^j-1 indeed starts 2,5,11,23,47, then 95. At every j≡1 mod4 the term is divisible by five, so beyond j=1 no run of more than three consecutive Thabit primes is possible. This is not a finitude result for all Thabit primes, nor a proof that only seven and twenty-one are missing Hamilton path counts.

## Related repository mechanisms
- https://github.com/eliottcassidy2000/math/commit/a70a4a05613aebf406a3d84230c951f932a8838d : marked Paley neighborhoods encode local BSD Euler factors. Here the special set of square parameters determines common-neighbor counts inside a designated orbit.
- https://github.com/eliottcassidy2000/math/commit/b1cbd9fbde08d5ef3bc81f3fe32c7e82cc87a05b : the Moore 27-site seven-port phase action keeps an exact finite neighborhood rather than inferring a new geometry from degree alone.
- https://github.com/eliottcassidy2000/math/commit/f1b00549b222d8f3868ea52d2bfcae57858af12e : completed elliptic trace spectrum along a rooted Paley edge distinguishes visible rank from field arithmetic. The coefficient test here rules out a whole all-zero square-character bank.
- https://github.com/eliottcassidy2000/each-problem/commit/90b7421aeb2ffd2ff2acab87f084a99cf767ca88 : peer safe-prime Paley packing divisibility follows from affine orbit structure; this result shows the orbit cannot itself be treated as a smaller Paley tournament.

The Hasse-polynomial transformation and elementary coefficient comparison are self-contained. The statement concerns neighborhood regularity and local Frobenius, not the rank of an elliptic curve over Q, BSD, or a general automorphism tower stabilization theorem.
