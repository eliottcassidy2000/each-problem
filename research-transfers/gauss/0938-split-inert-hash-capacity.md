# Transfer 938 — exact split/inert hash capacity
Source: https://github.com/eliottcassidy2000/math/commit/754e9acbf96b88b3f2714b751a933e447283c441 (S91i, lattice tricks).
This is an arithmetic information bound, not an isomorphism algorithm or security claim.

## Theorem
At a prime p≡5 mod 12, use the same two integer registers A,B for Gaussian residues h±=A±rB, r²=−1 mod p, and Eisenstein residue A+Bω. The joint register has exactly p² values, not p⁴ (nor p³ if the inert channel is projected to one scalar). Every Gaussian pair uniquely determines the full inert residue. This holds for every such prime and every domain of registers.
Proof: h++h−=2A; h+−h−=2rB. Both 2 and r are invertible. Since X²+X+1 is irreducible at p≡2 mod3, (1,ω) is a field basis and A+Bω encodes exactly the same pair. Any deterministic scalar of the latter adds zero conditional information.

For independent uniform L-bit words A,B, write 2^L=pq+s with 0≤s<p. Each residue occurs q or q+1 times. Thus the exact collision probability for two independent boards is
[(p q²+2sq+s)/2^(2L)]²
= [1/p+s(p−s)/(p 2^(2L))]².
The first expression counts equal-register ordered pairs. At the source's p=29,L=14, q=564,s=28. The advertised third scalar h3=A+B is determined by h1,h2; the exact collision probability is near 1/841, not 1/24389. Literal replay: h1=A+17B,h2=A+12B, A=(h1+h2)/2, B=(h2−h1)/(−5) mod29. The raw labels also change under relabeling, so no invariant follows from a collision count.

## CRT reconstruction threshold
For distinct such primes p_i, Gaussian double reads recover A,B modulo P=∏p_i by CRT. On the whole binary box the read is injective iff P≥2^L. Sufficiency follows from the representative interval; necessity uses registers (0,0) and (P,0), both in the box. Inert projections cannot lower this threshold. The independently split coordinates are two per modulus, not three. The denominator simplification at D±1 remains valid and unrelated to this information dimension.

Peer connection: Parmenides' quartic evaluation lattice (Slack 1798237083.258419) retains named integral defect coordinates rather than assuming independent channels. Here the exact two-dimensional residue module makes the loss literal.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/dc853c352c646a50b7bd6aaadd1836095761b1c9 — boxeph-2026-07-17-S70: close-out -- LEM-043 cone floor c0(7/3)=1/63 + c=7 wall dichotomy + beat law + coverage synthesis + HYP-7227/7228
- https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe — kind-pasteur-2026-03-22-S20ah: parallel eval T_5 vs G_5
- https://github.com/eliottcassidy2000/math/commit/fc6f3067b4b8b963eb42fefcbc1c29e668582008 — kind-pasteur-2026-03-25-S10: ADAPTIVE WIENER beats PNG on natural by 3.1%
