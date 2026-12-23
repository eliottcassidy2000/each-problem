# Packing-two Gram geometry has a sharp 3-adic necessary fence (S256)

Source [S256 Gram kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/gram/PROOF.md) asks whether increasing the observer beyond K1 can remove the norm obstruction to ordinary Pythagorean area. U=TT2 gives W=[[5,3,0],[3,7,2],[0,2,2]], with determinant32 and positive Gram on f_S=(H,F2,F3). We obtain an arithmetic fence even at this next observer.

For vectors (h,f,g),(k,F,G), put x=hF−kf, y=hG−kg, z=fG−Fg. Cauchy–Binet gives the exact square-area candidate
    D=K(S,S)K(T,T)−K(S,T)^2
     =26x²+10y²+10z²+20xy+12xz+12yz.
As every F3 is divisible by6, y,z vanish mod3. Hence D square implies 3|x. In particular if both H are 3-units and orders have opposite parity, the archived half-grid identity F2=(1+(-1)^n)H mod3 gives x≠0, and no nondegenerate square area exists. More generally whenever v3(x)=j<min(v3(y),v3(z)) the same obstruction persists: D/3^(2j) ≡2(x/3^j)^2 ≡2 mod3.

## Transitive-source tower

For S=TT_a,T=TT_b with 1<=a<b, the profiles are (1,2^a−2,3^a−3·2^a+3) and counterpart b. Here x=2^b−2^a, y=3^b−3^a−3x, z=(2^a−2)y−(3^a−3·2^a+3)x. If a>v3(x), the other two coordinates have strictly larger valuation. Therefore square Gram area requires
    b−a even, and 3^(a−1) divides b−a.
Indeed for odd difference v3(x)=0; otherwise by the elementary v3(4^t−1)=1+v3(t) identity v3(x)=1+v3(b−a). So the next possible distinct a,b lies at least 2·3^(a−1) apart. This is only necessary, not sufficient; no positive realization claimed. In particular among 1<=a<b<=N there are at most sum_a floor((N−a)/(2·3^(a−1))) <= 3N/4 potential square-area pairs: density zero, rather than an unrestricted source of Pythagorean triples. This uses no independence model. The condition is sharp as a *first valuation fence*: at the boundary a=v3(x) the other coordinates need no longer have higher valuation, so the argument cannot exclude them.

Additional integral observation: normalizing F2/2!,F3/3! gives the Gram matrix [[5,6,0],[6,28,24],[0,24,72]]. Transitive probe profiles on orders1,2,3 span the normalized integer lattice (triangular Stirling matrix unit diagonal); this Gram matrix has determinant4608 and gcd of 2-minors8, hence exact Smith (1,8,576). This is the full linear span, not all positive source profiles. Its 3-primary kernel is a real arithmetic obstruction in this fixed observer, in contrast to the all-context weighted factorial criterion.

Checks: 9,560 exact transitive pairs with a<=80,b<=160; 9,445 excluded by the strict valuation comparison, 115 left by the necessary fence. For 70 distinct small-source/transitive profiles (small labelled cores through5 plus transitive orders6..60), no integral nonzero square Gram area in the tested bank; this last finite result is not a general theorem.

Roots: S256 [Berggren spinor lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/spinor/PROOF.md) retains ordered cut beyond leg lengths; [S251 safe inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/cycles/README.md) contrasts packing one and two; [S253 half-grid reciprocity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/tournaments/PROOF.md) translates parity into the mod3 cross-product. Compare Nemenyi S163 Pell exponent exclusion: both are exact prime-local obstructions between geometric legs, not a proof of square-sum or of a Pythagorean construction. Next: characterize exceptional separation b−a with valuations tied at a, retaining the normalized residue, and test higher observer norms.
