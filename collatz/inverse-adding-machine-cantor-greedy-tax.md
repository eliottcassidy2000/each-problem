# Collatz inverse adding machine, greedy Cantor tree, and exact exponent tax

Companion to [the ternary prime-clock heptagon](./ternary-inverse-prime-clock-heptagon.md). This is a 3-adic symbolic model and exact density theorem for two specified inverse policies. It does not identify Haar randomness with forward Collatz trajectories or establish their convergence.

## 1. One adding-machine chart

For y∈Z_3^* put a0(y)=2 when y≡1 mod3, and a0(y)=1 when y≡2. Define

    ψ(t)=(4^t−1)/3,
    t(y)=log_4(2^{a0(y)}y).

The 3-adic exponential/logarithm on 1+3Z_3 are inverse bijections, with log4 of valuation1. Consequently ψ is a bijective isometry of Z_3, its inverse is ψ^{-1}(x)=log_4(1+3x), and ψ(t)≡t mod3. Equivalently these statements follow from the compatible finite maps k↦(4^k−1)/3 modulo3^h and the exact LTE valuation.

Every odd inverse branch at y has coordinate

    x_y(k)=(2^{a0(y)}4^k y−1)/3=ψ(k+t(y)),  k>=0.

Thus all local inverse address charts differ only by the translation t(y) on Z_3, not arbitrary permutations of the ternary tree. The first digit of v=k+t(y) determines whether its child is internal (v unit), and translations induce the ordinary cyclic adding-machine action on finite mod3^h address sets.

For a prime clock q_h with ord_{q_h}4=3^h, the modular phase is reconstructed with one parent seam. Let c_h(y)=2^{a0(y)}y·4^{−(t(y) mod3^h)} modq_h (for positive integral y). Then

    x_y(k) modq_h = [c_h(y)·4^{ψ^{-1}(x_y(k)) mod3^h}−1]/3 modq_h.

All child phase dependence is in the literal ternary address and the one parent scalar; this is the shared register from the previous prime-clock proof. If q_h divides y the seam is zero and the phase constant.

## 2. A two-branch expanding map

