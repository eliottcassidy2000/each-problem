# Sharp prime-simplex edge-chart cover: 3,5,9,... and an odd multiplicity law
Transfer 798/5413, raw535, [Opus S90bl](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05), script and output. The archive gives every triple of distinct prime labels its separate angle triple. We ask whether the face labels can be simultaneously placed on shared sides. This is an exact combinatorial gluing model, not a claim that differently curved geometric faces form a constant-curvature tetrahedron.

## 1. Shared-edge constraint and sharp number of local charts

Assign distinct labels p_i to n vertices. A chart puts one of p_i,p_j on every unordered edge ij. A triple ijk is good if its three edge labels are exactly p_i,p_j,p_k, each once. Orient an edge toward its selected endpoint. Then the good triples are precisely the directed triangles: each of their three vertices receives one edge.

The minimum number of these charts whose union makes *every* triple good is exactly
    L(n)=ceil(log_2(n-1)) for n>=3.
For the lower bound, fix a root. Each other vertex has a length-L binary vector recording its directions against the root. Two vertices with equal vectors cannot be in a directed triangle with that root in any layer. Thus n-1<=2^L.

For the upper bound let N=2^k+1 and vertices be Z/N. For each difference d in 1..N-1 give the edge x->x+d the k-bit signature of d-1. The signature of N-d is the complement, so each bit defines a tournament (orient forward when that bit is 1). For a triple in circular order, let its positive gaps a,b,c sum to N. Set x=a-1,y=b-1,z=c-1. Then x+y+z=2^k-2. If every bit position had at least one 1, the sum would be at least 2^k-1, impossible. Hence one column is all zero, which makes that triple cyclic in the corresponding bit tournament. Restrict to any n<=N. This proves sharpness. In particular one chart handles 3 labels, two handle5, three handle9, four handle17. The primorial 2,3,5,7,11 has a literal two-chart cover, not a single coherent endpoint chart. This is a distinct 3->5 transition from the Moore degree transition.

Every bit layer is regular, because each nonzero difference is paired with its complement direction. Every root attains the full 2^k neighbor signature register. One chart covers at most n(n²-1)/24 triangles for odd n, n(n²-4)/24 for even n: subtract sum_v binom(outdegree(v),2) from binom(n,3), minimize via balanced integer degrees, attained by a cyclic regular tournament or one-vertex deletion. K4 and K5 therefore admit at most2 and5 good faces in one endpoint chart.

## 2. Entire named cover distribution, no random approximation

For N=2^k+1 in the construction, let G be the set of layers where a circular triangle is cyclic. For every fixed subset S subset [k], the number of ordered gap compositions (a,b,c) whose good set equals S is

    3^(k-|S|) if |S| is odd,
    0 otherwise.

Consequently the number of physical unordered vertex triples with a given good set is N*3^(k-|S|)/3 when |S| odd, zero otherwise. In particular when k=3, 81 triples have one cyclic layer and three have all three. At k=4, 612 triples have one layer, 68 have three. The formula includes exact overlap marks, not merely total cycle counts.

Proof: process the k bit columns of x,y,z with ordinary addition. At a column with r ones the number of assignments is binom(3,r), and it is a good layer iff r=0 or3. Give good column j weight t_j. The sum target 2^k-2 has low bit0 and all remaining bits1. Initial carry0 yields row vector [t_0,3] of outgoing carries0,1. Subsequent target1 transitions are the matrix [[3,t_j],[t_j,3]]; no carry2 is reachable starting from the initial row. Final carry must be0. Diagonalize these commuting two-by-two matrices; the entire multivariate generating polynomial is
    (prod_j(3+t_j)-prod_j(3-t_j))/2.
Every required subset coefficient follows. Each ordered three-gap composition, with N choices of the first vertex, represents its actual unordered triple three times. This is an explicit odd-mask constraint on overlapping local charts.

## 3. Redundancy by the odd linear bank

The full odd-weight binary linear observer bank consists of the 2^(k-1) maps ell:F2^k->F2 with ell(1)=1. Each gives a new legitimate tournament by applying ell to the d-1 signature; complement reverses its output. For a triangle with signatures X,Y,Z, let r=dim span(X+Y,X+Z). Since there exists a coordinate on which they all agree, 1 is not in that span. A projected layer is good iff ell annihilates both differences, and the independent linear equations give exactly 2^(k-1-r) good layers. Thus r=0/1/2 gives all/half/quarter of this bank. For k>=3 every triple is covered at least 2^(k-3) times. This rank controls named redundancy and gives erasure tolerance (any strictly fewer removed layers cannot destroy coverage). It is not an assertion of optimal robust code size.

In any family with every triple good at least t times, the root signatures must have Hamming distance >=t. Hence the general lower bound is n-1<=A(L,t), the maximum binary code size of length L and distance t. For t=1 the bound is sharp by Section 1; the higher-t general optimum remains open here. This clarifies the relation of a geometric gluing condition to a literal tournament code.

