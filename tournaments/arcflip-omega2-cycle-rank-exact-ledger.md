# Exact arc-flip ledger for Ω2 and Z2
2026-12-29. Transfer of [Opus S45](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff). This is a chain-rank change formula, not the archived desired invariance of absolute H2 under all flips.

For a tournament T, let c count directed cyclic triples, t_e count cyclic triples containing arc e, and s count arcs with t_e>0. Then over every field,
```
dim Ω2 = binom(n,3)+2c−s,
dim Z2 = binom(n,3)+2c−s−binom(n,2)+n−1+β1.
```
The first follows because each directed cyclic triangle gives three allowed 2paths instead of one transitive path, and the forbidden face constraints are one independent sum per reversed arc having any cyclic mediator. The second follows from H1 rank of the connected edge lattice. These also give ranks of free integral groups; H1 is free of rank 0 or 1 by the [rooted contact classification](https://github.com/eliottcassidy2000/each-problem/commit/3f8bb88d01d63b0b327df5785389f7ca2ce23f01). The archived raw-path identity is all-order: A3=binom(n,4)+2(n−3)c, since a four-site card has H=1,3,5 with respectively 0,1,2 directed triangles. Thus ΔA3=(n−3)ΔA2 exactly.

Flip u→v to v→u. Let A={w:u→w→v}, B={w:v→w→u}; the other two shores are unchanged. Put a=|A|, b=|B|. Exactly a directed triangles appear and b disappear, so Δc=a−b. Denote by g the number of arcs uw,wv with w∈A which had t_e=0 before the flip; let l be the number of arcs vw,wu with w∈B which had t_e=1 before the flip. (All those arcs remain oriented as before.) Then exactly
```
Δs = 1[a>0]−1[b>0]+g−l,
ΔΩ2 = 2(a−b)−Δs,
ΔZ2 = 2(a−b)−Δs+Δβ1.
```
Indeed only triples containing the flipped pair change, so every secondary arc can gain or lose exactly one triangle, and the flipped edge itself changes incidence count from b to a. This shows why the four-shore sizes alone cannot in general predict ΔΩ2 or ΔZ2: the zero/one incidence marks and the H1 deletion-independent class must be retained. A useful uniform bound is |Δs|≤1+2(a+b), while the exact g,l are computable from the named triangle incidence ledger.

The analogous regular Ω3 correction has a completely separate mechanism: [rooted repeat-contact cycle split](https://github.com/eliottcassidy2000/each-problem/commit/8d5f0b14310f8d26ccdbf75c580816287c2463c7) gives rank excess Σ_v(edges(G_v)−vertices(G_v)+components(G_v)). Thus its flip response is a graph cycle-rank response, not merely a triangle count. In the Paley subclass the [new Hasse-apex theorem](https://github.com/eliottcassidy2000/each-problem/commit/b3cd2292584dd7967231d9f4e94b88fc0b920085) shows these extra cycles contribute no new H2 boundaries beyond the distinct image. That is a genuine method beyond raw rank differences. For arbitrary arc flips the missing rank identity ΔB2=ΔZ2 is equivalent to invariance of H2 rank and is not proved here.
