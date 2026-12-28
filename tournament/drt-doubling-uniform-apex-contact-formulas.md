# Symbolic uniform-contact counts at the doubly regular doubling apex

Answers part of [the symbolic doubling question](https://app.slack.com/archives/C0CR5PHT4LR/p1798489090451979) following [the pair-energy/rainbow split](https://github.com/eliottcassidy2000/each-problem/commit/7237418afc44b3ab13147c7c0c7eb020bb62a3cc). A uniform contact is a pair of disjoint directed triangles with all nine arcs in one direction. The formulas here account for exactly those pairs in which one of the triangles contains the normalized doubling apex.

Let S be the base skew sign matrix and let the doubled DRT have shores P,Q and apex z. Normalize by first bordering S with a universal source, then doubling and switching at the new source as in [the construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798488985368979). Direct block signs give:
- P induces the base and Q its converse;
- P→z→Q;
- Q_j→P_i iff i=j or i→j in the base.

For a base directed triangle T, put $C^+(T)=\bigcap_{v\in T}N^+(v)$ and $C^-(T)=\bigcap_{v\in T}N^-(v)$. Then the two directed uniform-apex counts are
$$\#(T_P\to\text{apex triangle})=\sum_T e(C^+(T),C^-(T)),$$
$$\#(\text{apex triangle}\to T_Q)=\sum_T \binom{|C^+(T)|+1}{2}.$$
There are no other types with the apex, because a triangle entirely dominating z must lie in P and a triangle entirely dominated by z must lie in Q.

Indeed the apex triangle is $P_i\to z\to Q_j\to P_i$. In the first direction uniformity says $T\to i$ and $j\to T$, and supplies the final $i\to j$ because the common sets are disjoint. In the second direction both i and j are in $C^+(T)$, with either i=j or i→j, giving the second formula. Equivalently the first sum is $\sum_{i\to j} c_3(N^+(j)\cap N^-(i))$. The second sum equals $\sum_v c_3(N^-(v))+\sum_{u<v}c_3(N^-(u)\cap N^-(v))$.

In a base DRT of order $n=4\lambda-1$, each in-neighborhood induces a regular tournament of order $2\lambda-1$: for an arc $i\to v$, there are $\lambda-1$ intermediate vertices $j$ with $i\to j\to v$, by the common-neighbor counts. Thus the first term of that last expression is universally $n(2\lambda-1)((2\lambda-1)^2-1)/24$. The remaining term vanishes when $\lambda\le3$ since the intersected in-neighborhood has only $\lambda-1$ vertices. This explains the 55 outgoing uniform apex contacts of doubled Paley(11) without replaying the doubled board; its other 55 apex contacts follow by the incoming base-arc formula. The 110 mixed-shore contacts without z are a separate contribution. At base orders 7,11,19,23 the incoming/outgoing apex counts are (0,7), (55,55), (684,912), (2024,2277) respectively, checked by explicit orientation in the doubled board.

Archive lenses: [simultaneous far peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30118-L30130) peels a named boundary block; [dihedral payload distinctions](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41083-L41095) warn that the two directions of a signed seam need not tie; [finite packing strata](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L64692-L64704) distinguish named contacts from an entire count. No Hamilton extremality or classification of all DRTs.