# Transfer 542–544: determinant-one lifts of the marked Cayley square

[Pinned transfer manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L544-L546). Transfer next index **545** after recording this batch. March 16 S90bs/S90bt/S90bu: distinguish the [projective Cayley rotation](https://github.com/eliottcassidy2000/math/commit/9c882d146ff6d60cee907a75e44a64ee5a9289cb), the [dihedral/quaternion lift](https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5), and the [seven-site Paley check](https://github.com/eliottcassidy2000/math/commit/9785815b6a8e744c01aa4f66780a8a99dfd8b272). This extends the [archived mixed Cayley marking census](https://github.com/eliottcassidy2000/each-problem/commit/a5d07c1d9b4f51a59711067554a1a8e4e502c328) from projective fixed points to actual determinant-one deck lifts.

## Named square and determinant datum

Over R=Z/M with odd M>1 and r distinct prime factors, put J=[[0,1],[-1,0]], A=I+J. Let S=[[a,b],[b,−a]] with a²+b² a unit, taken up to a scalar unit. In PGL₂(R), A has order four since A²=2J and A⁴=−4I; S has order two and conjugates A to A⁻¹ projectively. They generate a named D4 of order eight, which injects into each prime-power component. The nontrivial reflections cannot equal rotations: S anticommutes with J while each rotation commutes with it, and 2 is a unit.

Mark two bit vectors d,δ∈F₂^r, the local determinant square classes of A and S. Thus d is the split register of 2 and δ that of −(a²+b²). An element A^i S^j has a determinant-one lift exactly when i d+j δ=0. This uses the actual square units in each ring: an odd-prime-power unit is a square iff its residue is, by elementary lifting. We take the full inverse image of the marked D4 under SL₂(R)→PGL₂(R); the projective image of that inverse image is the kernel just described, and its scalar kernel is C₂^r.

## The exact four cases

| projective kernel | determinant-one inverse image |
|---|---|
| D4 (d=δ=0) | Q16 × C₂^(r−1) |
| C4 (d=0, δ≠0) | C8 × C₂^(r−1) |
| V4 (d≠0, δ∈{0,d}) | Q8 × C₂^(r−1) |
| C2 (d,δ independent) | C4 × C₂^(r−1) |

In the first case choose determinant-one lifts B,C of A,S. The named relations are B⁴=C²=−I and CBC⁻¹=B⁻¹; the scalar −I is the simultaneous negative sign at all places. For example B=uA with u²=1/2, so B⁴=−I and the conjugation relation uses (I+J)(I−J)=2I. The subgroup they generate has 16 elements and meets the scalar kernel just in {±I}. The cyclic cases follow from B or from the canonical lift J of A², with J²=−I. In the V4 case lift A² by J and the remaining projective reflection by a determinant-one scalar normalization of S or AS. It has square −I and anticommutes with J; the subgroup is Q8. In each case take a complement to the diagonal scalar sign inside C₂^r to obtain the stated direct product. This is why a projective four-clock does not by itself identify a quaternionic lift, and why componentwise lifts do not glue when their determinant characters conflict.

## Exact reflection counts

For p^e||M there are T=p^(e−1)(p−χ_p(−1)) projective choices [a:b] with invertible norm, exactly half with either determinant bit. Over F_p, in the split case the nonisotropic lines correspond to the nonzero split ratio, and the norm square character is the character of that ratio up to a fixed sign. In the nonsplit case the finite-field norm character is nontrivial on F_(p²)^× and trivial on F_p-scalar squares, hence is balanced on its projective quotient. Each allowed projective direction has p^(e−1) lifts. Therefore each full δ vector has exactly (∏T)/2^r choices. If d=0 precisely one vector gives Q16; if d≠0 precisely two give Q8, and all other vectors give the rank-two loss. At M=7 the lift types are Q16 and C8, four reflections each; at M=15 there are eight Q8×C2 and eight C4×C2 choices. The norm/sign counts were replayed by normal forms [1:b] and [a:1] with p|a at ten primes up to 31 and both e=1,2, testing 3,680 projective directions.

## Scope of the archived analogies

S90bs gets projective order four, but a chosen linear normalization and the named supporting reflections are additional marks. S90bt's quaternionic behavior is the determinant-one lift above in its stated eligible cases; the analogies to general fermion structure do not establish the arithmetic eligibility. S90bu's reliable finite tournament value is H(Paley(7))=189 by direct subset DP. A bare directed seven-cycle instead has exactly seven Hamilton paths, one per starting vertex. The Cayley deck and these Hamilton counts are different observers and give no Chan–Pak or Fermat-prime implication. For a fresh related archive comparison, [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivate keeping named lifts before merging the two local branches.
