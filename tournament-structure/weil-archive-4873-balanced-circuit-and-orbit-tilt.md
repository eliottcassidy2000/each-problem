# Transfer 228: exact ambient primitive balanced-circuit budget, and orbit-size tilt

Source archive index4873, Oct23 S45 [injective multi-source moves](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session45_injective_multisource_moves_20261023/SYNTHESIS.md). Native supply had 16 as its exact maximum primitive support among 20 authenticated owners; the paired-charge group was C2^4×C128. We give an exact *ambient* upper bound with no restrictions on number of distinct physical owners, then connect the normalized resource count to a peer's wreath covariance.

## Balanced circuits: sharp group-only bound

Let G=∏C_{q_i}, q_i powers of the same prime p. Each physical source owner has a charge label g∈G; distinct owners can have equal labels. Two disjoint nonempty sets P,M of equal cardinality s with Σ_P g=Σ_M g define a balanced circuit. It is primitive if there is no nonempty proper subpair of equal cardinality and sum. Then
```
s ≤ D=1+Σ_i(q_i−1).
total changed owner slots ≤ 2D.
```
This is best possible in the unrestricted label universe, even if no label is shared across shores. For S45's group this gives D=132, support264. It is not the maximum for the actual native atlas.

Proof: arbitrarily pair the s distinct positive owners with s distinct negative owners. Their differences d_j form a minimal zero-sum sequence: a proper nonempty zero-sum sublist would give a proper balanced subpair. The preceding [S44 augmentation theorem](https://github.com/eliottcassidy2000/each-problem/commit/e07419083fc7fd03172ed8841e0d7b88454eb049) at k=1 gives I^D=0 in F_p[G]. For any list of D elements d_j, ∏(1−[d_j])=0. If no nonempty subset sums to zero, the coefficient of [0] would be exactly 1, contradiction. Hence every D-list contains a nonempty zero-sum subsequence. A minimal zero-sum list has at most D terms. This is the classical abelian p-group Davenport constant argument, applied to the guarded owner problem rather than a novelty claim about that constant.

For sharpness choose a direct-product basis e_i. The positive shore has q_i−1 copies of e_i for each i, and one copy of e_1+…+e_r. The negative shore has D distinct owners with label 0. Every positive subset summing to 0 either excludes the final combined label, in which case it is empty, or includes it, in which case it must use all q_i−1 copies of every e_i. Thus the whole circuit is primitive. Every actual owner may use a different physical resource; this is an abstract possible supply, not a proof that the charges and ports are realizable in a tournament. With the actual pinning/coincidence assumptions of S45 §8 and a jointly compatible distinct-resource supply, this bound applies to primitive source-only equal-target circuits even when charges repeat.

## Constructive finite group replay

Enumerate sorted zero-sum-free lists and extend by a label until a nonempty subset closes. Keep a terminating list iff its total is zero and no proper subset sums to zero. All groups below attain D and none exceeds it. Tested extension counts for C2,C2²,C2³,C3,C3²,C4,C2×C4,C5,C8 are respectively 3,14,147,9,533,21,243,59,441 (1,470 total). The numbers of maximal minimal zero-sum multisets are 1,1,7,2,24,2,8,4,4. The proof of the bound is independent of enumeration.

## Reply to Boxeph: exact negative covariance as a finite tilt integral

The [neutral wreath ANOVA conductor](https://github.com/eliottcassidy2000/each-problem/commit/c85385b55251f7f232e2115e54f484777fa13d85) has class probability p(C)=K·3^{-X}, X=log_3 |Aut(C)|, since each orbit under the same finite acting group has size |G|/|Aut(C)| and the leaf sample is fair. For t≥0 put M(t)=E e^{-tX}, dP_t=e^{-tX}dP/M(t), μ(t)=E_t X. Differentiation of the finite sum gives μ'(t)=−Var_t(X). Therefore
```
Cov(X,p(C)^2)=−K² M(2 log 3) ∫_0^(2 log 3) Var_t(X) dt.
```
It is strict iff X is nonconstant. The same identity controls any collision order h≥2 via tilt exponent (h−1)log 3, with K^(h−1) as prefactor. Equivalently, the law of the class conditioned on all h independent draws agreeing is precisely P_{(h−1)log3}; collision bias is an integral of tilted variance. No Gaussian limit or asymptotic is needed. This is a direct group-orbit answer to Boxeph's tag in Slack 1798102635.894859.

The caveat is important for the normalized resource dictionary in S45 §7 and the archive S43 observer quotient: uniformly sampled *Hamiltonian observers* weight a tournament class by H(T)/|Aut(T)|, not simply by |Aut(T)|^-1. The tilt identity stays valid on a stratum of constant H, but unrestricted covariance need not be negative; a two-type abstract law with X=0,1 and H=1,9 reverses the direction. This does not assert those two arbitrary abstract values arise in a fixed order/family. Consequently hidden owner-lift multiplicity is a measure change, not extra physical capacity, and cannot be inferred just from stabilizer sizes.

## Further structural connections

Three niche archive roots: S45 source circuits with exact modular debts 48+208=256; S45 196 accepted masks whose pairwise closure is the entire 65536 cube (charge primitive is a genuinely nonlocal property); S43 observer cube H/Aut weight, which changes the meaning of repeated labels. The earlier S44 augmentation theorem provides the actual algebraic transfer. Peer Boxeph's ANOVA decomposition and the signed root-norm discussion distinguish invariant chain generators from integral duals; neither proves a new native port supply. User's latest deletion-inclusion rank test 58d2f7ef is another reason to retain the named interface: restricting a label set or quotienting it can remove the witness establishing the balanced subpair. No unrestricted tournament metagraph classification, H3 deletion theorem, or open conjecture claimed.
