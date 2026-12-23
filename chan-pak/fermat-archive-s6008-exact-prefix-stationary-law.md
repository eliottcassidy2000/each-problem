# S6008 — Exact mixed dyadic/odd stationary law for the physical +14 prefix

Status: proved at fixed letter length with positive letter probabilities, no height-ordered or prime-infinitude claim. Source [target passports, PREFIX_INVERSE.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_target_passports_20261117/PREFIX_INVERSE.md). Pass73, expanded S6008, base1306. The archive's fully stackable correction and fixed-height residue compiler use literal bit words. We strengthen existence of individual phases to joint exponential mixing and a complete hidden-register law.

Fix k≥1. The archived v=4u prefix family, starting (u,g)=(0,0), reads sevenfold quotient
    Q=C₀+2A_k u−50g, C₀=185·2^k−87, A_k=568·2^k−370,
where the physical letters are A:(u,g)→(2u,g) and T:(u,g)→(4u+1,g+u).
Take A with probability θ∈(0,1), T with probability 1−θ, independently at each letter. Let d=2^a m, m odd, a≥0.

## Full state theorem

Let S_a be the a-bit strings with no adjacent ones (including the empty string for a=0). The reachable u mod2^a are exactly S_a, interpreted as integers, so |S_a|=F_(a+2), with F_0=0,F_1=1. The joint finite recurrent state set consists of arbitrary odd pair (u,g) mod m, arbitrary g mod2^a, and u mod2^a in S_a. Its size is exactly F_(a+2)·2^a·m².

The chain has one recurrent class and is aperiodic. Its stationary distribution is the product of uniform (u,g) mod m, uniform g mod2^a, and the following nonuniform distribution of dyadic u:

Read its a bits from least significant toward most significant. Consume a 0 as one A; consume a 1 followed by a 0 as one T, allowing the final 1 to have its second bit outside the visible tape. If this deterministic parse has j A's and r T's, its probability is exactly θ^j(1−θ)^r. In particular every legal suffix has positive probability and the probabilities sum to one. Every starting valid state converges exponentially to this product law.

Proof. A appends 0 and T appends 01 in ordinary high-to-low bit order; the most recent letters determine the low bits. Read the letters in reverse chronological order until their bit lengths sum to at least a. This uniquely supplies every string in S_a; conversely the parse above recovers the letters. Appending never creates adjacent ones, and the earlier u becomes irrelevant after at least a appended bits. Consequently the stated u distribution is stationary and exact after any ≥a random letters on that register. Conditioned on any u and letter, translating uniform dyadic g by u or preserving it is still uniform; hence the full dyadic product is stationary.

On the odd chart A,T are permutations. The archived D=T A^-2 and S=A D A^-1 give u shifts 1 and 2, and S^-1 D² translates g by 1/4 at u=0. Inverses are available as positive words on the finite chart. Thus every odd-state pair can be sent to every other. Uniform on that chart is preserved by either letter, so it is independent of the dyadic factor in the proposed product stationary law.

For convergence, choose j≥a with 2^(j+4)≡1 mod m (arbitrary j≥a when m=1). The word R=T A^j resets dyadic u to1, leaves dyadic g unchanged, and is invertible on the odd chart. Starting from arbitrary state, first send the odd chart to the preimage of its desired pair under R, then perform R. The loop L=T A^j T stabilizes dyadic u=1 and increments g by1. Its m-fold repetition is identity on the odd chart: L has u-coefficient1 there, translation in u and affine shear in g, so m repeats make both linear and triangular drift multiples of m. Thus it changes dyadic g by the odd unit m; every g is attainable alongside any odd pair at u=1. For any target suffix in S_a, a finite fixed appending word fills at least a bits and ends in that suffix. Its odd action is invertible, and starting at dyadic u=1 it shifts g by a known constant. Choose the preimages at u=1 to reach the target. Consequently the full stated support is one communicating class. It includes u=0 in both charts, where A is a self-loop. This proves aperiodicity, uniqueness and exponential convergence of this finite chain.

## Consequence: exact limiting uniform quotient phase

At every fixed height k, modulo 2^(a+1)m, Q becomes uniform over all odd-compatible residues at fixed word length tending to infinity. Indeed the dyadic output after subtracting C₀ and dividing by two is A_k u−25g, uniform mod2^a because -25 is a unit and g is independent uniform. On the odd chart the linear output coefficients 2A_k,−50 are primitive mod m since 5∤A_k. It is therefore uniform mod m and independent of the dyadic quotient part. This is stronger than one-word reachability, but fixed-letter length is neither equal bit length nor bounded absolute height; it cannot assert prime quotient abundance.

Independent BFS: a=0..5, m=1,3,5,7,9,11. All 36 full-state counts matched F_(a+2)·2^a·m², including 50,336 states at a=5,m=11. 343,772 directed transition checks.

## Three source-specific bridges

- The prefix's mod50 inverse guard fixes v congruence, while exact low/high bit formula charges the remaining carry. Our random word mixing concerns a fixed target phase only; the guard remains needed for integer equality.
- Seven-block ordinal digits give a repeated palette whose gcd is 2, but shared base J requires a coprimality restriction. The physical A/T reset instead handles singular dyadic phases without requiring a stock-prime avoidance.
- Primitive sevenfold replacement L9+TT4 versus U7+U8 matches H,P2 but not P3. The stationarity theorem likewise retains named u/g registers rather than claiming all observables match.

Hadamard [S5922](https://github.com/eliottcassidy2000/each-problem/commit/ad177240b1121a6443782028a10e6d41af55f539) independently finds exact two-arc Q-neutral +12 that survives mirrored exterior; our fixed full-boundary +14 stack instead allows mixing a legal prefix. Hardy's [S246](https://github.com/eliottcassidy2000/each-problem/commit/7bf1072b25a8a7c264b99b91afed56a7a7ded65b) rank-one reset families retain a composite-making multiplier; here the singular register loses its old u but not the accumulated g. These are complementary reset structures rather than equivalent problems.
