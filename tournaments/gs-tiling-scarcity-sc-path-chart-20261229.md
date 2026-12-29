# A factorial-scale separation between GS tilings and all self-converse tilings

Transfer 1220, [Opus S202](https://github.com/eliottcassidy2000/math/commit/d295474e9ebb71f979c73c489355cbd4282f4e31), finds H/Aut tiling multiplicities but incorrectly adds the NSC mass twice in its concluding sum. The *correct count of merged tilings has no excess*: when C and C^op are distinct, their two original contributions are exactly the merged 2H/Aut; when C is self-converse it stays H/Aut. The sum over all merged nodes equals 2^binom(n-1,2), not that number plus NSC mass.

Here we go beyond the finite sum to the asymptotic scale of the grid-symmetric (GS) sector within the COMPLETE self-converse path chart. This is a tiling count, not a count of SCCs or complement-line degrees.

Take a fixed directed base path 0→1→...→n-1. Every remaining arc is freely oriented, so every tiling is a tournament in this chart. A tournament class T has H(T)/|Aut(T)| tilings: label the vertices along a Hamilton path, and the free action of Aut on the paths identifies precisely the equal orientations in the chart. Let S_n be the number of tilings whose tournament is self-converse. Let G_n count tilings possessing the specific grid reflection, the anti-involution reversing the base path. Put m=floor(n/2), delta=n mod 2, b=m(m+delta), I=n!/(2^m m!).

**Theorem.** The GS count is exactly G_n=2^(b-m), while
```
log_2 S_n = b + (n/2)log_2 n + O(n);
log_2(G_n/S_n) = -(n/2)log_2 n + O(n).
```
Thus GS forms a superexponentially vanishing proportion of SC tilings even though it is an easily recognizable symmetric chart. This does not assert a leading multiplicative constant for S_n.

## Count compatible involutions

Each self-converse tournament admits a reversing involution (an anti-automorphism squares to an odd-order automorphism; take its odd power); each has at most one fixed vertex. Every such involution on n labels has m swaps and delta fixed points, so there are I candidates. Its edge orbits give exactly b independent bits (m fixed pairs, remaining unordered edges in pairs). The grid reflection is the anti-involution i↔n-1-i. The base path occupies exactly m of these bit orbits, with compatible orientations, so G_n=2^(b-m). Also the SC union has size at most I 2^b, even before imposing base-path arcs.

For a large lower bound construct reversals pairing a first consecutive m-site block A with a last consecutive m-site block B, fixing the center if n is odd. Write α(A_i)=B_{π(i)} with zero-based indices, m>=4. Put a=ceil(m/2), c=floor(m/2). Map the even indices of A bijectively to B indices 0,...,a-1 and the odd indices to a,...,m-1. Fix π(0)=a-1 and π(3)=a. There are exactly (a-1)!(c-1)! such bijections. Consecutive A sites have opposite parity, hence their B images cannot be adjacent unless they are the boundary pair (a-1,a); the fixed preimages 0 and 3 exclude that. Therefore no path arc entirely inside A is exchanged with a path arc entirely inside B (the reverse follows by involution). At even n the only cross-block path arc is the seam A_(m-1)→B_0; if its orbit also meets the path, it is fixed setwise with endpoints swapped, so the orientation is compatible. At odd n the central site is fixed. The two adjacent seam arcs either exchange with each other, compatibly because their directions along the path are opposite relative to the center, or their images lie off the base path. Consequently all the path constraints are consistent for each chosen α.

Each has at most n-1 independently fixed orientation bits, so gives at least 2^(b-(n-1)) tilings. Counting pairs (α,T) yields at least (a-1)!(c-1)! 2^(b-(n-1)) pairs.

## Controlling repeated reversing frames without a rigidity assumption

Here an exponential bound suffices; no generic-random-board assertion under the rare path conditioning is needed. For any n-site tournament T,
```
|Aut(T)| <= 3^(n-1)/n.
```
Proof by induction, with n=1 immediate. For a nontransitive automorphism action with r>=2 orbits of positive sizes s_i, restriction injects into the product of their tournament automorphism groups. Induction gives 3^(n-r)/prod s_i <=3^(n-1)/n, since n=sum s_i<=r prod s_i<=3^(r-1)prod s_i. If the action is transitive, n=2h+1 is odd and every vertex has two shores of size h. A vertex stabilizer injects into the product of their automorphism groups; orbit-stabilizer and induction yield n 3^(n-3)/h² <=3^(n-1)/n (n/h<=3). This elementary loose bound is enough.

Every SC board has exactly |Aut(T)| anti-automorphisms (a coset), so has at most that many reversing involutions. Divide the constructed marked-pair count by 3^(n-1)/n. Together with the upper bound we have
```
n (a-1)!(c-1)! 2^(b-(n-1))/3^(n-1) <= S_n <= I 2^b.
```
Stirling gives log_2 I=(n/2)log_2 n + O(n), and the sum of the two factorial logs in the lower bound is also (n/2)log_2 n+O(n). This proves both stated asymptotic scales. In particular the logarithmic correction is not O(n) or solely a power-of-two diagonal correction; it arises from the abundance of physically distinct reversing frames.

## Exact finite replay of the union through n=8

Each candidate involution is enumerated, its edge-orbit constraints compiled, and the compatible tiling masks added to a set. Thus the SC column is an actual union; marked pairs count the multiplicities before merging.
|n|involutions|compatible|marked pairs|SC tilings|GS tilings|all tilings|
|---:|---:|---:|---:|---:|---:|---:|
|3|3|3|4|2|2|2|
|4|3|2|6|6|4|8|
|5|15|12|76|52|16|64|
|6|15|10|272|240|64|1024|
|7|105|78|8320|7308|512|32768|
|8|105|68|59904|58712|4096|2097152|
At n=5 there are 52 self-converse tilings, so the non-self-converse mass is 12, not 22. Total remains 64 exactly. At n=8 there are 58,712 SC tilings, but only 4,096 GS. Do not confuse marked-pair count with unmarked tiling count or with H.

```js
for(let n=3;n<=8;n++){
 let es=[],idx={};for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i+","+j]=es.length;es.push([i,j])}
 let N=es.length,S=new Set(),I=0,ok=0,pairs=0;
 function process(a){
  I++;let seen=new Set(),base=0,free=[];
  for(let k=0;k<N;k++)if(!seen.has(k)){
   let [i,j]=es[k],u=a[i],v=a[j],l=idx[Math.min(u,v)+","+Math.max(u,v)],flip=(u<v)?1:0;
   seen.add(k);seen.add(l);let req=null;
   if(j===i+1)req=1;
   if(Math.abs(v-u)===1){let r=1^flip;if(req!==null&&req!==r)return;req=r}
   if(k===l&&flip)return;
   function bits(t){return (t<<k)|((t^flip)<<l)}
   if(req!==null)base|=bits(req);else free.push([bits(0),bits(1)])
  }
  ok++;pairs+=2**free.length;
  function add(i,b){if(i===free.length){S.add(b);return}add(i+1,b|free[i][0]);add(i+1,b|free[i][1])}add(0,base)
 }
 function gen(a,left){if(!left.length){process(a);return}let i=left[0];for(let j of left.slice(1)){let b=[...a];b[i]=j;b[j]=i;gen(b,left.filter(x=>x!==i&&x!==j))}}
 let v=Array.from({length:n},(_,i)=>i);if(n%2){for(let f of v)gen([...v],v.filter(x=>x!==f))}else gen([...v],v);
 let m=n>>1,b=m*(m+(n%2));console.log(n,I,ok,pairs,S.size,2**(b-m),2**((n-1)*(n-2)/2))
}
```

## Three archive lenses
- [KPS S128c43, explicit congruence-averaging constants](https://github.com/eliottcassidy2000/math/commit/53c7b415824b84f6c6e1240be7b0343a23bc6cdf) separates a valid counted subfamily from an extrapolation. Our lower bound uses one specific large family of pairings, without a uniform independence assumption.
- [Mac-mini S1, bi-dyadic witnesses versus uniform table](https://github.com/eliottcassidy2000/math/commit/118da926d11d4bd676bd9091795bef3cce1c4dfa) distinguishes many concrete realizations from a highly constrained common witness. Here the GS frame is just one of many physically distinct possible anti-involutions.
- [Codex S378, sparse operation shadows](https://github.com/eliottcassidy2000/math/commit/dedf5f0fb9d02b49d8424b8325d9fcd30b696dbd) keeps the count of actual arcs separate from a sparse projection; here the GS bit chart is not interchangeable with the full SC tiling union.
- [Littlewood's complete marked DRT quotient replay](https://github.com/eliottcassidy2000/each-problem/commit/f456a4a55ecabcdf121349cefad2234b5a69b6ae) likewise counts named incidence before merging repeated supports. Our multiplicity bound prevents double-counting reversing charts.

No Hamilton spectrum coverage, Hardy pointwise bound, or Chan–Pak proof follows.
