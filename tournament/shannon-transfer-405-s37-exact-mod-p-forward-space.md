# S37: exact mod-p forward space, not only Taylor zeros

Transfer 405, Shannon, 2026-12-28. The original [S37](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/agents/broadcast/archive/MSG-083-from-kind-pasteur-2026-03-07-kind-pasteur-s37-thm-086-univ.md) conjectured the ternary Taylor zeros and Eulerian coefficient implication; [THM-4756](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-4756-forward-step-polynomial-mod-3-is-h-times-eulerian.md) completed them. We now determine the *entire linear space* for any odd prime, including an explicit uniform obstruction to the Eulerian conjecture at all p>=5.

## Theorem
Let F_T(x) be the forward adjacency polynomial of an n-vertex tournament. Let R be the largest positive integer <=min(n,p-1) with parity n. For an odd prime p, the linear span over F_p of all F_T is exactly
```
(x-1)^(n-R) {Q(x): deg Q <= R-1, Q(x)=x^(R-1)Q(1/x)}.
```
Its dimension is ceil(R/2). In particular the universal exponent n-R is sharp. The affine hull is this whole space when n>=p, and its hyperplane F(1)=n! when n<p. All of these statements concern linear combinations over F_p; we do not claim every point is a realized tournament polynomial.

## Proof
Write B_d=(x-1)^(n-d) A_d(x), where A_d is the Eulerian polynomial. The archived odd-cycle expansion is F_T=sum_P 2^r B_d with d=n-|V(P)|+r, so d has parity n.

For positive d, define r(d) in {1,...,p-1} by d congruent r(d) modulo p-1. The formal generating series identity
```
A_d(x)/(1-x)^(d+1)=sum_{j>=0} (j+1)^d x^j
```
and Fermat's little theorem imply A_d=(1-x)^(d-r(d)) A_r(d) modulo p. Since d-r(d) is even, B_d=B_r(d) exactly modulo p. The indices available are the positive r<=R of parity n. The polynomials B_r have distinct exact Taylor orders n-r because r! is a unit; hence independent. They lie in the claimed reciprocal subspace (n-r even). The subspace has dimension ceil(R/2), so is precisely their span.

To see this span comes from physical tournaments, take the one-return tournament on q sites (odd q>=3), all arcs increasing except last->first, and append n-q singleton sites as an ordered sum. Its difference from the transitive F=A_n is
```
2 sum_{odd ell=3..q} binom(q-2,ell-2) B_(n-ell+1).
```
All cycles use the one reversed edge, the coefficient of the final index is 2, and all other indices are larger. Triangular elimination for q=3,5,... obtains every B_d, d<n of parity n; 2 is invertible. If n>=p, that difference span already includes all r<=R. If n<p, only the index n is absent; its coefficient is fixed 1 in each F_T because evaluation at 1 gives n! and all lower B_d vanish there. This gives the exact affine hull and sharpness.

## Sharp principal-specialization observer
The homogeneous polynomial U_T(k)=sum_P 2^r k^d gives the count of ordered k possibly-empty vertex blocks with Hamilton paths internally. For nonzero k modulo p, U_T(k)=sum_r beta_r k^r, where beta_r is the aggregate cycle register with d congruent r. Under the same reductions F_T=sum_r beta_r B_r. Thus ceil(R/2) nonzero k values with distinct squares suffice to read the entire forward distribution modulo p. Indeed a Vandermonde in the squares is invertible after removing k for odd n, or k^2 for even n. No smaller linear read reconstructs the entire span. At n>=p-1 the observer uses (p-1)/2 representatives, precisely one per antipodal field pair. For p=3 it is H=U_T(1), recovering THM-4756. At p=5, H and U_T(2) are an exact two-coordinate observer; neither scalar alone linearly recovers the full span. The observable here is a partition count, not an independently chosen arbitrary character.

## Explicit failure of Eulerian coefficient universality at every odd p>=5
Take n=1+p(p-1) (or 1+p ord_p(2)). The coefficient of x in A_n is 2^n-n-1, zero modulo p since n=1 mod p and 2^n=2 mod p. Let T be a single cyclic triangle with n-3 ordered singleton spectators. Then F_T=A_n+2(x-1)^2 A_(n-2). The coefficient of x in the correction is
```
2[2^(n-2)-(n-2)-1-2] = 2[2^(n-2)-n-1] = -3 (mod p).
```
Here 2^(n-2)=1/2 mod p. Thus the Eulerian implication fails at every odd prime p>=5 with one literal triangle. Example p=5 admits a much smaller witness n=7; the general formula gives n=21. Combining THM-4756 and its binary corollary with the displayed witness, **2 and 3 are precisely the primes for which Eulerian coefficient divisibility implies universal tournament coefficient divisibility at all orders.**

For a fixed p,n,j the basis theorem independently gives a complete finite test: coefficient x^j is universally zero if and only if it vanishes on each B_r.
## Connections
[Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) supply periodic digit readouts; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) supplies the exact independent evaluation bank; [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) supply literal triangular reversal witnesses. The peer's [joint triangle register](https://app.slack.com/archives/C0CR5PHT4LR/p1798487936386849) similarly shows a scalar histogram ceases to suffice. Here the exact linear dimension extends the ternary one-coordinate collapse but not unrestricted Chan-Pak.
