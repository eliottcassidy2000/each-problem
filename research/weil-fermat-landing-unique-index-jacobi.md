# Unique landing index by the Jacobi character

Source: [kind-pasteur S5 landing point theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_landing_points_pepin_20261026.md).

For m>=2 put L_m=(3^(2^(m-1))+1)/2. For every odd divisor N>1 of L_m:
1. every prime factor q of N satisfies ord_q(3)=2^m, hence q=1 mod 2^m;
2. the Jacobi symbol satisfies (3/N)=(-1)^((N-1)/2^m).
Consequently if (3/N)=-1 then v2(N-1)=m.

Proof: 3^(2^(m-1))=-1 modulo each q, forcing order exactly 2^m. Euler's criterion now gives (3/q)=-1 if v2(q-1)=m and +1 otherwise. For N=prod q^e, expand N modulo 2^(m+1): its quotient (N-1)/2^m is congruent modulo 2 to the sum of e over precisely the q with v2(q-1)=m. Jacobi multiplicativity gives the identity. The same order property holds modulo each prime power dividing N.

Apply this to F_n=2^(2^n)+1, n>=1. Its Jacobi symbol (3/F_n)=-1 because F_n=5 mod 12. Hence if F_n|L_m then m=v2(F_n-1)=2^n, and at that m the inherited Pepin test says F_n is prime. Conversely prime F_n divides L_(2^n). Thus even an unrestricted search over ALL base-3 landing rungs cannot give an alternative divisibility witness for a composite Fermat number: only the one particular rung can ever work.

Partial gcds remain different. The integers gcd(F_n,L_m) are pairwise coprime in m, since a common prime would have two distinct orders of 3. Each assigns a named prime-power factor to its dyadic order of 3; factors whose 3-order has odd part >1 are invisible to this entire bank. This is a precise factor-observer limitation, not a proof that no further Fermat primes occur.

A more general base a odd and gcd(a,N)=1 has the same Jacobi identity for every odd divisor N of (a^(2^(m-1))+1)/2, by the identical Euler-criterion proof.