For v∈Z_3^* define R(v)=t(ψ(v)). On either digit coset v≡d∈{1,2} it is a bijection onto Z_3. First ψ is an isometry onto the same unit coset; multiplication by 2^{a0} maps that coset onto 1+3Z_3; and log_4 removes one power of3 of precision. In particular for distinct v,v' in the same digit coset,

    v3(R(v)−R(v'))=v3(v−v')−1.

The two inverse branches φ_d:Z_3→d+3Z_3 are contractions of ratio exactly1/3:

    φ_d(t)=log_4(1+3·2^{−a(d)}4^t),
    a(1)=2, a(2)=1.

Thus nested inverse cylinders have literal diameter3^{-n} and disjoint first-digit images. The compact invariant set

    C={v : R^j(v)∈Z_3^* for every j>=0}

is conjugate, by the successive unit digit itinerary, to the one-sided full shift on {1,2}; each infinite itinerary selects a unique point by nested compactness and the contraction estimate. Its Haar measure is zero, since survival through n tests has measure (2/3)^n, and Hausdorff dimension is log2/log3. For the lower dimension bound, the equal-weight cylinder measure has mass2^{-n} on balls of radius3^{-n}, giving the standard mass-distribution estimate; the matching upper bound follows from the 2^n cylinders.

## 3. Least-positive-exponent inverse policy and the irrational ballot fence

Consider the positive odd greedy inverse policy k=0, stopping when the current child is divisible by3. In t-coordinate it is precisely iteration of R on units. Initialize y Haar-uniform on Z_3^*, equivalently take the asymptotic uniform distribution over positive odd roots coprime3. Its initial residue d0=y mod3 is equally likely to be1 or2, and conditional on d0 the coordinate t(y) is Haar-uniform Z_3.

The first n greedy children are internal exactly when the first n digits of this R-itinerary are units. Each fixed unit word of length n corresponds to one mod3^n t-cylinder, so exactly 2^{n+1} root classes mod3^{n+1} give survival (including the two initial unit cosets). Conditional on survival, the n greedy exponents are iid fair values1,2: the first comes from d0, and the others from the previous itinerary digits. The final child residue contributes one extra independent binary choice. This is an exact finite residue count, with natural density 2^{n+1}/3^{n+1} among odd positive roots.

The actual endpoint for an exponent prefix of length j has affine form

    x_j=(2^{S_j} y−C_j)/3^j,   C_j>0,

where S_j=j+k_j, and k_j is the number of exponent2 symbols. If 2^{S_j}<3^j it is smaller than y. If 2^{S_j}>3^j it is larger than y for all sufficiently large y in its fixed cylinder. Equality is impossible for j>0.

Put α=log_2 3−1. For fixed n, the exact natural density of odd roots that survive n greedy steps and never have a smaller endpoint in the first n steps is

    2 B_n / 3^{n+1},

where B_n counts binary words of length n whose prefix sums k_j satisfy k_j>=ceil(αj) for every j=1,...,n. This is a literal irrational-slope ballot/Ferrers boundary, not a heuristic: each fixed exponent cylinder has only finitely many exceptional small heights in the slope>1 case. It is computable with integer comparisons 2^{j+k_j}>3^j and prefix-count dynamic programming.

Moreover the exponential growth rate of B_n is exp(H(α)), with H the binary entropy in natural logs. The upper bound is the binomial tail Σ_{k>=ceil(αn)} binom(n,k), whose n-th root tends exp(H(α)) because α>1/2. For the lower bound, any word of total weight k=ceil(αn) has positive total excess k−αn; rotating cyclically immediately after a minimum of its prefix excess makes every prefix nonnegative. Thus among the words of this weight at least binom(n,k)/n are good, proving the same n-th-root limit. In particular the surviving non-shrinking root density has exponential rate exp(H(α))/3. An infinite survivor set can still contain arithmetic roots; a zero-density theorem is not an all-root theorem.

## 4. Least-exponent policy that *keeps* the child internal

There is also an exact indefinitely defined policy: choose the least k>=0 such that x_y(k) is a unit. Because v=k+t(y), this chooses k=0 if t(y) mod3 is1 or2, and k=1 if that digit is0. Write t_i for the coordinate at the ith root, and d_i=t_i mod3.

On each of the three cosets d_i, the map

    t_i -> R(t_i+1[d_i=0])

is a bijection onto Z_3, scaling Haar measure exactly. For a Haar-uniform initial coordinate, the d_i are therefore iid uniform digits0,1,2. This statement is also a finite exact residue law: each digit word of length n occupies one t0 class mod3^n. The chosen child residue is1 for digits0 or1, and2 for digit2. For the actual chosen exponents,

    a_i=a0(y_i)+2·1[d_i=0],
    a0(y_i)=2−1[d_(i−1)=2]  (i>=1).

Consequently for n>=1 steps and fixed initial residue y0 mod3, the exact generating Laurent polynomial for their total S_n is

    E[z^{S_n}]
      = z^{a0(y0)+2(n−1)} (z²+1+z^(−1))^{n−1}(z²+2)/3^n.

This derives from n−1 independent increments 2,0,−1, each with probability1/3, and the last independent increment2 or0 with probabilities1/3,2/3. In particular

    E[S_n]=7n/3+a0(y0)−5/3,
    Var(S_n)=(14n−6)/9.

The rate 7/3 exceeds log_2 3, in contrast to 3/2<log_2 3 for the least-exponent policy conditioned on survival. The algebraic difference is the exact exponent tax of discarding the terminal-zero digit. This is a controlled inverse sampling statement, not a forward random-model assumption.

## Scope

The same ternary register supports a base-3 adding machine, a two-branch expanding map, a literal binary Cantor survivor set, and an exact ballot fence. Requiring indefinite internal survival changes the exponent drift sharply. These exact symbolic and finite-density facts do not bound the set of exceptional positive roots, and they do not resolve Collatz.
