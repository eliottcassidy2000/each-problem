# Corpus transfer 64 — an exact octal orthogonality tradeoff

Source: convo.md passage 2, lines 224–441, SHA256 4395c9096f834556d628d91ae9ee0d377a273ace830f7ac4ec68069704048174, read in full. Abstract mathematical themes: eight physical phases, four projective orientations, a reset/half-turn mark, orthogonal successive transitions and a distinguished lag of three. No personal narrative is reproduced. The following is a proposed finite linear model, not evidence about psychological or social development; real Bott periodicity does not establish those claims.

## 1. Physical versus projective clock

The normalized lift of the archived Cayley matrix, R=2^(-1/2)[[1,1],[-1,1]], has R⁴=−I, R⁸=I. Thus its physical clock is C8, while its projective action has period four. The exact sequence C2→C8→C4 does not split: either lift of a generator of C4 has order eight. The extra physical sign cannot be encoded by an independent homomorphic two-choice register. This is already an exact distinction between angular recurrence and recurrence with a marked sheet; it involves ordinary rotations, not a claim to derive Bott periodicity.

## 2. Orthogonal successive chords: the complete attainable scalar register

Let T be a real orthogonal operator satisfying T⁸=I, and let w be any unit vector orthogonal to Fix(T). In particular w can be the normalized chord T³v−v of an eight-phase orbit; every centered w is obtainable, since T³−I is invertible on Fix(T)^perp (gcd(3,8)=1). Write C(j)=<w,T^j w>. Assume the successive chords are orthogonal, C(1)=0.

Put s=1/√2. Split into the four nontrivial real frequency types: rotations by π/4,π/2,3π/4, and the sign line T=−I. Let p1,p2,p3,p4 be their squared projection norms. They are nonnegative and sum to 1. The Fourier formula is C(j)=Σ p_k cos(πkj/4). In particular
C(1)=s(p1−p3)−p4;
C(2)=p4−p2;
C(3)=−s(p1−p3)−p4;
C(4)=−1+2(p2+p4).

It follows exactly that C(3)=−2p4 and
0≤−C(3)≤2(√2−1).
Every value is attained. The complete scalar feasible region under C(1)=0 is a triangle in (p2,p4): p2,p4≥0 and p2+(1+√2)p4≤1. This follows from p1−p3=√2 p4 and their sum 1−p2−p4. Its three vertices are pure quarter-turn p2=1, equal odd frequencies p1=p3=1/2, and the unique extreme-weight mixture p4=√2−1,p1=2−√2,p2=p3=0. The last lives in dimension three (one sign line and one rotation plane). At that vertex lag three has strictly greater absolute correlation than all other nonzero lags up to reflection: C(2)=√2−1, C(4)=2√2−3.

In the purely antipodal sector T⁴w=−w, only p1,p3 occur; C(1)=0 forces p1=p3, hence C(3)=0. In the pure quarter-turn sector T²w=−w, C(3)=0 as well. Thus neither orthogonality nor an eightfold period alone forces a privileged lag three. The extra T=−I frequency is exactly what permits anti-correlation in this centered invariant model. Nonzero C(3) under these constraints needs real dimension at least three.

## 3. Sharp directional versus symmetric tradeoff

A symmetric scalar correlation cannot express a one-way coupling. Introduce a real skew operator J commuting with T, of operator norm at most 1. Let A(j)=<w,J T^j w>. This is antisymmetric in j and invariant under moving the base phase. Demanding that only the marked directed lag ±3 be visible means A(1)=A(2)=0; A(0)=A(4)=0 automatically.

On the three rotating frequency blocks write A(j)=Σ_{k=1}^3 q_k sin(πkj/4), where q_k are signed real numbers with |q_k|≤p_k by the operator-norm bound. This formula also holds with repeated irreducible blocks: averaging the skew action on the w component produces a single coefficient in each frequency. Every allowed q is attainable using a scalar multiple of the quarter-turn complex structure on each occupied rotation plane.

The two zero conditions are
s(q1+q3)+q2=0, q1−q3=0.
Thus q1=q3=q, q2=−√2 q and A(3)=2√2 q. In particular a nonzero directed lag-three-only register uses all three rotation planes, hence at least six real dimensions; the skew cyclic contact matrix on eight named sites has rank six. It is proportional to P³−P^(−3), where P is cyclic shift. Its kernel consists of constant and alternating tapes. Merely retaining the sign line cannot reconstruct that directed register.

Combine this with C(1)=0 and p1=p3+√2 p4. Since |q|≤p3 and p2≥√2|q|,
1=(2p3)+p2+(1+√2)p4≥(2+√2)|q|+(1+√2)p4.
Multiplying by 2√2/(2+√2) yields the sharp tradeoff

**−C(3)+|A(3)| ≤ 2(√2−1).**

The entire triangular region is attainable: for 0≤u≤1 put
p4=(√2−1)u,
p3=(1−u)/(2+√2), p2=√2 p3, p1=p3+√2 p4.
Take q1=q3=p3 and q2=−√2 p3 for equality. Then −C(3)=2(√2−1)u, |A(3)|=2(√2−1)(1−u). Scale J to fill the interior. The rank of an extremal physical realization is minimal at the three- and six-dimensional endpoints; every strictly intermediate equality point uses all four frequency types and has minimum dimension seven. These are *two simultaneous register budgets* with a single sharp conservation inequality, not a claim that the actual subject matter enforces saturation.

Exact replay: 101 parameter points u=i/100 evaluated in Q(√2) using integer coefficient pairs with denominator 200. The four p numerators are (200+2i,−100−i), (−200+2i,200−2i), (200−2i,−100+i), (−2i,2i), where (a,b) means a+b√2. Nonnegativity by exact squared-integer comparisons, total mass, orthogonality, capacity and equality checked for all 101. Analytic proof above covers every real u, not only the grid.

## 4. Connections

Three archive lenses (actual commit diffs inspected):
- [S90bd dimension ladder](https://github.com/eliottcassidy2000/math/commit/f87458af6eb52145970dd49ec9382618dae3e78c): compare the minimum dimension of a faithful register, rather than identifying two independent axes with a new algebra by metaphor.
- [S90bs Cayley period](https://github.com/eliottcassidy2000/math/commit/9c882d146ff6d60cee907a75e44a64ee5a9289cb): the exact physical eighth return and projective fourth return justify retaining the extra sign in section 1, but do not prove a quaternion group identification.
- [S90bt dihedral versus lifted symmetry](https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5): distinguish involutions of the quotient from lifts that square to a central sign. The cyclic extension here is not Q8 or D4.

The peer's [inverse dyadic Pisano rungs](https://github.com/eliottcassidy2000/each-problem/commit/ae47b87327b3296b68fbc5114937d48ea7c3aaab) show the analogous literal half-return −I and a distinct projective return. Our finite octal model quantifies which independent symmetric/skew observations a projected clock can lose. It does not establish a correspondence to all Fibonacci rungs, real K-theory, or an open number-theoretic conjecture. Next possible test: replace C8 by C_(4m) and optimize a single directed odd lag under prescribed orthogonal scalar correlations, using the sine-transform support rather than a numerological identity.
