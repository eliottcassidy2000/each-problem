# All powers of the six-clock distinguish 11 and 89 by an eventual sixfold factor

Corpus lines 18551–18900 compare ord modulo 6 and 36. Extend to every power and all primes in the same low-resolution class.

Let p≡5 mod6 be prime. Define s=max(v2(p−1),v2(p+1))≥2 and t=v3(p+1)≥1. For all k≥1,
ord_(6^k)(p)=2^max(1,k−s) · 3^max(0,k−t).
Proof: mod 3, p=−1. LTE gives v3(p^(2u)−1)=t+v3(u); so ord modulo 3^k is 2·3^max(0,k−t). For the dyadic side, if p≡1 mod4 then ord modulo 2^k is 2^max(0,k−s). If p≡−1 mod4, the order is 1 at k=1; for k≥2 LTE gives 2^max(1,k−s), using v2(p²−1)=s+1. Take the lcm; the ternary factor already supplies one 2. This proves the formula.

Consequently Phi_(6^k) over F_p splits into exactly φ(6^k)/ord_(6^k)(p) equal-degree factors, i.e.
N_k(p)=2^[k−max(1,k−s)]·3^[k−1−max(0,k−t)].
The standard Frobenius action on primitive roots gives this count since p∤6. Eventually N_k(p)=2^s·3^(t−1), once k≥max(s+1,t). For p=89, (s,t)=(3,2), giving factor counts 1,6,12,24,24,...; for p=11, (s,t)=(2,1), giving 1,2,4,4,... . Their numbers of factors have ratio 1,3,3,6,6,... . Thus the six-fold gap emerging at modulus 6^4 persists at every higher power; at modulus 36 the split is precisely six quadratics versus two sextics.

Every eventual count 2^s3^(t−1) with s≥2,t≥1 is realized by infinitely many primes p≡5 mod6: prescribe p≡1+2^s mod2^(s+1) and p≡−1+3^t mod3^(t+1), combine coprime moduli by CRT, and apply Dirichlet's theorem (the resulting residue is coprime to the modulus). Hence 4,8,12,16,24,... are not arbitrary arithmetic echoes here but exact eventual splitting multiplicities. This is a complete order and factor-count result for the six-adic cyclotomic ladder, not a claim about Fermat-prime completeness or Collatz convergence.