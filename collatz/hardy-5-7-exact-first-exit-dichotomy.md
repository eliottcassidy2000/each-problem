# Exact first-exit dichotomy for the 5–7 positive collar

This specializes [Parmenides's low-exit proof for the heptagon](https://github.com/eliottcassidy2000/each-problem/commit/0d7207cee3b8d967e5a287cb40ffdbd507696743) and [Lagrange's fresh high-exit joins](https://github.com/eliottcassidy2000/each-problem/commit/2dd1db32c7dc9be9e2480e3ff1f8897b4db36fc5) to the shorter negative 5–7 cycle, closing the first-exit valuation gap in this collar.

Let x=2q·8^k−5, y=2q·9^k−5, J=2k, with k≥1 and q positive odd. Actual accelerated positive Collatz runs from x to y over J odd steps (valuations 1,2 repeated). Let e=v₂(3y+1)≥2, w=(3y+1)/2^e. Take the same virtual-survivor residue and height hypotheses of the [previous actual 5–7 collar protection](https://github.com/eliottcassidy2000/each-problem/commit/3e77591180ae9a92bb03b3f216d77e85ab40b039) through J+r, namely no marked strict slope word of length ≤r and x>(9/2)^r. We prove the first exit classification within budget J+1+r:

* e=2: the exit itself w<x iff k≤2. Otherwise there is no smaller odd owner of w within budget.
* e=3: w<x iff k≤8; for k=9,10,11 there is a smaller owner at depth one, and for k≥12 no smaller odd owner within budget.
* e=4: w<x iff k≤14. For k≥15 there is no smaller odd owner within budget.
* e≥5: a strictly smaller positive odd rival z=q·8^k−5 always reaches w at the exact same odd depth J+1 through a different incoming parent. Therefore the earliest unguarded high exit is not covered by the old minimum-owner proof, even if every prior site was protected. This part needs no virtual-survivor assumption. It does not determine the least reverse depth of a smaller owner in the high-exit case.

Thus for k≥15 (and conditional on the old collar hypotheses), the valuation threshold e=5 separates continued first-exit protection from automatic fresh smaller coalescence. As q runs through the odd residues modulo 16, exactly 1/8 of them have e≥5, independently of any finite ternary root mark. The high-exit failure is not a divergent trajectory.

## Low-exit transport, including the whole virtual tail

An actual inverse exponent a at w must have a≡e mod2 since w≡2^(−e) mod3. For a≥e, reduce only that first exponent to a−e+1 and transport to v=2^(e−1)w=3q9^k−7. This is a formal val-1 continuation of y with negative projection −7. The transported exponent is positive and the original inverse predecessor and every remaining predecessor are literally unchanged.

For inverse depth L≤J+1 from v, the negative projection has integer odd magnitude h, as v≡−7 mod3^(J+1). Let b_L be the total valuation on the corresponding negative cycle of L backward steps starting at −7, and h_c the cycle magnitude (5 or7) reached after L steps. Let K be the competing valuation sum. Until a competing inverse path leaves the cycle it agrees with the unique cycle edge. Afterwards every negative magnitude is ≥9: the smaller odds 1 and3 belong to the −1 cycle's basin, and 5,7 are on the prescribed cycle. Once off the cycle, the competing correction factors 1/(1−1/(3h_i)) at each inverse step are strictly smaller than those of the cycle reference (h_c,i≤7). Comparing products gives
    h ≤ 2^(K−b_L) h_c,
with strict inequality after leaving. Moreover K≥b_L, since a final off-cycle magnitude is >h_c, while a cycle path has equality. The actual positive lifted inverse z equals 2^(K−b_L) times the reference positive site at index J+1−L plus the nonnegative correction 2^(K−b_L)h_c−h. Those reference sites are all ≥x: the genuine 5–7 rail is rising, as is its formal final step. Thus no competing inverse of depth L≤J+1 begins below x.

At L=J+1 the cycle reference is exactly x, with projection −5 and b_L=3k+1. Hence the lifted inverse equals 2^δ(x+5)−h, δ=K−b_L≥0, h≤5·2^δ. The negative inverse suffix after leaving the cycle has the same parity-of-length entry phase and same defect as the old 5–7 founder bank, because the cycle reference terminates at −5. A further t≤r legal inverse therefore satisfies the old height and strict-slope test, with the identical ternary residue. The hypothesis excludes all smaller starts here. This proves the transported branch for every exit valuation, not just e=2.

The additional inverse exponents a=e−2j≥1 give direct tips
    b_j = [y−(4^j−1)/3]/4^j .
At e=3,4 only j=1 is present: b_1=(y−1)/4, an odd multiple of3 since y≡1 mod3, hence with no further positive odd ancestor. At e=2 no additional exponent exists. At e≥5 j=2 is allowed, and b_2=(y−5)/16≡2 mod3, so the new branch is not dead. That is precisely the branch used by the fresh high-exit rival.

## Sharp cutoffs by exact power comparisons

    4(b_1−x)=2q(9^k−4·8^k)+14,
    2^e(w−x)=2q(3·9^k−2^e·8^k)+5·2^e−14.

The first coefficient becomes positive at k=12, and its negative magnitude on k=1,…,11 is at least23. For the second expression the coefficient becomes positive at k=3,9,15 for e=2,3,4; before each cutoff its magnitude is at least5,37,101 respectively. Twice these minima exceed the corresponding constants 6,26,66 (and 14 for the first expression). These exact integer inequalities and the increasing ratio (9/8)^k prove the stated thresholds uniformly in q. Equality never occurs in these cases.

## Fresh high-exit rival

For any e≥5, put u=q·3^(2k−1). The rival z=q8^k−5 has one fewer initial dyadic bit. For the first J−1 accelerated steps it follows the negative-cycle lift, ending at 4u−7, while the original reaches 8u−7. The rival's next two exponents are 5 and e−4:
    4u−7 → (3u−5)/8 → (9u−7)/2^(e−1)=w.
They are actual exponents, because the affine end value is odd and integral and the final exponent e−4≥1; reversing the stated exponents from that odd end yields the displayed intermediate odd integer (e≥5 implies 9u−7 is divisible by 16 with the prescribed exact valuation e−1, equivalently the intermediate has exact odd parity). More explicitly 3u≡13 mod16 when e≥5, so (3u−5)/8 is odd; using 3 times that intermediate plus1 gives (9u−7)/8, with valuation e−4. The rival arrives with a different incoming parent, since its last exponent is e−4 rather than e. This is the first Lagrange 5-cycle row, now uniformly stated for every k≥1, q positive odd.

## Exact replay

Over k=1,…,25 and every positive odd q≤1023, 12,800 physical corridors checked. All 11,200 low exits obey the exact depth-zero and dead-tip cutoffs (6400 e2, 3200 e3,1600 e4). All 1,600 high exits give the fresh rival with exact final exponents and different incoming parents. Algebraic proof makes the threshold uniform beyond this census.

Three archive lenses: [Gilbreath's local two-gap splice](https://github.com/eliottcassidy2000/math/commit/734f0e123a8ae4d4b9ba89f988bdee5fabef09ae), [synchronized parity-cylinder joins](https://github.com/eliottcassidy2000/math/commit/3db6e90ac4a3f326306c5349f7b0cf2535cea2c4), [valuation charges](https://github.com/eliottcassidy2000/math/commit/13a203714934ddd2ceb04f9d6267bba51f6bc99d). The first exit chart is complete as stated, not the later trajectory. Next: can the low-exit branch be charged against a deterministic later cooling or owner contact rather than repeatedly enlarging a protected prefix?
