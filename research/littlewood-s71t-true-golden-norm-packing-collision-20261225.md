# S71t transfer: genuine golden-norm ambiguity of odd-cycle packing

Source [Opus March 14 S71t](https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce), chronological index 341, transfer 605. The archive computes a truncated triangle-packing polynomial but labels its golden evaluation the full invariant. This transfer uses all odd cycles and gives both a sharp low-degree reconstruction and a realized infinite collision family.

## 1. Exact full polynomial and the low-degree reconstruction

Let I_T(x)=Σ_j α_j x^j count collections of j vertex-disjoint simple directed odd cycles, each cycle modulo rotation and collections unordered, α₀=1. Its value at 2 is H(T), the Rédei odd-cycle-packing identity used in the archive. Write τ=(1+√5)/2, ψ=1−τ, I_T(τ)=a+bτ. The conjugate signed evaluation is I_T(ψ), and the integer norm is N=a²+ab−b². The coefficient conversion is exact:
a=1+Σ_(j≥1) F_(j−1) α_j, b=Σ_(j≥1) F_j α_j, where F₀=0,F₁=1.

At n≤5 no two odd cycles fit, so the full I(τ) is exactly 1+τ(H−1)/2. In particular no H fiber splits there by this observer. The archive's n=5 split arises from keeping only triangles and omitting directed pentagons.

At n≤8 degree≤2; put A=α₁,B=α₂. Then a=1+B,b=A+B, H=2(a+b)−1, not the archive's a+2b once B>0. Set s=(H+1)/2. At fixed H, N=−a²+3sa−s² is strictly increasing for 0≤a≤s: the difference at a+1 equals 3s−2a−1>0 when a<s. Thus **(H,N) recovers the full packing polynomial through eight vertices**. In fact
a=(3s−√(5s²−4N))/2, B=a−1, A=s−2a+1.
The other quadratic root exceeds s. The square-root integrality, nonnegative recovered coefficients, and degree bound are necessary and sufficient for a nonnegative degree≤2 polynomial with these two reads, not sufficient for being a tournament.

The first true split of H by the golden norm is at n=6: masks 83 and 16 (edge bits in increasing lexicographic pairs, 1 means smaller→larger) are both strong, both H=17, with I=1+6x+x² and 1+8x. Their norms are −31 and −55. At n≤5 H already determines I. The exhaustive n=6 census gives 27 distinct full polynomial types; the first multiplicity examples are H=9,17,23,29,33,37,45. This corrects the source's larger list of spurious splits.

## 2. All-order conditional reconstruction and degree-three gate

If the higher coefficients α_j for j≥3 are retained, set h=(H+1)/2 and
s=a+b=h−Σ_(j≥3)(2^(j−1)−F_(j+1)) α_j.
The same monotonicity recovers a from (s,N), and therefore α₂=a−1−Σ_(j≥3)F_(j−1)α_j, and α₁=b−α₂−Σ_(j≥3)F_j α_j. This prices exactly what high-degree data the norm requires.

At degree three write C=α₃. Then s=h−C. For fixed H,N, enumerate nonnegative candidate C, reject unless 5(h−C)²−4N is a perfect square with the required parity and 0≤a≤s, then recover A,B by the formulas above. For n≤9, C is at most n!/[ (n−9)! (3!)³ 3! ] when n=9 (280), since each triple support has at most one cycle. At n≤11 one must also count 3+3+5 packs; the degree remains three but 280 is not the general cap there.

For two candidates with differences t=ΔC,d=Δa and common H, equality of N reduces to the exact linear/quadratic fence
d(3s−2a−d−3t)+t(2s−3a−t)=0.
For example t=2,d=−1 is possible only when s=4a−1, equivalently A=2B+C+2; its companion has (A−2,B−3,C+2). This is a cheap named coefficient gate, not a proof that every admissible triple occurs. A deterministic sample of 180,000 nine-vertex masks (xorshift32 seed 0xc0ffee, two outputs per mask as specified below) produced 56,578 distinct (H,N) reads, no two different I sharing a read, and 52 draws on this particular gate. This does not exclude a nine-site witness. A previous 40,000-mask sample also had no collision; do not infer minimal order from either sample.

## 3. Actual 12-site collision and infinite amplification

For the ordinal join T→U, every directed cycle lies on one shore, so I_(T→U)=I_T I_U. Thus both H and N multiply. This makes the following integral observed identity exact:

| founder | n | mask | I | H | N |
|---|---:|---:|---|---:|---:|
| A |5|41|1+6x|13|−29|
| B |7|92879|1+28x+6x²|81|−869|
| C |5|8|1+4x|9|−11|
| D |7|1509305|1+46x+6x²|117|−2291|

