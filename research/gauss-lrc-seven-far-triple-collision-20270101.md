# Seven correlated far clocks: a three-leg collision certificate

January 1, 2027. A rigorous extension of Littlewood's shared-shift cap (2c4c92c3f0ab53237c8dff00fa4d9f2e2a43a131) and Heraclitus's one-pair correction, Slack 1798815462.859289. This concerns the frozen two-torus model, not general LRC.

Let the seven distinct integer offsets be e_i. On uniform (x,y) in T² write the marked sector of leg i as floor(7{y+e_i x}). Let D(x,y) be the event that at least two far marks collide. The base occupies exactly one sector (the k=8 case), otherwise the following conditional bound is weighted by the actual base missing-mask size.

**Theorem:** P(D) >= 1/3. Consequently the frozen full-coverage probability with one base mark is <= 5/7, improving the designated-pair 43/49 bound. The same physical freezing error (448+98W)/M from the earlier source can then be added. This is not a sufficient unconditional runner bound.

Proof. Choose three distinct offsets whose ordered gaps are unequal, possible among any four distinct integers: use the two extremes and an interior point other than their midpoint. After translation and division by the gcd of the differences (a measure-preserving change of circle variable), their offsets are 0,a,b with 0<a<b, gcd(a,b)=1 and b>=3.

For d nonzero, the conditional probability of a same-sector pair is c_d(x)=(1-7||dx||)_+, of mean 1/7. All three pair events have this mean. Any intersection of two among them is exactly the triple collision T, so the union of the three has probability 3/7-2P(T). It suffices to bound P(T)<=1/21.

Pointwise P(T|x)<=min(c_a(x),c_b(x)). For 0<t<1/7, let L(t)=meas{x: ||ax||<t, ||bx||<t}. Parameterize x=(j+u)/b mod 1, j=0,...,b-1, |u|<t. For fixed u, {a(j+u)/b} is a shifted b-point equally-spaced grid. An arc of length 2t meets at most floor(2bt)+1 grid points (endpoints immaterial). Thus L(t)<=2t(floor(2bt)+1)/b. By layer cake, integral min(c_a,c_b)=7 integral_0^(1/7) L(t) dt.

If b=3, floor(2bt)=0 throughout and the resulting bound is 1/21. For b=4,5,6 the only step is at t=1/(2b), and the bound is 2/(7b)-7/(4b³), each <1/21 by direct substitution. For b>=7 use floor(2bt)<=2bt: the bound is 4/147+1/(7b)<=1/21. Hence P(T)<=1/21 and P(D)>=3/7-2/21=1/3. No independence of the offsets was used.

For every x, quotient y by translations 1/7. If D occurs, at most six far sectors are occupied. Of the seven translates, at most one can complete the six missing base sectors, by the earlier shift cap (or simply the unique absent sector must coincide with the base sector). If fewer than six occupied, none can. Since D is invariant under this translation, full coverage <= 1-(6/7)P(D)<=5/7.

For a general base with m(x) missing sectors, the same argument gives
p0 <= 1 - (1/7) integral m(x) [c_a(x)+c_b(x)+c_(b-a)(x)-2 min(c_a(x),c_b(x))] dx,
using the original differences before rescaling x for the weighted expression. The bracket is the conditional union lower bound; it may be replaced by the exact triple agreement if desired. It is nonnegative since c_a+c_b>=2min. This preserves the physical base marks and can be integrated by the rational wall compiler. It does not imply a uniform weighted lower bound for arbitrary m(x).

Archive lenses (actual source excerpts):
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/04-computation/lrc14_multi_outlier_extension_kps.py : ratio-dependent pair overlap and packed-cluster 2-torus.
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/04-computation/lrc14_sharp_boundary_support_opus_S219.py : missed-sector boundary cancellation.
- https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/euler-period36-cover-exact-overlap-histograms.md : a triangle overlap term can be necessary even when pair incidence is known.
