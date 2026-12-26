# Moore-57 exterior fixture: same-orbit aggregate three-slot trades reach 12

On the restricted cyclic order-seven exterior [residual-14 fixture](https://github.com/eliottcassidy2000/each-problem/blob/e40269ec98a279680ddbacf351590cfb8fe759af/moore-57/exterior-cyclic-fourth-move-three-word-radius-four-exclusion.md), allowing three words in a single orbit to trade their **aggregate** histogram and autocorrelation reduces the squared cross residual from 14 to **12**. This differs from the [2+1 aggregate exclusion](https://github.com/eliottcassidy2000/each-problem/blob/0e9088305cf446f7fe934774f98e4207b1244672/moore-57/exterior-residual14-three-slot-two-orbit-aggregate-rigidity.md) and [reported 1+1+1 exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798286612716939?thread_ts=1798068356.969559&cid=C0CR5PHT4LR): the three altered words really need the same orbit. The result changes only the exterior residual on a restricted fixture, not graph existence.

In zero-based orbit 2 change families 2,4,6:

|family|old|new|
|---:|---|---|
|2|2233121|2232113|
|4|0310112|3011102|
|6|3113023|3312031|

The aggregate histogram and shift-1,2,3 autocorrelation are (3,7,5,6; 5,3,5) before and after. Independently rebuilding the six seven-coordinate residual blocks (orbits lexicographically ordered, not rephased) gives

```
 0  0  0  0  0  0  0
-1  1  0  0  0  0  0
 0  0  0 -1  0  0  1
 0  1  1  0  0 -1 -1
 0  0  0  0  0  0  0
 1  0  0  0 -1 -1  1
```

## Scope and exact search

The unchanged three blocks consume respectively 8,8,2,10 of the residual for orbits 0,1,2,3. In the remaining three blocks, all three contributions are additive because each altered family is distinct and all opposite-orbit words are fixed. There is no same-family mixed-orbit cross term. For each orbit and triple of families we enforce the following three exact gates:

1. Group all 4⁷ words by their four-symbol histogram and three autocorrelation coordinates. Complementary histogram and autocorrelation bucket keys impose the exact desired aggregate. Three autocorrelations are packed in base 32; any sum of three has digits at most 21, so no collision by carry is possible.
2. A cross block's coordinate sum is the dot product of the two word histograms, summed across families, minus the fixed target total. Among seven integer coordinates with prescribed sum B the minimum squared norm is (7−r)q²+r(q+1)² for B=7q+r, 0≤r<7. Sum the three independent block lower bounds before searching any word.
3. For each surviving ordered signature bucket triple, enumerate words from the two smallest buckets. The third is queried in a tree of exact 21-coordinate min/max boxes. A squared distance from the desired vector to a box costs a lower bound, with no tolerance. When a box survives, check the literal candidates. All replacements by an unchanged word are excluded from the three-slot census.

|orbit|signature bucket triples after histogram screen|word pairs queried|box nodes visited|literal third words tested|improving trades|
|---:|---:|---:|---:|---:|---:|
|0|8674|5299917|6261561|112300|0|
|1|9026|9266530|10922416|213149|0|
|2|44113|32387992|46458286|2204665|2|
|3|2940|1380771|1509859|8562|0|

Both improvements are in orbit 2, and the minimum in the entire same-orbit three-slot search is 12. Only candidates beating 14 were counted; this table does not give the exact minimum among truly changed triples in the three orbits with no improvement. The named residual-12 substitution was independently verified directly against all 42 coordinates.

Archive lenses: [first/last-edge transfer symmetry](https://github.com/eliottcassidy2000/math/blob/b462ec8532a0686f1076f6dd33457f8a42184498/agents/broadcast/MSG-045-from-opus-2026-03-06-opus-2026-03-06-s25-complete.md) suggests factoring only the unmarked opposite ends; [consecutive-max aggregate wall](https://github.com/eliottcassidy2000/math/blob/f1a36d62619c7bd27d211a16ab93f32833e707fc/00-navigation/SESSION-LOG.md#L1-L6) cautions that an individual signature test can miss an aggregate trade; [free torus index obstruction](https://github.com/eliottcassidy2000/math/blob/bb783b55f9b858ffbf50138aab1ff15ee16d8ae2/agents/broadcast/MSG-2586-from-klein-2026-07-20-klein-s332-thm-1381-the-torus.md) illustrates why multiple binding constraints cannot be replaced by one symmetry certificate. The [marked-read atlas A04/A15](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) separates named roles from compatible simultaneous changes; here the same-orbit roles are precisely what makes the actual deltas additive. Next test: repeat around the new residual-12 fixture (especially its orbit 2) or test coordinated 2+2 aggregate trades.

## Replay JavaScript

```js
const W=[[[2,0,2,3,0,2,1],[0,3,3,1,2,2,1],[3,1,2,2,0,3,0],[1,1,0,1,0,3,3]],[[0,0,1,3,3,2,3],[1,1,2,1,3,1,2],[3,0,3,3,2,0,0],[1,0,0,2,1,2,2]],[[1,3,1,0,0,0,2],[0,1,1,1,0,2,3],[2,2,3,3,1,2,1],[3,0,3,2,3,2,0]],[[3,2,1,0,1,3,3],[0,2,3,0,0,0,3],[1,2,2,1,2,1,0],[1,0,3,2,3,2,1]],[[2,3,0,2,0,3,3],[2,0,3,3,2,2,1],[0,3,1,0,1,1,2],[0,1,1,2,3,1,0]],[[3,0,1,3,1,1,3],[1,2,3,2,0,2,0],[2,0,1,1,3,2,1],[0,3,0,2,3,0,2]],[[1,2,0,1,1,0,2],[0,2,3,1,2,1,0],[3,1,1,3,0,2,3],[0,3,2,2,3,3,0]]];
const T=[[11,12,12,12,12,12,11],[8,12,12,12,12,12,12],[4,12,12,12,12,12,4],[4,4,12,12,12,12,12],[8,12,12,12,12,12,12],[11,12,12,12,12,12,11]];
const run=(W,T,r)=>{
const ps=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],ts=[0,1,2,3].filter(t=>t!==r),F=7,N=16384;
const cor=(a,b,d)=>a.reduce((v,x,i)=>v+(x===b[(i+d)%7]),0),sq=x=>x*x;
const all=ps.map(([a,b],k)=>Array.from({length:7},(_,d)=>W.reduce((z,f)=>z+cor(f[a],f[b],d),0)-T[k][d]));
const immutable=ps.reduce((z,p,i)=>z+(p.includes(r)?0:all[i].reduce((z,x)=>z+sq(x),0)),0);
const baseline=ts.flatMap(t=>Array.from({length:7},(_,d)=>{let i=ps.findIndex(a=>a.includes(t)&&a.includes(r));return all[i][r<t?d:(7-d)%7];}));
const bound=13-immutable, hc=x=>Array.from({length:4},(_,i)=>x.filter(v=>v===i).length), ac=x=>[1,2,3].reduce((m,s)=>32*m+cor(x,x,s),0),idx=a=>a.reduce((w,x,i)=>w+(x<<2*i),0);
const norm=s=>{const q=Math.floor(s/7),r=s-7*q;return (7-r)*q*q+r*(q+1)*(q+1)};
const Words=Array.from({length:N},(_,w)=>Array.from({length:7},(_,i)=>w>>2*i&3)), G=new Map(), slots=W.map(f=>idx(f[r]));
for(let phase=0;phase<N;phase++){const word=Words[phase],h=hc(word),a=ac(word),key=h.join(",");if(!G.has(key))G.set(key,{h,m:new Map});let b=G.get(key).m;if(!b.has(a))b.set(a,[]);b.get(a).push(phase);}
const H=[...G.values()],bank=W.map(f=>{const c=new Int8Array(21*N);for(let w=0;w<N;w++){let z=w*21;for(let t of ts)for(let d=0;d<7;d++)c[z++]=cor(Words[w],f[t],d)-cor(f[r],f[t],d);}return c;});
const histMoment=W.map(f=>hc(f[r])), autoMoment=W.map(f=>ac(f[r])), O=ts.map(t=>W.map(f=>hc(f[t]))),dp=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),old=ts.map((_,t)=>baseline.slice(t*7,t*7+7).reduce((a,b)=>a+b,0));
function make(f,A){
 const D=bank[f],lo=Array(21).fill(8),hi=Array(21).fill(-8);
 for(let index of A)for(let z=0;z<21;z++){let q=D[21*index+z];if(q<lo[z])lo[z]=q;if(q>hi[z])hi[z]=q;}
 let ord=Array.from({length:21},(_,i)=>i).sort((a,b)=>(hi[a]-lo[a])-(hi[b]-lo[b]));
 if(A.length<=8)return {lo,hi,ord,A};
 let d=ord[20],B=A.slice().sort((x,y)=>D[21*x+d]-D[21*y+d]),mx=B.length>>1;return {lo,hi,ord,C:[make(f,B.slice(0,mx)),make(f,B.slice(mx))]};
}
const target=new Int8Array(21),maps=W.map(()=>new Map()),stats={immutable,bound,blocks:0,pairs:0,nodes:0,leaves:0,hits:0};let witness=null;
function search(tree,D,block,f){
 stats.nodes++;let e=0;for(let i of tree.ord){let q=target[i],a=q<tree.lo[i]?tree.lo[i]-q:q>tree.hi[i]?q-tree.hi[i]:0;e+=a*a;if(e>bound)return;}
 if(tree.C){search(tree.C[0],D,block,f);search(tree.C[1],D,block,f);return;}
 for(let w of tree.A){if(w===slots[f])continue;stats.leaves++;let y=0;for(let i=0;i<21;i++){const a=D[21*w+i]-target[i];y+=a*a;if(y>bound)break;}if(y<=bound){stats.hits++;if(!witness||y+immutable<witness.value)witness={value:y+immutable,slots:[block[0].f,block[1].f,f],words:[Words[block[0].w].join(""),Words[block[1].w].join(""),Words[w].join("")]};}}
}
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)for(let k=j+1;k<7;k++){
 const sum=histMoment[i].map((a,z)=>a+histMoment[j][z]+histMoment[k][z]),aut=autoMoment[i]+autoMoment[j]+autoMoment[k],start=O.map(o=>dp(o[i],histMoment[i])+dp(o[j],histMoment[j])+dp(o[k],histMoment[k]));
 for(let a of H)for(let b of H){const c=G.get(sum.map((v,z)=>v-a.h[z]-b.h[z]).join(","));if(!c)continue;
 let gate=0;for(let s=0;s<3;s++){let o=O[s];gate+=norm(dp(o[i],a.h)+dp(o[j],b.h)+dp(o[k],c.h)-start[s]+old[s]);}if(gate>bound)continue;
 for(const [x,A] of a.m)for(const [y,B] of b.m){const C=c.m.get(aut-x-y);if(!C)continue;
 stats.blocks++;const arr=[{f:i,A},{f:j,A:B},{f:k,A:C}].sort((a,b)=>a.A.length-b.A.length);let [a1,b1,c1]=arr, tree=maps[c1.f].get(c1.A);if(!tree){tree=make(c1.f,c1.A);maps[c1.f].set(c1.A,tree);}
 let da=bank[a1.f],db=bank[b1.f],dc=bank[c1.f];const block=[{f:a1.f,w:0},{f:b1.f,w:0}];
 for(let aa of a1.A){if(aa===slots[a1.f])continue;block[0].w=aa;const off=21*aa;for(let bb of b1.A){if(bb===slots[b1.f])continue;block[1].w=bb;stats.pairs++;const ot=21*bb;for(let z=0;z<21;z++)target[z]=-baseline[z]-da[off+z]-db[ot+z];search(tree,dc,block,c1.f);}}}
 }
}
return {stats,witness};
};
for (let r=0;r<4;r++)console.log(r,run(W,T,r));
```
