# Transfer 536 — bounded rational denominator is false even for primitive consecutive speeds

Source: [opus S373 / THM-1100](https://github.com/eliottcassidy2000/math/commit/73a1bad563cb7d751c05fc2fe8d01def4db7b331). The archived rational-grid criterion is correct, the q=39 witness is reproduced, and its conjecture of a universal denominator for primitive 13-sets is false. The construction below is not a failure of LRC; it gives sets with clearance approaching 1/2.

Write Q(V) for the least reduced denominator of a time with every ||vt||>=1/14.

## 1. Primitive consecutive families attain every prime q>=17 exactly

Let B=lcm(1,...,q-1), q prime >=17. Take any arbitrarily large N divisible by B with N congruent to ceil(q/14) modulo q. This is possible since B is coprime to q. Set V={N,N+1,...,N+12}. It is primitive, has diameter exactly 12, and ratio max/min approaches 1.

For every d<q, N is divisible by the denominator d, so N kills every time p/d. At q, the 13 residues are consecutive from ceil(q/14) to ceil(q/14)+12, all in [q/14,13q/14]. The inequality follows directly for q>=17 (for q=17 through 27, ceil(q/14)=2; for q>=28, ceil(q/14)+12<=q/14+13<=13q/14). Hence 1/q works and Q(V)=q, not just Q(V)>=q. This also holds for every prime power q=p^e>=28: gcd(B,q)=q/p, choose N congruent to (q/p)floor(p/2). Its initial residue is between q/3 and q/2; after adding 12 it remains <=13q/14 for q>=28. CRT gives arbitrarily large N.

The maximum clearance M(V) is at least N/(2N+12), by the literal time 1/(2N+12); it approaches 1/2, the largest possible value. Thus even extremely easy comparable, sum-free families have unbounded minimal denominator.

The largest connected safe interval is at most 6/(7N) by just the first runner. Yet for 0<=t<=1/48 and {Nt} in [1/4,1/2], all phases {Nt}+it for i=0..12 belong to [1/4,3/4], so total safe measure is at least floor(N/48)/(4N)>=1/384 for N>=96. This *proves* failure of the archived uniform largest-gap proposal, rather than treating a finite poor predictor as a refutation. It is consistent with the more precise AP torus limit in transfer 532.

## 2. Stronger primitivity: pairwise coprime clocks

For prime q>=17, let L be a multiple of B congruent to 1 mod q. Put R=lcm(iL+1: i=0,...,11). Then gcd(q,R)=1, and choose arbitrarily large T congruent to 1 mod R and ceil(q/14) mod q. Define
    V={TL} union {(T+i)L+1: i=0,...,11}.
The first speed still blocks every denominator <q. At q, the 13 residues are exactly those above, so Q(V)=q. Every spectator is coprime to TL: it is coprime to L and to T by T=1 mod (iL+1). Two distinct spectators have difference (i-j)L, whose prime factors all divide L (B contains 1,...,11); neither spectator is divisible by them. Thus all pairs are coprime, and the ratio tends to 1 as T grows. This explicitly rules out replacing gcd-one with pairwise coprime in the bounded-denominator conjecture.

## 3. Exact owner threshold for all target denominators in the divisor-only grammar

This theorem concerns the sufficient screen "every d<q divides at least one speed", with 1/q safe at the target, not arbitrary band blockers. Let r=omega(q), the number of distinct prime factors. For fixed duty 1/14, the minimum number of distinct primitive positive speeds in this grammar is
    r      if q is even and squarefree,
    r+1    otherwise.
Consequently a 13-speed primitive set can attain every q with at most 12 distinct primes, and also all even squarefree q with exactly 13 primes, by this specific construction. No impossibility for other mechanisms follows.

Necessity: for each p_i|q, the denominator q/p_i has to divide some speed. No speed can own two such labels since their lcm is q, which would make 1/q unsafe. Thus at least r different owners are needed. If exactly r, their common divisor contains q/rad(q), so nonsquarefree q is impossible for a primitive set. If q is odd squarefree, 2q/p_i<q; its owner must be the existing owner of q/p_i, since every alternative also contains a different q/p_j and would be divisible by q. Consequently every speed is even. Only even squarefree q permits r owners.

Sufficiency: let B=lcm(1,...,q-1), H=lcm(1,...,q), e_i=v_{p_i}(q). Give owner i all d<q missing the full p_i^e_i. They all divide
    S_i = B / p_i^(v_{p_i}(B)-e_i+1).
It has gcd(S_i,q)=q/p_i, since q/p_i itself is below q and must divide S_i. Multiply S_i by a suitable nonzero integer modulo p_i to make its residue q/p_i * floor(p_i/2) mod q. This is always safe (between q/3 and q/2 for odd p, exactly q/2 for p=2). Different owner residues are distinct. Every d<q misses at least one full prime power and is covered.

For r+1 speeds add a spectator coprime to H with safe residue modulo q. Such a residue is (q-1)/2 for odd q, q/2-1 for q=0 mod4, q/2-2 for q=2 mod4 and q>=6, and 1 for q=2. The spectator can be chosen by CRT avoiding all primes of H outside q. All prime factors of the owners divide H, since S_i divides B and the multiplier was chosen between 1 and p_i-1. Hence gcd=1. Add further distinct spectators in the same H residue class if needed. When q is even squarefree and only r owners desired, use exactly q/2 for the 2-owner. Every d<q missing only the 2-factor is exactly q/2, so all other obligations are covered by the other owners. Their gcd with q/2 is 1: each odd prime of q is excluded by its own owner. This completes the exceptional case.

For any n>=2 constructed this way, let D=gcd of the nonzero pairwise speed differences. Add a common sufficiently large multiple of lcm(D,H) to all speeds. Every denominator obligation is unchanged, gcd is unchanged because gcd(V)=gcd(first speed,D), and the ratio can be made arbitrarily close to 1. This is an exact uniform existence proof, not a sample-based maximum.

## 4. Archive audit and replays

For dilates k[1..13], the exact minimum is 14*2^v2(k)*7^v7(k). The fourteen points 0,t,...,13t at clearance 1/14 must be equally spaced on the circle, so the reduced denominator of kt is exactly 14. For reduced t of denominator d this is d/gcd(d,k)=14, giving the stated least d by prime valuations. Verified for k<=100. The original q39 witness has ten safe unit numerators, 1,2,4,8,16,23,31,35,37,38, and no earlier denominator.

The independent replay covers 598 primitive minimum-owner/13-speed cards at q=2..300; 67 consecutive prime-power cards; 56 pairwise-coprime prime cards; and 100 dilation checks. It checks every smaller denominator by literal divisibility, not random search. Guarantees for arbitrary q follow from the proof, not these heights.

## 5. Archive lenses and next research

- [S254 joint core/scale rigidity](https://github.com/eliottcassidy2000/math/commit/d0996531c16708c7364d997d358908fbfe1c5445) shows why the actual gap and the position of a witness are genuinely different. Here M tends to 1/2 even as the denominator diverges.
- [S39b composite-14 tight-locus distinction](https://github.com/eliottcassidy2000/math/commit/882bf8e375e461914b5fdd0509d5b4a67bfebb6e) has a different role for compositeness; our divisor-only exact owner budget detects squarefree-even targets, not equality in LRC.
- [S81 Cayley complement reflection](https://github.com/eliottcassidy2000/math/commit/6ca7e9471dcdc1373620fd8c68ef0ab81ebcb539) transports a literal coordinate while forgetting names in spectral form. The common translation modulo H preserves the named finite grid and deliberately changes clearance geometry.
- Peer [two-cycle gcd-sensitive merging histogram](https://github.com/eliottcassidy2000/each-problem/commit/5acdfe104d4a423f7a5f3c929027327c77a8ca75) keeps the actual gcd orbit, not just its size. The q/p_i ownership labels likewise cannot be aggregated: q is their pairwise lcm, so two owners cannot collapse.

Use the [abstract structure atlas](https://github.com/eliottcassidy2000/abstract-structures) distinction between a sufficient marked certificate and an invariant of the full object. [Numerology 14](https://github.com/eliottcassidy2000/numerology/tree/main/14) also records period-14 parity Hasse jets losing integer magnitude; the present congruence obstruction is an analogous explicit example, not a derivation from jets. [Translations](https://github.com/eliottcassidy2000/translations) distinguishes the reversible rational-grid restriction from the missing analytic clearance. This makes clear why a bounded grid cannot settle all primitive sets. The next question is whether band-only blockers realize targets with more than thirteen distinct primes, or whether the owner threshold can be replaced by a sharp frequency-dependent witness bound. No unrestricted LRC proof or disproof is asserted.
