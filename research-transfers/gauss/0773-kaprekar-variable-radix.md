# Transfer 773 — Four-digit fixed points in arbitrary base and the 7-adic Platonic echo

Source: b11187009830c34ead92c56bd5955f241d42c5ab (S116m5), which writes 6174=2·3²·7³ as a product of the three Platonic Φ6 readings. The product identity is exact, but its exponent pattern is not universal under change of radix.

Let B≥2, permit leading zero digits, and let K subtract the increasing digit word from the decreasing word. Write x=a−d and y=b−c for the sorted digits a≥b≥c≥d. Nonzero fixed points correspond exactly to the following pairs:
* B=2: (1,0),(1,1), giving 0111 and 1001.
* B=4: (3,1), giving 3021 (base four).
* B divisible by 5: (3B/5,B/5).
* All other bases: none.

Proof: K=x(B³−1)+y(B²−B). If y>0 its digits in descending place order are D=(x,y−1,B−1−y,B−x). If y=0 they are (x−1,B−1,B−1,B−x). The latter has middle difference zero only when x=1, then outer difference requires B=2. For y>0 the fixed point conditions are D_i−D_l=x, D_j−D_k=y and D_i≥D_j≥D_k≥D_l, for a permutation ijkl. Solving the two linear equations and retaining 1≤y≤x≤B−1 and the three ordering inequalities yields precisely these six feasible rows (zero-based indices; ties deliberately allowed):
0231: x=3,y=1,4≤B≤5;
0312: x=3−B,y=B−1,B=2;
0321: x=y=1,B=2;
2031: x=3B/5,y=B/5,B≥5;
3012: x=y=1,B=2;
3021: x=B−1,y=3−B,B=2.
There are no singular coefficient matrices among the 24 systems. This table is reproducible by iterating permutations; for each solve 2x2 linear equations then intersect the five implied linear inequalities with B≥2. Integrality gives the list. For B=2,y=0 the actual digits are 0111; y=1 gives 1001.

For B=5t the exact fixed integer is
 K_B=t(B−1)(3B²+4B+3).
At B=10 the last factor is 343; it is not a fixed Platonic exponent. For EVERY k≥1 there are infinitely many bases B multiples of 5 for which v7(K_B)=k. Indeed Q(B)=3B²+4B+3 has two simple roots 3,5 mod7 (derivatives 6B+4 nonzero); lift either to a root mod7^k and take any of six children modulo7^(k+1) that is not the root. CRT with B≡0 mod5 yields a positive progression. Neither t nor B−1 is a multiple of7 there. More generally a prime p not 2,3,5 appears in Q at some multiple-of-five base precisely when (−5/p)=1, by (3B+2)²+5=3Q(B); both roots are simple and every positive p-adic valuation is attainable by identical Hensel/CRT. This classifies the variable-radix norm's prime obstruction, not primitive divisors of a fixed Fermat sequence.

Replay: for B=2..120 all 295,120 pairs 1≤x<B,0≤y≤x checked the exact sorted-gap criterion against the classification. 6174's exponent pattern is an arithmetic echo at one radix, not a geometric proof of a prime cutoff.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797 — opus-2026-04-04-S2: session close — complete OCF multilinear theory
- https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57 — boxeph-2026-07-16-S53: close-out -- the refined diagonal-dominance law (sign of the cross is frame-stratified: 39/39 negative off-resonance, 6/6 positive on; dipole/coherence mechanism censused; proof targets named) + OEIS draft + HYP-7110
- https://github.com/eliottcassidy2000/math/commit/3e6397780eea1406409fb94a60a0810ed2c7483b — opus-2026-03-22-S175: two-sheeted cover deep merge — fiber fraction verified on G_n, genus formula, pi connection
