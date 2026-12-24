# Rotation 326 — rigorous density-zero BONF5 residual, including every fixed sieve residue pattern

Source [Opus S362 THM-1045](https://github.com/eliottcassidy2000/math/commit/4c7437112c525746002a61a3abba1722abdbb555) samples 18 blockers, 8 with B5>0, and conjectures a large-speed signature. [S363 correction](https://github.com/eliottcassidy2000/math/commit/3da711d23e2c45df51bdeee6e5fdce4b162a0e41) notes dilation invariance; our [pass322](https://github.com/eliottcassidy2000/each-problem/commit/1a0e096a4eb3eb188000e868dcba6026e8d8f8bd) also excludes a primitive large-minimum threshold via consecutive packets. A corrected probabilistic statement is nevertheless true, with an explicit asymptotic order.

## Theorem (fixed-dimensional random-height model)

Let 13 speeds be drawn uniformly and independently from [H,13H]∩Z, or fix in advance each of their residue classes modulo a fixed positive Q and draw uniformly in that class in the interval. Distinctness can also be enforced. For B5 at λ=1/14,
    E|B5 − 2052/16807| = O_Q((1+log H)^5/H),
    Pr(B5<=0) = O_Q((1+log H)^5/H).
The constants are uniform over the assigned residues for fixed Q. Thus even among random seven-modulus blockers, in this model the expected residual fraction tends to zero. The actual deterministic exception set is not bounded, and no conclusion about an adversarial comparable list follows.

### Proof: absolute relation lattice, then average it

For a subset of k<=5 named speeds put ρ=1/7. The Fourier coefficients of 1[||t||<ρ/2] are c_0=ρ and c_n=sin(πρ n)/(π n) for n≠0. Their joint overlap is a sum over the relation lattice a_1 n_1+...+a_k n_k=0 of ∏ c_(n_i). The zero term is ρ^k.

We justify the absolute tail using [Klein's relation-lattice principle](https://github.com/eliottcassidy2000/each-problem/commit/68d5d8c35f8a539e43ce0c8db6884571c1faa0b1). On a dyadic shell N<=max|n_i|<2N, assign a maximal coordinate j (or overcount by k choices). That coordinate has coefficient modulus <=1/N; for fixed other coordinates the relation determines it uniquely, since a_j>0. The remaining harmonic sums are at most 3+2 log(2N) each. Hence the absolute shell is at most
    k (3+2log(2N))^(k−1)/N,
uniform in all speeds (no genericity assumption). Summing dyadic shells from T gives O_k((1+log T)^(k−1)/T). A bounded Fejér approximation (uniformly between 0 and1) converges almost everywhere away from the finitely many tooth endpoints for each fixed speed tuple, so integrate the product and then use dominated convergence on the absolutely convergent relation expansion. No unjustified conditional rearrangement is needed.

For a nonzero frequency vector with max|n|<T, condition on all speeds except one with n_j≠0. The relation determines at most one integer a_j. Its conditional probability is O_Q(1/H), including sampling without replacement (at most twelve forbidden previous values, and each residue class has Θ(H/Q) available values). Thus the **expected absolute sum** of those nonzero low-frequency terms is at most O_Q(1/H) times the product of k harmonic sums, i.e. O_Q((1+log T)^k/H). Add the deterministic tail bound and choose T=H. This gives
    E|μ_joint−ρ^k|=O_Q((1+log H)^k/H).
Sum over the finitely many subsets in B5; its independent value is exactly 2052/16807>0. The expectation bound follows. Markov on |B5−2052/16807| gives the stated probability estimate.

For Q=360360, a fixed speed-residue tuple either blocks the seven-moduli sieve or does not. The bound is uniform on all Q^13 patterns, hence also holds conditional on the blocker event when it has positive probability. This avoids inferring the random blocker law from a marginal median. [Pass325](https://github.com/eliottcassidy2000/each-problem/commit/ad60a41cf8f75605a78c2bdd0716ee0ed96ca723) computes the exact large-box residue baseline near 11.2%; conditioned on those blockers the B5 residual still tends to zero. In counting language the number of exceptions among O(H^13) tuples is O(H^12 (1+log H)^5), for each fixed Q. This is a density claim, not finite census closure.

## Contrast with adversarial packets

By pass322 all W_N={N,...,N+12} are primitive and have B5<=−2/5 for every N, so the deterministic exceptions persist no matter how large H. Their short relations (e.g. consecutive second differences) invalidate any inference from a speed floor to uniform decorrelation. The corrected statement is density-zero, not absence. This separates the user's "random aberration" theme into a quantitative typical-case explanation and a genuine structural exceptional family.

For finite controls, exact one-dimensional event sweeps on 12 reproducibly selected distinct 13-tuples at each H=50,100,250 (LCG seed362, modulus 2^32, a=H+(next mod(12H+1))) gave mean absolute B5 deviations about .21062,.10489,.04763; B5 failures 12,1,0. These are illustrative finite samples, not data used to establish the expectation theorem and not a test specific to sieve blockers (only 0,1,1 sample blockers respectively).

Archive lenses:
- [Parallel-form additive relations](https://github.com/eliottcassidy2000/math/commit/abc4ed0524c2d418265250ca8a1b78d0310b83d2) keeps exact relation data.
- [Relation cosets](https://github.com/eliottcassidy2000/math/commit/b10a2468646e8bf0959a22ea915627fd13489696) separates the fixed residue pattern from variable height.
- [Finite quotient rate](https://github.com/eliottcassidy2000/math/commit/f2f287073bf7833f1c3f3302146f96c8696e9608) motivates separating low-frequency finite capacity from a true tail estimate.
- [Peer absolute relation tail](https://github.com/eliottcassidy2000/each-problem/commit/68d5d8c35f8a539e43ce0c8db6884571c1faa0b1) provides the analytic engine. The new transfer averages the *low modes only* while keeping a deterministic uniform tail, even within a specified blocker residue class.

No distribution-free full LRC theorem follows, and the exceptional sets require exact structure not just more sampling.
