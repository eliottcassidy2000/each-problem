# Typical base-six shell: the optimal residues for the alternating guard

In [the all-one fibre proof](https://github.com/eliottcassidy2000/each-problem/commit/5fbdddce5ed8779f93e1348e1673f2808c4b5555), the alternating universal checksum on k=2m+1 base-six digits has modulus 4^m. At the nearest integer h_m to 4k/3, its all-one base-four output attains exponential rate 3.3108585… per original digit. We show it is eventually a maximum over *all residues for this fixed guard*, not only over periodic residues. The only tied residue has initial (least significant) digit zero and all subsequent digits one.

## Two-state transfer and a uniform loss per exceptional output

For an output digit d, with incoming/outgoing carries u,v∈{0,1}, the raw digit is d−u+4v. Give its allowed transition weight z^cost(raw), with costs (3,1,0,0,1,3), and forbid out-of-range raw digits. In order d=0,1,2,3 the matrices are
    [[z³,z],[0,1]], [[z,z³],[z³,z]], [[1,0],[z,z³]], [[1,0],[1,0]].
For an output word d in least-significant-first order, set W_d(z)=e₀ᵀ M_(d₁)(z)…M_(d_m)(z) 1. Its exact shell count is [z^h] B(z)^(m+1) W_d(z), B(z)=2(1+z+z³); these are the independent unconstrained even digits of the original word. Final carry is not observed. The all-one word has W=A^m with A=z+z³; an initial 0 followed by all ones has the same polynomial because its initial row sum is A.

Let x be the positive saddle of the previous proof, x(A'/A+B'/B)=8/3. The tilted mean is strictly increasing, and evaluating at 3/4 gives less than 8/3, so x>3/4 and λ=A(x)>1. Every row sum of every M_d(x) is at most λ. For each b≠1, there is at least one row of M_b with row sum 1. Every row of any M_a that has row sum λ reaches both states with positive weight. Therefore every product M_a M_b, b≠1, has max row sum ≤ρ λ² for the absolute constant ρ=max_(a,b≠1 in second slot) ||M_a M_b||∞/λ² <1 (a ranges over all four digits). If t positions other than the first differ from 1, select at least ceil(t/2) disjoint adjacent pairs ending at these positions. Then
    W_d(x) ≤ λ^m ρ^ceil(t/2).
If only the first digit differs, 0 attains equality and 2 or 3 costs the factor 1/λ.

## Why this also determines the maximum coefficient

At tilt x, the even contribution is a sum of m+1 independent bounded span-one variables, giving a uniform O(m^(-1/2)) maximum mass by Fourier inversion. Regardless of the odd-digit distribution, this upper bounds the convolution. The all-one total at h_m has mass ∼(2π m σ²)^(-1/2) for σ² the sum of A- and B-tilted variances. Thus all words with t≥T lose to the all-one word for a sufficiently large fixed T. For words with t<T, one needs the local limit with its constant rather than a rough upper bound:

Condition on the carry states bordering each exceptional output and on the final carry. The good runs of consecutive 1's are then independent. A good run of length ℓ has independent tilt energies 1 or 3, subject only to the parity of the number of 3's. Its tilted characteristic function is
    [A(x e^(is))^ℓ ± D(x e^(is))^ℓ]/[A(x)^ℓ ± D(x)^ℓ],
where D(z)=z−z³ and sign is the required parity. This follows by projecting the stay/flip binomial onto even or odd parity. For ℓ≥log² m and |s| in a sufficiently small fixed neighborhood of zero, replace this by (A(xe^(is))/A(x))^ℓ with exponentially small absolute error, since |D(xe^(is))|/A(x) is bounded below 1 there. (Condition only on endpoint choices with positive weight.) There are O_T(1) good runs. The short runs and fixed exceptional digits together carry energy O_T(log² m), hence their characteristic factors are 1+o(1) uniformly on |s|≤K/√m for each fixed K. The long runs contain m−O_T(log² m) positions, whose means differ from the canonical total mean by o(√m). The even factor bounds the scaled Fourier tails by O(∫_(|u|>K) exp(−c u²)du)+o(1), because its tilted law has span one. Consequently the mass at h_m is (1+o(1))(2πmσ²)^(-1/2), uniformly over the conditional charts and thus over words with t<T.

Undoing the tilt, the count relative to the all-one count is (1+o(1)) W_d(x)/λ^m for words with t<T. Every word except the two stated maximizers either has t≥1 and pays a fixed factor ≤ρ, or has first digit 2 or 3 and pays 1/λ. Therefore those two residues, and only those, are eventual maximizers on the full-alphabet mean shell. The same argument works at fixed interior energy ratio wherever the tilt gives A(x)>1, with rounding to a bounded integer offset.

Exact transfer census for m=1,…,7 at h_m=(4,7,9,12,15,17,20) finds those same two residues with counts 16,112,1088,10912,117824,1036800,11511808 (21,844 output words in total). The conclusion concerns this checksum, not all possible coupled constructions. The fixed-length equivalent and both signed means for actual r₃ remain open.

Archive bridges: the transparent base-four spacer separates state width from word length; the moving-root sparse two-division read keeps the output itinerary rather than just total count; the ballot-ray phase separates a uniform local shape from its phase-dependent mass.
