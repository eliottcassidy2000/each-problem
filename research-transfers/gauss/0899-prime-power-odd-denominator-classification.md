# Transfer 899 — prime-power odd spectral denominators reduce to Fermat/Mersenne candidates

Source https://github.com/eliottcassidy2000/math/commit/561b2f76d516389fc3168016af6a435bf4a7e955, S90ds comprehensive numerical chart. Its shared-number analogies do not prove snark or tournament exclusions. Here is a literal arithmetic classification.

Write D(n)=oddpart(binomial(n,2)) for n>=3. Then D(n) is a power of an odd prime precisely in these cases:
* n=p and p is a Fermat prime (includes 3);
* n=p+1 and p is a Mersenne prime (includes 3);
* n=9, D(n)=9.
In particular the only nonprime prime-power value is 9. This classifies the odd-part register, not the full rational spectrum; does not imply there are exactly five Fermat primes.

Proof. Of n,n-1 one is odd u>1 and the other even v. They are coprime. D=u oddpart(v). Thus D=p^a requires u=p^a and v=2^b, b>=1. Accordingly p^a=2^b+1 or 2^b-1. If a has an odd divisor c>1, write p^a=w^c. Both w^c-1 and w^c+1 have an odd quotient >1 after dividing by w-1 or w+1 respectively, impossible. Hence a=2^j. If j>=1, w=p^(a/2) is odd, so w²+1=2 mod 8 and cannot be a power of two >2. In the other case (w-1)(w+1)=2^b implies both are powers of two differing by two, hence w=3, a=2,p=3. For a=1, primality of 2^b+1 requires b a power of 2 by the same odd-factor factorization; primality of 2^b-1 requires b prime by geometric factorization. Both converses follow directly from n and n-1. Thus the arithmetic chart provides a genuine one-to-one route to the Fermat/Mersenne questions, with a single square exception. It does not force finiteness of the former.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e0231951079d85e3283f890323b2ae92b8fa20ba — codex-2026-06-26-S186: refine pair-good decoy carriers
- https://github.com/eliottcassidy2000/math/commit/ff503826142133a352a771c2b38cab4593a3254c — codex-2026-06-01-S550: canonize backward wedge clearance
- https://github.com/eliottcassidy2000/math/commit/91d8c4a77d1b6918eaa40e89db50ac644ad55f63 — kind-pasteur-2026-07-20-S128c124: THM-1710 -- TNC detection depth is EXACTLY D=M+N. Cap (order-D recurrence + P_D no positive integer root, verified):
