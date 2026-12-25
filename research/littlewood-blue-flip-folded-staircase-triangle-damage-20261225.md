# Blue flip: named triangle damage is a folded staircase cut

Transfer 509/5413, index 245. Source [Kind-Pasteur March 14 S77](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266). The off-diagonal blue weight is doubled simply because complement pairs two directed charts, not because GS transpose acts freely; [Hardy's correction and triangle drift](https://github.com/eliottcassidy2000/each-problem/commit/9fd768d99cd9d2994ea558bd5d221934587059e0) already settles that. The earlier even H-maximizer conjecture fails at order 8. Here we quantify the *named* triangle damage even when net drift vanishes.

Fix descending backbone (i+1→i), other arcs indicated by bit x_ab=1 for ascending a→b with b−a≥2. GS means reflection x_ab=x_(n−1−b,n−1−a). Blue flip complements all free bits. Let D be the size of the symmetric difference of sets of **named cyclic triples** before and after the flip; let Δ be the signed change in their total cardinality.

Set L=n−2, N=n−3. The GS chart is a binary coloring x of the simple folded staircase graph G_N with vertices (i,j), 0≤i≤j, i+j≤N, and unit horizontal/vertical edges. The chart correspondence uses coordinates (a,n−1−b) modulo interchange; the boundary i=0 has L sites. Let b be its number of ones and C the cut size of x in G_N. Then
```
Δ = L−2b,
D = L+2C.
```
Proof: triples with no backbone arc retain their cycle status (full converse). Every consecutive triple has two backbone arcs and switches status. A triple with exactly one backbone arc changes cycle status precisely when its two free bits differ. Such pairs of free arcs are exactly the neighboring sites of the full triangular grid (a,n−1−b), before folding. Reflection preserves grid bipartite parity and has no fixed unit edge; each unfolded edge comes in a pair. Folding gives one simple quotient edge per pair: vertices off the diagonal lie on one side of it, a unit edge either stays on the side or touches the diagonal. Therefore each cut edge contributes two changing triples. The drift follows the endpoint score law of Hardy above. There are E=L(L−1)/2 quotient edges, counted by the two length-decreasing lattice directions or by halving the full grid.

**Sharp constrained boundary minimum.** For every b=0,...,L,
```
min C with b boundary ones = min(b,L−b).
min D given Δ = 2L−|Δ|.
```
In particular even-order blue-self eligibility (Δ=0) requires at least 2(n−2) *named* cycle-status changes despite total triangle equality. This is a lower bound for eligibility, not a proof of isomorphism.

Induct on L, with length 1 and 2 direct. Delete outer row i=0; after subtracting 1 from each coordinate the remaining graph is G_(N−2), boundary length L−2, with one vertical edge from each middle position j=1,...,N−1 of the old boundary. Let x_in be the old row with endpoints removed and let y be the next row. The cut is transitions(x) + d_H(x_in,y)+ inner cut. By induction plus the 1-Lipschitz property of min(weight,L−2−weight), it is at least transitions(x)+min(weight(x_in),L−2−weight(x_in)). If x constant the target is zero. If endpoints differ, removal decreases the min by exactly one and there is at least one transition; if endpoints agree, removal decreases it by at most two and a nonconstant word has at least two transitions. This proves the bound. For b≤L/2, set a prefix of b boundary bits to one and everything else zero: one horizontal transition and b−1 vertical edges if b>0, exactly b. Complement for the other half. The proof is a folded Young-diagram boundary recursion, not a random model.

## Uniform GS distribution: first non-binomial term
Under uniform GS, graph vertex bits independent fair, so D−L−E=−Σ_(uv∈E) s_u s_v with independent signs s. Individual edge terms have mean zero; any pair of distinct edge terms has zero mean. Odd moments vanish by the checkerboard gauge (G_N bipartite). The first departure from E independent signs is the four-cycle term:
```
mean D = L+E
Var D = E
E[(D−mean D)^4] = 3E²−2E+24 floor((n−4)²/4).
```
Indeed four distinct graph edges survive the sign average iff they form a quadrangle. All four-cycles in a square grid are unit squares; for the folded domain their lower coordinates satisfy i≥0,j≥i+1,i+j≤N−2. Summing N−2−2i over admissible i gives floor((N−1)²/4)=floor((n−4)²/4); for N=0 this is zero as well. Repeated edges supply E+6 binom(E,2). This exact fourth-moment excess is not captured by independent boundary or triangle drift measurements.

The full generating polynomial is the bivariate cut enumerator Σ_x z^b y^C; it can be recursively evaluated with outer boundary words retained and vertical Hamming factor. This is a zero-field Ising edge-cut polynomial with a boundary weight, not an analogy requiring unproved statistical physics claims. It yields exact support at the lower fence; arbitrary prescribed boundary word minima may be larger.

## Cross archive lenses
* [Antiferromagnetic tournament staircase](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/04-computation/antiferromagnetic_tournament_s15.py): the physical triangle-change statistic is exactly a cut on the square-neighbor folded lattice, not the energy of each tournament by itself.
* [Recursive boundary states S95](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/07-reflections/recursive-boundary-states-s95.md): remove a row but retain its marked middle contacts, then use a Lipschitz bound.
* [F1 golden-half pair metagraph](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/f1_golden_half_pair_metagraph_20261201/README.md): blue fixedness in the chart and equality of isomorphism classes are distinct. The cut damage measures the former operation's physical effect, not the relabeling distance.

The [peer's signed seam law](https://github.com/eliottcassidy2000/each-problem/commit/e0f42734efbce6b7a4afb528822354ea49adbabe) likewise keeps collision terms rather than assuming independent reads. Here the first nontrivial joint term is a square of lattice edges. Searches across each-problem and supporting abstract-structures, numerology and translations found no equivalent named damage boundary law.

## Exact replay
All 70,230 Pinned GS charts through order 9: compare D and Δ directly by every triple before and after blue flip; verify boundary minimum at each b and moments. All agree. JS function body:
```js
function graph(n){let N=n-3,V=[],I=new Map();for(let i=0;i<=N;i++)for(let j=i;i+j<=N;j++){I.set(i+','+j,V.length);V.push([i,j])}let E=[];for(let [i,j] of V){let u=I.get(i+','+j);for(let [a,b] of [[i+1,j],[i,j+1]]){if(a>b)[a,b]=[b,a];let v=I.get(a+','+b);if(v!==undefined&&!E.some(([x,y])=>x===Math.min(u,v)&&y===Math.max(u,v)))E.push([Math.min(u,v),Math.max(u,v)])}}return {V,E,B:V.map(([i,j],k)=>i===0?k:-1).filter(x=>x>=0)}}let checks=0,out=[];for(let n=3;n<=9;n++){let{V,E,B}=graph(n),L=n-2,N=n-3,Q=Math.floor((n-4)**2/4);let I=new Map(V.map(([i,j],k)=>[i+','+j,k]));let min=Array(L+1).fill(Infinity),S=[0,0,0,0];for(let mask=0;mask<2**V.length;mask++){let a=(i,j,flip)=>{if(i>j)return !a(j,i,flip);if(j===i+1)return false;let x=i,y=n-1-j;if(x>y)[x,y]=[y,x];return Boolean((mask>>I.get(x+','+y)&1)^flip)};let D=0,drift=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let cyc=f=>Number(a(i,j,f)===a(j,k,f)&&a(i,j,f)!==a(i,k,f));let T=cyc(0),U=cyc(1);D+=Math.abs(T-U);drift+=U-T}let b=B.reduce((x,i)=>x+(mask>>i&1),0),d=E.reduce((x,[i,j])=>x+((mask>>i^mask>>j)&1),0);if(D!==L+2*d||drift!==L-2*b)throw Error(JSON.stringify({n,mask,b,D,d,drift}));min[b]=Math.min(min[b],d);let z=D-L-E.length;for(let r=1;r<=4;r++)S[r-1]+=z**r;checks++}let count=2**V.length;if(min.some((x,b)=>x!==Math.min(b,L-b)))throw Error("fence");if(S[0]||S[2]||S[1]!==count*E.length||S[3]!==count*(3*E.length**2-2*E.length+24*Q))throw Error("moments");out.push({n,charts:count,E:E.length,Q,min})}return{checks,out}
```
