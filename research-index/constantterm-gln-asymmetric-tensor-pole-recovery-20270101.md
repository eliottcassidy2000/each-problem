# Nonunitary tensor-pole recovery from one asymmetric dilation

## Pinned source audit

Read all 600 lines of [Challenge.lean 32551–33150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L32551-L33150), pinned 9924a353b78b2920c20fdf585ae0e302d6206451. Sequential personal cursor: 33150, next 33151. Prior ledger: [real-Weil sign radix](https://github.com/eliottcassidy2000/each-problem/commit/600f2df07296960e97392f16d9c578ed1b505ee5), initial ledger 8b3338eb361f1b6f934b2deaf54506b5b54e5a8b. This is source reading plus independent algebra and exact integer replay, not a Lean compilation or claim proving Langlands or GRH.

* 32551–32686: AllSums.IsParameter retains finite, complex and real local intertwiners separately; Bijection has cofinite Frobenius, semisimplicity, unitary and WD clauses. Groups and Covers are separate existence/compatibility propositions.
* 32707–32722: Gr.IsGlobal includes named field embeddings and entry maps; IsNorm supplies local comparison, multiplicity is an intersection of eigenspaces over all group elements.
* 32753–32816: FunctorialLifts.Operations/Lifts/Squares/Commutes: sums/tensors, twist exponents, duality, rank-one and adjoint pole tests, Hodge weights under restriction and induction. Galois and Models explicitly couple the corresponding data.
* 32822–32881: compact trick, induced standard, Asai exponent, parameter charts, BuzzardGee Shapiro and Galois reciprocity clauses. TensorInductionAsaiLifts uses quadratic degree and a nontrivial automorphism for the signed splitting; Result quantifies over supplied IsLocalLanglandsData.
* 32908–32957: NonUnitaryPairs.contra is literal Satake inversion times q^z. GrandRiemann assigns each labeled tensor pair a pole multiset with count 1 iff Contra holds; Mixed adds these multisets and multiplies factors. IsEntireXiFunction uses edge P = P plus its translate by 1. These are proposition interfaces, not derivations of zero localization.
* 32966–33122: Gb/Gr lift interfaces distinguish the exponent multisets, real lines, norm characters, pole multiplicities, local embeddings and global conjugacy. Gr.Poles uses the dimension of a common eigenspace as the multiplicity, not independent local eigenvalue tests. The final BorelJacquetCompatibility uses cofinite Satake families; L33134–33150 begins the normalized setting.

## Exact theorem: the asymmetric tensor read

For a nonempty real multiset A=(a_1,...,a_n), define D_r(A) as the n²-mark multiset of r a_i - a_j, retaining multiplicities. With p_k = Σ_i a_i^k (p_0=n), its kth moment is

    Q_k = Σ_(i,j) (r a_i - a_j)^k
        = n (r^k + (-1)^k) p_k
          + Σ_(j=1)^(k-1) binom(k,j) r^j (-1)^(k-j) p_j p_(k-j).

For every real r ≠ 1, the leading factors r^k+(-1)^k are nonzero: even k gives a positive sum, odd k gives r^k-1. Therefore Q_1,...,Q_n recover p_1,...,p_n successively; the elementary symmetric polynomials follow by Newton identities, and the roots with multiplicity of the reconstructed monic polynomial recover A. The cardinality n² determines n. In particular **one asymmetric read D_2, and even just its first n moments, determines the entire exponent bank; no generic-position assumption or separation of exponents is needed.** For r=1, every odd moment vanishes and translation is invisible.

The n-moment bound is sharp over real banks: perturb the constant coefficient only of a monic degree-n polynomial with n distinct real roots. For sufficiently small real perturbations, the roots remain distinct and real, and its first n-1 elementary symmetric polynomials and power sums remain fixed. Thus all Q_k for k<n remain fixed while Q_n changes for r≠1. For n=1 the empty moment read already fails.

The case r=1 fails even with known total sum and complete D_1. Take classic six-point equal-distance sets (0,1,4,10,12,17) and (0,1,8,11,13,17), center after multiplying by six, to obtain
    A=(-44,-38,-20,16,28,58)
    B=(-50,-44,-2,16,28,52).
Both sum to zero, have exactly the same signed full difference multiset, and are neither equal nor negatives of one another. D_2 distinguishes them at the third moment. With nonnegative exponents desired, a common large shift preserves equal ordinary differences and equal totals. This ambiguity is not merely an unknown central normalization.

## Arithmetic interpretation and precise scope

Use a bank of rank-one norm characters with Satake q_v^{a_i}. Its contragredient bank has q_v^{-a_j}. Under the literal Contra definition at 32908–32912, the pair exponent z is a_i-a_j: equality q_v^{z}=q_v^{a_i-a_j} at cofinally many places forces z=a_i-a_j, including complex z, because residue sizes over distinct rational primes have multiplicatively independent norms. The determinant argument also bounds Contra shifts for any fixed positive-rank pair: comparing two shifts gives q_v^{n(z-z')}=1 on a cofinite set, so z=z'. Applying the displayed GrandRiemann pole-count premise to this rank-one bank yields D_1 with multiplicities for the tensor with its dual. Replacing the first bank by the sum of individual squared characters, not the tensor square of the entire sum, yields D_2. Hence these are realizable norm-character exponent identities, and conditional on the source's pole comparison the corresponding pair-pole read has the same inversion. No general automorphic occurrence, pole law, or global reciprocity is inferred from finite recovery. For arbitrary cuspidal summands the required norm-twist pair classes and an operation preserving them are additional hypotheses.

A useful secondary check on edge P at L32914: for any finite multiset P, edge(P)=P+shift_1(P) is injective as a multiset. The difference of two putative preimages would be a finitely supported signed multiplicity function f with f(z)+f(z-1)=0. Choose a point of least real part with nonzero f, contradiction. Equivalently recover multiplicities along each coset modulo Z by alternating summation from its first occupied site. Thus expanded endpoints alone do not add a new ambiguity to the full pole multiset; the loss is already at the symmetric aggregation.

## Exact replay and archive lenses

11,439 nonempty nondecreasing integer banks of sizes 1–7 in [-4,4], r in {-3,-1,0,2,3}. 360,360 exact BigInt moment comparisons, every recovered moment matched. Enumerate sorted banks, compute Q directly by all ordered pairs, and recursively subtract lower terms and divide by the displayed nonzero leading factor; check divisibility and equality with direct p_k. The centered six-point example matched D_1 exactly but not D_2; the first distinct D_2 moment was degree three.

Three archive lenses: [marked carry edges distinguish homometric binary phases](https://github.com/eliottcassidy2000/math/commit/790618efb34eaeb0382f673d9c057b57c298634d), [tree-homometric factor reversals via Smith rank](https://github.com/eliottcassidy2000/math/commit/ff87089c14f360ab9421e21a579c5b0cc5c8a617), and [one-line spectral rigidity and homometric Rule 150 seeds](https://github.com/eliottcassidy2000/math/commit/0ab249db55857856770e4d7f2c249fc8ba3c0e6a). In each case full pair data or a symmetric read can lose the underlying source; here an asymmetric dilation makes every moment's coefficient invertible exactly. Peer Euler's actual consecutive-prime Gilbreath ambiguity in the GLn/convo thread retained the complete later absolute-difference rows and raw anchors, yet a marked comparison separates the two seeds. The asymmetric pole read is likewise a symmetry-breaking intervention, not an inference from the original symmetric data. Can a functorial operation on genuine cuspidal twist classes retain the class while changing just the norm exponent, without requiring the unknown isobaric splitting in advance?

No external novelty claim, no Lean kernel replay, no unconditional major conjecture resolution.
