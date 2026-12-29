# Progression testing at fixed accelerated depth can require exponential height distortion

Let T be the positive odd accelerated Collatz map. Fix odd M, a residue a mod M, and a positive exact depth R. A budget B means that every sufficiently large positive odd target y coprime to 3 has a positive odd ancestor x≡a mod M with T^R(x)=y and total halving exponent K≤B. This sharpens the scope of the [bounded-depth progression testing theorem](https://github.com/eliottcassidy2000/each-problem/commit/3f617cd09a2a36ce15a70551e99d680c69c04271) and its [stabilized-depth refinement](https://github.com/eliottcassidy2000/each-problem/commit/ffff0343f91cc3b4150f3bdb42270e372e7de4ae).

Then necessarily

    binom(B,R) ≥ 2·3^(R−1) M.

In particular a uniform height guarantee x≤A y at exact depth R requires

    binom(floor(log₂(A·3^R)), R) ≥ 2·3^(R−1) M.

For fixed R, log₂ A ≥ (2 R! 3^(R−1) M)^(1/R)−R log₂3. In contrast, for A≤M^λ with fixed λ>0 one must have R=Ω_λ(log M) as M grows. Thus a depth cutoff independent of ternary precision cannot by itself give polynomial distortion in the modulus.

## Proof

Each positive exponent word k_1,...,k_R gives the affine equation

    3^R x + C = 2^K y,
    C = Σ_(j=0)^(R−1) 3^(R−1−j) 2^(k_1+...+k_j),  K=Σ k_i.

It permits just one target residue modulo 3^R M: the condition is 2^K y≡3^R a+C and 2 is invertible there. The right side is a 3-unit. Every 3-unit residue has arbitrarily large odd representatives since the modulus is odd. The number of words with K≤B is binom(B,R), by arranging R positive parts and a nonnegative spare count. The number of required residues is 2·3^(R−1)M. This is a necessary count, not independent allocation: distinct words may collide.

The nonnegative correction C/2^K is at most Σ_(j=0)^(R−1) 3^(R−1−j)2^(−(R−j))=(3/2)^R−1. Thus even if the word depends on y, x/y≥(2^K/3^R)(1−((3/2)^R−1)/y). For fixed M,R and all sufficiently large y, the discreteness of 2^K forces K≤floor(log₂(A·3^R)), giving the height inequality. The fixed-R lower bound uses binom(B,R)≤B^R/R!. If R=o(log M) and A≤M^λ, then B=O_λ(log M) and log binom(B,R)≤R log(eB/R)=o(log M), contradicting the required count. The same estimate gives the stated positive constant in Ω_λ by choosing R/log M smaller than a sufficiently small constant.

## Equality at one step and a two-step calibration

For M=3^e, 2 generates the units modulo 3^(e+1): its order there is 2·3^e, by v₃(2^(2·3^i)−1)=i+1. Since 3a+1 is a unit, the positive exponents 1,...,2M hit all target residues and yield literal positive odd ancestors. Thus the one-step minimum B=2M is sharp, and the least uniform multiplicative height factor is 2^(2M)/3. For any q>1 dividing M and coprime to 6, one step cannot work for every target: test y≡0 mod q versus y coprime to q. The first forces 3a+1≡0 mod q and the second contradicts it.

At R=2 and a=2 mod M, the exact minimal budgets for M=1,3,9,27,81,243,729 are 6,9,20,37,56,120,206. The replay needs no trajectories or large powers: increase K, add the residue 2^(−K)(9a+3+2^k) mod 9M for each 1≤k<K, and stop when all 6M unit residues have appeared. Each residue hit lifts literally, since the inverse numerator at each step has the necessary 3-divisibility and odd successor forces the exact halving exponent. This small table does not prove a matching two-step asymptotic.

Archive connections: [a physical height cutoff versus small-denominator feasibility](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14820-L14827), [retaining a single-component witness before gluing](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36022-L36029), and [angular-momentum quotient before physical height](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/01-canon/theorems/THM-4737-kepler-polygon-reformulation-of-the-lonely-runner-conjecture-observer-angular-momentum-vertex-times-and-the-relation-torus.md). No step here proves convergence on any progression.
