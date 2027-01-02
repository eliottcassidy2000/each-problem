# Field-independent norm tariff for algebraic-clock factorization rigidity

2027-01-02. Extends the finite-rank S-unit pattern theorem (424b85ba805490fb3748211fe2667303f5988b47) without its valuation-one prime ideal assumption. The prior proof required irreducibility after adjoining the clock field, while the norm retains the irreducibility already available over Q. Compare the peer's real-quadratic Capelli improvement; this is an arbitrary-number-field generalization with a marked denominator tariff.

## Theorem

Let k be odd with some odd prime p satisfying v_p(k)=1. Let K be ANY number field, and Gamma⊂K* a fixed finite-rank multiplicative subgroup containing -1,2,k. Let A,B,C,D be positive rational integers represented as bounded-length sums of nonzero integral elements of Gamma. Suppose

    N=1+k2^n=GH, G=A/B>1, H=C/D>1

with G,H integers. Define the actual valuation fractions

    u = min_(p|N) v_p(A)/v_p(N),
    v = min_(p|N) v_p(C)/v_p(N).

If u+v<1, then only finitely many distinct n can occur in this class, with the same explicit cardinality bound as in the prior S-unit theorem for fixed lengths a,b,c,d and rank R: T^T exp(T (6T)^(3T)(RT+1)), T=ac+2bd. No exponent height cutoff is claimed.

Even without u+v<1, any minimal-block ratio pattern that repeats at a second distinct n forces u+v>=1 at both actual factorizations. More precisely, for M=[K:Q], there are nonnegative integers r_A,r_C with

    r_A+r_C>=M,  N^r_A | A^M,  N^r_C | C^M.

This is the exact necessary norm obstruction extracted from the formal identity, not a sufficient condition for a factorization.

## Proof

Partition the actual expanded AC-BD-k2^n BD identity into minimal zero-sum blocks, retaining all named terms. Normalize each block by a chosen member. The [Evertse–Schlickewei–Schmidt theorem 1.1](https://annals.math.princeton.edu/2002/155-3/p04) bounds the number of possible normalized ratio tuples and hence partition-plus-ratio patterns exactly as in the previous theorem.

If two distinct n,n' share one pattern, compare the valuations of each summand at a prime of K over 2. The differences produce integer Laurent degrees, constant across terms in each zero-sum block. As previously proved this gives an identity in O_K[t,t^-1],

    A(t)C(t)=P(t)B(t)D(t), P(t)=1+k2^n t^m, m>0,

where the four Laurent polynomials specialize at t=1 to the first actual integers. This remains true in the present ramified case; the temporary variable is a valuation-difference label, not a chosen clock.

Take the product of the identity over the M embeddings of K into a normal closure. The four norms belong to Z[t,t^-1], because their coefficients are algebraic integers fixed by every rational automorphism. Thus

    Norm A(t) Norm C(t) = P(t)^M Norm B(t) Norm D(t).

P(t) is irreducible over Q[t,t^-1] by *rational* reciprocal Eisenstein at p. We make NO irreducibility assumption over K. Therefore its multiplicities r_A,r_C in the two left-hand norms satisfy r_A+r_C>=M. The norms are integral Laurent polynomials; divisibility by P^r over Q implies integral Laurent quotient by reversing t, shifting to ordinary polynomials, and using monic division by (t^m+k2^n)^r (coprime to t). Specializing at t=1 shows N^r_A|A^M and N^r_C|C^M. Hence r_A/M<=u, r_C/M<=v, giving u+v>=1. One may reverse the construction or invert t to obtain the same norm constraint at the other n'. Therefore each pattern supports at most one n in the strict-tariff class. The finite-rank ratio count gives the asserted bound.

## Useful unconditional corollaries

1. If B=D=1 and N is NOT a perfect power, every proper factorization meets the strict tariff. Indeed write f_p=v_p(G)/v_p(N). Since G,H>1, all f_p lie in [0,1] and u+v=min f_p+min(1-f_p)=1-(max f_p-min f_p). Equality could occur only if all f_p are a common strict fraction r/s, reduced, s>=2. Then s divides every v_p(N), so N is a perfect power, contradiction. Identical reasoning applies when both denominators are coprime to N. Thus **no fixed finite-rank bounded-length clock bank can produce infinitely many factorizations of any non-perfect-power N in these integer or prime-to-N-denominator lanes, over any number field**, even without coprimality of G,H.
2. For all five actual k, every exponent n>=20 gives a non-perfect-power N. To prove this without computation, if N=x^ell with ell an odd prime, x odd, then (x^ell-1)/(x-1) is odd and divides k. It is at least x^2+x+1, hence x-1<k and 2^n=(x-1)((x^ell-1)/(x-1))/k<k. If ell=2, x-1,x+1 are even with gcd 2, so one has v2=1 and odd part dividing k; that factor is <=2k, giving x<=2k+1 and 2^n=(x²-1)/k<=4k+4. With k<=78557 this is <2^19. If any perfect power exists it admits a prime exponent, completing the proof (20 is a conservative uniform cutoff). This uses only odd k and the stated height cap. The five have the needed rational valuation-one primes.
3. If gcd(G,H)=1, no assumptions at all on the prime divisibility of B,D are needed provided

       log B/log H + log D/log G < 1.

   Indeed H^r_A|B^M and G^r_C|D^M follow by canceling the coprime factors. Thus the sum of those two log ratios upper-bounds (r_A+r_C)/M, contradicting >=1. This includes growing denominators B<=H^alpha,D<=G^beta with alpha+beta<1, and fixed denominator clearing of arbitrary algebraic clock fields as soon as the factors are sufficiently large and coprime.
4. If gcd(G,H) is not one and denominators are arbitrary, the displayed min-valuation sum is the right marked sufficient tariff. Replacing it by independent total size without the coprimality hypothesis is not justified.

## Scope and cross-links

The first S-unit proof lifts a marked valuation difference to an artificial variable, using reciprocal Eisenstein in K. Here rational norm descent lets the split factors recombine into a *multiplicity budget* in Q. The same pattern recurrence then requires enough denominator valuation to pay one full rational copy. This is a finite-rank cardinality theorem, not an effective exponent cutoff; it does not assert that arbitrary composites are bounded-length clock expressions or resolve the five prime witnesses. The earlier effective dyadic carry bound and the peer's real-quadratic Capelli and separate unit-only valuation arguments remain complementary.

Three archive lenses: [marked determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The proof uses integral specialization of a rational norm, not a numerical prime search or an inference from a norm alone. No Lean formalization claimed.
