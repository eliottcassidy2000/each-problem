# Sharp universal no-reread quartic receipt tariff
2026-12-29 • follow-up to https://github.com/eliottcassidy2000/each-problem/commit/1dc65eb10aac58a945d0a7998ffbcaf84647839a

Let F(x)=((4x+1)^4−1)/16. The task is to identify x modulo a known arbitrary m≥2 using a fixed bank of shifted modular receipts F(x+s) mod m at distinct integer s, with e unknown erroneous receipts and f located erased receipts. A receipt is one whole modular symbol (not an individual bit). Put d=2e+f+1. For universal fixed banks the optimal number is
L(d)=floor(d/2)+4ceil(d/2).
Equivalently: 5d/2 if d is even, (5d+3)/2 if odd. The consecutive distinct shifts s=0,…,L−1 attain the bound. In particular clean 4, one erasure 5, one wrong receipt 9. A two-error bank costs 14. This does not price adaptive reads or bit-level errors.

To justify the distance criterion, if two codewords differ in at most 2e+f places, erase up to f differing positions and divide the remaining differing positions between permitted errors on the two words. Conversely, distance≥d prevents such ambiguity by the triangle inequality after erasures.

Necessity: modulo 5, the quartic F(x+s) is zero except when x+s≡1 mod 5, where it is −1. Thus five possible x give five disjoint one-bucket supports with sizes c_0,…,c_4, the multiplicity of selected shifts in each residue. Their pairwise distance is c_i+c_j. Order c_0≤…≤c_4; requiring c_0+c_1≥d gives total≥c_0+4max(c_0,d−c_0). The integer minimum is at c_0=floor(d/2), c_1=…=c_4=ceil(d/2), giving L(d). For d odd the alternative c_0=ceil(d/2) costs one extra.

Sufficiency: if x≠y mod m, choose a prime-power p^a|m where they differ. Distances after projecting to p^a cannot exceed those modulo m, so suffice to prove the lower bound prime-locally.
- At p=2 all shifted receipts differ by the 2-adic isometry.
- At p≡3 mod4, if a=4x+1,b=4y+1 differ mod p, the collision polynomial 8D(t+M)((t+M)^2+D²) (M,D the half-sum and half-difference) has just one root mod p. If a≡b mod p, divide by their exact common power of p; the quotient is a unit outside the same single residue class t≡−a. Thus at most ceil(L/p) receipts collide. L−ceil(L/3)≥d.
- At p=5 and different inputs mod 5, the two corresponding support buckets have total at least d: for d=2k all five sizes are k; for d=2k+1 the sizes are k,k+1,k+1,k+1,k+1. If the inputs agree mod5 but differ at a higher power, again at most one bucket can collide, and L−ceil(L/5)≥d.
- At p≡1 mod4,p>5, p≥13. At most three residue classes can collide mod p for distinct inputs, or one if inputs agree there but not at p^a; hence the distance is at least L−3ceil(L/13). For d=1,2 the bound is checked directly (L=4,5). For d≥3, use ceil(L/13)≤(L+12)/13 and L≥5d/2, giving ≥(25d−36)/13≥d.
Every case separates the required number of receipts. Each physical shift is read once. Repeated residues at small primes are unavoidable, but the shifts themselves are distinct integer addresses, not rereads of the same integer argument.

Exact computational replay: 249,480 pairwise-distance tests for d=1…9 and m=2…55, evaluating F via integer BigInt arithmetic and consecutive shifts. Proof is uniform, replay finite.

Connections: prior C24 Fano triangle-bank one-error budget (different carrier), dyadic/parity octal rails and 6Q±H insertion in corpus chunk68, and the five-element prime rail obstruction. The number 5 here is not a degree-3 Moore theorem; it is the actual finite-field bottleneck. No Collatz convergence follows.
