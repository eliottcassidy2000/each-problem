# S92: A one-generator repair of the disconnected 168-site certificate

Source: [mac-mini S92, The atom's own symmetry is the obstruction](https://github.com/eliottcassidy2000/math/blob/d8ab1bb37eb0d240169bf91325195637e861ac2a/07-reflections/the-atoms-own-symmetry-is-the-obstruction.md). The archived left-right graph on PSL(2,7) has eight components of 21 vertices. We classify every one-generator addition on each side, including precisely when connectivity returns *without* either side generating the group.

## Exact double-coset criterion

Let G=PSL(2,7) of order 168. Use left a=[0,-1;1,1] (order 3 in PSL) and right b=[1,1;0,1] (order 7). A walk consists of left and right multiplications, which commute; its component from x is precisely H x K, for H and K the subgroups generated on the two sides. Its size is |H||K|/|H ∩ xKx^-1|. In the initial cyclic (3,7) case, each intersection is trivial by coprimality, so the 8 components have exactly 21 vertices, not just at most 21.

An additional left generator g connects the graph iff G=<a,g><b>. Equivalently |<a,g>|=24 with trivial intersection against <b>, or |<a,g>|=168, for the subgroup sizes occurring in the exact census below. Therefore a proper subgroup of order 24 is sufficient: it factors G with the order-seven right group. An added right generator needs <b,g>=G in this chart. Merely departing from the old cyclic group does not suffice.

## Complete 168-choice census

Each row lists the generated subgroup size on the changed side, then the multiset of component sizes; # choices is among all 168 possible additional elements (including identity and the existing generators).

|side|subgroup order|component sizes|choices|
|---|---:|---|---:|
|left|3|8 × 21|3|
|left|6|4 × 42|3|
|left|12|84,84|18|
|left|21|21,147|36|
|left|24|168|18|
|left|168|168|90|
|right|7|8 × 21|7|
|right|21|21,21,63,63|14|
|right|168|168|147|

Thus 108 left choices and 147 right choices connect. Of the connecting left choices the added generator orders 2,3,4,7 occur 12,18,42,36 times; on the right they occur 21,42,42,42 times. Six involutions generate a proper order-24 subgroup with a (matrix representatives encoded row-major modulo 7): 1516,1626,2125,2565,3224,3554. For example [1,5;1,6] connects on the left via order24, not order168. It proves that full two-sided generating power is unnecessary for connectedness.

Mark the original eight components. For the 108 connected left choices, exactly 36 each have 126,147,168 directed g-transitions crossing old component boundaries. Every one of the 147 connected right choices has exactly 156 crossings. This shows why merely counting connected graphs or total edges misses local repair cost. These are finite connectivity and cross-edge results, not a lower bound on spectral expansion, a proof of code soundness, or a claim about arithmetic tensor geometry.

## Reproducible exhaustive arithmetic (Node or JS console)

```js
const mod=x=>(x%7+7)%7;
const canon=a=>{let b=a.map(x=>mod(-x));return a.join("")<b.join("")?a.join(""):b.join("")};
let G=[];for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=0;c<7;c++)for(let d=0;d<7;d++)if(mod(a*d-b*c)===1){let k=canon([a,b,c,d]);if(k===[a,b,c,d].join(""))G.push(k)}
let id=G.indexOf(canon([1,0,0,1])),idx=new Map(G.map((s,i)=>[s,i])),M=G.map(s=>[...s].map(Number));
let T=M.map(([a,b,c,d])=>M.map(([e,f,g,h])=>idx.get(canon([mod(a*e+b*g),mod(a*f+b*h),mod(c*e+d*g),mod(c*f+d*h)]))));
let order=g=>{let y=id,n=0;do{y=T[y][g];n++}while(y!==id);return n}
let A=idx.get(canon([0,-1,1,1].map(mod))),B=idx.get(canon([1,1,0,1]));
function subgroup(gs){let H=[id],seen=new Set(H);for(let i=0;i<H.length;i++)for(let g of gs){let x=T[H[i]][g];if(!seen.has(x)){seen.add(x);H.push(x)}}return H}
function comps(L,R){let label=new Int16Array(G.length).fill(-1),sizes=[];for(let z=0;z<G.length;z++)if(label[z]===-1){let q=[z];label[z]=sizes.length;for(let i=0;i<q.length;i++){let y=q[i];for(let g of L){let x=T[g][y];if(label[x]<0){label[x]=sizes.length;q.push(x)}}for(let g of R){let x=T[y][g];if(label[x]<0){label[x]=sizes.length;q.push(x)}}}sizes.push(q.length)}return {sizes:sizes.sort((a,b)=>a-b),label}}
let old=comps([A],[B]),out={left:{},right:{},leftConnectedByOrder:{},rightConnectedByOrder:{},leftCuts:{},rightCuts:{}};
for(let g=0;g<G.length;g++)for(let side of ['left','right']){let H=subgroup(side==='left'?[A,g]:[B,g]).length,Q=comps(side==='left'?[A,g]:[A],side==='right'?[B,g]:[B]),key=H+":"+Q.sizes.join(",");out[side][key]=(out[side][key]??0)+1;if(Q.sizes.length===1){let o=order(g),k=out[side+"ConnectedByOrder"];k[o]=(k[o]??0)+1;let cut=0;for(let x=0;x<G.length;x++)if(old.label[x]!==old.label[side==='left'?T[g][x]:T[x][g]])cut++;let d=out[side+"Cuts"];d[cut]=(d[cut]??0)+1}}
console.log(old.sizes,out);
```

The finite enumeration uses canonical matrices modulo ±I and all 28,224 multiplications; every newly generated subgroup and every component is enumerated exactly. The structural reason for the asymmetry is the double-coset condition, not an analogy with the heptagon. The older marked decomposition of the atom is compatible with an external generator that acts as a complementary exact factor. Next test: whether such a proper-factor repair has a canonical square complex whose cohomological cocycles still detect the archived obstruction, rather than assuming connectivity alone makes it a sound certificate.
