# Principal-specialization root obstruction: exact one-return cutoff

**Result:** the all-real-roots question asked in [kind-pasteur S30](https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f) has a negative answer even for a strong nine-vertex tournament. In the one-back-edge ordinal family the cutoff is exactly six intermediate vertices. This is a root-structure theorem, not a solution to Chan–Pak.

Use the odd-cycle-pack principal specialization
 u_T(m)=sum_P 2^c m^(n-L+c),
where c is the number of vertex-disjoint odd cycles in P and L their total support. This is the inherited Grinberg–Stanley principal-specialization identity (the factor 2 per odd cycle and free singleton factors m). For odd n define Q_T(w) by u_T(m)=m Q_T(m²).

Start with a transitive tournament and reverse just the edge between two vertices separated by t intermediate vertices. Every directed cycle must use this reversed edge, and away from it the path is increasing. An odd directed cycle of length 2j+1 is therefore exactly a choice of 2j−1 intermediate vertices. No two cycles can be disjoint. Thus for d=ceil(t/2),
 Q_T(w)=w^((n-1)/2-d) P_t(w),
 P_t(w)=w^d+2 sum_{j=1}^d binom(t,2j−1) w^(d-j).
If t=0 the tournament is transitive and P_0=1. The formula is valid for arbitrary outside spectator vertices (the whole order is odd).

**Theorem.** P_t has only real roots precisely for t=0,1,2,3,4,5. For every t>=6 it has a nonreal conjugate root pair.

Proof. For t=1,2 the polynomial is w+2,w+4. For t=3,4 it is w²+6w+2,w²+8w+8, positive discriminants. For t=5 it is w³+10w²+20w+2, discriminant 7092>0, so all roots are real. All real roots are strictly negative by the positive coefficients.
At t=6, P=w³+12w²+40w+12, discriminant −8752, hence a nonreal pair.
At t=7, P=w⁴+14w³+70w²+42w+2. Its derivative is twice the cubic 2w³+21w²+70w+21, whose discriminant is −297332. Thus there is only one real critical point, simple. A real quartic with all roots real would have at least three real critical roots counted with multiplicity; the derivative's nonzero discriminant and nonreal pair make this impossible.
For t>=8, apply the necessary Newton inequality for a positive-coefficient degree-d polynomial with all negative real roots:
 b_1² >= (2d/(d−1)) b_2.
Here b_1=2t, b_2=2 binom(t,3). If t even, d=t/2, the RHS equals 2t²(t−1)/3, exceeding 4t² for t>=8. If t odd, d=(t+1)/2, the RHS is 2t(t+1)(t−2)/3, exceeding 4t² for t>=9. So real-rootedness fails for all remaining t. QED.

The strong nine-vertex witness is the increasing tournament on {0,...,8} with only 8→0 reversed. Every vertex reaches every other via that return edge. It has t=7, Q_T=P_7, and H(T)=Q_T(1)=129. The t=6 witness padded by a transitive singleton also has order nine, Q=w P_6, H=65. These are exact examples, not an inference from a failed numerical root finder.

In terms of the archived first-coefficient discussion, the one-return conflict graph is complete (all cycles share the same edge), but the principal specialization weights different cycle lengths differently. It can therefore have nonreal roots even though the untyped cycle-packing independence polynomial here is linear. The first new obstruction is a one-layer extreme return, not a complicated multi-cycle interference.
