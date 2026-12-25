# S76 transfer: Frobenius decimation of normalized ternary-tower covers

Source [Opus S76](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f), chronological index 347, transfer 611. The source asks for Hamilton counts at higher Sierpiński levels. The later [THM-4755 audited tower note](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/01-canon/theorems/THM-4755-blow-up-gains-skew-spectrum-lexicographic-law-ternary-tower.md) already computes exact H through level 6, and supplies the separate conjectural normalized asymptotic. Here is an efficient *characteristic-three* recurrence that goes past those finite integer calculations for the exact 3-adic valuation. The full H sequence and its asymptotic are not claimed solved.

## 1. Audit of the actual cycle counts

Take S_k=C₃[S_(k−1)], S₀ a singleton. Odd cycles must be counted with multiplicity even when their vertex sets coincide. At level 2 the source's 30 is the triangle count, not the number of all odd cycles; independent cycle DFS gives the full polynomial
I_(S₂)(z)=1+885z+273z²+37z³.
Evaluation at 2 is 3159. In particular 1+30z+111z²+37z³ would not evaluate to that H; that is not the full polynomial. The preceding [S75 minimal nine-site violation](https://github.com/eliottcassidy2000/each-problem/commit/d37175285e63e2bd3c6fa4f5d5dace3938dcbbf6) already disproves the universal α₁≥α₂ and I(−1)≤1 even with correct cycle multiplicity (not on this particular S₂). We do not repeat the false conjectures as confirmed.

For S₂ an independent permutation/segment count gives ordered path cover vector (j=1..9)
3159,42606,253206,874800,1934280,2812320,2630880,1451520,362880.
Let F_j denote the number of ordered covers of all sites by j nonempty directed paths. For each permutation with b backward adjacent arcs, its contribution is binom(n−1−b,j−1−b): all backward adjacencies must be cuts. The source's outstanding H on 27 sites is exactly 417382500592116023859, by substituting that vector into the already-known C₃ macro-word count below. This independently replays the later archive value, not a new first computation.

## 2. Normalize by the actual free automorphism action

The ternary tower's natural recursive automorphism group has order g_k=3^((3^k−1)/2)=3g_(k−1)^3 (the full group for this tower, as in the audited note). Its action on ordered covers is free: fixing every ordered path and its directed vertex order fixes every vertex. Define b_k(j)=F_j(S_k)/g_k, j=1..3^k, b_k(0)=0, and b₀=(0,1).

In a macro path through the three top-level fibers, compress each maximal contiguous run of a fiber to one letter. Adjacent macro letters follow the directed 3-cycle. Use variables x,y,z for counts of runs of the three kinds. Let
W=(x+y+z+xy+yz+zx+3xyz)/(1−xyz), W₀=(x+xy+xyz)/(1−xyz),
where W counts a nonempty macro path with any first color, and W₀ only those starting at color 0. The denominator appends a complete revolution. Every ordered cover has a well-defined first color. Dividing out the free top cyclic rotation is **exactly choosing that first color to be 0**, so there is no division by three in the coefficient field. Let Λ_b(x^a y^c z^e)=b_k(a)b_k(c)b_k(e), with b zero outside 1..M=3^k. The runs within each fiber form its own ordered cover. The established macro-word identity therefore specializes to the exact integral normalized recurrence
**b_(k+1)(j)=Λ_b(W₀ W^(j−1)).**
For j=1 its three diagonal classes give
b_(k+1)(1)=Σ_(i≥1) [b_i³+b_(i+1)b_i²+b_(i+1)² b_i],
putting b_(M+1)=0. The same formula with unnormalized inner covers and an outer factor 3 gives H(S_(k+1)), used above to calculate H₂₇.

Modulo 3, each maximal constant nonzero run of the list b_1,...,b_M contributes only its last value to this sum: consecutive equal values cancel, and consecutive different nonzero values (opposite in F₃) contribute exactly the first value. A successor zero also contributes the first value. Thus **the next normalized Hamilton residue is the signed run count**, R₁+2R₂ mod3, where R_i counts maximal constant runs of value i. This is a literal ternary-word invariant of the normalized cover vector, not just its number of nonzeros.

## 3. Frobenius acceleration for the complete vector

All operations from here are over F₃. Put E=x+y+z+xy+yz+zx and u=xyz, so W=E/(1−u). For a weight array D(a,c,e) on [0,M]^3, write ⟨D,P⟩ for its coefficient pairing with a polynomial or truncated series P. Define
D(a,c,e)=Λ_b(x^a y^c z^e W₀).
Because the W₀ denominator is diagonal, fill it using the local products
b_(a+1)b_c b_e + b_(a+1)b_(c+1)b_e + b_(a+1)b_(c+1)b_(e+1) + D(a+1,c+1,e+1),
with out-of-box values zero.

Let T be the adjoint of multiplication by W. For each address (a,c,e), apply
(TD)(a,c,e)=Σ_(δ∈B) D((a,c,e)+δ)+(TD)(a+1,c+1,e+1),
where B is the six exponent triples of E. Traversing all coordinates in descending order computes the full transfer in O(M³). This recurrence keeps the literal diagonal rather than truncating the geometric series at an arbitrary length.

For q≥0, r=0,1,2, the Frobenius identity W^(3q+r)=W(x³,y³,z³)^q W^r gives
⟨D,W^(3q+r)⟩=⟨R_r D,W^q⟩,
(R_r D)(a,c,e)=(T^r D)(3a,3c,3e).
Each reduced array has maximal coordinate floor(M/3). Consequently if a function Pairs(D) returns all ⟨D,W^q⟩ for 0≤q≤3M, it can compute three children Pairs(R_r D) and interleave their outputs into indices 3q+r, filling unavailable indices by zero. At M=0 only the constant term remains. This is an exact recursive decimation. Its arithmetic cost satisfies T(M)≤3T(floor(M/3))+O(M³), hence **O(M³)** field operations per tower step, rather than performing 3M full cubic-array steps. The coefficient bound 3M is valid since every nonempty word consumes at least one run. Taking outputs at j−1 yields the complete normalized cover vector for the next level.

A memory refinement used in the larger replay avoids building the first full cubic weight. For r=0,1,2 let N₀=x+xy+xyz. The desired first children weights are
D_r'(a,c,e)=Λ_b(x^(3a)y^(3c)z^(3e) N₀ E^r/(1−u)^(r+1)).
The denominator's coefficient at u^t is binom(t+r,r) mod3; since r≤2 it depends only on t mod3. Expand the finite numerator N₀ E^r modulo 3, and for each term exponent δ and h=0,1,2 add its multiplicity times binom(h+r,r) times the shifted local product b_(3a+δ₁+h)b_(3c+δ₂+h)b_(3e+δ₃+h). A suffix sum along the (1,1,1) diagonal of this reduced grid accounts for t=h+3s. Combine identical shifts; there are just 9,24,30 nonzero terms for r=0,1,2. This constructs the three children directly at side floor(M/3)+1, reducing largest array memory by about 27. Then use the same Pairs recursion on each child and interleave. All integer exponents and coefficients are exact.

## 4. New exact 3-adic valuations at levels seven and eight

Here are the normalized cover vector receipts. Counts R₁,R₂ are runs (not counts of individual digits).

| k | n | b_k(1) mod3 | nonzero entries | R₁ | R₂ | next b(1) mod3 |
|---:|---:|---:|---:|---:|---:|---:|
|1|3|1|3|1|1|0|
|2|9|0|5|3|1|2|
|3|27|2|17|3|8|1|
|4|81|1|57|17|15|2|
|5|243|2|169|44|51|2|
|6|729|2|488|154|147|1|
|7|2187|1|1458|474|481|2|

Sequential cubic-array stepping independently agreed for every normalized cover digit through k=5. The direct decimation agreed with the independent reduced-weight implementation at every digit of level six. Levels 1–6 Hamilton residues agree with the audited exact large-integer archive. The new results are b₇(1)=1 mod3 and b₈(1)=2 mod3 from the level-seven run read. Since g₇=3^1093 and g₈=3^3280, these give **v₃(H(S₇))=1093 and v₃(H(S₈))=3280**, on 2187 and 6561 vertices respectively. This determines the exact valuation without writing the gigantic H integers. The valuation is not proved to equal the automorphism valuation at every later level.

For replay validation, the unsigned 32-bit FNV-1a hashes (start 2166136261, xor each cover digit including initial zero, multiply by 16777619 modulo 2^32) for k1..7 are c2aa501e,9046a4f1,0c23fe23,ec5cb62a,f9f6c4cc,b0b7e8cb,9820d45e. Small complete cover residues: b₁=(0,1,2,2), b₂=(0,0,1,0,0,0,1,2,1,1). Level seven's last nine entries are 0,2,0,0,0,2,1,2,2. These are replay checksums, not proofs of the recurrence.

## 5. Archive and peer joins

- [Ternary weighted cover recursion](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md): inherited exact unnormalized composition. Our new step fixes the first block to divide out the cyclic action before entering F₃, and recursively decimates the exponents.
- [Three-adic Sierpiński and Steiner midpoint](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/01-canon/theorems/THM-4754-three-adic-sierpinski-tournament-collatz-arc-flip-steiner-midpoint.md): a genuine ternary symmetry carrier; the signed run read is another identified physical register, not a Collatz proof.
- [Odd-center Rule90 parity gate](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/research/rule90-odd-center-all-prime-smith-ternary-parity-gate.md): separate the residue field from the integral lattice; here normalizing before reduction is critical to any valuation statement.

The peer [k-nacci prefix-cylinder theorem](https://github.com/eliottcassidy2000/each-problem/commit/0c56d9b39f32d26daaecb2a9345c33f514062cd8) and [paired anchor parity chart](https://github.com/eliottcassidy2000/each-problem/commit/d5da59e8a680ae9f3e9c08a47ce7364631f18385) both separate a named chart from its compressed observable. Here the signed run count compresses the actual normalized cover vector at one arithmetic rung without proving that its next vector has a simple automaton. Can this decimation be folded further into a finite-state rule, or can one lift it mod9 to determine the exceptional level-two extra factor? Neither this nor the exact tower valuation settles general Hamilton extremality.
