# Maximal triangle flip: full cycle and path split

Archive transfer 639, kind-pasteur:2026-03-14:S68: [source](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). S68 proved the 5-site triangle/five-cycle coupling. This extends it to arbitrary order, retaining the named split. It is related to the [peer's joint boundary register](https://github.com/eliottcassidy2000/each-problem/commit/989bb57c95be3233327088eeceb9e33698290841), which distinguishes two directional reads rather than compressing them into one.

## Theorem

Let W be an arbitrary tournament on m≥1 vertices. Adjoin u,v with u→W→v and u→v. Reverse only u→v to v→u. This is precisely a flip creating the maximum m directed triangles (each third vertex must satisfy u→w→v). For every k≥3, the cycle change is

Δc_k = Σ_{S⊂W, |S|=k−2} H(W[S]).

Every new cycle traverses v→u and a Hamilton path of its named interior S. No old cycle uses u,v, and all old cycles remain. If I_W(x) counts disjoint collections of odd directed cycles, the exact activity polynomial change is

ΔI(x)=x Σ_{S⊂W, |S| odd} H(W[S]) I_{W−S}(x).

In particular neither the five-cycle change nor the packing change is in general determined by the number of triangles alone: at m=3, Δc5 is 1 or 3 as in S68.

The actual Hamilton count changes from H(W) to

H(W)+ Σ_{S⊂W} H(W[S]) H(W[W−S]),

using H(empty)=1. A path not using v→u must start at u, finish at v, and have a Hamilton path in W. A path using that arc can independently choose a directed path before v and after u, with disjoint complementary supports. In particular, writing P_1(W) for permutation words having exactly one backward adjacency in W, the sum is (m+1)H(W)+P_1(W): an all-forward word admits every cut and a word with one backward adjacency admits precisely the cut at that adjacency. Thus H_after=(m+2)H(W)+P_1(W), not just (m+2)H(W). Already W transitive on two sites yields H_after=5, not 4.

The distinction is the same as a marked two-shore compiler: insertion into an already legal Hamilton word loses the one-cut repair. This does not establish unrestricted Chan–Pak.

## Replay

The following jointly checks the path formulas on all 1,099 labeled interiors of orders 1–5 and the next archive transfer's Walsh support through order 6. It uses exact integers.

```js
function edges(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e}
function H(R){let n=R.length,N=1<<n,D=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(R[i]>>j&1))D[s|1<<j][j]+=D[s][i];return n?D[N-1].reduce((a,b)=>a+b,0):1}
function rows(n,b){let R=Array(n).fill(0);edges(n).forEach(([i,j],k)=>{if(b>>k&1)R[i]|=1<<j;else R[j]|=1<<i});return R}
function classify(n,F){let e=edges(n),a=Array.from({length:n},()=>[]);e.forEach(([i,j],k)=>{if(F>>k&1){a[i].push(j);a[j].push(i)}});if(a.some(q=>q.length>2))return false;let seen=new Set();for(let i=0;i<n;i++)if(!seen.has(i)){let st=[i],v=0,d=0;seen.add(i);while(st.length){let x=st.pop();v++;d+=a[x].length;for(let y of a[x])if(!seen.has(y)){seen.add(y);st.push(y)}}if(d!==2*(v-1))return false}return true}
function exactSupport(n,F){if(!classify(n,F))return false;let e=edges(n),a=Array.from({length:n},()=>[]);e.forEach(([i,j],k)=>{if(F>>k&1){a[i].push(j);a[j].push(i)}});let seen=new Set(),odd=false;for(let i=0;i<n;i++)if(!seen.has(i)){let st=[i],v=0;seen.add(i);while(st.length){let x=st.pop();v++;for(let y of a[x])if(!seen.has(y)){seen.add(y);st.push(y)}}if(v%2)odd=true}return odd}
function verify(){let totals=[];for(let n=2;n<=6;n++){let N=1<<edges(n).length,V=Array.from({length:N},(_,b)=>H(rows(n,b)));for(let l=1;l<N;l*=2)for(let a=0;a<N;a+=2*l)for(let j=0;j<l;j++){let x=V[a+j],y=V[a+j+l];V[a+j]=x+y;V[a+j+l]=x-y}let U=V.map(x=>x!==0);for(let k=1;k<N;k*=2)for(let f=0;f<N;f++)if(!(f&k))U[f]||=U[f|k];for(let f=0;f<N;f++)if(U[f]!==exactSupport(n,f))throw Error([n,f,U[f]]);totals.push([n,N,U.filter(Boolean).length]);}return totals}
function maxFlip(){let t=0;for(let m=1;m<=5;m++){for(let b=0;b<1<<edges(m).length;b++){let R=rows(m,b),n=m+2,u=m,v=m+1,W=(1<<m)-1;let B=R.map(r=>r|(1<<v));B.push(W|1<<v,0);let h=H(R);if(H(B)!==h)throw Error('pre');B[u]^=1<<v;B[v]|=1<<u;let split=0;for(let mask=0;mask<1<<m;mask++){let sub=s=>{let v=Array.from({length:m},(_,i)=>i).filter(i=>s>>i&1);return v.map(i=>v.reduce((r,j,k)=>r|((R[i]>>j&1)<<k),0))};split+=H(sub(mask))*H(sub(W^mask));}if(H(B)!==h+split)throw Error('post');t++}}return t}
console.log(verify(),maxFlip());
```
