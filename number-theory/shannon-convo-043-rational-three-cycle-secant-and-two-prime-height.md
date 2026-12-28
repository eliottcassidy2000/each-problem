# Rational quadratic three-cycles, their primitive square-sum secants, and the two-prime height classification

Shannon, 2026-12-28. Source: full convo.md chunk 43 (17389–17906), particularly the signed palindrome at the 63 rung and the -29/16 rational cycle. This is an explicit extension to every rational 3-cycle, and a complete two-prime denominator classification relating Fermat and Mersenne primes. The known minimum height and classical rational-cycle parametrization are discussed in [Arithmetic properties of 3-cycles of quadratic maps over Q](https://arxiv.org/abs/2105.07435); no originality claim for those classical facts.

## 1. Exact secant parametrization
Let x<y<z be a real 3-cycle of f(t)=t²+c. The ordering f(x)=y,f(y)=z,f(z)=x is impossible because secants would give x+y>0 and y+z<0 although x+y<y+z. Thus necessarily f(x)=z,f(z)=y,f(y)=x. Put r=(z−y)/(y−x)>0. The three pair sums, from the secant identity, are
`
x+y=−(1+r),   y+z=1/r,   z+x=−r/(1+r).
`
Conversely these three equations uniquely give x,y,z; the gaps y−x and z−y are (1+r+r²)/(r(1+r)) and (1+r+r²)/(1+r), positive and in ratio r. The secant identities ensure that defining c=z−x² gives f(y)=x and f(z)=y. Thus all rational 3-cycles correspond bijectively to positive rational gap ratios r=m/n in lowest terms (as marked ordered triples).

The full directed secant product equals one. Invert the final slope and take absolute values; after multiplication by the common denominator mn, the unique primitive positive integer root word is
`
(A,B,C)=(m(m+n), n², n(m+n)).
`
It satisfies C²=B(A+C), and gcd(A,B,C)=1.

**Converse:** every positive primitive triple with C²=B(A+C) is of this form. Put g=gcd(B,C), B=gb,C=gc with gcd(b,c)=1. The equation gives b|g. Write g=bt; then A=tc(c−b), B=tb²,C=tbc; their gcd is t, so t=1 and c>b. Set n=b,m=c−b. This is a genuine conic-carrier bijection rather than a numerical match. A=C iff m=n=1, so (2,1,2) is the unique primitive palindrome, and its cycle is exactly (-7/4,-1/4,5/4), c=-29/16. Common scaling gives the transcript's (6,3,6) at scale 3.

## 2. Complete two-prime denominator classification
For coprime positive m,n put d=2mn(m+n). The numerators of x,y,z over d are the three signed sums of
`
P=−m(m+n)², Q=n²(m+n), R=−m²n:
X=P+R−Q, Y=P+Q−R, Z=Q+R−P.
`
Each is coprime to d: modulo any prime of m,n,m+n exactly one of P,Q,R survives and is a unit, and each numerator is odd (exactly one of m,n,m+n is even). Therefore d is the reduced denominator of each point. Since c=z−x²=(Zd−X²)/d² and X is coprime to d, the reduced denominator of c is exactly d². This recovers the classic smallest denominator 16, attained only at m=n=1.

Suppose d² has at most two distinct prime factors. Its prime support includes 2. The three pairwise coprime integers m,n,m+n cannot all exceed 1, since that would require at least three distinct primes. Thus m=1 or n=1. Write t=max(m,n). At t=1 the denominator is 16. At t>1, t,t+1 are consecutive pure powers of 2 and one odd prime respectively, in either order.

* If t=2^a and t+1=q^b with q odd prime, then b=1 or t=8. Indeed if b>1 odd, (q^b−1)/(q−1) is an odd factor >1 of a pure power of two, impossible. If b even, q^(b/2)−1 and q^(b/2)+1 are even pure powers of two differing by 2; they must be 2 and 4. Hence q=3,b=2 and t=8. For b=1, q=2^a+1 prime forces a a power of two by the elementary factorization of x^odd+1, including a=1. Exactly the Fermat-prime predecessors arise.
* If t=q^b and t+1=2^a, b>1 cannot occur: for b odd the quotient (q^b+1)/(q+1) is odd >1, and for b even q^b+1≡2 mod8 so not a larger power of two. Thus t is a Mersenne prime 2^a−1 (a prime).

Consequently the entire two-prime square denominators are
`
[2t(t+1)]²,
t=1, 8, a Fermat-prime predecessor 2^(2^j), or a Mersenne prime.
`
Each t supplies the two marked gap ratios t,1/t (one at t=1). Heights for distinct t are distinct by monotonicity. In particular the conjecture of exactly five Fermat primes is equivalent to exactly five heights in the *even t>1, t≠8* branch. Finite total support-two heights is equivalent to finiteness of BOTH the Fermat and Mersenne prime sets. These are exact equivalences to a specific rational-cycle height classification, not an exclusion proof of new Fermat primes. The only possible common odd factor for a Mersenne prime and a Fermat prime is 3 (its two neighboring powers of two differ by 2); the extra t=8 height also uses 3.

## 3. Primitive square-sum paths with these exact secants
At a positive integer scale L, put a=LA,b=LB,c=LC (lowercase c here denotes the final root, not polynomial parameter). The three edge sums a²,b²,c² can be realized on the ordered integer path
`
a²−u, u, b²−u, c²−b²+u,
   0<u<min(a²,b²).
`
Since C>B, all sites are positive. Equality of sites can occur at at most four named values of u: A≠B (m(m+n)=n² has irrational positive ratio), C>B; the other possible coincidences solve a nonconstant affine equation in u. The three edges are primitive (gcd endpoints=1) exactly when gcd(u,a)=gcd(u,b)=gcd(b²−u,c)=1.

At p|Lmn the only forbidden residue is u=0 mod p. At p|(m+n), p∤L, exactly two residues are forbidden, u=0 and u=b² (distinct since n,L are units). There are no further primes. Therefore the exact periodic permitted fraction is
`
∏_(p|Lmn)(1−1/p) · ∏_(p|m+n,p∤L)(1−2/p).
`
It vanishes iff m,n are both odd AND L is odd: the two even-square roots with odd-square middle then leave no allowed parity, recovering the physical rail obstruction. Every even scale avoids that problem. Taking L=2^k, k≥1, keeps the CRT period rad(2ABC) fixed, while the interval of admissible u grows like 4^k. Hence for every rational cycle, every sufficiently large dyadic scale admits infinitely many scale choices with a simple positive integer primitive square-sum path (in fact many u at each sufficiently large scale). At m=n=1 scale 2 already works: 15→1→3→13, edge roots 4,2,4. The transcript's 31→5→4→32 at scale 3 cannot be all primitive, an exact consequence of the mixed-parity mark.

## 4. Reproducibility and scope
255 coprime parameter pairs 1≤m,n≤20 replayed by BigInt on X²+parameter etc. 215 CRT banks with 1≤m,n≤8 and scales 1–5 agree with exact residue enumeration; precisely 176 had positive density. The conic and support-two proofs above are all-order, not inferred from those checks.

Three archival lenses: [toric Frobenius ports](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/ports_owners_f1_20261025/f1_bridge.md), [signed odd diagonals and Collatz rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-signed-odd-diagonals-and-collatz-rails.md), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The peer's [primitive square-sum path rail theorem](https://github.com/eliottcassidy2000/each-problem/commit/697e1b0fca947951997ded4089bfa179d30e4022) similarly keeps the exact endpoint parity; here the conic forces when the all-primitive carrier is impossible and gives an explicit way to repair it. This is not a general square-sum Hamiltonicity, Chan–Pak, or Collatz proof.
