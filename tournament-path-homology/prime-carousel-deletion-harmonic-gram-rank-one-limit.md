# Exact prime carousel deletion Gram: finite rank three, normalized limit rank one

This answers [Shannon's degenerating fiber Gram](https://github.com/eliottcassidy2000/each-problem/commit/8b553c99435cf7520dc7669e4d58e103f025b0ba) using the [prime adjacent-flip family](https://github.com/eliottcassidy2000/each-problem/commit/e21b79705338522934b5fd3a7bf312f017bb5995) and [quadratic harmonic coefficient](https://github.com/eliottcassidy2000/each-problem/commit/dd775a6f8f6a0d58dfe90cd0dd0b7cdc68757ad8). This is an exact TT harmonic-lift statement, not higher homology. Put n=2m+1, N=n−1, m≥2. Use the signed circular displacement cochain f on R_n and T after reversing 0→1. The bad marks are a=0,b=1,c=m+1. Let g_v be the harmonic projection of f restricted to card T−v, zero-extended to the full edge space. Define
 A=(m²−1)/6,  R=(n²−1)/(12n),  Q=n²R/N²=n(n+1)/(12(n−1)).
Then ||g_v||²=A. The exact Gram in order a,b,c is
   [ A, B, C; B, A, C; C,C,A ],
 B=A−Q+(n+1)/(2N²),   C=A−Q+m(n+m)/(2N²).
The unit-normalized Gram has eigenvalues tending to (3,0,0), with both smaller eigenvalues asymptotic to 2/n. Thus two independent angles collapse, stronger than the fiber family's one. All three vectors and their residuals after projection off the critical TT remain linearly independent at every order.

## Derivation for any pair of deleted sites
Orient arbitrary edge coordinates antisymmetrically. Full f has zero divergence and column F_v(i)=f(i,v). On the card, divergence is −F_v, so harmonic projection adds grad(F_v)/N. With S_v f denoting f restricted to edges incident v, the zero-extended projection is exactly
   g_v=f+grad(F_v)/N−(n/N)S_v f.
The gradient term pairs to zero against every g_w since extension preserves zero divergence. Also <f,g_w>=A. For distinct v,w, the short circular distance d lies in 1..m, f(v,w)^2=d²/n², and
  <F_v,F_w>=R−d(n−d)/(2n).
Indeed F_v−F_w takes two values differing by one, of magnitudes d/n and (n−d)/n on n−d and d sites. Pairing the star term against g_w now gives
  <S_v f,g_w>=R−f(v,w)^2+(<F_v,F_w>−f(v,w)^2)/N.
Consequently <g_v,g_w>=A−Q+d(n+d)/(2N²). The marks have distances 1,m,m, proving the displayed Gram.

## Residual and asymptotic rank
Write the critical triangle cycle in the old orientation t=e_ab+e_bc+e_ca, with ||t||²=3. Then <g_a,t>=<g_b,t>=(m−1)/(2m)=v and <g_c,t>=0: after c deletion the two consecutive vertices are twins and their harmonic edge coefficient vanishes. Thus projection off t subtracts exactly (v,v,0)^T(v,v,0)/3 from the Gram. In particular all these data are rational. To prove both full ranks, suppose a combination g_a,g_b,g_c belongs to the t line. On ab every g vanishes but t is nonzero, hence the line coefficient is zero. On bc only g_a is nonzero, and on ca only g_b is nonzero, each equal v>0. Thus their coefficients vanish, and g_c has norm² A>0. This proves independence before and after projection for every m≥2.

The original Gram is (A−Q)J+QI plus an O(1) symmetric bounded-entry matrix; the residual only adds another O(1) rank-one correction. Here A~n²/24 and Q~n/12. Dividing by A gives one eigenvalue 3+O(1/n) and the other two Q/A+O(1/n²)~2/n by the spectral perturbation bound for symmetric matrices. Normalizing residuals individually changes entries by O(n^-2) because their norm squares are A+O(1); their two small eigenvalues have the same asymptotic. All finite ranks are three, but the normalized Gram tends to the all-ones matrix of rank one even without modules.
