# GLn source pass: exact composition budgets and doubled star gain
Read complete pinned [SideConditions.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/Rounds/SideConditions.lean) and [StarMove.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Splitting/Rounds/StarMove.lean). Following the prior scalar halving pass, these are proposed arithmetic improvements to named source inequalities, not a Lean rebuild.

## Composition
The literal CompConst fields require m>=1, m>=l+a, m>=l', and t at least each of ab+b, a+bm, am+b, b/w. Thus for fixed nonnegative l,l', positive w, the least possible pair for the source definition is
m=max(1,ceil(l+a),ceil(l')), t=max(ab+b,a+bm,am+b,ceil(b/w)).
The proof chooses a sum; taking the max preserves every stated guard.

There is a further local redesign: replace the first budget field by m²>=l+a, remove the gain field m>=l', and replace am+b<=t by a l'+b w²<=t. In the actual two-move proof these fields are only used to bound potential and intermediate budget. Indeed
lΦ+a x²≤(l+a)B²≤(mB)²,
l'(lΦ+a x²)+b(wx)²=l'lΦ+(a l'+b w²)x².
All load, nodes, orbits, index, size, and heavy guards stay with the original remaining fields. Consequently the same proof structure works with the smaller integers m=max(1,ceil(sqrt(l+a))), t=max(ab+b,a+bm,ceil(a l'+b w²),ceil(b/w)); hypotheses 0<w<=1 are retained. This is the sharp scalar choice under these redesigned constraints (not a claim of globally minimal realizable diagram size).

## Star gain
The actual card identity is M+G=640 A with A=d L², G=d³ σ and L=2d²+σ. Source assumes L≤8d² and L≤2σ, hence 4≤x=L/d²≤8. Exactly G/A=(x−2)/x². Its derivative is (4−x)/x³, so the uniform minimum is 3/32 at x=8. Thus M≤640 A(1−3/20480), whereas the source only uses the weaker 1−1/10240. This holds all positive d, with no need to alter chosen labels.

Choose δ=1/20480. The two merges each charge factor (1+δ); using the improved cardinal reduction,
(1−3δ)(1+δ)²=1−δ−5δ²−3δ³≤1−δ,
and (1−3δ)(1+δ)≤1. These are precisely the once/twice inequalities in star_potential_le with the source's 1−4δ replaced by 1−3δ. The two invoked constructions tensor and star already take a positive parameter δ; thus the displayed arithmetic path supports a star move potential loss 1−1/20480 rather than 1−1/40960. All source geometric hypotheses, budget side conditions, node reduction factor 1/2, and degree bounds are unchanged. No implication for the final abc claim asserted, and no transitive dependency or kernel replay performed.

Archive links: [stopped currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) keep additive charges per step; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) isolate the exact min/max region; [pair projector gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) distinguishes a real potential from integral capacity. The same idea as the parity determinant work: don't independently bound two coupled factors when their joint ratio is explicit.
