# The maximum Petersen repair layer is two disjoint cubes

Use the [24-port S4 conflict carrier](https://github.com/eliottcassidy2000/math/commit/61fc18433e36b7903f9919d8fa2b1a23bd2aabcc) and the atlas's [fixed-triangle reconfiguration card](https://github.com/eliottcassidy2000/abstract-structures/commit/7446035b73cb258ad5d2f6642a73c03d5d9b11ca). The 16 optimal six-insertion sets split into two three-cubes under two-port exchanges. The two cubes use disjoint sets of 12 ports, so a direct move between optimal sets in different cubes must replace all six. Within either cube, each of its three independent switches replaces two ports.

Use the conflict carrier's duad indexing and fixed triangle. A basis and three XOR differences encode each cube:
    
    214019: 983040, 52224, 51;
    5247244: 15728640, 13056, 204.

Within a line the difference masks have pairwise disjoint support and each has weight four. Their eight subset XORs with the base therefore have the stated cube adjacency. The replay checks all sixteen are legal and maximum, and the support unions are disjoint. This is a maximum-layer assertion for a specified deleted triangle, not an impossibility of connecting through nonmaximum repairs or changing the triangle.

```js
const V=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V.push((1<<i)|(1<<j));
const E=[],M=[],A=new Uint32Array(15);
const set=(K,u,v)=>{K[u]|=1<<v;K[v]|=1<<u;};
const del=(K,u,v)=>{K[u]&=~(1<<v);K[v]&=~(1<<u);};
for(let u=0;u<15;u++)for(let v=u+1;v<15;v++){if(V[u]&V[v])M.push([u,v]);else{E.push([u,v]);set(A,u,v);}}
const pc=x=>{let j=0;for(;x;x&=x-1)j++;return j;};const c=(K,u,v)=>pc(K[u]&K[v]);
for(const e of [[0,9],[0,14],[9,14]])del(A,...e);
const F=M.filter(([u,v])=>c(A,u,v)===2),keep=E.filter(([u,v])=>A[u]>>v&1),C=new Uint32Array(F.length);
const reasons=[0,0,0];for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){
 const G=A.slice();set(G,...F[i]);set(G,...F[j]);
 const old=keep.some(([u,v])=>c(G,u,v)>2),fresh=[F[i],F[j]].some(([u,v])=>c(G,u,v)>2);
 if(old||fresh){C[i]|=1<<j;C[j]|=1<<i;reasons[old&&fresh?2:+fresh]++}
}
const h=Array(7).fill(0);const dfs=(S,R)=>{h[pc(S)]++;while(R){const b=R&-R;R^=b;dfs(S|b,R&~C[31-Math.clz32(b)])}};
dfs(0,(1<<F.length)-1);
if(F.length!==24||C.some(c=>pc(c)!==8)||reasons.join()!=="60,12,24"||h.join()!=="1,24,180,464,324,96,16")throw Error("replay");


const aa=[[214019,983040,52224,51],[5247244,15728640,13056,204]];
const cubes=aa.map(([b,...d])=>{
 if(d.some((x,i)=>pc(x)!==4||d.slice(0,i).some(y=>x&y)))throw Error('edge masks');
 return Array.from({length:8},(_,i)=>d.reduce((s,x,j)=>i>>j&1?s^x:s,b));
});
const pool=cubes.map(L=>L.reduce((s,x)=>s|x,0));
if((pool[0]&pool[1])||pool.some(x=>pc(x)!==12)||new Set(cubes.flat()).size!==h[6])throw Error('partition');
for(const x of cubes.flat())if(pc(x)!==6||C.some((mask,i)=>(x>>i&1)&&(mask&x)))throw Error('not optimal');
```
