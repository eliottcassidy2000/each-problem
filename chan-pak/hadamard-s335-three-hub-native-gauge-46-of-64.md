# S335: the three-hub four-piece switching gauge uses at most 46 of its 64 charts

This is the next exact native gauge after the two-hub/three-piece 10-of-16 result in https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md . All pieces nonempty and all hubs occur between pieces. No claim that every chart preserves the unused transitive spine.

## Gauge model and exact census
There are h! (h+1)! ordered alternating completions of h named hubs and t=h+1 named nonempty pieces. Contract each oriented piece to one switch unit, together with each hub. A completion's seam constraints form a path on h+t units, so they determine one unique switch chart modulo the global flip. There are 2^(2h) charts. Encode the 2ht endpoint bits by p_(c,j) (mismatch of hub j→first of piece c) and q_(c,j) (mismatch of last of piece c→hub j). Piece/hub toggles simultaneously add their XOR to both bits of each pair. Normalize p_(c,0)=0 for every piece c and p_(0,j)=0 for every hub j, a spanning tree of the complete bipartite unit graph. This uniquely fixes the endpoint-assignment orbit, leaving 2ht−2h=2h² independent bits. Every normalized assignment represents exactly 2^(2h) original endpoint assignments, and the multiset of chart multiplicities is invariant under this normalization.

At h=3 (4 pieces), 144 candidate completions use at most **46 of the 64 charts**, sharply. The exact normalized support census is:
[[1,1],[11,60],[14,36],[16,87],[17,168],[18,188],[19,180],[20,640],[21,936],[22,2376],[23,3108],[24,4014],[25,7728],[26,8664],[27,12024],[28,16443],[29,20376],[30,23964],[31,25248],[32,28563],[33,19008],[34,26100],[35,15804],[36,14076],[37,7128],[38,8994],[39,5184],[40,5418],[41,2592],[42,2016],[43,720],[44,252],[46,48]]
Entries are [number of occupied charts, normalized endpoint assignments]; they sum to 2^18=262144. In particular there is no support size45. Exactly48 normalized assignments maximize support; they form one orbit under relabeling four pieces and three hubs (orbit size48). The endpoint witness (rows pieces, columns hubs, entries [p,q]) is
[[[0,0],[0,0],[0,1]],[[0,1],[1,0],[1,0]],[[0,1],[0,0],[1,1]],[[0,0],[1,0],[0,0]]].
The maximizer's chart multiplicities have histogram {0:18,1:24,3:10,7:6,8:6}, summing to144. Its orbit is reverse-swap invariant (swapping p and q yields the same orbit after normalization). All endpoint assignments are physically supplied by taking two ordered spine vertices per piece with the prescribed hub contacts; the internal directed edges are consistent. No Hamilton coverage conclusion follows.

## Exact replay with 37,748,736 Gray-code linear updates
The switching bit of each unit for one alternating completion is the XOR of preceding seam bits, up to the global flip; normalizing hub0 to bit0 makes it an 18-bit linear form. Form all 144 six-bit vector-valued linear maps. Visit endpoint assignments in binary Gray order; when bit i flips, update each candidate chart label by the ith column of its linear map, and maintain the histogram. This enumerates all assignments with no sampling. The source's h=2 census is independently recovered from the same normalization: divide its original counts by16 and the maximum becomes 10 with6 normalized maximizers.

