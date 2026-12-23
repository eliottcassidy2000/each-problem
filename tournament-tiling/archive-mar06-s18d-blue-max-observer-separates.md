# March 6 S18d: the order-eight blue height maximum is not blue-self

[Historical T094](https://github.com/eliottcassidy2000/math/blob/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e/00-navigation/TANGENTS.md) extrapolates from order four and six that a blue-self class attains the global maximum at even orders. At order eight the weaker pool of all grid-symmetric tilings already refutes this: its highest count is 661, but no flip-pair of that height is intraclass.

Fix 0→1→…→7. Pair the 21 nonpath arcs (i,j), i<j, by (i,j)↦(7−j,7−i), leaving 12 orbits. Order the orbits by their first lexicographic pair and use bit 1 for forward directions. Across all 4096 symmetric masks, the maximum H is 661 (68 masks attain it). Only masks 1586 and 2509 attain 661 **on both** sheets: their masks are complementary. However their outgoing rows are respectively

    202,196,25,50,163,71,156,44
    54,60,232,209,100,200,131,19

and there is no isomorphism. Thus even without relying on an external global-maximality census, a literal 661 board beats every blue-self class of order eight. This does not exclude a self-converse maximizer, since reversal and intraclass tile complement are different operations. The first-stage score read (H on both sheets) leaves exactly one false candidate pair; named directions reject it.

Exact replay:
```javascript
const n=8, O=[], used=new Set();
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){
 if(used.has(8*i+j))continue;
 const p=[7-j,7-i], v=[[i,j]];
 if(p[0]!==i||p[1]!==j)v.push(p);
 v.forEach(([a,b])=>used.add(8*a+b));O.push(v);
}
function board(code){
 const a=Array.from({length:n},(_,i)=>i<n-1?1<<(i+1):0);
 O.forEach((v,k)=>{for(const [i,j] of v)
  if(code>>k&1)a[i]|=1<<j;else a[j]|=1<<i});
 return a;
}
function H(a){
 const d=Array.from({length:256},()=>Array(n).fill(0));
 for(let s=1;s<256;s++)for(let i=0;i<n;i++)if(s>>i&1){
  const t=s^(1<<i);
  d[s][i]=t?d[t].reduce((z,v,j)=>z+v*(a[j]>>i&1),0):1;
 }
 return d[255].reduce((a,b)=>a+b);
}
const h=Array.from({length:4096},(_,i)=>H(board(i)));
const max=Math.max(...h), both=h.flatMap((v,i)=>v===max&&h[4095-i]===max?[i]:[]);
function iso(a,b,p=[],left=[0,1,2,3,4,5,6,7]){
 if(!left.length)return true;
 return left.some(i=>p.every((j,k)=>(a[k]>>p.length&1)===(b[j]>>i&1))
 &&iso(a,b,[...p,i],left.filter(j=>j!==i)));
}
console.log(max,h.filter(v=>v===max).length,both,iso(board(1586),board(2509)));
```

This is a finite result at order eight, not a general classification of the best blue-self counts at all even orders.

## Follow-on: complete marked search through order fourteen

For two reflection-symmetric complementary sheets, let r(i)=n−1−i. If f is any isomorphism between sheets, both A=f r f⁻¹ and B=r reverse arrows on the target, and g=AB preserves them. Every tournament automorphism has odd order (a nonidentity involution would swap an oriented pair). Since A conjugates g to g⁻¹, choose 2t≡−1 modulo ord(g). Then gᵗAg⁻ᵗ=g^(2t)A=B. Thus gᵗf commutes with r. Searching the 2^(n/2)(n/2)! permutations of mirror pairs, including swaps inside each pair, is complete.

Index nonspine arc orbits by first lexicographic pair. Let x_a be the source bit and pin x_0=0 on spine arcs (whose actual forward bit is 1). For commuting permutation p, source pair i<j in orbit a and sorted target pair in orbit b, impose
x_a XOR x_b = 1 XOR [p(i)>p(j)] XOR [a=0].
The complemented forward bit is x_b XOR 1 even on a spine arc, because the spine is left unchanged. Solving these equations before path counting avoids a scan of all 2^42 symmetric masks at order fourteen.

| n | Unordered blue-self tiling pairs | Maximum H | Smaller maximizing mask |
|---:|---:|---:|---:|
| 4 | 1 | 5 | 1 |
| 6 | 2 | 45 | 6 |
| 8 | 4 | 657 | 1690 |
| 10 | 24 | 15565 | 101478 |
| 12 | 88 | 530293 | 325373337 |
| 14 | 288 | 24855901 | 425630418534 |

These are tiling pairs, not counts of tournament classes. At order ten deleting one vertex from Paley(11) gives 15,745 paths. At order twelve flipping {0,1} and {1,4} in the maximizing mask's board gives 530,373 paths. Both beat the restricted maxima. At fourteen, none of the 91 single-arc flips or 364 flips of all three arcs on a vertex triple beats the restricted winner. This local statement does not decide whether it is an unrestricted winner.

The two false 661 sheets have equal scores, 20 directed triangles apiece and 53 Hamilton cycles apiece, but have **80 versus 68 directed five-cycles**. Count cycles by taking the least vertex as start and then following legal arcs, closing after exactly five distinct vertices. This is a strictly cheaper obstruction for these boards than testing isomorphisms.

Related notes: [S225 alternate reader](../chan-pak/archive-s225-ordinary-count-repair.md), [S263 deletion coefficients](../chan-pak/archive-s263-optimal-eight-filter.md), [S136 cycle-length observer](../chan-pak/s136-odd-cycle-contraction-profile-tomography.md). Moving the mark while preserving its slot, as in [marked split reciprocity](archive-mar06-s25cc-marked-reflection-seam.md), here becomes correcting an arbitrary isomorphism by a target automorphism until it respects all mirror slots.

Independent executable replay (JavaScript):
```javascript
function run(n){
const R=n-1,m=n/2, idx=new Int8Array(n*n);let K=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)if(!idx[i*n+j])idx[i*n+j]=idx[(R-j)*n+R-i]=++K;
const ALL=2**K-1, matches=new Set, p=new Uint8Array(n),par=new Uint8Array(K+1),xor=new Uint8Array(K+1),sz=new Uint8Array(K+1), val=new Uint8Array(K+1);
let a=0,b=0;function find(i){b=0;while(par[i]!==i){b^=xor[i];i=par[i]}return i}
function test(){for(let i=0;i<=K;i++){par[i]=i;sz[i]=1;xor[i]=0}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let u=p[i],v=p[j],rev=u>v,k=idx[i*n+j],l=idx[(rev?v:u)*n+(rev?u:v)],w=1^rev^(k===0), x=find(k),c=b,y=find(l);w^=c^b;if(x===y){if(w)return}else{if(sz[x]>sz[y]){const t=x;x=y;y=t}par[x]=y;xor[x]=w;sz[y]+=sz[x]}}
const root0=find(0),v0=b;let base=0, flips=new Float64Array(K+1);for(let i=1;i<=K;i++){const r=find(i),z=2**(i-1);if(b^(r===root0?v0:0))base+=z;if(r!==root0)flips[r]+=z}
const f=Array.from(flips).filter(Boolean);function emit(k,x){if(k===f.length){matches.add(Math.min(x,ALL-x));return}let y=Number(BigInt(x)^BigInt(f[k]));emit(k+1,x);emit(k+1,y)}emit(0,base)
}
function walk(l,u){if(l===m){test();return}for(let j=0;j<m;j++)if(!(u>>j&1)){p[l]=j;p[R-l]=R-j;walk(l+1,u|1<<j);p[l]=R-j;p[R-l]=j;walk(l+1,u|1<<j)}}walk(0,0);
const D=new Uint32Array((1<<n)*n), H=(rows)=>{D.fill(0);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;let N=(1<<n)-1;for(let s=1;s<N;s++){let t=s;while(t){let lo=t&-t;t^=lo;let i=31-Math.clz32(lo),c=D[s*n+i];if(!c)continue;let u=rows[i]&~s;while(u){let x=u&-u;u^=x;D[(s|x)*n+31-Math.clz32(x)]+=c}}}let z=0;for(let i=0;i<n;i++)z+=D[N*n+i];return z};
const board=(code)=>{let row=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let k=idx[i*n+j];if(!k||Math.floor(code/2**(k-1))%2)row[i]|=1<<j;else row[j]|=1<<i}return row};
let ranks=[...matches].map(code=>[H(board(code)),code]).sort((x,y)=>y[0]-x[0]);return {n,count:ranks.length,top:ranks.slice(0,4),rows:board(ranks[0][1])};
}
for (const n of [4,6,8,10,12,14]) console.log(run(n));
```
