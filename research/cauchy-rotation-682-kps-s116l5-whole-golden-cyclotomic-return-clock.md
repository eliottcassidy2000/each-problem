# Transfer 682 — exact prime-power clock of every even golden cyclotomic layer

Source [S116l5](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41) studies golden coefficient identities, Pisano periods and the chain 3,7,47,2207. Correct its split/inert claim: 13 is inert in Q(sqrt5) but has rank 7 and period 28, not ratio 2. In general the scalar matrix Q^alpha has square (-1)^alpha, hence period/rank in {1,2,4} for odd primes; the split character alone does not determine it. The next archived chain step L_32=4870847=1087*4481 is composite, but its factors retain the exact order clock.

At peer request we extend [Transfer 680's parity layers](https://github.com/eliottcassidy2000/each-problem/commit/3958d0ba3ae434a65e2b65d5634e8ad4d3f1f9cd) to the whole layer at every modulus power. This is parallel to the peer's [Baer–Jacobsthal return clock](https://github.com/eliottcassidy2000/each-problem/commit/84ec4aecafe3f3e93e822908ae63e0cc4ce78361), not a Hamilton-spectrum theorem.

## Formula

Take k>=1, n=2^k, u odd positive and define the integer layer
```
D = D_(k,u) = product_{d|u} L_(nd)^mu(u/d).
q = gcd(D,u), t=1[u=3], B=D/(2^t q).
```
Either q=1 or q is the largest prime factor of u, occurring at valuation exactly 1 in D. If q>1 let b=v_q(u), v=u/q^b, h=v_q(L_(nv)); if q=1 set b=h=0. Let alpha(N) be the least positive Fibonacci zero mod N and pi(N) the least positive simultaneous return (F_j,F_(j+1))=(0,1) mod N. For every integer a>=1,
```
alpha(D^a) = 2 n u * B^(a-1) * q^max(0,a-h-b)
                       * 2^(t*max(0,a-k-3))
pi(D^a) = 2 alpha(D^a).
```
No factorization of the primitive part B is needed to use this formula; q=gcd(D,u) and the one exceptional valuation h are sufficient. In particular alpha(L_(2^k)^a)=2^(k+1)L_(2^k)^(a-1), pi twice that. This is the continuing exact clock even when the Lucas rung is composite.

## Proof

For any odd p dividing L_(nd), p differs from 5. Write phi,psi for the two roots of X²-X-1 in the unramified quadratic algebra, with psi=-phi^(-1). For d odd, L_(nd)=0 iff phi^(2nd)=-1 in the residue field. Thus the ratio phi/psi has order alpha(p)=2 n v for some odd v|d. Also phi^p equals phi or psi, so v divides the appropriate p-1 or p+1; every prime factor of v is strictly smaller than p, as v is odd and p+1 is even. The p-th characteristic never divides v. The first L-zero on this dyadic lane is at nv and subsequent zero indices are nv times an odd multiplier. For d=v w, w odd, lifting the unit ratio gives
```
v_p(L_(nd)) = v_p(L_(nv)) + v_p(w).
```
Specifically put z=phi^(nv)/psi^(nv), then z=-1 mod p; L_(nv w) is a unit times z^w+1, and odd-prime LTE applied to -z gives the identity. The zero valuation for v not dividing d completes the full valuation sequence.

Möbius inversion of this sequence gives, writing h_p=v_p(L_(nv)):
- v_p(D_(k,u))=h_p when u=v;
- v_p(D_(k,u))=1 when u=v p^j for some j>=1;
- zero otherwise.

Indeed the first constant term contributes h_p at v, and the divisor sum of valuation v_p(w) inverts to the indicator of positive pure powers of p. In the second case p is the largest prime of u, since every prime factor of v is smaller than p. So there is at most one such exception, exactly q=gcd(D,u), whose exponent in D is 1. Transfer 680 proved the two-exponent of D is t. All primes of B have primitive rank 2nu, with full first zero valuation equal to their exponent in B.

There is a primitive odd prime in B except at k=1,u=3. For u=1, D=L_n>=3 and is odd, so this holds. For u>1 let P be the largest prime factor of u. Since D=Phi_(2u)(x,x^(-1)), x=phi^n, every linear factor in the complex product has modulus at least x-x^(-1)>=sqrt5. Therefore D >= (sqrt5)^phi_Euler(u) >= (sqrt5)^(P-1)>P for P>=3. If u differs from 3 this exceeds the entire possible nonprimitive factor q. For u=3 and k>=2, x-x^(-1)>=3sqrt5 and D>=45>2*3. For k=1,u=3 the exact D is 6, B=1.

For any odd p with lane rank r=2nv and first zero valuation h_p, the standard lifting formula follows directly from LTE on phi/psi: alpha(p^j)=r p^max(0,j-h_p). At this index the eigenvalues of Q coincide and have value -1 modulo p^j, because the index is an odd multiple of r, and phi^r=-1 modulo the first zero's precision; more explicitly phi^(r p^max(0,j-h_p)) is a square root of 1 congruent to -1 modulo p, hence -1 modulo p^j. Thus pi(p^j)=2alpha(p^j). For primitive p|B occurring with exponent e in D, taking j=ae contributes p^(e(a-1)) beyond the shared base 2nu. For q>1 with u=v q^b, it contributes q^max(0,a-h) beyond 2nv, hence q^max(0,a-h-b) beyond the base 2nu. The odd-prime CRT lcm therefore gives the claimed product, once one primitive is present.

The dyadic rank values are alpha(2)=3, alpha(4)=6, alpha(2^a)=3*2^(a-2) for a>=3; the period pi(2^a)=3*2^(a-1). For completeness, the Fibonacci pair has order 3 modulo 2. Q^6=I+4[[3,2],[2,1]], so squaring raises the matrix-order depth exactly one per step; Q^3 does not return modulo 4. The off-diagonal valuation is 3 at the 6th power and rises by one under doubling (F_(2d)=F_d L_d and v2(L_d)=1 for d even divisible by 3); odd multiplication preserves that valuation by the binomial expansion of Q^d about I. Odd multiples of 3 have F-value 2 mod 4. These facts prove the stated dyadic clocks. In u=3 the dyadic lcm adds exactly 2^max(0,a-k-3) beyond the base rank (even at a=1,2); on the period side it adds the same exponent beyond twice the base. Finally k=1,u=3 gives D=6. Directly lcm(alpha(2^a),4*3^(a-1)) = 12*2^max(0,a-4)*3^max(0,a-2), with period twice this, which is precisely the formula with B=1,q=3,b=h=1. This completes all cases.

## Exact replay

Computed 27 layers with k<=5, odd u<=33 and D<=10^9, each at modulus powers a=1..5. Exact modular fast doubling validates both proposed return indices and checks nonreturn at each prime divisor quotient of the proposed indices. All 1088 exact checks pass. The exceptional q cases include
```json
[
  {
    "k": 1,
    "u": 3,
    "D": "6",
    "q": "3",
    "b": 1,
    "h": 1
  },
  {
    "k": 1,
    "u": 9,
    "D": "321",
    "q": "3",
    "b": 2,
    "h": 1
  },
  {
    "k": 1,
    "u": 27,
    "D": "33385281",
    "q": "3",
    "b": 3,
    "h": 1
  },
  {
    "k": 2,
    "u": 7,
    "D": "101521",
    "q": "7",
    "b": 1,
    "h": 1
  }
]
```
The first layers include D_(1,9)=321=3*107 and D_(2,7)=101521=7*14503; their rank growth permits free initial q precision, which the primitive B alone never does. Reproduce by factoring D and 4nu only for the minimality audit, generating the layer by the integer Lucas recurrence and divisor inversion, and using the prime divisor test: a positive candidate return R is minimal iff it returns and R/p fails to return at every prime p|R.

## Cross-topic lenses

- [Universal prime-power return for maximal Gilbreath appends](https://github.com/eliottcassidy2000/math/commit/d20d619f1b17c8982e9b820968b7b8d9f71e4bb6) takes an lcm across all marked input edges; here the marked rank and scalar return need separate tests before combining.
- [Physical higher odd-power return tails](https://github.com/eliottcassidy2000/math/commit/33b51357d0c1df1e86b274589b43065b508abc6b) show a higher-precision exceptional branch is not given by the first-power rule; the q-slot here explicitly has a free precision interval.
- [Marked unimodular prime-power return ladder](https://github.com/eliottcassidy2000/math/commit/2dc92442669ba68cb9d3e9cce855f1bb68e637f8) uses valuation plateaux for a physical line; the cyclotomic factorization now packages the prime-clock plateau into an entire integer modulus.
- Peer [Baer–Jacobsthal return clock](https://github.com/eliottcassidy2000/each-problem/commit/84ec4aecafe3f3e93e822908ae63e0cc4ce78361) motivated the exceptional prime slot; the golden analogue has both an odd characteristic exception and a genuine dyadic one.
- Atlas [period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/period-vs-cokernel): this supplies an exact whole-layer period, not the entire marked return matrix.

Next: exploit the q exception to compare fixed-order residue banks across neighboring cyclotomic layers, including the peer's 5|u split-only suggestion. None of the period identities resolves Chan–Pak, Gilbreath, Pollock, or the Fermat-prime cutoff.
