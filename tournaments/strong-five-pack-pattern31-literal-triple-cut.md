# The named five-mixed example already costs 3665 on triples alone

For the [discrepancy card](https://app.slack.com/archives/C0CR5PHT4LR/p1798311300124779), use five triangle blocks with lexicographic pair order, first five interfaces of weight 8, all others pure forward. The abstract half-charge ledger reports a bound 3047, so by itself does not discard this card. Instead use the **literal** three-block minima: for three weight-8 interfaces, H_3≥187, so connected f≥88. For two mixed and one pure with this placement, H_3≥97, so f≥22. Zero- and one-mixed triples have f=0 in this card. The remaining complementary pair charge is 9 except for one of the two-mixed triples where it is 17. Hence B+Σ(9+e_complement)f≥1707+9·88+(4·9+17)·22=3665, strictly above 3153 even without the four-block terms.

To check the first lower bound, the 18 weight-8 masks are precisely the nine one-bit masks and their complements. Enumerate their 18³ combinations on three triangles with one or more pure entries fixed when appropriate. The following exact subset/endpoint DP independently derives the mask list and the claimed lower bound. This discards one named abstract card and does not reconcile the full count of abstract survivors or settle the five-pack minimum.

```js
const e5=Array.from({length:5},(_,i)=>i).flatMap(i=>Array.from({length:4-i},(_,k)=>[i,i+k+1])), hh=new Int32Array(9*512);
function hp(n,ports){
 const a=Array(n).fill(0),N=1<<n;
 for(let i=0;i<n;i++)a[i]|=1<<(3*(i/3|0)+(i+1)%3);
 const B=n/3;let t=0;
 for(let i=0;i<B;i++)for(let j=i+1;j<B;j++){
 let p=ports[t++];for(let x=0;x<3;x++)for(let y=0;y<3;y++){
 let u=3*i+x,v=3*j+y;if(p>>(3*x+y)&1)a[u]|=1<<v;else a[v]|=1<<u;
 }}
 hh.fill(0,0,n*N);for(let i=0;i<n;i++)hh[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let w=m;w;w&=w-1){let i=31-Math.clz32(w&-w),z=hh[m*n+i];if(z)for(let l=a[i]&~m;l;l&=l-1){let b=l&-l;hh[(m|b)*n+31-Math.clz32(b)]+=z}}
 return hh.slice(n*(N-1),n*N).reduce((x,y)=>x+y);
}
const small=Array.from({length:512},(_,i)=>i).filter(i=>hp(6,[i])===17);
let F=new Map(), f3=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++){
 let S=[i,j,k], local=e5.filter(([u,v])=>S.includes(u)&&S.includes(v)).map(([u,v])=>e5.findIndex(([x,y])=>x===u&&y===v)<5);
 let K=local.map(Number).join("");if(!F.has(K)){let V=local.map(x=>x?small:[511]),h=Infinity;for(let a of V[0])for(let b of V[1])for(let c of V[2])h=Math.min(h,hp(9,[a,b,c]));
 F.set(K,h-27-24*local.filter(Boolean).length);}
 let P=[0,1,2,3,4].filter(x=>!S.includes(x)),e=e5.findIndex(([x,y])=>x===P[0]&&y===P[1])<5?8:0;
 f3.push([S,F.get(K),9+e]);
}
if(F.get('111')!==88||F.get('110')!==22||1707+f3.reduce((s,[,f,c])=>s+f*c,0)!==3665)throw Error('replay');
```
