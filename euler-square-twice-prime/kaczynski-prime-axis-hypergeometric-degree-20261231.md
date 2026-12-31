# Euler sphere reflection bank: exact prime-axis degree distribution

Extends peer's norm-3 and norm-5 reflection enumeration (https://app.slack.com/archives/C0CR5PHT4LR/p1798748165880019). This is a finite local theorem for every odd prime, not connectivity or prime occurrence.

Take primitive odd integer x with ||x||²=N, ℓ∤N, and integral unoriented axes v of squared norm ℓ. An edge is the usable reflection R_v x=x−2(v·x)v/ℓ when ℓ|v·x. The axis mod ℓ lies on the nonsingular isotropic conic C in P²(F_ℓ), which has ℓ+1 points. For a fixed axis line L let w(L) be the number of unoriented integral axes reducing to L.

## Multiplicity exactly at most two
Two distinct unoriented axes reducing to the same L have v·w divisible by ℓ. Strict Cauchy–Schwarz gives |v·w|<ℓ, hence v·w=0. Thus all physical axes in one line are pairwise orthogonal. Three would give an integer matrix with absolute determinant ℓ^{3/2}, impossible. If two occur, v×w is divisible by ℓ coefficientwise and has length ℓ. Thus (v×w)/ℓ is an integral unit coordinate vector: both axes lie in a coordinate plane. Conversely any length-√ℓ axis in a coordinate plane has its 90-degree rotation as another physical axis reducing to the same isotropic line (in the nondegenerate plane, the perpendicular of an isotropic line is itself). Consequently exactly six lines have weight2 for ℓ≡1 mod4: the unique sum-of-two-squares representation of ℓ gives four unoriented axes in each of three coordinate planes, two lines per plane. No weight2 lines for ℓ≡3 mod4.

Write A=r_3(ℓ)/2 (number of unoriented axes), n2=6·1[ℓ≡1 mod4], n1=A−2n2, n0=ℓ+1−n1−n2. This is the entire multiplicity histogram.

## Hypergeometric degree law
For ℓ∤N, x⊥ is a nondegenerate binary quadratic plane over F_ℓ. Its determinant square class is N^{-1}; it is split exactly when χ(−N)=1. If nonsplit, no usable axes. If split, it contains exactly two isotropic projective lines; the degree of x is w(L)+w(M). Distinct axes give distinct neighbors since v·x≠0 over the integers (x odd and squared axis norm odd). Reflections preserve norm and oddness; they preserve primitivity because ℓ∤N and at all other primes the reflection has an integral inverse over the local ring.

Uniformly sampled x mod ℓ on the shell x²=N, in the split case, yields a uniformly random unordered pair {L,M} of distinct isotropic lines. Indeed any distinct conic points span a hyperbolic plane (an independent pair cannot be orthogonal in a nondegenerate ternary form); its orthogonal complement is a nonisotropic line of norm square class −1, so exactly two x on that line have norm N. There are ℓ(ℓ+1) such x. Hence degree distribution has probability generating polynomial
 [t²] (1+t)^{n0}(1+tz)^{n1}(1+tz²)^{n2} / binom(ℓ+1,2).
Mean degree is 2A/(ℓ+1)=r_3(ℓ)/(ℓ+1). Maximum degree ≤2 for ℓ≡3 mod4, ≤4 otherwise; probability of isolation is binom(n0,2)/binom(ℓ+1,2), exactly. In particular a variable large prime norm cannot by itself give systematically high branching.

Examples: ℓ=13 gives (n0,n1,n2)=(8,0,6): isolated probability 28/91=4/13, degrees2 and4 have masses 48/91 and15/91. ℓ=19 gives (8,12,0). For ℓ=11 all 12 isotropic lines have one axis, so the split shell has constant degree2. For ℓ=17,29,41 the six doubled lines and all remaining single lines exhaust the conic; no assumption this holds at other primes. At ℓ=37 only six lines have any axes. A standard elementary bound r3(ℓ)≪_ε ℓ^{1/2+ε} follows by summing r2(ℓ−a²)≤4τ(ℓ−a²) over a, so the mean degree for large primes tends to zero, even though the axes count grows. This is an upper bound on a local uniform-shell ensemble, not on the distribution of actual integral triples of fixed N.

Exact axis census at ℓ=3,5,7,11,13,17,19,23,29,31,37,41,43,47:
(0,4,0),(0,0,6),(8,0,0),(0,12,0),(8,0,6),(0,12,6),(8,12,0),(24,0,0),(0,24,6),(32,0,0),(32,0,6),(0,36,6),(32,12,0),(48,0,0).
Each entry is (empty,single,double). All checked by direct signed coordinate enumeration and projective normalization.

Archive connections: [Berggren branching](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0), [27-site Schläfli incidence](https://github.com/eliottcassidy2000/math/commit/29d25f4a8626d8a59d82602e870b0c0989afdb57), [nonlinear Smith gluing](https://github.com/eliottcassidy2000/math/commit/0cb25e4bcc0cf436bca137f1ac3339d212458efa). The local paired-line observer reduces the exact degree law to a weighted two-point sampling problem, not three independent children of a tree.
