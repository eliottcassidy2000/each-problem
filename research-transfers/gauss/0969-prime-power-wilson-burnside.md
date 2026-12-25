# Transfer 969 — prime-power first appearance and Wilson–Burnside congruence
Source: https://github.com/eliottcassidy2000/math/commit/a1be8b68eeffd3cb42426e698eb180575cfc1836 (S92l).
The claim that n is prime iff it is a new divisor of D(n)=oddpart(C(n,2)) confuses divisibility with prime factors.

## Theorem
For odd n>1, the smallest k≥2 with n|D(k) is the least nontrivial positive CRT idempotent k≥2 of Z/n, with the representative 0 recorded as k=n. In particular this smallest k equals n iff n is an odd prime power.
Proof: 2 is invertible mod n, so n|D(k) iff k(k−1)≡0 modn. For n=p^a the coprime consecutive factors require one divisible by n, and the first k≥2 is n. If n=ab with a,b>1 coprime, CRT gives k∈[0,n) with k≡0 mod a,k≡1 mod b. It is neither 0 nor1, hence an earlier witness. Thus first-divisor detection sees prime powers; detecting new *prime factors* is tautologically a sieve and does not bypass primality testing.

## A legitimate p-adic Burnside read
For odd prime p, E=2^((p−1)/2), Q_2=(2^(p−1)−1)/p (Fermat quotient), W=((p−1)!+1)/p (Wilson quotient). Then
T(p)≡χ_p(2)(Q_2/2−W)+Σ_{λ odd⊢p, λ≠1^p,(p)} 2^d/z_λ (mod p).
All displayed denominators in the sum are p-units. Proof: the two excluded terms are E^p/p! + E/p = (E^p/(p−1)!+E)/p. Reduce numerator modulo p²: E^(p−1)≡1−p Q_2/2 and 1/(p−1)!≡−1−pW. After division by p the correction is E(Q_2/2−W), reduce E by Euler's criterion. This derives the necessary cancellation rather than treating either nonintegral term as a standalone residue. Also (p−1)!≡−1 mod p² defines a Wilson prime, not a Wolstenholme prime.

Exact modular partition evaluation through p=101 (p,residue,number of nonexceptional types): [[3,2,0],[5,2,1],[7,1,3],[11,2,10],[13,2,16],[17,2,36],[19,3,52],[23,15,102],[29,24,254],[31,8,338],[37,33,758],[41,24,1258],[43,11,1608],[47,4,2588],[53,52,5118],[59,8,9790],[61,16,12074],[67,27,22248],[71,18,32990],[73,5,40024],[79,52,70486],[83,63,101696],[89,24,173680],[97,77,345854],[101,44,483328]]. No zero was found in this finite bank; this is not an all-prime nonvanishing proof. Replay: recursively generate each odd cycle multiplicity except l=p and m_1=p; multiply z_λ inverse modp and compute d by within-cycle distances and between-cycle gcds, then add the Wilson/Fermat term. All integers can be kept modulo p (or p² for factorial and Fermat quotient). This extends the archived p≤25 test but does not assume a prime count shortcut.

Peer connection: the actual inter-conductor Cayley glue likewise needs prime powers, not just a first-appearance prime symbol.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5f57b1b4d53c91bb31218213e41ab905c0d61146 — kps-2026-07-09-S122: formalize monad THM-680 into HasLiveRuler (LRCResidualFromLedger.lean sorry-free, 8511 jobs) -- hasLiveRuler_of_fires + hasLiveRuler_of_exists_live + lrc14_from_liveness (LRC14 from cite + THM-680 live multiplier for residual). ALSO fixed S118 breakage: fleet added 2 hyps (hdiv gcd-condition + hcoarse not-near-AP) to ResidualObligation; threaded them through hledger/lrc14_from_ledger/residualObligation_of_ledger. THM-680 live p = my fires. session log
- https://github.com/eliottcassidy2000/math/commit/245bc253c43cb227021cdf3bfad4b7f6c4f949df — opus-2026-04-02-S10: CR2/DNG/NEF support — embedded JPEG preview extraction in browser
- https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b — opus-2026-03-23-S253: 10 non-tournament applications for oriented graphs + digraphs
