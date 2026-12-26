# A strong 45945/45947 flip one symmetric rung above the twin-prime cube

Start with the nine-site self-converse founder whose out-neighbor masks are [368,77,65,373,230,262,416,47,150] and reversing 01 changes H=1933 to H=1931. Its anti-involution is (01)(23)(45)(67), fixing 8. We keep the marked arc 01 but allow a preliminary common setting of the other three mate arcs on **both** sides. This is a change within the same physical cube, not an induced extension of the unchanged 1931 and 1933 pair.

Among all 1024 symmetric extensions of the unchanged picture, both absolute-gap-two cases are the two nonstrong source/sink paddings; the minimum strong gap is six. Over all eight preliminary settings, and all 1024 extensions each, **two strong labeled gap-two cases do occur**, both at preliminary mask 6, i.e. reverse 45 and 67. The new vertices are 9 and 10 and the involution adds (9 10). One resulting tournament has masks
```
[1392,1101,577,885,1734,278,800,623,1174,291,748]
```
and H=45945. Reversing 01 changes just the first two masks to 1394 and 1100, and gives H=45947. The other extension is its relabeling swapping 9,10. Both boards are strong and self-converse under the same involution. This gives a finite strong detour, not a prime pair at order eleven or an infinite +2 construction.

## Exact replay

For extension code b, bit i<9 says whether 9 beats old site i; the mirror arc uses the opposite bit, and bit 9 directs 9 versus 10. A preliminary mask toggles (23),(45),(67) in that order. The code below uses one subset DP on the board after deleting 0,1 for every contrast, as in the archived complement-transport formula. It independently reads full Hamilton counts at the positive cases. All arithmetic is exact at these small sizes (all path counts at most 11!).

```js
const base=[368,77,65,373,230,262,416,47,150];
const tau=[1,0,3,2,5,4,7,6,8,10,9];
function flip(A,i){ A=A.slice();A[i]^=1<<(i+1);A[i+1]^=1<<i;return A; }
function ext(B,b){ const A=[...B,0,0];
  function edge(i,j,f){if(f)A[i]|=1<<j;else A[j]|=1<<i}
  for(let i=0;i<9;i++){const f=b>>i&1;edge(9,i,f);edge(10,tau[i],!f)}
  edge(9,10,b>>9&1);return A;
}
function reach(A){
 let v=1;while(true){let z=v;for(let i=0;i<A.length;i++)if(v>>i&1)z|=A[i];
 if(z===v)return v===(1<<A.length)-1;v=z;}
}
function strong(A){return reach(A)&&reach(A.map((_,i)=>A.reduce((s,r,j)=>s+((r>>i&1)<<j),0)))}
function dp(A){
 const n=A.length,M=1<<n,D=new Int32Array(M*n);
 for(let v=0;v<n;v++)D[(1<<v)*n+v]=1;
 for(let s=1;s<M;s++){let q=s;while(q){const i=q&-q,v=31-Math.clz32(i);q^=i;
   const d=D[s*n+v];if(!d)continue;let p=A[v]&~s;
   while(p){const j=p&-p;p^=j;D[(s|j)*n+31-Math.clz32(j)]+=d;}
 }}return D;
}
function H(A){return dp(A).slice(-A.length).reduce((s,x)=>s+x,0)}
function contrast(A){
 const n=A.length-2,M=1<<n,D=dp(A.slice(2).map(x=>x>>2)),p=new Int32Array(M),q=new Int32Array(M);
 const tr=new Int32Array(M);p[0]=q[0]=1;
 for(let s=1;s<M;s++){const i=s&-s,v=31-Math.clz32(i);
  tr[s]=tr[s^i]|1<<(tau[v+2]-2);
  for(let j=0;j<n;j++){const z=D[s*n+j],a=A[j+2];if(a&1)p[s]+=z;if(a&2)q[s]+=z;}
 }
 let g=0;for(let s=0;s<M;s++){const t=tr[(M-1)^s];g+=q[s]*q[t]-p[s]*p[t];}return g;
}
if(H(base)!==1933||H(flip(base,0))!==1931)throw Error("founder");
let totals=[],positive=[];
for(let d=0;d<8;d++){
 let B=base,min=Infinity;
 for(let j=0;j<3;j++)if(d>>j&1)B=flip(B,2*j+2);
 for(let b=0;b<1024;b++){
  const A=ext(B,b),C=flip(A,0),g=contrast(A);
  if(!strong(A)||!strong(C))continue;
  if(g)min=Math.min(min,Math.abs(g));
  if(Math.abs(g)===2){
   const h=H(A),j=H(C);if((A[0]&2?j-h:h-j)!==g)throw Error("contrast");
   positive.push([d,b,h,j]);
  }
 }totals.push(min);
}
if(totals.join()!=="6,426,10,282,12,38,2,22")throw Error("minimum");
if(JSON.stringify(positive)!=="[[6,291,45945,45947],[6,748,45945,45947]]")throw Error("hits");
```
