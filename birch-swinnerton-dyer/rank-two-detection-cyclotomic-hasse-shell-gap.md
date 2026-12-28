# Rank-two elliptic detection: cyclotomic Hasse shell gap

Follow-up to the named 2-adic socle detector. Let E have good reduction at an odd prime p and let Q=2^e, e>=2. If two binary directions are detected at precision e, E(F_p) has both cyclic 2-primary factors of order at least Q, hence full E[Q] is rational. Thus Q² divides #E(F_p) and Q divides p-1 by the nondegenerate Weil pairing. These necessary conditions sharpen the curve-independent size tariff using only standard Hasse and Weil-pairing facts.

If #E(F_p)=Q², Hasse gives (Q-1)²<=p<=(Q+1)². The congruence p=1 modQ leaves only five possibilities p=Q²+jQ+1, j=-2,-1,0,1,2. The endpoints are composite squares. The three middle candidates are exactly
Phi_6(Q)=Q²-Q+1, Phi_4(Q)=Q²+1, Phi_3(Q)=Q²+Q+1.
This is a literal cyclotomic three-candidate screen, not a generic approximation by Hasse alone.

For e>=2 the following necessary conditions for their primality hold:
* Phi_6(2^e): e must be even and have no prime divisor other than 2,3. Odd e gives divisibility by 3 (the value exceeds 3).
* Phi_4(2^e): e must be a power of 2.
* Phi_3(2^e): e must be a power of 3.

Proof of the factor exclusions: if a prime l divides e and is coprime to m, then Phi_m(X) divides Phi_m(X^l) in Z[X] because raising each primitive m-th root to l preserves primitivity. At X=2^(e/l), the divisor is >1 and strictly smaller than Phi_m(X^l) for m=3,4,6 (the quadratic polynomials are increasing for X>=2). Thus the value is composite. This recovers all listed restrictions, with the additional elementary mod-3 check for m=6.

Consequently, whenever e is not 2^a 3^b, full rank-two local detection requires #E(F_p)>=2Q², and hence
p >= (sqrt(2) Q - 1)².
This is a factor-two asymptotic jump in cost for each rank-two prime, relative to the original Hasse lower bound (Q-1)². For odd power-of-three depths e>=3 there is at most one allowed prime in the first Hasse shell; for even e=2^a3^b with b>0 there is also at most one. Even when e is a power of two, at most two candidates remain. For any bank with two rank-two primes at an exceptional depth admitting at most one candidate, at least one prime must be in the second or later shell, forcing the product to be >=(Q-1)²(sqrt(2)Q-1)². At nonexceptional depths both require the larger bound. Banks of one-dimensional local detections are unaffected and can still meet the earlier general lower bound on the product asymptotic to Q^4; this new tariff does not claim all banks incur a factor four.

This sharpens Hadamard/Euler's [67-state socle compression and size tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798498574569199). It is a restriction on local torsion architecture; no converse about existence of a detecting prime, nor global analytic rank, nor finiteness of Fermat primes, is asserted.