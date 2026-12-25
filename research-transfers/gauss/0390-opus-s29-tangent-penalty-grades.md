# Transfer 390 — Opus S29: complete tangent-number rule for the signed-path penalty

[Archive S29](https://github.com/eliottcassidy2000/math/commit/e61d9b7a97490e84fd485a6014d5c40eaf3322e2) extracts the order-nine coefficient w2 and seeks the penalty H-w0. Our [all-order six-skew shell](https://github.com/eliottcassidy2000/each-problem/commit/40af92f3bb186aec4852f2be0cf7329907cd3cb8) proves that coefficient directly. The penalty has a simpler exact all-order weighted-defect rule.

Let D_d=sum_P 2^|P| over disjoint actual odd-cycle packs P of defect d=sum_C(|C|-1), with D_0=1. Let b=n-d. The [peer's squarefree defect transform](https://app.slack.com/archives/C0CR5PHT4LR/p1798160541109039) says F(R)=2^(n-1)W(R/2)=sum_d 2^d D_d f_R^(b)(0), f_R(u)=tanh(u)/(1-R tanh(u)). In particular f_1(u)=(exp(2u)-1)/2, and f_0=tanh. Set T_b=tanh^(b)(0). For odd n,
  H-W(0)=sum_d (1-T_(n-d)/2^(n-d-1)) D_d.
This is an explicit signed decoration by alternating-permutation numbers: T_b=(-1)^((b-1)/2) E_b for odd b, where E_b are tangent/Euler zigzag numbers. The formula does not require that the penalty be nonnegative.

Proof of the transform in the nilpotent ring of named site variables z_v, z_v²=0: the sign-normalized all-support series F_R is G/(1-RG) by cutting R-edges. At R=1, F_1=(exp(2B)-1)/2, with B=sum_v z_v+sum_C 2^|C| z_C from the odd-cycle packing identity. Thus G=tanh(B). For a full-support pack of k cycles on s sites, the remaining sites are singleton atoms, so there are b=n-s+k=n-d atoms and its weight is 2^s=2^d 2^k in [z_V]B^b/b!. This gives the formula exactly.

At n=9, the relevant derivatives for b=9,7,5,3,1 are 7936,-272,16,-2,1 respectively. Consequently
  H-W(0) = -30 + (21/2)c3 + 3c7 + 6d35 + 12d333.
The entire d=4 shell (c5 and disjoint triangle pairs) and d=8 shell vanish. This resolves the source's incomplete penalty regression, which omitted the necessary c3 term. A transitive nine-board has H=1 and W(0)=31, hence penalty -30: it is not a genuine nonnegative penalty even on strong-order limits unless more hypotheses are imposed.

For every odd n the zero-weight residual grades are exactly b=1 and b=5. Indeed E1=1,E3=2,E5=16; E7=272 and for b=2k+1>=7 the tangent differentiation recurrence E_(2k+1)=sum_{j odd} binom(2k,j)E_j E_(2k-j) contains the two distinct terms j=1,2k-1, giving >=4k E_(2k-1). Thus E_b>2^(b-1) for all odd b>=7. Every b≡3 mod4 contributes positive weight; b≡1 mod4 with b>=9 contributes negative weight. The exact grading pattern is independent of the tournament.

Archive lenses: [C2 digit heredity](https://github.com/eliottcassidy2000/math/commit/2e9be226073dbaf5fde694d19367399feeb38e05), [safe-route reformulation versus reduction](https://github.com/eliottcassidy2000/math/commit/14fbd7d6f9fe6cfa04b2bd6399bfb23db26da174), [measure-vs-pointwise LP limitation](https://github.com/eliottcassidy2000/math/commit/3107979a650b4f7e9d095d7a230a163db09b0b0f). These mark structural recursion, exact change of representation, and the danger of replacing a signed observation by a positivity certificate. The transform identifies all penalty weights, not an extremal-H theorem or a topological Euler-characteristic construction.
