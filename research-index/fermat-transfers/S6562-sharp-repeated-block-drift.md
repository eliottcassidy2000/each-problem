# S6562 — Sharp positive drift of a nonconstant repeated binary block

Source: [Fermat periodic-tail obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_fermat_tails_309_20261202/README.md). **Proved for every width k≥2.** For a mixed binary block of width k, put m=#ones, z=k−m and let δ be the source's rational repeat drift. The exact minimum for fixed (m,z) is
    δ_min(m,z)=(2^m+2^z−2)/(2^k−1),
attained exactly by cyclic rotations of a single run of m ones and a single run of z zeros. In particular for fixed k the minimum is (2^floor(k/2)+2^ceil(k/2)−2)/(2^k−1), attained by the balanced two-run words and their rotations. It decays exponentially in k even though no mixed fixed block has zero drift.

Proof: from the source's decomposition δ equals number of cyclic zero runs minus sum of the fractions f_i at zero sites. For a zero run of length z_i its first fraction is X_i/2 where X_i is the preceding repeating binary fraction, with its nearest earlier bit first. Each further zero halves it. Therefore the run sum is X_i(1−2^(−z_i)). Among periodic k-bit fractions having m ones the largest is precisely A=(1−2^(−m))/(1−2^(−k)), realized when the nearest m bits are ones. This bound is independent of where the period begins. If there are r zero runs, 
    δ ≥ r(1−A)+A Σ_i 2^(−z_i)
       ≥ (1−A)+A 2^(−z).
The last inequality is strict if r>1 because 1−A>0 and z_i≤z. With one run the preceding bits are exactly m ones followed by all z zeros, so equality holds throughout. Substitution and simplification yield the formula. For fixed k, convexity of 2^m+2^(k−m) minimizes at the two nearest integers to k/2.

Replay: enumerated all mixed words through width 16, computing δ exactly after clearing denominator 2^k−1 via F(2v)=F(v)+v+(v mod2), F(2v+1)=F(v). Minimizers are the k rotations at even k and 2k at odd k; examples k=4 gives 2/5, k=8 gives 2/17, k=16 gives 2/257. This prices the loss in each periodic architecture; growing periods are not excluded, so no new Fermat-prime or Chan–Pak coverage claim.
