# Transfer 659 — exact fugacity interpolation and the false sparse-ratio criterion

Source [Opus S74](https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602), HYP-995 proposes I(x)/H→x/2 when α₂/H→0. A single low coefficient does not control the tails, even for strong tournaments. There is an exact replacement interpolation law.

## Theorem (valid for every finite simple graph)
Let P(x)=I(G,x), with x>0. Then its effective independent count
D(x)=log P(x)/log(1+x)
is nonincreasing, strictly decreasing unless G is edgeless. In particular D(0+)=|V(G)| and D(∞)=α(G) (independence number). For x≥2, H=P(2),
1+(x/2)(H−1) ≤ P(x) ≤ H^[log(1+x)/log3],
and for 0<x≤2 both inequalities reverse. At x≠2 the linear bound is equality iff α(G)≤1; the power bound is equality iff G is edgeless.

Proof: for 0<y<x put t=log(1+x)/log(1+y)>1. Induct on |V(G)| using deletion-contraction P_G=P_(G−v)+xP_(G−N[v]). At y write A=P_(G−v)(y), B=P_(G−N[v])(y); 0<B≤A. By induction
P_G(x)≤A^t+xB^t≤(A+yB)^t.
For u=B/A in (0,1], last inequality follows from ((1+yu)^t−1)/u^t≥(1+y)^t−1=x: differentiate, obtaining a strictly negative derivative as (1+yu)^(t−1)>1. Hence equality requires B=A for every deletion, impossible at a vertex with a neighbor since the extra singleton increases A. Conversely edgeless graphs P=(1+x)^N give equality. Exchanging x,y gives the other direction. The limits follow from the leading terms P(x)=1+|V|x+O(x²) at zero and degree α at infinity. The linear bound follows termwise since (x/2)^j≥x/2 for j≥1 when x≥2, with strict inequality for j≥2 and x>2; reverse when x<2.

Apply to the full odd-cycle conflict graph Ω(T). In the physical tournament class, the power bound is attained exactly by ordinal chains of directed triangles and singletons: an edgeless conflict graph means pairwise vertex-disjoint odd cycles; any strong s≥4 board has s−2≥2 triangles, more than floor(s/3), hence a conflict. The converse is obvious. The linear bound is attained on single-feedback strong families, since all cycles use one feedback vertex. Thus both endpoints have exact physical realizations. Strong tournaments of order≥4 have strict power inequality. Differentiating D's monotonicity gives the upper weighted packing-size estimate x P'(x)/P(x)≤ x log(P(x))/[(1+x)log(1+x)]; at x=2 the right side is (2/3)log₃ H.

## Exact counterfamily to HYP-995
The ordinal join of k C3 components has P=(1+x)^k, H=3^k, α₂=binom(k,2). Thus α₂/H→0 while P(3)/H=(4/3)^k diverges. More strongly the [single-return strong family](https://github.com/eliottcassidy2000/each-problem/commit/33028eee54c73cc6ce62fa554321b299e53e1c04) has
P_k(x)=(1+x)^k+(x/2)[9(x+10)^(k−2)−(x−2)^(k−2)].
Its α₂ is O(k·10^k) and H=P_k(2)∼9·12^(k−2), so again α₂/H→0, but P_k(3)/H∼(3/2)(13/12)^(k−2) diverges. Both are actual tournament counterexamples, the latter strong.

Correct criterion when H→∞: if K is the packing count under the weights 2^j α_j/H, P(x)/H=E[(x/2)^K]. For fixed 0<x<2 it tends to x/2 iff P(K≥2)→0, equivalently 2α₁/H→1. This follows from the positive fixed gap between r and r² and the bounded integrand for r=x/2<1; P(K=0)=1/H→0. For x>2 it additionally requires the weighted tail sum ∑_(j≥2) r^j P(K=j)→0; this is the precise missing exponential-moment condition. The unweighted ratio α₂/H is not such a condition.

## Lenses
- [Codex S634](https://github.com/eliottcassidy2000/math/commit/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea): perspective carrier compression distinguishes one projected scalar from the complete inventory.
- [Klein S210](https://github.com/eliottcassidy2000/math/commit/04a09c0abf412e436bf61a1cd77d6fe1f45c85a6): discrete quintic certificate makes tail shape matter rather than assumed moments.
- [Opus S91g](https://github.com/eliottcassidy2000/math/commit/f93e1aedfbc04c4d8f031d8fd8a8c4846e997441): formal logarithm provides a literal normalized log interpolation here rather than a numerical identity.
- [Parmenides' fixed-weight one-feedback lattice](https://github.com/eliottcassidy2000/each-problem/commit/9b42c435c3b4df15711aa5591830ca4eeaa39fda) explores the length register on the exact linear-fugacity boundary. The theorem restricts possible evaluations but does not resolve which H values occur.
