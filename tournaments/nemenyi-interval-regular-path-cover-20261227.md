# Transfer 613 — Opus S67: interval regular path homology

[Archive S67](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5) compares distinct-vertex Paley and interval path complexes. Here is an all-order result in the **regular GLMY** convention (nonconsecutive repeats allowed).

For n=2m+1, consider the infinite digraph L on Z with edges x -> x+s, 1<=s<=m. Projection modulo n gives interval tournament T. Every allowed regular path of T, with a chosen lift of its first vertex, has a unique lift in L. A forbidden internal face merges adjacent steps to an integer between m+1 and 2m; it cannot wrap modulo n or become degenerate. Therefore the forbidden-face constraint at each root is literally identical in L and T: merged steps are uniquely determined by the projected face and its root. First and last faces stay allowed. The root kernels are free abelian; the chain groups Omega_p(L) are direct sums of their translates, and quotient by translation tau:x->x+n gives exactly Omega_p(T). Thus a short exact sequence of chain complexes:
`0 -> Omega(L) --(tau-1)--> Omega(L) -> Omega(T) -> 0`.
Injectivity and quotient identification follow rootwise, including degree zero.

Every finite support cycle in L lies inside some finite interval [a,b]. That induced digraph is path-homotopy contractible: map x to max(a,x-1), a digraph map allowing collapsed edges; it is pointwise equal to x or has an edge to x. The standard prism chain homotopy between these maps respects Omega (the identity follows by telescoping the inserted vertical edge; degenerate paths are zero). Iterate until constant. Hence H_0(L)=Z and all higher integral groups vanish. Translation acts trivially on H_0. The long exact sequence now yields H_0(T)=H_1(T)=Z and H_p(T)=0 for every p>=2, over Z and every field (same proof over coefficients).

The result includes n=3. The generator is the oriented length-n circuit of step 1 in degree one; its lifted boundary is tau(a)-a, so connecting map sends it to 1. This is a genuine cyclic-cover resolution, not a claim of Euler characteristic for a convention truncating paths.

Independent raw signed integer rank checks for distinct and regular at n=7,9 through H3, n=11 through H2 all return 1,0,... for positive degrees; every pivot was a unit. Data:
```json
[{"n":7,"distinct":true,"betti":[1,0,0],"r":[[21,0,6],[63,21,35],[147,70,98],[245,147,196]]},{"n":7,"distinct":false,"betti":[1,0,0],"r":[[21,0,6],[63,21,35],[189,105,133],[567,399,455]]},{"n":9,"distinct":true,"betti":[1,0,0],"r":[[36,0,8],[144,36,63],[486,189,270],[1314,684,900]]},{"n":9,"distinct":false,"betti":[1,0,0],"r":[[36,0,8],[144,36,63],[576,252,333],[2304,1332,1575]]},{"n":11,"distinct":true,"betti":[1,0],"r":[[55,0,10],[275,55,99],[1210,396,572]]},{"n":11,"distinct":false,"betti":[1,0],"r":[[55,0,10],[275,55,99],[1375,495,671]]}]
```
Distinct-vertex paths exclude lifts that revisit a residue, so the cover quotient identification fails there. The all-degree claim is restricted to regular paths.
