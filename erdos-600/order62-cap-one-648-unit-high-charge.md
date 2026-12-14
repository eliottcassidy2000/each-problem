# The 648-edge cap-one case has no degree above 22

The [648 upper bound](https://github.com/eliottcassidy2000/math/blob/4084f79084cbef82b1b98d4a2830c94988861cd5/research/erdos600_order62_strict_comparison_high_pair_gram_exclusion.md) leaves strictness unresolved. In a hypothetical cap-one graph at equality, every degree is at most 22. This helps transfer the existing centered-neighborhood Gram argument to the last edge count without mixing different positive charges.

Use the notation of the [degree-profile reduction](https://github.com/eliottcassidy2000/math/blob/8f03be27050c40855ecb38be5d3d755cdf995c03/research/erdos600_order62_651_single_degree_profile_centered_gram_20261214.md): x_v=d(v)/2−10, T=216, C=26, D=28, total positive charge P, size h of the high set, and L=P−28. The basic degree and missed-page constraints give the same enumeration as there. Add K=432−10h−P≥0 for the one-high triangle budget, plus the pointwise requirements L≥19x−26 and K+L≥20x−16 from the local high-degree inequality. The replay has 207 candidates left: 110 have no charge greater than one; 97 have some charge two; none have a larger charge.

Now keep the set of *all* charge-two vertices at once. Let its size be g. Each such vertex needs k_v+a_v≥24, where k_v counts its pages with no other high vertex and a_v is its neighboring negative charge. Summed over the marked set, the first term is at most K. A vertex of charge −j can supply j to at most min(g,20−2j) marked vertices, not to every high vertex. Hence the exact necessary inequality is

    24g ≤ K + Σ_j j n_{−j} min(g,20−2j).

All 97 profiles with charge two fail it. Their smallest deficit is twelve. The remaining 110 are necessary profiles, not candidate realizations. This pruning result does not exclude 648 or solve #600.

## Replay

```js
function profiles(e){
 const C=e/3-190,D=e-620,T=e/3,Q=(64*T-12400-40*D)/2, n=62;
 const lo=Math.ceil((e-630)/3)-10,hi=Math.floor((C-20*lo)/(19+2*lo));
 let arr=Array(hi-lo+1).fill(0),res=[],seen=0;
 function check(){
  seen++;
  let got=0,h=0,P=0,L=0,negcap=0;
  for(let x=lo;x<=hi;x++){
   const s=arr[x-lo];if(!s)continue;
   if(x>0){h+=s;P+=x*s;}
   if(x<0){L-=s*x;negcap-=x*s*(20+2*x);}
   let d=20+2*x,S=0;
   for(let y=hi;y>=lo;y--){
    let k=Math.min(d,arr[y-lo]-(x===y?1:0));S+=k*y;d-=k;if(!d)break;
   }
   S=Math.min(S,(10+x)*(2-x));
   if(S<-(20+2*x)*(-lo))return;
   got+=s*Math.max(0,C-19*x-S);
  }
  if(19*P-C*h+2*Math.max(0,10*h+P-T)>negcap)return;
  const sq=arr.reduce((s,t,i)=>s+t*(i+lo)**2,0);if(got>T+2*(Q-sq))return;
  res.push({arr:arr.slice(),got,Q:sq});
 }
 function go(x,n,s,q){
  if(x===hi){if(s===n*x&&q>=n*x*x){arr[x-lo]=n;check();}return;}
  for(let k=0;k<=n&&k*x*x<=q;k++){
   if(s-k*x<(n-k)*(x+1)||s-k*x>(n-k)*hi)continue;
   const r=q-k*x*x,b=s-k*x;if(b*b>r*(n-k))continue;
   arr[x-lo]=k;go(x+1,n-k,b,r);
  }
 }
 go(lo,n,D,Q);
 return {e,lo,hi,total:seen,n:res.length,patterns:res};
}


const stages=[0,0,0];let gap=Infinity;
const p=profiles(648);
if(p.lo!==-4||p.hi!==9||p.patterns.length!==1350)throw Error("charge stocks");
for(const {arr:a} of p.patterns){
 const h=a.slice(5).reduce((x,y)=>x+y,0);
 const P=a.slice(5).reduce((x,y,i)=>x+(i+1)*y,0);
 const L=P-28,K=432-10*h-P;
 const negcap=a.slice(0,4).reduce((s,n,i)=>s+n*(4-i)*(12+2*i),0);
 if(K<0||19*P-26*h+2*Math.max(0,10*h+P-216)>negcap)continue;
 if(a.some((v,i)=>i>4&&v&&(L<19*(i-4)-26||K+L<20*(i-4)-16)))continue;
 stages[0]++;
 if(a.slice(7).some(Boolean))throw Error("charge exceeds two");
 if(!a[6]){stages[1]++;continue;}
 stages[2]++;
 const removed=a.slice(0,4).reduce((s,n,i)=>s+n*(4-i)*Math.min(a[6],12+2*i),0);
 gap=Math.min(gap,24*a[6]-K-removed);
}
if(stages.join()!=="207,110,97"||gap!==12)throw Error("marked cutoff");
```
