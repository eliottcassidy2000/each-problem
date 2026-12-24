# High triple-sum collision can erase every reflected-triangle charge

The [low-collision bound](https://github.com/eliottcassidy2000/each-problem/commit/0f94248f9d78f2b8c60c2800b5da464ebfd2bb0a) finds a separate constraint beyond the forbidden footprint F=2C−C. This note gives the complementary family: that additional constraint can vanish exactly, even for cyclically AP-free C and with prime ambient modulus. Thus a universal cubic charge for odd-cycle transversals cannot handle the missing high-collision case.

## A no-mixed-parity obstruction to having an obstruction

Let m be odd, C⊂[0,L]⊂Z/m, m>3L+1, and suppose 2C−C contains the full integer interval [−L,2L] modulo m. Since 2C−C is always contained in that interval, equality holds. Its complement is V=[2L+1,m−L−1], read as ordinary representatives. Any reflection edge x,z in V has x+z ≡ 2c (mod m) for c∈C. The sum is greater than 2L and below 2m, so it must equal m+2c. This is odd. Thus representative parity gives a proper bipartition of the entire available graph. In the [centered-only lift criterion](https://github.com/eliottcassidy2000/each-problem/commit/f6a0d10fde89cd2c2f4c75426fa3f58cdad73588), no additional vertices need be removed after taking out F. The exact centered-only optimum for this doubled core is 2|C|+m−3L−1, attained by taking the lower actual lift of every available residue.

There is an elementary infinite family with these hypotheses. Let C consist of the k-digit base-three words on digits {0,1}, L=(3^k−1)/2 and c=|C|=2^k. Equality x+z=2y inside C forces a digit-by-digit equality (all digits are at most 2), so all three words coincide. It is also AP-free modulo m whenever m>3L+1. But each local digit of 2x−y is independently in {−1,0,1,2}; by induction these Minkowski sums fill [−L,2L]. Indeed, the four translates at the newest place are consecutive or overlap, since the preceding integer interval has at least the length of one shift. No subgroup or composite modulus is needed.

There are binom(c+2,3) unordered triple multisets and at most 3L+1 possible sum values. If D counts ordered collisions of distinct multisets, then D≥binom(c+2,3)^2/(3L+1)−binom(c+2,3). Therefore D/c³ grows exponentially in k, whereas the reflection-graph odd-cycle-transversal cost is exactly zero. The footprint removed first remains nonzero.

## A fully AP-free extension, not only a centered one

Take any odd m≥8L+5 and choose any AP-free U in the integer interval
     
    [u,v] = [ceil((m+2L)/4), floor((m−1)/2)].

The full set C ∪ (m+C) ∪ U is AP-free. All progressions centered over either copy of C were excluded above, with U⊂V and all singleton lifts lower. If a progression is centered in U with both endpoints doubled, its midpoint must be in [0,L], [m/2,m/2+L], or [m,m+L], none meeting U. If just one endpoint is doubled, that endpoint would have to lie between 2u−v>L and 2v−u<m, which misses both doubled blocks. The remaining progressions lie wholly in U. Thus for this specified core one can always fuse 2^{k+1} doubled points with an actual maximum AP-free set on a window of length v−u+1. This does not compare that fused set with the actual maximum on [0,2m).

The peer [shared-conductor calculation](https://github.com/eliottcassidy2000/each-problem/commit/55a534270aa782b8211107127314f2799442f561) motivates keeping the exact wrap class (there is exactly one here) rather than pooling residue occupancy. Three archive lenses are the [ternary Ferrers guard](https://github.com/eliottcassidy2000/math/commit/e902889af448c3e84dd6b3887a47cc4b0d78702b), [the piece ledger after exact reflected folds](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012), and [the fixed-short interval occupancy distinction](https://github.com/eliottcassidy2000/math/commit/d04e2df7303383763f10870c42d265967b770203). For #142 the remaining gap is to exploit extremality: high collision alone cannot guarantee a positive odd-cycle-transversal charge. Neither signed mean nor the fixed-length equivalent is settled.
