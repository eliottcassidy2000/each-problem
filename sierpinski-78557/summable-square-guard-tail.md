# Summable square-guard tail on the five Sierpiński rays

2027-01-02. New exact density screen, complementary to the recent CM/Kummer primality certificate and the peer's order-rank guard work. It does NOT imply a prime exponent or eliminate every square divisor.

## Guard order and lifting

Fix one of the five odd k>1, and let p be an odd prime with p|k*2^n+1 for some n. Write d=ord_p(2). Then p does not divide k, and -k belongs to <2> in F_p^*. The distinct signed integers 2^a(-k)^b, a,b>=0, with 2^a k^b <= p/2 are distinct modulo p (equality of magnitudes forces both exponents equal, since k is odd >1; opposite signs have sum <p since p odd). All lie in <2>. Counting lower-left lattice cells under the triangle a log2+b logk <= log(p/2) gives

d >= log²(p/2)/(2 log2 logk).

If p is not Wieferich to base 2, ord_(p²)(2)=p*d. Whenever the residue class for divisibility by p is n=n0 mod d, write 2^d=1+cp mod p² with c nonzero mod p; varying n=n0+j*d gives a linear congruence modulo p² with exactly one j mod p. Thus the square guard has exactly one exponent class mod p*d and natural density 1/(p*d).

If p IS Wieferich to base 2, squares can occur only if p is also Wieferich to base k, by raising k2^n≡-1 mod p² to p-1. Conversely, if both Wieferich conditions hold and k2^n≡-1 mod p, then (k2^n)^(p-1)=1 mod p²; the unique lift of the root -1 of X^(p-1)-1 is -1 itself (derivative unit). Hence ALL hits of the prime guard are square hits. Common Wieferich primes are a distinct exceptional register, not priced by 1/(p*d).

## Summable tail with elementary explicit bound

For B>=10^6 and p>B put C_k(B)=2 log2 logk/(1-log2/logB)^2. The non-Wieferich square densities above sum to at most C_k(B) sum_(p>B) 1/(p log² p). Use π(t)<=7t/log t for t>=B: primes between m and 2m divide binom(2m,m), hence θ(2^j)<=sum_(i=1)^j 2^i log2<2^(j+1)log2, implying θ(t)<4t log2. Split at sqrt(t) to bound π(t)<=sqrt(t)+2θ(t)/log t<7t/log t. Partial summation, dropping the nonpositive lower endpoint, gives

sum_(p>B) 1/(p*d) <=7 C_k(B) [1/(2log²B)+2/(3log³B)].

At B=10^6, all five k satisfy logk<11.2, log2<0.7, logB>13.8; the upper bound is strictly <0.351 by direct rational substitution. In particular the infinite non-Wieferich tail is summable in exponent-period density, O_k(1/log² B).

## Exact finite screen for the five actual multipliers

Sieve all primes p<=10^6 (78,498 primes). Only p=1093,3511 are base-2 Wieferich in this bank; neither is a common Wieferich guard for any of the five k. To check whether p can guard, test (-k)^d=1 mod p. Sum ceiling(10^12/(p*d)) over non-Wieferich guarding primes. The exact integer upper numerators with denominator 10^12, in multiplier order, are

21181: 302504775789
22699: 302105769816
24737: 301031018568
55459: 290383023534
67607: 262796237282.

Every finite sum <0.303 and every remaining non-Wieferich tail <0.351, so the corresponding union upper bounded by density <=0.654 in the profinite exponent space.

Arithmetic replay: linear smallest-prime-factor sieve to B; initialize d=p-1, factor p-1 with the sieve; for each prime divisor l repeatedly divide d by l when powmod(2,d/l,p)=1. Exclude p=2. Determine base-2 Wieferich by powmod(2,p-1,p²)=1, then check common Wieferich and guard by powmod(k,p-1,p²)=1 and powmod(-k,d,p)=1. Use exact big-integer modular powering mod p², and accumulate integer ceilings as above. The reported BigInt run used all 78,498 primes and exact integer ceilings. No assumed independence between these classes.

## A genuine finite-exponent consequence, and the limit

For each k, among n<=X, forbid all non-Wieferich square guards p<=X*sqrt(log X), as well as every p<=10^6 (the latter has no extra common exceptions). A single qualifying prime class contributes at most X/(p*d)+1. Summing over p<=X*sqrt(log X) gives an error pi(X*sqrt(log X))/X=O(1/sqrt(log X)), by the same elementary prime bound. Thus the lower limiting proportion of exponents passing this growing square sieve is at least 1-0.303-0.351=0.346, for EACH of the five multipliers, without probabilistic assumptions. One can compute the exact profinite non-Wieferich sieve measure by finite residue unions with a rigorous explicit tail error; that does not identify it with an untruncated natural density automatically.

The unresolved obstructions are p>X*sqrt(log X), and common base-2/base-k Wieferich primes beyond the checked bank. They may cause square divisors; even a fully squarefree composite passes a squarefree sieve. This result proves a positive-density growing arithmetic screen, not existence of prime terms, nor minimality of 78557.
