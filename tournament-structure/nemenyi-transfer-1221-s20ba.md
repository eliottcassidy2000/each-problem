# Sharp modular score mixing threshold at pi times square-root n/log n

Source S20ba: 41b8068f0680795be7771abd37aeed6de16f6ca5. The named centered score map is an integral incidence syndrome, not a Boolean linear code at full precision. Its modular quotient has a sharp uniformity threshold. Under the uniform labeled tournament law, let P be the distribution of scores mod an integer q≥2, and U uniform on {s∈(Z/q)^n : Σs=binom(n,2)}. With natural logarithm, for every fixed ε>0,
q≤(π−ε)√(n/log n) implies TV(P,U)→0;
q≥(π+ε)√(n/log n) implies TV(P,U)→1.
These are asymptotic statements with no claim in the critical window.

Proof. Characters of the score hyperplane are indexed by a=(a_1,...,a_n) mod q modulo the common all-ones shift. Independence of arcs gives Fourier modulus ∏_{i<j}|cos(π(a_i−a_j)/q)|. Put d_q for cyclic distance between residues; its square is bounded in the product by exp(−π² Σ_{i<j}d_q(a_i,a_j)^2/q²), using cos x≤e^(−x²/2) for |x|≤π/2. Parseval bounds TV² by one fourth of the sum of these squares over nontrivial characters.

Separate characters with a residue occurring ≥(1−δ)n times, δ∈(0,1/2). Its dominant value may be shifted to zero uniquely. If k other coordinates are nonzero, their cross contribution to distance energy is ≥(n−k)Σ d_q(a_i,0)^2. Summing over choices of labels and residues, the total squared mass is ≤(1+g)^n−1 with g=2Σ_{r≥1}exp(−π²(1−δ)n r²/q²). Under the stated upper threshold choose δ small so π²(1−δ)/(π−ε)^2>1, yielding g=o(1/n).

For nondominant characters choose a root i minimizing Σ_j d_q(a_i,a_j)^2; total pair energy ≥(n/2) this minimum since summing root energies gives twice the pair energy. Shift the chosen root to zero. There must be at least δn nonzero coordinates from every root. Bound the sum by n Σ_{k≥δn} binom(n,k) g0^k, g0=2Σ_{r≥1}exp(−π² n r²/(2q²)). This is o(1), since g0≤O(n^-c) for some c>0 and the sum is at most n2^n max(1,g0)^n g0^(δn) for large n (or simply n2^n g0^(δn)). Both pieces vanish.

For the converse set θ=2π/q and Z=Σ_i exp(iθ(S_i−(n−1)/2)). Under U the mean is zero, and E|Z|²=n because distinct coordinates are pairwise independent (n≥3). Under P its mean is nρ^(n−1), ρ=cos(π/q)>0 for the relevant growing q. For distinct i,j, E exp(iθ(S_i−S_j))=cos θ ρ^(2(n−2)) ≤ρ^(2(n−1)), since cos θ=2ρ²−1≤ρ². Thus E|Z−EZ|²≤n. In the lower regime nρ^(2(n−1))→∞, by log cos expansion uniformly for q≥(π+ε)√(n/log n). The event Re Z≥nρ^(n−1)/2 consequently has probability tending to one under P and zero under U, by Chebyshev. This proves the sharp constant π. This is actual joint information mixing in the integer score observer, not the earlier XOR blind register or an assertion of score recovery from H.
