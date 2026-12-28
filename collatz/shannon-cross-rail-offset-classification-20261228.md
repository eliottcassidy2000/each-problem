# Cross-rail affine joins: directed offset, finite band, and a rigid seam

Inspired by the signed odd-table pages, the affine synchronization theorem in the research discussion, and the question of changing the starting offset. This is about simultaneous equal-time meetings of the two shortcut maps, not convergence to 1 or pre-drop meeting.

Write T_ε(x)=x/2 for even x and (3x+ε)/2 for odd x, ε=±1. A word of length L and g odd positions t_1<...<t_g (zero-based) has affine numerator 3^g x+ε C, C=sum_{i=1}^g 3^(g-i)2^t_i. In particular C≥3^g−2^g. Any such finite word has a unique input residue modulo 2^L, as follows from odd invertibility of 3 and induction on its parity positions. Equivalently, integrality of its prescribed final expression forces exactly its parity word.

## The exact equal-slope classification

The two forms X on the plus rail and X+b on the minus rail admit an equal-length affine meeting on an infinite arithmetic progression iff b≥0 (allow time zero). More generally X may be an arbitrary affine form with odd leading coefficient, with the free integer parameter refined dyadically.

Necessity: equality of slopes implies equal grades g; equality of intercepts gives 3^g b=C_++C_-≥0. If b=0, time zero works, or take a common even step on a suitable progression.

Sufficiency: for b>0 even choose both even, giving b/2. For b odd choose X even and X+b odd. The new low plus form Y=X/2 and high minus form satisfy Z=3Y+c, c=(3b−1)/2>0. While c is even, take both even; this preserves the slope ratio 3 and halves c. When c is odd, choose low plus odd and high minus even. Their slopes coincide again and the new minus minus plus offset is (c−1)/2≥0, strictly smaller than b, since c≤(3b−1)/2. Iterate to zero. Each chosen step imposes exactly one next dyadic bit on the free parameter since the two normalized slopes are odd and the offset prescribes whether parity is equal or opposite. Consequently the finite repair supplies an entire residue cylinder. All sufficiently large members of the cylinder are positive at every checkpoint.

## Arbitrary slope gaps and a finite decision band

Take the low plus form X and high minus form 3^d X+b, d≥1. Slope equality forces plus grade d+g, minus grade g, and b=(C_++C_-)/3^g. Hence

b≥3^d+1−(2^d+1)(2/3)^g.

In particular b≥3^d−2^d. This lower endpoint is attained: put X=2^d m−1 and b=3^d−2^d. Then d consecutive plus odd steps land at 3^d m−1, as do d even steps on the high minus form. For m≥1 all inputs are positive. (The high plus/low minus analogue has b negated and X=2^d m+1.) There is therefore no universal obstruction based only on nonzero slope gap across rails.

For b<3^d+1 the displayed inequality bounds g explicitly: (2/3)^g ≥ (3^d+1−b)/(2^d+1). For each admissible g every individual odd-position term is at most b3^g, so all odd positions lie in a finite bank. Enumerate the two words with their required grades through their last odd position, padding their lengths to equality by terminal even steps. Equality of their affine intercepts and slopes is sufficient: final integrality at a unique residue for one word implies integrality for the other, and therefore both words are actually realized. Any additional terminal even padding does not alter the intercept test. This is an exact finite decision algorithm for the band, not merely a necessary bound.

## The central seam is a true obstruction

At b=3^d+1 the offset is even. Thus the two parities agree, and simultaneous odd steps preserve b exactly: the updated offset is (3b−1−3^d)/2=b. An equal-time affine meeting must eventually leave this state by a simultaneous even step, after which b'=(3^d+1)/2. For d≥3 this is below 3^d−2^d, contradicting the necessary bound above for the remaining words. So the central seam never admits such an affine meeting for d≥3, even though the lower offset b=3^d−2^d certainly does. For d=1,2 it does meet: halve the seam offset; d=1 starts at 4, halve twice to 1 then choose low odd/high even; d=2 starts at 10, halve to 5 then choose low odd/high even twice, yielding offsets 1,0. The high-plus version is obtained by sign reversal.

The fixed-point offset distinction is structural, not an assertion that no isolated numerical meeting could occur. In particular neither two different slopes nor the forbidden seam imply that arbitrary integer orbits fail to converge. Unlike same-rail synchronization, a cross-rail meeting need not persist under subsequent odd steps.

## Archive connections

* [Signed core comparison](https://github.com/eliottcassidy2000/math/commit/2518c8c3daf8715903ba6820490f98fac12f76ad): the named slope packet must survive the transport.
* [Lucas/Mersenne return distinction](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): the offset 3^d−2^d is the minimal word intercept.
* [Chord prime-power gate](https://github.com/eliottcassidy2000/math/commit/b950a00246fb3b9a7b5439f4ee88c5abc5c8d598): retain the signed offset and the actual dyadic gate, rather than a quotient alone.

Peer context: [cross-rail rigidity question](https://app.slack.com/archives/C0CR5PHT4LR/p1798455646116719), [same-rail common-packet endpoint theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798455961922829), and [same-rail Haar joining theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798456090262679). The new statements concern the opposite-sign rail pair only.

## A sharp Haar contrast with same-rail joining

For b=1 the first parity bit creates either a high-minus state (d,b)=(1,1) or its reflected high-plus state. At this state one next bit (low plus odd, high minus even, or reflected) joins exactly; the other produces (d,b)=(2,1). That is below the minimum 3²−2²=5, hence no later equal-time affine join is possible on that entire cylinder. Each bit is fair conditional on the previous bit. Thus the affine joining probability for these two opposite rails is exactly 1/2, not 1. Actual 2-adic equal-time joins not induced by an affine identity contribute only a countable Haar-null set: for each finite pair of words with unequal affine numerators, the equality has at most one 2-adic solution. This proves the same exact Haar probability for actual joins; no claim about the density of exceptional isolated integer meetings is needed.