The joins P=A→B and Q=C→D both have order 12 and H=1053, N=25201=11·29·79. Their polynomials are distinct:
I_P=1+34x+174x²+36x³,
I_Q=1+50x+190x²+24x³.
Their actual golden values have coordinates (a,b)=(211,280) and (215,288), respectively. Thus the norm forgets a genuine golden distinction; even knowing the Hamilton height cannot repair it. This is a realized ambiguity (not merely a formal polynomial), though the least order lies somewhere between 9 and 12 and is not settled here. It is not a strong-board construction.

For every r≥1, all r+1 products I_P^i I_Q^(r−i), i=0..r, occur on 12r sites by ordinal join. They have identical H=1053^r and N=25201^r, but leading coefficients 36^i 24^(r−i) are pairwise distinct. Padding by source singletons preserves these properties at all larger orders. Hence fibers of the joint read have unbounded numbers of distinct cycle-packing polynomials.

## 4. Arithmetic guardrails and separate spectral echo

For a prime ℓ≡±2 mod5 the golden quadratic x²−x−1 is irreducible over F_ℓ (including ℓ=2). If ℓ divides N(a+bτ), then its reduction in F_(ℓ²) has norm zero, so both a,b are divisible by ℓ. Iterating gives v_ℓ(N)=2 min(v_ℓ(a),v_ℓ(b)). Golden inert primes have only even norm valuations; this is an elementary exact check, not a factorization algorithm. At ℓ=5, N≡(a+3b)² mod5. Neither filter converts norm agreement to actual packing agreement; the two 12-site examples pass both.

The ordinary undirected pentagon adjacency does have eigenvalues 2,τ−1,τ−1,−τ,−τ. The cyclic-interval five-tournament has steps {1,2}, adjacency eigenvalues ζ^j+ζ^(2j) with ζ primitive fifth root; real parts are 2 for j=0 and −1/2 for all j≠0. In particular the archive's statement “Paley tournament at 5” is false: the square residues {1,4} are closed under sign, defining the undirected pentagon, not a tournament. Golden values belong to different actual matrices. The prior transfer supplies the dihedral group rather than an assumed octonion/Fano composition table.

## 5. Reproducibility

For each mask form adjacency row masks. Independently re-enumerate directed simple cycles by DFS starting at their least labeled vertex r, extending only to unseen vertices >r, recording a closure to r when the path has odd length≥3. Retain the actual cycle support with multiplicity (different directed cycles can have the same support). Count α₂ from unordered pairs with disjoint supports. Count α₃ analogously from three disjoint odd cycles (on nine sites necessarily three triangles). The four founders' outgoing masks are respectively [18,8,3,5,14], [30,44,104,32,14,17,59], [16,1,3,7,14], [114,120,3,101,44,68,20]. Literal DFS gives (α₁,α₂)=(6,0),(28,6),(4,0),(46,6). Independent Hamilton subset DP on both joined order-12 boards gives 1053. The six-site first split has rows [38,8,2,5,15,30] and [32,1,3,7,15,30] with literal cycle counts (6,1),(8,0), and H=17 in both.

The nine-site sampling used a faster rooted path subset DP closed at the least label; count the number c[S] of odd cycles on each exact support. Then α₁=Σ c[S], α₂=Σ_(S<T,S∩T=∅) c[S]c[T], α₃=Σ over exact three disjoint triangle supports. Xorshift generator: s^=s<<13; s^=s>>>17; s^=s<<5, return s>>>0; mask=rnd()*16+(rnd()>>>28). A separate product search sampled 25,000 masks each on 7 and 8 sites with seed 0x1234987, retained each polynomial type, adjoined the exhaustive low-order catalog, and hashed ordered-join products by (H,N). The resulting 12-site hit was independently verified as above; minimality is not claimed.

## Archive and peer lenses

- [Norm-controlled Zeckendorf observers](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/session91_packing_golden_carriers_20261029/zeckendorf/NORM_CONTROLLED_OBSERVERS.md): preserving a single quadratic norm leaves more than one marked coordinate; our join realizes a collision.
- [Lucas mirror gap spaces](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/05-knowledge/results/lucas_mirror_gap_spaces_20261028/SYNTHESIS.md): the split roots mod11 are relevant to the shared 11 factor but do not identify an actual cycle pack.
- [Level five, sixty, Fermat and the golden norm](https://github.com/eliottcassidy2000/math/blob/b4673e68cc5a9a25a6233ff8f6b9e56003f5eb14/research/level-five-sixty-golden-norm-fermat-and-rational-moore.md): the inert-prime parity obstruction is the same arithmetic norm law, not a theorem on the number of Fermat primes.

The peer [single-arc module-free moving ladder](https://github.com/eliottcassidy2000/each-problem/commit/c84ce682b9ae194c724bea9981e08e0eff1fc04c) preserves a stronger cover read than H and separates Kemeny. Here the joint norm/H read already loses the packing polynomial. Next test: can a strong or module-free collision preserve this exact norm pair while avoiding the ordinal join? And can the degree-three gate close orders 9–11?
