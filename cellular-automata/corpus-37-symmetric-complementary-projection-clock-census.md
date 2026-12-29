# Corpus 37: every symmetric complementary projection clock on a binary perimeter

Source convo.md lines 18889–19621, passage 37, SHA256 b47f56d5e661c6089cec50ad4ed90849675811c6f72e54d4f1bde47bbc2e0e6f. The passage connects odd/even nested CA tournament towers, Rule 90/150, the inadmissible mod-three gap modification, and the signed quadratic cycle. We extend the two linear clocks to their entire reflection-symmetric convolution family. This is not a proof of Gilbreath or the Rule 30 central-column prizes.

## 1. All complementary projection clocks, with exact first time

Let N=hm, h=2^r, m odd, R_N=F₂[X]/(X^N−1). A circulant binary clock is multiplication by a∈R_N; its complement is b=1+a. We ask when a^k,b^k are complementary idempotents (their sum is 1 and their product is 0), at a common positive integer time k. To make b an intrinsic coordinatewise affine tournament operation, require a(1)=0, hence b(1)=1; this means the sum of its input coefficients is odd. This condition concerns a tape of tournaments on the same marked vertex set, not a claim that a single perimeter's unlabeled metagraph is a CA quotient.

**The exact criterion**: write g=X^m−1. A common projection clock exists iff a²=a modulo g. If it exists, every good time is a multiple of a unique power of two t₀|h. To find t₀, factor g=∏P_i into distinct irreducibles. In each ring F₂[X]/P_i^h write a=e_i+n_i, where e_i∈{0,1} is its residue and n_i is nilpotent. Let v_i be the P_i-adic valuation of n_i, capped at h. Put t₀ equal to the smallest positive power of two ≥max_i ceil(h/v_i). This includes t₀=1 for an already-idempotent clock.

Proof: reduction to each residue field shows that a and 1+a cannot both be nonzero there at a complementary idempotent time: positive powers of two nonzero elements remain nonzero, and the two idempotent residues would both equal 1. Thus each residue is 0 or 1. In the corresponding local ring, the two powers are n_i^k and (1+n_i)^k, in some order. The nilpotent idempotent must be zero and the unit idempotent must be one. For k=2^j u with u odd, (1+n_i)^k−1 = n_i^(2^j) times a unit, by expanding (1+n_i^(2^j))^u. So both conditions are equivalent to 2^j v_i≥h, simultaneously at every factor. This proves exact first time and all multiples, not just a sufficient Frobenius deadline.

For a=X+X^−1 the residue must be 0 or 1 at every mth root α. The equation α+α^−1=0 gives α=1 in characteristic two; the equation α+α^−1=1 gives α a primitive third root. Hence the literal Rule90/150 pair has a common projection time iff m=1 or 3. The valuation at 1 of a is 2, and the valuation at the nontrivial ternary roots of a−1 is 1. Thus t₀=max(1,h/2) for m=1, and h for m=3. The peer [C039 joint-rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/7c74192080196a932831da4530de735230ea769b) gives ranks and periods of the named pair; here we characterize all possible pairs and their exact projection times.

## 2. Count every reflection-symmetric affine-ready clock

Require a(X)=a(X^−1) in R_N and a(1)=0. Write q(m) for the number of orbits of multiplication by 2 and −1 on Z/m (including the zero orbit). Equivalently it is the number of reciprocal-polynomial blocks of the distinct irreducible factors of X^m−1. Explicitly q(m)=Σ_{d|m} φ(d)/|<2,−1> in (Z/d)^×|, with d=1 contributing 1.

For 0≤j≤r let M=N/2^j and let C_j count the admissible symmetric masks whose complementary projection time divides 2^j. Then
`C_j = 2^(floor(N/2)+1 − D_j + q(m)−1)`,
where D_0=floor(N/2)+1, and for j≥1, D_j=M/2 if M is even, (M+1)/2 if M is odd. The number whose **first** time equals 2^j is C_j−C_(j−1), taking C_(-1)=0. Every other symmetric even-sum mask never achieves complementary projection.

Proof: a^(2^j) is obtained by reducing a modulo X^M−1 and substituting X→X^(2^j). That substitution R_M→R_N is injective because its monomial images are distinct. Therefore the reduced polynomial must be an idempotent. Symmetric idempotents in R_M have exactly one binary choice per reciprocal block: each local ring has only trivial idempotents and the reflection pairs reciprocal factors. The sum condition fixes the trivial X+1 block to zero. Hence 2^(q(m)−1) choices.

