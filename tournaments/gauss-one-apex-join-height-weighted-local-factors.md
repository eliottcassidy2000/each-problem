# One-apex joins: exact leading local factors with the height bias retained
Transfer Opus S82 [representation mass pi²/12 law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md). The source's F1 mass is (pi²/24) X ln X + O(X), for unordered parameter pairs u<=v. Its measured mod-3 means differ substantially. We give the actual leading local factors, and prove that the fixed F2 bank's analogous factors follow from uniform digital mixing rather than an unverified independence assumption.

Put P(u,v)=(1+u)(1+v)+g(u)g(v)-e(u)e(v), e(v)=[v even]. For any fixed odd prime p and residue c let A_c(X) be the number of pairs 0<=u<=v with P(u,v)<=X and P(u,v)≡c mod p. Define

    I = integral_0^1 integral_0^1 (1+rs)^(-1) dr ds = pi²/12,
    B = integral_(1/2)^1 integral_(1/2)^1 (1+rs)^(-1) dr ds,
    beta=B/I = 0.1964077716... .

**Theorem.** As X→∞,
```
A_c(X) = (I/2) X ln X * L_p(c) + o(X ln X),
L_p(c) = 1/p-1/p³ + [(1-beta)1[c=0]+beta 1[c=-1]]/p².
```
In particular the asymptotic proportions at p=3, c=0,1,2 are 0.3855843217, 0.2962962963, 0.3181193820. They differ from the unconditioned equal-bit-box probabilities (41,32,35)/108 in our S78 transfer: the physical product-height cut has weighted the two endpoint bits.

**Proof, 1. Weighted one-parameter read.** For a fixed u write a=g(u), c0=1+u, b=e(u) and t=a/c0∈[0,1], Y=X/c0. By the source, g(v)=v rho(v)+O(log(v+2)), where rho(v) is the complemented radical inverse of the low bits. For v in the relevant range O(Y+1), Phi(v)/c0 = v(1+t rho(v))+O(log(Y+2)) uniformly in u. The event e(v)=1 corresponds to rho(v)∈[1/2,1), except harmless padded-zero conventions at v=0. The one-parameter mass in half b'=e(v) is consequently
```
Y integral_(J_b') (1+t s)^(-1) ds + O(Y^(1-η)+1),
J_0=[0,1/2), J_1=[1/2,1),
```
for some η>0 depending only on p. Its modular allocation is exactly:
- if (a,c0) not both divisible by p, multiply the main term by 1/p at every residue;
- otherwise the entire half lies in residue -b b'.

To justify the power-saving with actual height, adapt [the O/Z height-window residue estimate](https://github.com/eliottcassidy2000/each-problem/commit/08192ab21dcbeca13895c51eaf40e44bdfc20ae6) using the [g digital chain](https://github.com/eliottcassidy2000/each-problem/commit/6828ed3eb8f8f627e455b361bc28fe4949e1efb9). Fix the L low bits: rho is then known within 2^-L, and the remaining high variable ranges over an initial interval with endpoint determined by the approximate slope. The error strip in physical count is O(Y/2^L+2^L+log(Y+2)) across all suffixes. Decompose the high interval into aligned dyadic blocks; modular mixing of the free middle bits gives an error O_p(Y^(1-δ)2^(δ L)+2^L) as in the preceding transfer. The slope lies in [1,2], so everything is uniform in u. Choosing L proportional to log Y gives η>0. The fixed suffix preserves the uniform modular pair because 2 is a unit modulo p. The e half is fixed by its last bit. This proves the asserted one-read formula.

**2. Harmonic weighted averaging of u.** Only u<=sqrt X contributes. The leading count from all v for these u will be corrected for v<u afterward. The O(Y^(1-η)+1) errors sum to O(X^(1-η/2)+sqrt X), since Y=X/(1+u).

In a dyadic block u∈[2^j,2^(j+1)), top bits determine u/2^j and low bits determine rho(u). Conditioning on a fixed number L of bits at each end leaves j−2L free middle bits. As j→∞ the g digital chain gives joint uniformity of (g(u),1+u) mod p after the prescribed suffix, uniformly over the finite prefixes and suffixes. Let L then tend to infinity. By Riemann approximation, for any continuous bounded f on [0,1] and fixed parity half, the harmonic sum of f(rho(u))/(1+u) over the block and over any specified modular pair approaches (ln2)/p² times its integral over that half. The weight 1/(1+u) is a continuous function of the top coordinate and its integral is ln2; the e half is fixed by the low coordinate. Also t_u=g(u)/(1+u)=rho(u)+O(log(u+2)/(u+1)), whose error is summable with the harmonic weights. Thus the same harmonic averages hold for f(t_u). Summing dyadic blocks by Cesàro means up to sqrt X changes ln2 times the number of blocks into (1/2)ln X; the final partial block is O(1).

On the (1−p^-2) fraction of u modular pairs with (g(u),1+u)≠(0,0), each residue gets 1/p, producing coefficient I(1/p−1/p³). On the degenerate p^-2 part, the residue is always 0 except when e(u)=e(v)=1, which shifts it to −1. The corresponding height weights are I−B and B. This gives exactly the L_p above. The discarded pairs v<u<=sqrt X are at most O(X), irrelevant to X ln X, and u=0 contributes O(X). The proof is complete.

**Fixed F2 bank corollary.** For a fixed finite bank Y of rooted triples (a,b,c0)=(y_h,y_e,y_R), the leading mass at residue c is a sum of the same rank-one weighted capacities:
- if p does not divide both a and c0, coefficient [ln(1+a/c0)]/(ap) times X at every residue;
- if both are divisible, the two halves have exact coefficients (1/a)ln(1+a/(2c0)) at residue 0, and (1/a)ln((c0+a)/(c0+a/2)) at residue -b.
In this paragraph the first half is e=0 (rho<1/2). Add when residues coincide. Divide by the number of odd target sites in each prime residue (asymptotic X/(2p)) to recover the limiting class means. This proves the source's identified 3-adic F2 mechanism for every odd prime, rather than treating uniformity after height selection as an assumption. For fixed bank the error is a power-saving. For either F1 or F2 this is mass counted with multiplicity; the probability of no representation may behave very differently.

Archive lenses: [one-apex word density](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md), [two-coordinate product integral](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md#2-a-the-mass-of-one-one-apex-readout-proved-extends-session-1626), [observed residue profile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_join_representation_mass_pi2_over_12_20261106.md#5-d-data-and-pre-registered-tests). The prior [exact projective polarity law](https://github.com/eliottcassidy2000/each-problem/commit/d4e67e1f17b7a4bf421d1dd5c454b71fffb5e068) prices unconditional triple banks; this weighted local factor pays for the real endpoint bits and height restriction. There is no minor-arc pointwise estimate or completeness proof.
