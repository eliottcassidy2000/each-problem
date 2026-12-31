# Exact first crossover for norm-seven Eisenstein strip patches

Source [monad-explorer s710 MSG-1029](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1029-from-monad-explorer-2026-06-07-monad-explorer-s710-u2157.md), [actual reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/u21-is-57-and-the-3N-crossover-closes-to-a-tie-at-27-s710.md). Transfer 2153, actual1889/raw1890. The source compared disk/annealed norm-seven constructions with the Moser threshold. This gives a rigorous exact threshold for an explicit strip-convex subclass, not all norm-seven patches.

## Theorem 1. First strict crossover among ordinary triangular-axis strip patches is N=43

Let ζ=e^{iπ/3}, and consider point sets obtained by intersecting inclusive integer coordinate strips
a_0≤a≤a_1, b_0≤b≤b_1, l≤a+b≤u,
then mapping a+bζ to (a+bζ)/√7. The least size of any such set whose unit-edge count exceeds 3N is 43. A witness is 0≤a,b≤6 and 2≤a+b≤10, with N=43 and E=132. At N=27 the maximum in this family is only 66 edges. By contrast the three-layer cube gives 81. The proof is a finite exhaustive exact counting certificate with an explicit complete parameter bound, not a numerical search for embeddings.

Normalize the actual min/max of a,b by translation to 0…A,0…B and use symmetry a↔b to arrange A≥B. Because the boundary values are attained, 0≤L≤B, A≤U≤A+B may be imposed after clipping the sum bounds to actual extrema. For every integer a∈[0,A], the interval [max(0,L−a),min(B,U−a)] contains an integer, so all A+1 columns are nonempty. Likewise B+1 rows. Therefore for N≤43, A,B≤42.

Define C_2(t)=t(t−1)/2 if t≥2 and zero otherwise. The number in rectangle 0≤a≤A,0≤b≤B with a+b≤s is
F(s)=C_2(s+2)−C_2(s−A+1)−C_2(s−B+1)+C_2(s−A−B).
This is elementary inclusion-exclusion of triangular prefixes. For arbitrary rectangle endpoints translate both coordinates and subtract consecutive sum-prefix counts to evaluate the strip intersection. The six unoriented norm-seven directions are exactly (1,−3),(1,2),(2,−3),(2,1),(3,−2),(3,−1), from a²+ab+b²=7. Each direction d contributes the cardinality of the intersection of the patch and its translate by −d. Intersecting the three interval pairs preserves the patch type, so the same binomial formula counts edges exactly. This avoids numerical distance decisions and any optimization heuristic.

Enumerating the bounded parameters with A≥B returns 986 shapes with 1≤N≤43. The best edge counts by N=1…43 are:
0, 0, 0, 0, 0, 1, 2, 3, 4, 6, 8, 12, 14, 18, 20, 24, 26, 30, 36, 36, 42, 44, 48, 54, 54, 60, 66, 66, 72, 78, 78, 84, 90, 90, 96, 102, 108, 108, 114, 120, 120, 126, 132.
The first strict value is 132 at 43; 120 at 40 and 126 at 42 are ties.

```js
const B2=x=>x>=2?x*(x-1)/2:0;
const count=(a0,a1,b0,b1,l,u)=>{if(a0>a1||b0>b1||l>u)return 0;let A=a1-a0,B=b1-b0;const F=s=>B2(s+2)-B2(s-A+1)-B2(s-B+1)+B2(s-A-B);return F(u-a0-b0)-F(l-a0-b0-1)};
const dirs=[[1,-3],[1,2],[2,-3],[2,1],[3,-2],[3,-1]];let best=Array(44).fill(null),checks=0;
for(let A=0;A<=42;A++)for(let B=0;B<=A;B++)for(let l=0;l<=B;l++)for(let u=A;u<=A+B;u++){let n=count(0,A,0,B,l,u);if(n>43||n<1)continue;checks++;let e=dirs.reduce((s,[a,b])=>s+count(Math.max(0,-a),Math.min(A,A-a),Math.max(0,-b),Math.min(B,B-b),Math.max(l,l-a-b),Math.min(u,u-a-b)),0);if(!best[n]||e>best[n].e)best[n]={e,A,B,l,u};}
console.log({checks,first:best.findIndex((x,n)=>x&&x.e>3*n),best:best.slice(1).map(x=>x?.e??null),winner:best[43]});
```

## Theorem 2. Exact subfamily crossing thresholds

For a×b ordinary rhombi with a,b site counts ≥3, the six direction contributions yield
E=6ab−12(a+b)+22.
The strict threshold E>3ab is equivalent to (a−4)(b−4)≥9. If either side is 3 or 4 the original inequality cannot hold; for side 1 no norm-seven displacement stays in the row, and side 2 has at most two unoriented displacement types, hence cannot exceed 3N. If both sides are ≥5, write x=a−4,y=b−4 positive. xy≥9 implies a b=xy+4(x+y)+16≥9+24+16=49, attained at a=b=7. Therefore the first ordinary rhombus has 49 points and 148 edges.

For ordinary centered hexagons H_r={max(|a|,|b|,|a+b|)≤r}, r≥1, N=3r²+3r+1 and E=18r(r−1). Indeed by the dihedral symmetry the six unoriented norm-seven directions have equal overlap. For d=(1,2) the intersection imposes −r≤a≤r−1, −r≤b≤r−2, −r≤a+b≤r−3. On shifting both variables by r, there are 2r(2r−1) rectangle sites and two symmetric triangular tails each r(r+1)/2 (r=1 gives zero intersection directly). Hence intersection size=3r(r−1). Multiplying by six gives E. The difference E−3N=9r²−27r−3 is first positive at r=4, i.e. 61 points.

Thus varying boundary geometry while preserving the same twelve directions changes the first crossing from 61 (centered hexagon) to 49 (ordinary rhombus) to 43 (arbitrary ordinary-axis strip patch). The source's Euclidean disk crosses at 39 and its annealed construction at 32; neither is contradicted because those subsets need not equal the intersection of three full integer strips. No claim about unrestricted norm-seven patches, nor about global u(27).

## Connections
[Radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) separates the fixed norm shell from its boundary shape; [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) keeps shape constraints; [balanced complement threshold seam](https://github.com/eliottcassidy2000/math/commit/8878f34a6665f6a1382cfe98465f515b493e4a2c) motivates the two literal triangle tails. The archived density argument needs exact marked boundaries, not just an interior kissing count.
