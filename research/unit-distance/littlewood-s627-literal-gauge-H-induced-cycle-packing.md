# S627 transfer 2030 — literal gauge H and an induced-cycle packing lower bound for every optimal small unit graph

Actual S627 [source](https://github.com/eliottcassidy2000/math/commit/e5837f410d75d7dbeb1781281567c5b5b317a679), script HYP-2204, reflection and output read. The scalar comparison u(5)=7 with the forbidden tournament H=7 is not a literal equality of invariants. This transfer computes the archived requested literal H values on every exact planar optimum n=9..14, and obtains a gauge-INDEPENDENT certificate by induced-cycle packing. The actual graph bank is [Alexeev–Mixon–Parshall's primary graph6 ancillary](https://arxiv.org/src/2412.11914v2/anc/graph6.txt), from their [classification](https://arxiv.org/abs/2412.11914).

## 1. The 5-site echo depends on the retained order

For graph G and a base total order p, define T(G,p) to orient all G edges backward and all nonedges forward. Reverse flip convention is the converse and preserves H. Use exact subset DP on this actual tournament.

The one 5-point optimizing graph (DR{) has seven edges. Across all 120 named base orders its H distribution is
```
{"1":8,"3":22,"5":40,"9":24,"11":4,"13":16,"15":6}
```
Among the 20 named orders which are unit Hamilton paths, the distribution is instead {"5":4,"9":2,"13":12,"15":2}. In particular the archived H=15 is a valid single choice, not a canonical scalar of a geometric carrier. Even restricting to unit-spine gauges gives four different H counts. Ties of the total edge count do not determine the tournament H, and no gauge realizes 7.

For completeness the four exact 6-site graph classes have nine edges. The unit-spine gauge spectra (histograms counting ordered base paths) are:
- `E{Sw`: {"37":24,"43":24,"45":12}
- `EDZw`: {"9":4,"31":4,"37":12,"43":8}
- `EQlw`: {"15":4,"23":4,"29":6,"33":10,"37":4,"41":2,"43":4}
- `EElw`: {"29":12,"45":12}
Thus literal equality E=H=9 CAN occur in a unit-spine gauge of EDZw (four named orders), but that equality is contingent, not an additive/multiplicative invariant identification. This is stronger than merely dismissing the equality as numerology.

## 2. Resolve the source's literal H probe n9–14

For each of the eight classified graphs, use the natural graph6 order (labels 0,1,...) and the first three lexicographic ordered unit Hamilton paths (ascending-neighbor DFS starting at the smallest possible label). Exact tournament H:

| n | graph6 (ancillary label order) | graph6 gauge | first unit spine | second | third |
|---:|---|---:|---:|---:|---:|
|9| `H{dQXgj` |2415|2465|2191|2161|
|10| `IISpZATaw` |9655|10071|9001|8971|
|11| `J`GWDeNYak_` |9009|43111|38483|44665|
|11| `J`GhcpJdQL_` |52557|45453|40331|45551|
|12| `KwC[KLQIibDJ` |258903|269375|252617|256747|
|13| `L@rLaDBIOidEDJ` |1789279|1153899|1087159|1110979|
|14| `M_C_?FBNLcTHTaRP_` |9880381|4681285|3898737|5297531|
|14| `M_DbIo`GWg`RdIah_` |9960773|6131473|5321343|6490929|

Every tested graph has distinct literal H already among its first few **actual unit-spine** gauges. For the 14-site graphs the natural order has H almost 10 million, yet some verified spine orders have fewer than half that number. This is an exact finite calculation, not a claim these four gauges span all H values.

## 3. A genuinely order-independent guardrail stronger than the global 7/21 exclusions

**Stable-path merge inequality:** for disjoint subsets S_i of any tournament T,
H(T)≥∏H(T[S_i]).
Proof: given two paths on disjoint sets, examine their two heads. Append the head which points to the other; both candidate successor heads are valid continuations, since the successor within its own path is adjacent forward. Iterate until one list is exhausted, then append the other. This gives a Hamilton path of the union preserving both original orders. The construction is injective on the pair of paths, as restrictions recover them. Induct over the pieces and append remaining singleton vertices. This provides a literal combinatorial bound for each gauge, no independence of orientations assumed.

For induced cycles C5,C6,C7,C8 in G, compute min_p H(T(C_k,p)). Rotation allows fixing first cycle vertex0, leaving (k−1)! orders. Exhaustively checking those orders gives respective exact minima **5, 5, 11, 15**. Witness orders from the exhaustive replay:
- C5: 5 at [0,1,3,2,4].
- C6: 5 at [0,2,1,4,3,5].
- C7: 11 at [0,2,1,6,4,3,5].
- C8: 15 at [0,2,1,4,3,6,7,5].
Now any disjoint induced cycle supports S_i in G contribute the product of these minima, because the restricted gauge is still a unit-flip tournament on the cycle. To maximize this particular certificate, enumerate induced chordless cycles by checking that every vertex of its support has degree2 in that support and that the support is connected. Give length k weight w_k from above. A subset recurrence B(S)=max(B(S−v),max_{C⊆S:v∈C} w_|C| B(S−C)) computes the exact best product of disjoint allowed cycles. This is optimal within these four types, NOT necessarily the actual minimum tournament H.

Replay all 50 graphs of orders 6–21 in the primary file. For every graph this is a gauge-independent H lower bound. Minimum/maximum of the certified bound across the respective optimal graph classes:
- n=6: 1–1 (4 exact graph classes).
- n=7: 5–5 (1 exact graph classes).
- n=8: 5–5 (3 exact graph classes).
- n=9: 5–5 (1 exact graph classes).
- n=10: 5–5 (1 exact graph classes).
- n=11: 11–11 (2 exact graph classes).
- n=12: 11–11 (1 exact graph classes).
- n=13: 55–55 (1 exact graph classes).
- n=14: 25–55 (2 exact graph classes).
- n=15: 55–55 (1 exact graph classes).
- n=16: 121–121 (1 exact graph classes).
- n=17: 121–225 (7 exact graph classes).
- n=18: 121–375 (16 exact graph classes).
- n=19: 225–225 (3 exact graph classes).
- n=20: 225–225 (1 exact graph classes).
- n=21: 225–605 (5 exact graph classes).

In particular ALL gauges on ALL 21-point global maximizers have H≥225, and on four of the five graphs H≥605. Here is the literal witness packing in each graph (zero-based labels, disjoint induced cycles):
- Core 1: [[2,5,6,7,12,14,19,20],[3,4,8,9,11,13,16,17]], product 225.
- Core 2: [[0,2,3,4,18],[1,9,12,13,14,15,16],[6,7,8,11,17,19,20]], product 605.
- Core 3: [[0,1,3,4,18],[2,11,12,13,14,15,17],[6,7,8,10,16,19,20]], product 605.
- Core 4: [[0,1,3,4,8,9,18],[2,6,10,14,15,17,19],[7,12,13,16,20]], product 605.
- Core 5: [[0,2,5,8,11,18,20],[3,9,10,12,13,14,16],[4,7,15,17,19]], product 605.
These certificates survive ANY base order, including a chosen unit spine. The previous result on [all five cores' unit-path endpoints](https://github.com/eliottcassidy2000/each-problem/commit/77e7f905d9cb52e72d45765ab649f2249c124d9a) guarantees that spine gauges exist, while the induced cycle pack prices their unrelated directed tournament counts. This is a structural connection, not an upper bound on unit distances or a proof of the 61-edge n22 problem.

## 4. Reproducible algorithms

Decode short graph6 by expanding each character ch after the first into six bits of ch−63, most significant first. Scan pairs (i,j) in increasing j, then i<j. For each base permutation p, compute rank r(v) and set T_{ij}=1 iff (r(i)<r(j)) XOR G_{ij}=1. For each endpoint j of mask S, set f(S,j)=Σ_{i∈S−j, i→j} f(S−j,i), singleton1. Sum f(V,j) for H. The following short implementation reproduces the finite cycle and literal H checks:
```js
function H(A,p){let n=A.length,O=Array(n).fill(0),rank=Array(n);p.forEach((x,i)=>rank[x]=i);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let f=(rank[i]<rank[j])!==Boolean(A[i]>>j&1);if(f)O[i]|=1<<j;else O[j]|=1<<i}let d=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++){let b=m;while(b){let u=b&-b;b^=u;let i=31-Math.clz32(u),c=d[m*n+i];if(!c)continue;let q=O[i]&~m;while(q){let v=q&-q;q^=v;d[(m|v)*n+31-Math.clz32(v)]+=c}}}return Array.from(d.slice((1<<n)*n-n)).reduce((s,x)=>s+x,0)}
function decode(code){
 let n=code.charCodeAt(0)-63,A=Array(n).fill(0),bits=[];
 for(const ch of code.slice(1))for(let s=5;s>=0;s--)bits.push(((ch.charCodeAt(0)-63)>>s)&1);
 let k=0;for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(bits[k++]){A[i]|=1<<j;A[j]|=1<<i;}
 return A;
}
function perm(a,f,l=0){if(l===a.length){f(a);return}
 for(let i=l;i<a.length;i++){[a[l],a[i]]=[a[i],a[l]];perm(a,f,l+1);[a[l],a[i]]=[a[i],a[l]]}}
for(let n=5;n<=8;n++){let A=Array.from({length:n},(_,i)=>(1<<((i+1)%n))|(1<<((i+n-1)%n))),z=Infinity;perm(Array.from({length:n},(_,i)=>i),p=>z=Math.min(z,H(A,p)),1);console.log(n,z)}
function firstSpines(A,k){let n=A.length,F=(1<<n)-1,result=[];function rec(p,m){if(result.length>=k)return;if(m===F){result.push(p);return}let b=p.length?A[p.at(-1)]&~m:F;while(b){let u=b&-b;b^=u;rec([...p,31-Math.clz32(u)],m|u)}}rec([],0);return result;}
for(const code of ["H{dQXgj","IISpZATaw","J`GWDeNYak_","J`GhcpJdQL_","KwC[KLQIibDJ","L@rLaDBIOidEDJ","M_C_?FBNLcTHTaRP_","M_DbIo`GWg`RdIah_"]){let A=decode(code),p=[Array.from({length:A.length},(_,i)=>i),...firstSpines(A,3)];console.log(code,p.map(q=>H(A,q)))}
```
For cycle packing one can reconstruct the same certificates by the above subset recurrence, or check each displayed n21 support directly for degree2, connectedness and disjointness. Counts are exactly within JavaScript integer precision (maximum sampled H 9,960,773). All source data are public finite graph lists, not geometry guessed from beam images.

Three archive lenses: [equivariant Hamilton-path merging and Chan–Pak](https://github.com/eliottcassidy2000/math/commit/afc91822150b18fb940720f059a6ec8dcd445387), [overlap-compatible path merging and low forward rigidity](https://github.com/eliottcassidy2000/math/commit/1cc56a65abdf1aaf43cf14d4d61e824c49510e03), [framed path metagraph supports](https://github.com/eliottcassidy2000/math/commit/e5440f76afb8d9e872d2d59191b82975b363b115). The peer [Gauss's exact gauge probability and first-excess formula](https://github.com/eliottcassidy2000/each-problem/commit/fd8221438e37cb24aa6b3504027f90e2feb92aee) shows why random-order expectations are a different invariant; this transfer supplies a lower certificate for EVERY gauge. 

Independent audit: cycle minima, the 5-site entire/spine-only histograms, all 32 n9–14 H values, and the complete five n21 weighted pack maxima independently reproduced.
