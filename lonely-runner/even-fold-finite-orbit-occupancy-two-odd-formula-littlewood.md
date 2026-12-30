# Finite orbit occupancy improves the even-fold measure test

Source [oracle S558o, HYP-2065](https://github.com/eliottcassidy2000/math/commit/852754bfb065f9a6263dd1b6054e857771885257). The archive's positive-measure condition is equivalent to **strict** lonely clearance >1/n, not weak clearance >=1/n: the standard tight sets can have zero safe measure and still be lonely. We derive a quantitative finite-fiber test rather than use the global union bound or an unjustified anti-correlation assumption.

Let 0<θ<1/2 and V a finite set of positive integer speeds. Fix integer q>=2, let F={v∈V:q divides v}, U=V\F, and let G be the strict good set of all folded speeds F at threshold θ. It is invariant under t→t+1/q. Assume μ(G)>0, for instance if a proved smaller-runner LRC bound gives strict margin on F. For v∈U put g_v=gcd(v,q), m_v=q/g_v and

    b_v = g_v ceil(2θ m_v).

Outside a finite set of boundary times, the bad shifts j∈Z/q for speed v have cardinality ≤b_v. Indeed the q shifted phases run over an equally spaced m_v-grid, repeated g_v times; an interval of length2θ covers at most ceil(2θm_v) grid points except for the endpoints of an exact integer-length grid arc. The finite set of such boundary times does not affect any measure.

**Finite orbit bound.** Put C=Σ_{v∈U} b_v. If S denotes full strict good set, then
\[
\mu(S)\ge\max(0,1-C/q)\mu(G).
\]
If C=q and a pair of unmarked danger arcs has simultaneous overlap on positive measure inside G, then strict full clearance exists, and
\[
\mu(S)\ge\frac1q\,\mu(G\cap D_a\cap D_b)
\]
for that pair a,b. Here D_v={t:||vt||<θ}; strict/weak boundaries are null.

Proof. For each orbit of q shifts, G includes either all or none. On a G orbit there are at most C blocked shift incidences; subtract their union from q. In the equality case a simultaneous bad shift contributes at least one duplicated incidence, so some shift is unblocked. The set of G orbits with such a collision is the orbit saturation of G∩D_a∩D_b, whose measure is at least the unsaturated intersection. Integrating the finite-orbit counts via invariance gives the bounds.

For n=14, θ=1/14 and q=4, each odd unmarked speed has cost1, while a speed congruent2 mod4 has cost2. With strict positive folded set from the multiples of4, any configuration with #odd+2·#(2 mod4)<4 has positive strict safe mass (in particular at most three odds when all other speeds divisible4). At equality, a single positional collision in the folded window certifies strict loneliness. This improves the old measure comparison, which would demand G exceed the unmarked runners' total unrestricted danger length.

**Exact two-odd formula.** For the even-fold q=2 at θ<1/4, suppose there are exactly two odd speeds a,b. Define L_v={||vt||<θ} and middle set J_v={θ<||vt||<1/2−θ}. The half shift takes L_v to H_v={||vt||>1/2−θ}; they are disjoint. In G, half shift preserves measure, so μ(G∩L_v)=(μ(G)−μ(G∩J_v))/2 (boundary phases ignored). Inclusion-exclusion gives the exact identity
\[
\mu(S)=\tfrac12[\mu(G\cap J_a)+\mu(G\cap J_b)]+\mu(G\cap L_a\cap L_b).
\]
Thus zero strict safe measure forces both odd runners to be extreme, low or high, almost everywhere on G, and their extremes must be opposite. In particular ||(a-b)t|| and ||(a+b)t|| must both exceed 1/2−2θ almost everywhere on G (the inequalities are strict except null boundaries). Any open folded-good window where an odd runner visits the middle, or where both odds are simultaneously low, is enough.

This gives a precise positional target in the archive's even-fold lemma. It uses finite marked orbits, analogous to the odd rotation and antipodal binary registers, and does not assume independent or negatively correlated phase events. It is not a proof that the two-odd obstruction is impossible or a proof of unrestricted LRC at n=14.
