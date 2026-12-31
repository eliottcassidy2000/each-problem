# GLN rated crossing normal form: exact fixed-parameter quantifier bridge

Pinned sources read in full: [RatedStatements.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/RatedStatements.lean) and [RingIdentity.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/Statement/RingIdentity.lean). No Lean build is claimed. This is an elementary bridge between the definitions, not a proof of either arithmetic/global comparator.

## Cutoff and coefficient budget

In a RatedCrossingExpansion term each of the four internal wires has size 2^p,2^p,2^(n−p),2^(n−p). The integer contracted function T has |T(x)|≤2^(2n), from the number of internal assignments and |SignType|≤1. The literal wire locality condition says each local tensor depends only on its two incident legs; so these contractions coincide with the numerators in RingTerm, and conversely. RingIdentity is real-valued but these numerators are integers, hence all approximations here are dyadic.

For fixed hi≥1, divide NormalForm(a) by 2^hi. Its summands then have denominators 2^d with d=hi−h∈[1,lo+hi]; the error bound becomes 2^(−acc−hi), with an arbitrary integer shift Z. Conversely a ring approximation to a/2^hi with these bounded denominators has EXACT dyadic error E/2^(lo+hi) because a,Z,T are integral. Multiplying back recovers the specified NormalForm with an integer E. If a denominator d=0 occurs it can be absorbed in Z; zero sign tensors pad missing terms. For crossing a∈{0,1}, any such approximation with J≤2^n satisfies
    |Z| ≤ 2^(−hi) + J 2^(2n−1) + 2^(−acc−hi) ≤ 2^(4n)
for n≥1 and acc≥1. Thus the source's bound on Z costs no additional arithmetic if β≥4.

## Fixed-parameter bridge

Let FixedRated be the weakening of RatedCrossingExpansion in which ρ,C,C' are arbitrary fixed positive integers and the threshold n₀ may depend arbitrarily on all three; retain β=4, J=2^floor(n/ρ), lo=(C+4)n, hi=C'n, acc=Cn, z=4n. Then, classically,
    FixedRated  iff  NOT NoRingIdentity.
This does NOT identify the source's full uniform RatedCrossingExpansion (which permits one n₀,β per ρ and requires n≥n₀(C+C')³).

Proof forward. If the NoRingIdentity witnesses δ>0,C₀ are supplied, choose ρ with 1/ρ≤δ, choose C=C'=max(1,C₀). The normal form gives an identity at θ=2^-C'n and error 2^-2C'n and J≤2^{δn} for every sufficiently large n. For C₀≥1 this contradicts the infinitely-often obstruction directly. If C₀=0, the obstruction cannot hold because all-zero terms and Z=0 approximate crossing at error 1 for J=1. Thus FixedRated implies the negation.

Proof reverse. Negating the infinitely-often NoRingIdentity assertion means: for each δ>0,D≥1, at all sufficiently large n there is some J≤2^{δn} and the specified identity at θ=2^-Dn with error 2^-2Dn. Fix ρ,C,C'>0, set δ=1/(2ρ) and D=max(C,C')+1. For n≥2ρ we have J≤2^floor(n/ρ). Apply the proved RingIdentity.mul_two_pow rule with k=(D−C')n, obtaining the target coefficient θ=2^-C'n and error 2^{-(D+C')n}≤(1/2)2^{-(C+C')n}. After removing zero-denominator terms into Z, discard all terms with denominator exponent d>(C+C'+4)n. The total absolute cost of the discarded terms is at most
    J*2^(2n) * 2^{-(C+C'+4)n-1}
      ≤2^{-(C+C')n}*2^{-n-1}.
Keep the shift Z and pad with zero tensors to the prescribed J. The total error now fits 2^{-(C+C')n}, the dyadic error lifts to E as above and |Z|≤2^{4n}. The bounded normal form exists at all sufficiently large n for the fixed parameters.

The important missing improvement is uniformity of the eventual threshold in C,C'. A statement proving eventual existence separately for every fixed parameter pair does not imply the source's uniform cubic onset. No claim about RatedCayleyRouting, no new independent resolution of NoRingIdentity or of abc.

Connections: [first fixed-height crossing versus actual crossing](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d) separates bounded and uniform onset; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) distinguishes fixed parameters from a controlled tail; [contextual half-evaluation ideal](https://github.com/eliottcassidy2000/each-problem/commit/3f85c24c8464425c137b2f774edaf2485e953874) keeps the exact integral kernel after dividing by powers of two.