It remains to count actual lifts, since reflection and quotient need not commute surjectively. The source symmetric vector space has floor(N/2)+1 independent coordinate orbits. For j≥1, the two source fixed indices 0,N/2 (when N even) both reduce to 0; a two-element reflection orbit reducing to a fixed residue cancels. If M is even, the coefficient at M/2 in every image is thus zero; all other reflection orbits are hit (choose the source index itself). If M is odd all its reflection orbits are hit. These give the dimensions D_j. Every symmetric idempotent target lies in the restricted image: writing M=um with u a power of two, an idempotent equals its own u-th power and is supported on multiples of u. For even M, M/2 is not divisible by u since m is odd. So the missing coefficient is automatically zero. Every eligible target therefore has exactly 2^(floor(N/2)+1−D_j) lifts. Its parity is preserved by reduction. The j=0 case is identity.

Examples:
| N | cumulative counts by j=0,...,r |
|---|---|
| 6 | 2,8 |
| 8 | 1,8,16,16 |
| 12 | 2,32,64 |
| 16 | 1,32,128,256,256 |
| 18 | 4,128 |
| 24 | 2,256,2048,4096 |

At pure powers of two with r≥2 the last dyadic time has no new clocks: reflection kills the last possible nilpotent jet. For m>1 (odd) and h≥2, the last step does increase the count, since D_(r−1)=m and D_r=(m+1)/2; for r=1 compare directly D_0=m+1 instead. At N=2, the first step is an exception to the pure-power plateau: C₀=1,C₁=2. The plateau holds for r≥2 since D_(r−1)=D_r=1. This distinguishes the odd-order perimeter's repeated factors from an odd perimeter's squarefree algebra, but does not identify these clock counts with tournament isomorphism classes.

## 3. Rank-refined histogram at each deadline

For a nonzero orbit O of <2,−1> on Z/m write d_O=|O|. At a successful time the a projection has rank h times the total degree of its selected irreducible factors, i.e. h Σ_{selected O} d_O. Its complement has the remaining rank. Consequently the generating polynomial counting masks by eventual rank, among clocks that are ready by 2^j, is
`2^(floor(N/2)+1−D_j) ∏_{O≠{0}}(1+z^(h d_O))`.
The proof is the local-ring decomposition above; an e_i=1 block is the full local ring of dimension h deg P_i. Subtract the preceding polynomial to read first-time exact counts at every rank. For N=3h there is one nonzero orbit of size two, so only ranks 0 or 2h occur for a. More composite odd parts admit other ranks only according to their actual reciprocal-block degrees, not merely their divisor count.

## 4. Archive comparisons and scope

- [Six-cell perimeter observer](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session126_primegame_symmetry_20261031/metagraph_ca/README.md) proves the radius-one symmetric complement-preserving rule selection and explicitly warns the merged metagraph is not a deterministic CA observer. We allow all cyclic ranges, retaining that warning.
- [Tetrahedral XOR and Sierpinski overlap](https://github.com/eliottcassidy2000/math/blob/main/research/ramanujan_tetrahedron_xor_equivariance_and_sierpinski_overlap.md) explains why the odd coefficient sum is intrinsic rather than merely a bit gauge.
- [Period-four Gilbreath endpoint receipts](https://github.com/eliottcassidy2000/math/blob/main/research/euler-gilbreath-period-four-dyadic-receipts.md) uses nilpotence of the one-sided parity difference operator and a separate integer height control. The projection classifier gives a precise linear transient budget; it cannot replace those nonlinear signed/magnitude receipts.
- [Peer C039](https://github.com/eliottcassidy2000/each-problem/commit/7c74192080196a932831da4530de735230ea769b) gives an exact joint-time rank law for Rule90/150 and full paired recovery. This complements the theorem above: rank recovery holds even when a shared unit sector prevents complementary projection.

Replay: enumerated symmetric masks with parity zero on all lengths 1≤N≤31 for which the symmetric dimension is ≤16, repeatedly squared using cyclic bit shifts, and counted idempotents at each deadline. 223,071 exact mask/deadline checks. The all-order proof uses CRT and the explicit reflection-fold image. Next, classify minimal-support members of the exact first-time/rank classes; compare their observable order under the actual nonlinear tournament and Gilbreath operators.
