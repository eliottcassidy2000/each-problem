# Exact signed overlap law for two independent vertex orders

Source: [March 14 S107e](https://github.com/eliottcassidy2000/math/commit/feed451d9d5f93c6f6ea6fb291ed3af025296211), which tried to interpret Fourier energy as a random overlap probability. The right object is a signed overlap polynomial.

Take two independent uniform permutations P,Q on n labels. Let a be the number of common adjacent unordered pairs traversed in the same direction, and b the number traversed oppositely. Then

    E[(1+t)^a(1−t)^b] = 1 + Σ_(j≥1) R_j(n) t^(2j).

Fix P=(1,…,n) by relabeling. In the expansion, a subset S of its marked adjacent pairs contributes only if Q traverses every marked pair consecutively; its sign is the product of the relative directions. Each connected marked run must be contiguous in Q, and can be reversed independently. Reversing a run with an odd number of marked pairs cancels its contribution. A run with even length gives two positive choices. Thus a marked set of size 2j with k nonempty runs contributes exactly 2^k (n−2j)!/n! after averaging over Q. Choose k nontrivial components among c=n−2j slots, then compose j into k positive half-lengths, giving exactly the S73 coefficient. This is not the unsigned distribution of how many edges the orders share.

At t=1 a pair with b>0 contributes zero, while all other pairs contribute 2^a. That is exactly the second moment of the planted-spine likelihood: each shared agreeable comparison costs one independent bit instead of two, while a conflicting comparison makes simultaneous planting impossible. At t=−1 the two directions exchange roles by reversing Q. At t=i, the left side records magnitude 2^((a+b)/2) and phase π(a−b)/4 before averaging. These are one geometric identity, rather than separate interpretations of individual coefficients.

Roots S70 reversal support, S96 complex phase observer, S106j planted-path distance. The physical shared run, not just the count a+b, is what pays the sign budget; this is analogous to the named direction chart in S6021, without using its Moore assumptions.
