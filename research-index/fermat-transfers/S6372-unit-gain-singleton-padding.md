# S6372: Singleton padding arithmetic for a preserved unit half-gain

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_construction_survey_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

In the two-receiver gains from the source, let a=H(A), c=H(B), b,d ordered two-nonempty-path cover counts. Both a,c are odd and b,d even. Adjoin u singleton SCCs to A, v to B (ordered joins). The number of ordered two-path covers allowing empty slots is b+2a; joining one singleton doubles it, not b+a. Hence b_u=2^u(b+2a)-2a, d_v=2^v(d+2c)-2c. The new signed half-gain is
g_(u,v)=ac+2^v a(d+2c)-2^u c(b+2a).
Write K=ac-g_target, L=c(b+2a), R=a(d+2c). Then 2^u L-2^v R=K. Both L,R even; their valuations need not equal, so put l=v2(L), r=v2(R), L'=L/2^l, R'=R/2^r, U=u+l, V=v+r. If K≠0 and U≠V, min(U,V)=v2(K). This fixes one padding exponent, after which the other is determined by a single positive-power-of-two test; enforce U>=l, V>=r. If U=V then (L'-R')2^U=K, again one power-of-two test. Thus for each prescribed sign ±1 with K≠0 there are at most three padding pairs, found without a width search. If K=0, equality requires L'=R', U=V; this can only happen for ac=1,g_target=+1 in the unit case. Then there is either no pair or a single infinite diagonal ray. The two physical placements still share gain and labeled Hamilton cycles; this only determines when their unit gain survives independent ordered singleton padding. No unrestricted inverse or exact perfect-number crossing follows.
