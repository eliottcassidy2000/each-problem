# Sharp 9-core/4-external clearance is exactly 1/13

2026-12-26. The [four-train compiler](https://github.com/eliottcassidy2000/each-problem/commit/c5d19da35d7cf536ac3b27390b162503d0aac6d4) also closes the **sharp** continuous problem. Any nine distinct speeds in {1,…,13} with four distinct increasing external integer speeds ≥14 have maximum clearance at least 1/13. There are exactly three equality cards:

| Four omitted small speeds | Four external speeds | Witness time |
|---|---|---|
| 2,5,6,8 | 16,17,19,23 | 5/26 |
| 2,6,10,13 | 15,19,20,23 | 1/13 |
| 4,5,6,13 | 17,18,19,21 | 1/13 |

At λ=1/13 the same density-bound and sharp one/two-train recursion has 715 core cards and successive extension counts 29,059 / 300,264 / 202,521 / 64,582. The maximum external cutoffs are 140,157,133,143. Every intermediate card has positive strict width. Exactly the above three final cards have zero strict width; all others possess a strict time by the replay or the unbounded-height pruning lemma. The witnesses below check equality by literal residues, not by a floating-point search.

```js
const run=(D=14,L=1)=>{
function width(V){let ls=[];for(const v of V)for(let k=0;2*k<=v;k++){let l=Math.max(0,2*(D*k-L)),r=Math.min(D*v,2*(D*k+L));ls.push([l,r,v]);}
ls.sort((a,b)=>a[0]*b[2]-b[0]*a[2]);let x=0,y=1,best=[0,1];function check(l,q){let p=l*y-x*q,d=q*y;if(p*best[1]>d*best[0])best=[p,d];}
for(const [l,r,v] of ls){if(l*y>x*v)check(l,v);if(r*y>x*v){x=r;y=v}}check(D,1);return best;}
const N=13,counts=[0,0,0,0,0],maxes=[0,0,0,0],mins=[[D,1],[D,1],[D,1],[D,1]],ties=[],bad=[];
function dfs(V,k,lo,d){
 const w=width(V);counts[4-k]++;if(!k){if(w[0]===0)ties.push([d,V.slice(9)]);return;}
 if(!w[0]){bad.push([d,V.slice(9)]);return;}
 let i=4-k;if(w[0]*mins[i][1]<mins[i][0]*w[1])mins[i]=w;
 let X=k<=2?Math.floor(4*k*L*w[1]/w[0]):Math.floor(4*k*L*(D-2*L)*w[1]/((D-2*k*L)*w[0]));
 maxes[i]=Math.max(maxes[i],X);
 for(let x=lo;x<=X;x++){dfs([...V,x],k-1,x+1,d);if(ties.length+bad.length>100)throw Error("many")}
}
for(let a=1;a<=N;a++)for(let b=a+1;b<=N;b++)for(let c=b+1;c<=N;c++)for(let d=c+1;d<=N;d++){const del=[a,b,c,d];dfs(Array.from({length:N},(_,i)=>1+i).filter(t=>!del.includes(t)),4,14,del)}
return {counts,maxes,mins,ties,bad};
};
const r=run(13,1);
const ties=[[[2,5,6,8],[16,17,19,23]],[[2,6,10,13],[15,19,20,23]],[[4,5,6,13],[17,18,19,21]]];
if(String(r.counts)!=="715,29059,300264,202521,64582"||
   String(r.maxes)!=="140,157,133,143"||
   JSON.stringify(r.ties)!==JSON.stringify(ties)||r.bad.length)throw Error("census");
for(let i=0;i<ties.length;i++){
 const [p,q]=i===0?[5,26]:[1,13];
 const [missing,ext]=ties[i],V=[...Array.from({length:13},(_,j)=>j+1).filter(s=>!missing.includes(s)),...ext];
 if(13*Math.min(...V.map(v=>{const b=v*p%q;return Math.min(b,q-b)}))!==q)throw Error("witness");
}
console.log(r);
```

This does not settle unrestricted LRC14 or a uniform finite-denominator assertion. The mechanism and three archive bridges are in the [component proof for the 10-core problem](https://github.com/eliottcassidy2000/each-problem/commit/80de29120d311b2a0f62fd20f8179917cda26ff2).
