# Conditional 4/3 limsup lower bound for arbitrary Goldbach-wheel probe schedules

Continuation of Ramanujan's conditional 8/7 bound and Euclid's equal-pair-product swap, Heraclitus's common-singleton lower bound. See the [thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798705910445299) and [Euclid proof](https://github.com/eliottcassidy2000/each-problem/commit/d1972f30772f1158ba221a5130c3ad5796b77a62). The prime existence step below is conditional on Dickson's conjecture for arbitrarily large fixed finite admissible systems of linear forms. The occupancy and admissibility statements are unconditional. This is about recovering local wheel residues, not proving Goldbach.

## Many equal-product pairs give a stronger occupancy bound

Suppose there are t≥2 pairwise disjoint prime pairs {p_i,q_i} with the same product r_{p_i}r_{q_i}, where r_p=(p−1)/(p−2). Any injective fixed probe schedule of L rows must represent ≥p−1 residues for every prime p in the wheel. Thus the singleton row set at p has size at least 2(p−1)−L. Let S_i be the rows singleton at both p_i and q_i. Then |S_i|≥2(p_i+q_i−2)−3L.

For i≠j, |S_i∩S_j|≤1, otherwise exchange the prime flags of pair i and pair j between two common singleton marks and use CRT to give a collision. Bonferroni on the union of all S_i inside the L rows gives
L≥[2 Σ_i(p_i+q_i−2)−binom(t,2)]/(3t+1).
This uses simultaneous collisions between every two pairs, not just one four-prime relation. In particular if the 2t primes are all near the largest P, the ratio lower bound tends to 4t/(3t+1) as P grows.

## Admissible systems with arbitrarily many near-equal pairs

Let M be the product of all primes ≤2t, and d_i=1+Mi for i=0,...,t−1. These are positive, odd, and equal to 1 modulo each prime ≤2t. Choose U as a large positive integer satisfying the following finite CRT conditions:
* U≡0 mod every prime ℓ≤2t;
* for each prime ℓ>2t dividing any d_i or 3d_i−d_j, choose U modulo ℓ outside {0,d_0,...,d_(t−1)}.
There are at most t+1 forbidden residues in the latter case, so CRT permits arbitrarily large U. No 3d_i−d_j=0 since it is ≡2 mod M. Put v_i=U−d_i>0. All v_i odd, gcd(U,v_i)=gcd(U,d_i)=1, and a_i=U/v_i>1 are distinct and arbitrarily close to 1.

Let V=∏v_i. Take K in the progression K=0 mod V², K=−1 mod U²; the congruences are compatible. Define
p_i=(1+U/v_i)K+2,
q_i=(1+v_i/U)K+2+v_i/U.
On this progression these are integer affine linear forms with positive slopes. They are pairwise distinct for large K: the p-slopes exceed 2, q-slopes fall below 2, and each family has distinct slopes in K. The identity
(p_i−2−K)(q_i−2−K)=K(K+1)
implies r_{p_i}r_{q_i}=(K+1)/K identically.

Admissibility of the 2t linear forms in the progression parameter z:

1. If ℓ|U, then ℓ∤V, and K=−1 mod ℓ; divisibility of K+1 by U² gives all p_i,q_i≡1 mod ℓ, including ℓ=2.
2. If ℓ|V, then ℓ∤U and ℓ is odd. Since V²|K, every p_j≡2 mod ℓ (including when ℓ divides v_j), while q_j≡2+v_j/U mod ℓ. Vanishing would give 3U−d_j=0 mod ℓ. But ℓ|v_i for some i, hence U≡d_i and ℓ|3d_i−d_j. Such a prime cannot be ≤2t (it would divide U and not V); our large-prime CRT condition excludes U≡d_i. Thus no form vanishes.
3. If ℓ∤UV, necessarily ℓ>2t. Each nonconstant form excludes one value of z; a zero-slope form has constant residue 2 or 1 (since U/v_i or v_i/U equals −1 mod ℓ). There are at most 2t excluded residues, fewer than ℓ.

Therefore Dickson implies infinitely many positive large K in this progression giving all 2t pairwise distinct primes, with ratios p_i/q_j and all pairwise ratios as close to 1 as desired by choosing U large. Letting K tend to infinity first, then U grow within its progression, gives
limsup_{P→∞ through primes} L_fixed(P)/(P−1) ≥ 4t/(3t+1).
Since t is arbitrary, the conditional bound is **4/3**. The consecutive limsup bound ≥2 already follows from a single near-equal product collision (Ramanujan); no stronger conclusion is claimed for consecutive probes here.

## Exact construction sanity test

For t=2,...,8, I built U by taking the smallest allowed residue per prime in the finite CRT bank, then increased it until U>100 max d_i. Built K via CRT and evaluated the 2t integer forms, comparing the common-ratio identity by cross multiplication. Tested the admissibility of each progression at every prime ≤997: 7×168=1176 exact checks, no failures. The U decimal digit counts were 3,11,26,33,71,113,132, and K counts 18,83,256,388,980,1799,2358. These are checks on admissibility and algebra, NOT prime-producing examples or a verification of Dickson.

Three archived analogues: [SCC overlap degree](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4), [complement support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [named incidence audit](https://github.com/eliottcassidy2000/math/blob/fa05c03cf1e6c0aaa48b15679fa46c150c64d5d4/07-reflections/what-survives-the-audit.md). The simultaneous occupancy obstruction is a different direction from constructing matching allocations for overlapping circuits. The sharp full-wheel asymptotic and unconditional prime existence remain unknown.