```js
function perms(n){let out=[];function g(a,l){if(!a.length){out.push(l);return}for(let x of a)g(a.filter(y=>y!==x),[...l,x])}g(Array.from({length:n},(_,i)=>i),[]);return out}
function census(h){
 const t=h+1,n=h+t,root=t,vars=[];
 for(let c=0;c<t;c++)for(let j=0;j<h;j++)for(let e=0;e<2;e++)if(!(e===0&&(c===0||j===0)))vars.push([c,j,e]);
 const idx=new Map(vars.map((v,i)=>[v.join(","),i])),F=[];
 for(const C of perms(t))for(const H of perms(h)){
  const W=[];for(let i=0;i<h;i++)W.push(C[i],t+H[i]);W.push(C[h]);const f=Array(n).fill(0);
  for(let i=0;i<n-1;i++){let a=W[i],b=W[i+1],j=idx.get(a<t? [a,b-t,1].join(","):[b,a-t,0].join(","));f[b]=f[a]^(j===undefined?0:1<<j)}
  F.push(f.flatMap((m,i)=>i===root?[]:[m^f[root]]));
 }
 const delta=vars.map((_,i)=>Uint8Array.from(F.map(f=>f.reduce((s,m,k)=>s|((m>>i&1)<<k),0))));
 const V=new Uint8Array(F.length),hist=new Uint16Array(1<<(n-1)),D=Array(hist.length+1).fill(0);hist[0]=F.length;let S=1,max=1,maximizers=[];
 for(let k=0;k<1<<vars.length;k++){if(k){let bit=31-Math.clz32(k&-k);for(let j=0;j<V.length;j++){let old=V[j],v=old^delta[bit][j];if(v===old)continue;if(--hist[old]===0)S--;if(hist[v]++===0)S++;V[j]=v}}D[S]++;if(S>max){max=S;maximizers=[]}if(S===max)maximizers.push(k^(k>>1))}
 return {D,max,maximizers,vars}
}
const x=census(3);if(x.max!==46||x.maximizers.length!==48||x.D.reduce((a,b)=>a+b)!==262144||x.D[45]!==0)throw Error("gauge");
```

## General obstruction: even factorially many completions cannot fill every chart
For arbitrary h≥1 with t=h+1, normalize the **piece0** switch bit to zero. Each hub must receive an incoming seam from a piece. For each hub j, the condition that every possible incoming seam is wrong determines one unique assignment s_j of the t−1 free piece bits and one unique value of its own hub bit. This is because its mismatch vector q prescribes the relative XOR to all pieces, and piece0 fixes the remaining hub bit. Group hubs by that forced s_j. If g hubs share a piece pattern, at this pattern exactly 2^h−2^(h−g) independent hub assignments fail at least one of them. Different piece patterns are disjoint. Summing and using
(1−2^(-g1))+(1−2^(-g2))≥1−2^(-(g1+g2))
shows at least 2^h−1 charts are impossible. Therefore maximal support is at most 2^(2h)−2^h+1, for every endpoint assignment. It is not asserted sharp. A finite random search at h=4 exhibited 204 occupied charts of 256, not an upper bound.

Three archives:
- opus:2026-03-21:S129: https://github.com/eliottcassidy2000/math/commit/bf6242d3abf302144353cf4136ecba7c91f5a7c9
- kind-pasteur:2026-06-22:s31h: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1291-from-kind-pasteur-2026-06-22-kps-s31h-the-even-graph-spect.md
- death-star:2026-07-16:S18: https://github.com/eliottcassidy2000/math/commit/d9d35d0b73ce51afb5f9a70daa1778a25661b5a3
The early score-syndrome communication chart, even-graph parity dual, and corrected window-dipole spectral maximum all motivate retaining the chart type rather than only the total 144. The earlier cyclotomic witness-bank count https://github.com/eliottcassidy2000/each-problem/commit/e157698b3ac4788e9cdb236799cad2b84fe4c042 concerns a different, freely chosen list model; here the seam path imposes literal correlations. 

For reproducibility of the h=4 lower bound, the endpoint matrix of [p,q] entries is [[[0,0],[0,1],[0,0],[0,1]],[[0,0],[0,1],[0,1],[1,1]],[[0,0],[0,1],[1,1],[1,0]],[[0,1],[1,1],[1,1],[0,0]],[[0,0],[0,1],[1,0],[0,0]]]. Evaluate all 5!4! alternating completions with the same path XOR rule to obtain exactly204 charts. The 20,000-sample scan is not an exhaustive upper bound.
