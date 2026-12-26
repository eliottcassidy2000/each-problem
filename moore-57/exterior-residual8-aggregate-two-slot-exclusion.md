# Residual-8 exterior: aggregate two-slot exclusion

Independent companion to [Lagrange's balanced residual-8 witness](https://github.com/eliottcassidy2000/each-problem/blob/013626795fbff7ef7366d9d1c9367b6b602e1527/moore-57/exterior-residual8-balanced-four-word-trade.md). I rebuilt all unordered cross-correlation blocks, obtaining the four indicated signed dipoles and norm squared 8. The complete aggregate two-slot neighborhood of this NEW fixture has no smaller energy, even when individual family margins are relaxed.

Each word has signature of four counts and three symmetric nonzero autocorrelations. If both changed words occupy the same orbit, their signatures must sum to the original two signatures; fixed complementary buckets enumerate every possibility. If they occupy different orbits, each signature must individually match the old word. These are necessary and sufficient for preserving aggregate orbit histograms and autocorrelations. For a same-family different-orbit pair, the only nonlinear term is their common block; recompute it using both new words. All other cross differences add. No family margin constraint is imposed, so this also excludes all balanced two-slot moves. The old words are allowed, covering single-slot moves. Exact counts: 3126788 same-orbit and 499016 different-orbit ordered pairs, minimum 8 and 8 respectively. No improvement. This is local conditional exterior arithmetic, not complete exterior gluing or Moore nonexistence.

Archive crosswalk: [Kummer cross-order separation](https://github.com/eliottcassidy2000/math/commit/8b4a342db5b4ec5cde403b62614ad08a62505e47) uses a named order to isolate independent contributions; [higher-excess atom signature recovery](https://github.com/eliottcassidy2000/math/commit/35818da3eede0d76e57b9dca09144cc9be4a7069) uses multiplicity thresholds rather than only ranks; [three-prime named-factor budget](https://github.com/eliottcassidy2000/math/commit/4b3af1733c2fdc7531bc15d21c1f48807f411988) separates necessary local constraints from joint gluing. Here the aggregate signature is an exact *filter*, but the common block still needs literal paired evaluation.

## Runnable JS replay

```js
const W={"w":[[[2,0,2,3,0,2,1],[0,3,3,1,2,2,1],[0,0,2,2,3,1,3],[1,1,0,1,0,3,3]],[[0,0,1,3,3,2,3],[1,1,2,1,3,1,2],[3,3,0,3,0,2,0],[1,0,0,2,1,2,2]],[[1,3,1,0,0,0,2],[0,1,1,1,0,2,3],[2,2,3,2,1,1,3],[3,0,3,2,3,2,0]],[[3,2,1,0,1,3,3],[0,2,3,0,0,0,3],[2,0,1,1,2,1,2],[1,0,3,2,3,2,1]],[[2,3,0,2,0,3,3],[2,0,3,3,2,2,1],[0,3,2,1,1,0,1],[0,1,1,2,3,1,0]],[[3,0,1,3,1,1,3],[1,2,3,2,0,2,0],[2,0,1,1,3,2,1],[0,3,0,2,3,0,2]],[[1,2,0,1,1,0,2],[0,2,3,1,2,1,0],[3,3,1,2,0,3,1],[0,3,2,2,3,3,0]]],"tar":[[49,10,11,11,11,11,10],[11,12,12,12,12,12,11],[8,12,12,12,12,12,12],[4,12,12,12,12,12,4],[11,11,12,12,12,12,12],[49,10,11,11,11,11,10],[4,4,12,12,12,12,12],[8,12,12,12,12,12,12],[8,12,12,12,12,12,12],[4,12,12,12,12,12,4],[49,10,11,11,11,11,10],[11,12,12,12,12,12,11],[4,4,12,12,12,12,12],[8,12,12,12,12,12,12],[11,11,12,12,12,12,12],[49,10,11,11,11,11,10]],"residual":[0,0,0,0,0,0,0,0,0,0,0,0,1,-1,0,0,0,-1,0,0,1,0,0,0,0,1,-1,0,0,0,0,0,0,0,0,0,0,0,1,-1,0,0]};
const out=(function(W){
const P=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],R=W.residual;
const corr=(a,b,k)=>{let c=0;for(let i=0;i<7;i++)c+=a[i]===b[(i+k)%7];return c};
const sig=w=>[0,1,2,3].map(c=>w.filter(x=>x===c).length).concat([1,2,3].map(k=>corr(w,w,k)));
const bins=new Map(), all=[]; for(let n=0;n<16384;n++){let w=Array.from({length:7},(_,i)=>(n>>(2*i))&3),s=sig(w), key=s.join(',');const id=all.length;all.push({w,s});if(!bins.has(key))bins.set(key,[]);bins.get(key).push(id);}
const ds=Array.from({length:7},()=>Array.from({length:4},()=>new Map()));
function delta(f,a,i){let cache=ds[f][a];if(cache.has(i))return cache.get(i);let v=new Int8Array(42),w=all[i].w;P.forEach(([b,c],j)=>{if(a!==b&&a!==c)return;for(let k=0;k<7;k++)v[7*j+k]=corr(a===b?w:W.w[f][b],a===c?w:W.w[f][c],k)-corr(W.w[f][b],W.w[f][c],k)});cache.set(i,v);return v;}
let same=0,cross=0,minS=Infinity,minC=Infinity,hits=[];
function check(f,a,i,g,b,j){let u=delta(f,a,i),v=delta(g,b,j),fix=-1;if(f===g&&a!==b)fix=P.findIndex(([x,y])=>x===a&&y===b);let E=0;for(let k=0;k<42;k++){let d=R[k]+u[k]+v[k];if(fix===Math.floor(k/7))d+=corr(all[i].w,all[j].w,k%7)-corr(all[i].w,W.w[f][b],k%7)-corr(W.w[f][a],all[j].w,k%7)+corr(W.w[f][a],W.w[f][b],k%7);E+=d*d;}if(a===b)minS=Math.min(minS,E);else minC=Math.min(minC,E);if(E<8)hits.push({f,a,i,g,b,j,E});}
for(let a=0;a<4;a++)for(let f=0;f<7;f++)for(let g=f+1;g<7;g++){let s=sig(W.w[f][a]).map((v,k)=>v+sig(W.w[g][a])[k]);for(const [i,o] of all.entries()){let key=s.map((v,k)=>v-o.s[k]).join(',');for(const j of bins.get(key)||[]){same++;check(f,a,i,g,a,j);}}}
for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let f=0;f<7;f++)for(let g=0;g<7;g++)for(const i of bins.get(sig(W.w[f][a]).join(',')))for(const j of bins.get(sig(W.w[g][b]).join(','))){cross++;check(f,a,i,g,b,j);}
return {same,cross,minS,minC,hits};
})(W);
console.log(out);
```
