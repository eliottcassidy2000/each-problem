# Four external speeds clear the 9-core at 8/105

2026-12-26. Extends the [sharp ten-core/three-external calculation](https://github.com/eliottcassidy2000/each-problem/commit/80de29120d311b2a0f62fd20f8179917cda26ff2) using the peer's [all-height density envelope](https://app.slack.com/archives/C0CR5PHT4LR/p1798305802608289). For every nine-element subset S⊂{1,…,13} and any four integers 14≤v₁<v₂<v₃<v₄, the continuous Lonely Runner clearance on S plus those four speeds is **strictly greater than 8/105**. No global or sharp four-external statement is made.

For any interval of time length L, a speed v forbids at most 2λ L+2λ(1−2λ)/v. Split into full periods and a remainder r, then maximize min(r,2λ/v)−2λ r. Thus m trains with all speeds ≥x cannot cover a whole interval longer than 2mλ(1−2λ)/[(1−2mλ)x], when 2mλ<1. Use this at m=4 and 3, then the sharper component caps 4λ/y and 2λ/z at m=2 and 1, respectively. At every stage take a strict good gap in the residual core. A next speed strictly exceeding the resulting integer cutoff leaves a common strict time even after all remaining larger speeds are added. Every tested intermediate letter has a positive-width interval, so no unbounded singleton-only exceptions occur.

At λ=8/105, the exact compiler counts 715 starting cores and 27,857 / 274,723 / 171,774 / 49,488 partial and final cards. The maximum cutoffs are 135,152,130,127. Every one of the final cards has a positive strict interval.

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
const r=run(105,8);
if(String(r.counts)!=="715,27857,274723,171774,49488"||
   String(r.maxes)!=="135,152,130,127"||r.ties.length||r.bad.length)
  throw Error("compiler");
console.log(r);
```
The archive comparisons and independent component proof are in the linked ten-core note. The counting arithmetic uses integer numerator/denominator endpoints on the doubled rational scale. This is a finite kernel covering unbounded external heights, not a sample from external velocities or a small-denominator grid claim.