## 4. What happens if a label can come from a third vertex?

Allow arbitrary vertex labels on an edge. A non-endpoint edge labeled k can belong to at most one good triple, namely ijk. Therefore every good triple using a foreign edge consumes at least one such edge, and there are at most binom(n,2) of these exceptional good triples. The remaining good triangles extend to a single ordinary tournament, giving total <= max_cyclic(n)+binom(n,2). So even foreign labels do not change the asymptotic maximum face fraction 1/4 (the endpoint construction attains the lower bound). However they can change exact finite optima. At n4 all 4^6=4096 assignments give maximum3, attained by16 assignments; at n5 all 5^10=9,765,625 assignments give maximum6, attained by85 assignments. Witness for both: root0, labels of root edges their other endpoint, every other edge label0. All triples through the root pass. Thus K4's three successful faces here are *not* evidence of the endpoint chart criterion. All faces simultaneously good forces endpoints by intersecting the vertex sets of any two triangles sharing a side; then all triangles cyclic, impossible n>=4.

Exact score histogram ordered by score:
  n4: 2736,1200,144,16,0.
  n5: 5993791,3005970,636045,111800,16140,1794,85,0,0,0,0.
One-chart foreign maxima classified by number of foreign edges:
  n4: 2,3,2,3,1,1,1.
  n5: 5,5,6,6,5,5,6,3,2,2,2.
This is a finite extension, not a proof of the exact one-chart foreign maximum at general n.

## 5. Corrections and replay

The archived spherical (2,3,5) area on the unit sphere is pi/30, not zero; hyperbolic area of (2,3,11) is 5pi/66 (<pi/10), so the first prime above that angle-area threshold is 17 (1/6-1/p>1/10 iff p>15). The four-prime reciprocal sum is 247/210. In any prime simplex there is exactly one spherical triangle if it contains {2,3,5}, none otherwise, because the largest remaining reciprocal sum is 41/42. Number of k-vertex faces containing the unique spherical triple is binom(n-3,k-3). The geometric area classification is per signature, not evidence of realizability as one simplex. The SM count is convention-dependent and the rank/dimension and Bott analogies do not imply an arithmetic theorem. The claim about PSL(2,11) and faithful projective dimension is not used; neither a Bott theorem nor a Fermat prime conclusion follows.

The multivariate proof implies the aggregate tests below: 698,027 ordered gap compositions through k=10. Exact exhaustive foreign-label scans independently ran over 9,769,721 assignments (n4+n5).

```js
const choose=(n,r)=>{let z=1;for(let i=1;i<=r;i++)z=z*(n-i+1)/i;return z};
for(let k=1;k<=10;k++){let n=2**k+1,b=Array(k+1).fill(0);
 for(let a=1;a<n-1;a++)for(let d=1;d<n-a;d++){let c=n-a-d,x=a-1,y=d-1,z=c-1,m=0;for(let j=0;j<k;j++)if(((x>>j)&1)===((y>>j)&1)&&((y>>j)&1)===((z>>j)&1))m++;b[m]++}
 for(let j=0;j<=k;j++)if(b[j]!==((j%2)?choose(k,j)*3**(k-j):0))throw Error("hist");
}
function foreign(n){
 let E=[],T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let idx=(i,j)=>E.findIndex(([a,b])=>a===i&&b===j);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([i,j,k,idx(i,j),idx(i,k),idx(j,k)]);
 let hist=new Uint32Array(T.length+1),labels=new Uint8Array(E.length);
 for(let t=0;t<n**E.length;t++){let s=t;for(let m=0;m<E.length;m++){labels[m]=s%n;s=Math.floor(s/n)}
  let score=0;for(let [i,j,k,a,b,c]of T){let A=labels[a],B=labels[b],C=labels[c];if(A!==B&&A!==C&&B!==C&&((1<<A)|(1<<B)|(1<<C))===((1<<i)|(1<<j)|(1<<k)))score++}hist[score]++
 }return String(hist);
}
if(foreign(4)!=="2736,1200,144,16,0"||foreign(5)!=="5993791,3005970,636045,111800,16140,1794,85,0,0,0,0")throw Error("foreign");
```

Three archive lenses: [truncated-octahedral square/hexagon Coxeter gluing](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/prime_square_hexagon_fermat_moore_gluing_20261209.md), [anchored frieze tetrahedron Pfaffian checks](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/frieze-tournament-simplex-mc3-unit-capacity.md), and [signed square-bank top dyadic bit](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/tournament-signed-square-bank-one-top-dyadic-bit.md). The peer's [cyclic Hunter skip order](https://github.com/eliottcassidy2000/each-problem/commit/795edc7c527b6e03f990f0be05ccc18f5bd4cff8) also tracks physical overlap rather than summing a marginal. The exact odd-mask distribution suggests coding the layer incidence before summing. Can the t>=2 root-code bound be attained by a robust subset of these odd linear projections?
