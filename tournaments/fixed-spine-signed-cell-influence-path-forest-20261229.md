# Signed cell influence on Hamilton counts: an exact forest expansion

Transfer 1243 revisits [Opus S231](https://github.com/eliottcassidy2000/math/commit/29c3f73c518a7abaced9533eb48a31a018b52d55). The geometric power-of-two cell jump describes a transitive seed, not a mean across the fixed directed spine tilings.

Fix path 0→1→...→n−1. All off-path arcs are independent fair orientations. For e=(i,j), i+2≤j, write D_e=E[H|i→j]−E[H|j→i]. The exact formula is

`D_e=2^(-(n−2)) Σ_{k even≥2} C_k(e)(n−k)!`.

To obtain C_k, select k−1 spine arcs and include e. Retain only forests in which every nontrivial component is a path with an even number of edges. For t nontrivial components assign weight 2^t times the product of traversal signs (−1 for each selected edge traversed against increasing indices); even-length components make the sign independent of traversal direction.

**Proof.** A candidate Hamilton ordering in the unbiased tournament has probability 2^(-(n−1)). Conditioning the spine multiplies the probability by ∏(1+x_f) over its edges, where x_f is +1 for use of the forward adjacency, −1 for reverse and zero for absent. Taking the cell difference multiplies by 2x_e. Expand. Selected adjacencies cannot form a cycle or branching vertex; a path component can be traversed in either direction. Its signed sum is zero if odd and ±2 if even. Contracting the components leaves (n−k)! permutations, proving the formula.

## Polynomial transfer
Let F_m(z) enumerate selections on an ordinary m-vertex path with even-length nontrivial components, using weight 2 per nontrivial component and z per selected edge. Then F_0=1 and
`F_m=F_(m−1)+2Σ_{h≥1,2h+1≤m} z^(2h) F_(m−2h−1)`.
To form the chord polynomial C_e(z), enumerate the two disjoint maximal selected spine intervals touching i,j, each extending in one direction or having length zero. The chord joins them; retain a+b odd for their selected-edge lengths a,b. Traverse the i-interval toward i, chord i→j, then j-interval away from j. Its sign ε gives the factor 2ε z^(a+b+1). Removing these intervals leaves at most three path segments of lengths m_r: multiply by ∏F_(m_r). Sum over all choices, with boundary edges of the maximal intervals absent. This is a polynomial interval transfer, not an exponential subset scan.

## Uniform boundary asymptotic
Put b_e=1[i=0]+1[j=n−1]. Then
`2^(n−2)D_e/(n−2)! = −2b_e + O(1/n)`
uniformly over all free cells. If b_e=0 the sharper bound is O(1/n²).

The k=2 coefficient is −2b_e: interior endpoints have one positive and one negative incident-choice contribution, boundary endpoints only a negative contribution. For even k≥4, the chord component has length at least two. Counting the two lengths/directions and the length compositions, positions and weights of the remaining at most (k−2)/2 components gives |C_k|≤C^k n^((k−2)/2) for an absolute C. Indeed the choices of lengths and weights are bounded exponentially in k, the remaining positions by n^((k−2)/2), and the polynomial number of cases is absorbed into C. The product of the first k−2 descending factors of (n−2)! has geometric mean at least (n−2)/e, since the full factorial geometric mean lower bounds every prefix. Thus the factorial ratio is ≤(e/(n−2))^(k−2). Summing k≥4 gives O(1/n).

If both endpoints are internal, C4 is O(1). The four-edge chord component has O(1) choices; the alternative is a two-edge chord component plus a two-edge ordinary component, whose possible position count is the number of three-site windows in the remaining path segments. Removing three sites changes the original n−2 window count by at most nine. The common n−2 count cancels among the two positive and two negative incident choices, leaving O(1). The tail k≥6 already gives O(1/n²) after normalization, proving the improved interior bound.

The extreme (0,n−1) always has strictly negative influence: both selected endpoint segments point inwards, so their combined traversal sign is (−1)^(a+b)=−1 for every surviving term. Reflection (i,j)↦(n−1−j,n−1−i) gives exact equality of influences because reverse-labeling and converse preserve the directed spine and H. The averaged observation is highly boundary-sensitive, not geometric in skip distance.

## Finite replay
At n6, cells (0,3) and (1,4) have the same skip but numerator −48 and +8: opposite signed influence. Exhaustive fixed-spine tilings and Hamilton subset DP confirm every cell through n7 (2,8,64,1024,32768 boards). Exact forest numerators through n9:
```json
{"3":[[0,2,"-4"]],"4":[[0,2,"-4"],[0,3,"-8"],[1,3,"-4"]],"5":[[0,2,"-14"],[0,3,"-10"],[0,4,"-32"],[1,3,"0"],[1,4,"-10"],[2,4,"-14"]],"6":[[0,2,"-64"],[0,3,"-48"],[0,4,"-52"],[0,5,"-128"],[1,3,"0"],[1,4,"8"],[1,5,"-52"],[2,4,"0"],[2,5,"-48"],[3,5,"-64"]],"7":[[0,2,"-314"],[0,3,"-274"],[0,4,"-266"],[0,5,"-274"],[0,6,"-636"],[1,3,"-12"],[1,4,"24"],[1,5,"24"],[1,6,"-274"],[2,4,"0"],[2,5,"24"],[2,6,"-266"],[3,5,"-12"],[3,6,"-274"],[4,6,"-314"]],"8":[[0,2,"-1848"],[0,3,"-1672"],[0,4,"-1704"],[0,5,"-1640"],[0,6,"-1684"],[0,7,"-3720"],[1,3,"-48"],[1,4,"60"],[1,5,"100"],[1,6,"104"],[1,7,"-1684"],[2,4,"-52"],[2,5,"96"],[2,6,"100"],[2,7,"-1640"],[3,5,"-52"],[3,6,"60"],[3,7,"-1704"],[4,6,"-48"],[4,7,"-1672"],[5,7,"-1848"]],"9":[[0,2,"-12674"],[0,3,"-11770"],[0,4,"-11870"],[0,5,"-11914"],[0,6,"-11594"],[0,7,"-11818"],[0,8,"-25432"],[1,3,"-252"],[1,4,"324"],[1,5,"264"],[1,6,"516"],[1,7,"528"],[1,8,"-11818"],[2,4,"-252"],[2,5,"264"],[2,6,"504"],[2,7,"516"],[2,8,"-11594"],[3,5,"-552"],[3,6,"264"],[3,7,"264"],[3,8,"-11914"],[4,6,"-252"],[4,7,"324"],[4,8,"-11870"],[5,7,"-252"],[5,8,"-11770"],[6,8,"-12674"]]}
```
Independent subset implementation:
```js
function coeff(n){let fac=[1n];for(let i=1;i<=n;i++)fac.push(fac.at(-1)*BigInt(i));let out=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){let W=0n;for(let s=0;s<1<<(n-1);s++){let adj=Array.from({length:n},()=>[]),k=1;for(let e=0;e<n-1;e++)if(s>>e&1){adj[e].push(e+1);adj[e+1].push(e);k++}if(adj[i].length>1||adj[j].length>1)continue;adj[i].push(j);adj[j].push(i);let seen=new Set(),cnt=0,sign=1,bad=false;for(let v=0;v<n;v++)if(adj[v].length===1&&!seen.has(v)){let prev=-1,u=v,l=0,sgn=1;while(u>=0){seen.add(u);let w=adj[u].find(z=>z!==prev);if(w===undefined)break;l++;if(w<u)sgn=-sgn;prev=u;u=w;}if(l%2){bad=true;break}cnt++;sign*=sgn;}if(bad)continue;if(adj.some((a,v)=>a.length&&!seen.has(v)))continue;W+=BigInt(sign)*(1n<<BigInt(cnt))*fac[n-k];}out.push([i,j,W.toString()])}return out}
for(let n=3;n<=9;n++)console.log(n,coeff(n));
```

This conditional expectation result is distinct from the pointwise arc-change law and from [S230's rare SC boundary](https://github.com/eliottcassidy2000/each-problem/commit/69afbf2619601ef1d6b9b79042069dd79fd79646). No claim about Hamilton extrema or Chan–Pak follows.
