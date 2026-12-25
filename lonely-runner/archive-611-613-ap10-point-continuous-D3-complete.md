# Transfer 611–613 — complete continuous D3 bound for primitive AP₁₀ plus one point

For the continuous length-1/7 arc observer of the [propagation note](https://github.com/eliottcassidy2000/each-problem/commit/9c7271ed2da8695bbb250e1a7f7858577cbedea1), the entire family
`{0,d,...,9d} ∪ {p}, d≥1, gcd(d,p)=1, p∉d{0,...,9}`
satisfies D₃≥83549/252252. This does not verify another shape, the discrete sector observable, the S40 consumption step, or unrestricted Lonely Runner.

Use uncovered length W, normalized by M=6/7; D₃ is at least the mean of F(z)=1−(1−z)(1−3z)² at z=W/M. The [exact independent-chart cell integral](https://app.slack.com/archives/C0CR5PHT4LR/p1798191509537089) was independently reproduced: I=686978030869021/1482038570880000, with I−bar=0.1323234266128…. To reproduce: cut x at all multiples of 1/(7v), 1≤v≤9 (196 intervals; an overpartition of the required crossings). At fixed x, cut the other phase at all gap endpoints and those endpoints minus 1/7. Simpson integrates F exactly on each interval, since W is affine there. On each x interval the result is degree ≤4, and five-point Boole weights (7,32,12,32,7)/90 integrate it exactly. The outer x grid before creating the intermediate quadrature points has denominator 17640, so all sampled x's have denominator 70560 and inner midpoints denominator 141120. Wrapping arcs are handled on the circle, not clamped.

## A quadratic grid error instead of the Lipschitz error

For a periodic continuous f with f′ of bounded variation, a uniform shifted q-grid differs from its circle integral by at most TV(f′)/(16q²). Indeed a twice-integrated grid-minus-Lebesgue measure is a scaled periodic second Bernoulli polynomial divided by 2q² (up to sign). Its oscillation is 1/(8q²); choose the middle constant and integrate against the derivative measure. This works for arbitrary grid origin.

For fixed slow arcs, let J(x) count the holes. As a function of the extra phase u, W′(u) is a difference of two translates of the hole indicator. Thus TV(W′)≤4J, and ∫|W′|² is at most 2J/7 by symmetric difference of intervals shifted by 1/7. Since max|F′|=7 and max|F″|=30, the variation bound for the composed derivative, divided by 16, is at most (133/48)J. Exact midpoint histogram on the same x partition gives ∫J dx=3989/2205; J is piecewise constant there. Under y={dx}, the conditional fast grid has d evenly spaced points because gcd(d,p)=1. Therefore
`D₃≥I−(133/48)(3989/2205)/d²`.
This clears all d≥7.

For the other direction, condition on u={px}; the x-grid now has p equally spaced points. For any circle union of arcs whose endpoints have integer speeds e_i (two endpoints per arc), TV(W′)≤4Σ_(i<j)(e_i−e_j)². At a simple adjacent crossing of endpoints on different arcs, the derivative of the union length changes by at most their relative speed. For identical endpoint types one visible endpoint replaces another; for opposite types a pair of relevant endpoints enters or leaves together. Each of the four endpoint pairs for two arcs has exactly |e_i−e_j| crossings per period. The same bound at simultaneous or identically tied crossings follows by small generic translations of the starts and lower semicontinuity of total variation of the distributional derivative; the uncovered-length functions converge uniformly. Also |W′|≤Σ|e_i| because one arc's shift changes union length by no more than the shift. Applying the same composition bound yields a grid-error coefficient
`B(e)=[196Σ_(i<j)(e_i−e_j)²+245(Σ|e_i|)²]/96`.
Here e_i are 0,d,...,9d and the fixed extra phase has speed 0. The coefficient is (237895/32)d² =7434.21875d²; p≥238d is enough.

## Exhaustive certified remainder

An exterior negative p reflects to 9d−p, with all moments unchanged, so only positive p remains. The finite remainder is d=1,...,6 and 1≤p<238d, omitting repeats and nonprimitive cases. There are 2846 such pairs (228,238,476,476,952,476). For each use the grid at j/q with the same quadratic variation bound for e=(0,d,...,9d,p), whose squared-difference sum is 1110d²+10p²−90dp. Choose the least power of two q making B(e)/q²≤3/40. Compute the grid polynomial in exact integer units 7q, with z=W_integer/(6q), and subtract the certified error. All 2846 initial grids pass; none required refinement. Smallest observed certified lower bound was at (d,p,q)=(1,10,512), approximately 0.35884634, still above bar. The comparisons use integers, not that printed decimal.

```js
const run=(Dmax=6)=>{
 const cache=new Map(),barN=83549n,barD=252252n,base=2**32;
 const gcd=(a,b)=>b?gcd(b,a%b):a; 
 function prep(d,q){
 const key=d+":"+q;if(cache.has(key))return cache.get(key);const off=new Int32Array(q+1),total=new Int32Array(q),L=[],R=[];
 for(let t=0;t<q;t++){const x=(d*t)%q,starts=Array.from({length:10},(_,i)=>7*(i*x%q)).sort((a,b)=>a-b);off[t]=L.length;for(let j=0;j<10;j++){const l=starts[j]+q,r=j===9?7*q:starts[j+1];if(l<r){L.push(l);R.push(r);total[t]+=r-l;}}}off[q]=L.length;const pp=[off,total,Int32Array.from(L),Int32Array.from(R)];cache.set(key,pp);return pp;
 }
 function test(d,p,q,C){
 const [off,total,L,R]=prep(d,q);let lo=0,hi=0,B=6*q,bc=B**3, u0=0,U=7*q,dp=7*(p%q);
 if(!Number.isSafeInteger(bc))throw Error('resolution');
 for(let t=0;t<q;t++){let W=total[t],end=u0+q;
 if(W)for(let j=off[t];j<off[t+1];j++){W-=Math.max(0,Math.min(R[j],end)-Math.max(L[j],u0));if(end>U)W-=Math.max(0,Math.min(R[j],end-U)-L[j]);}
 const x=bc-(B-W)*(B-3*W)**2, h=Math.floor(x/base);hi+=h;lo+=x-h*base;
 u0+=dp;if(u0>=U)u0-=U;
 }
 const tot=BigInt(lo)+BigInt(hi)*BigInt(base), den=BigInt(q)*BigInt(bc), es=96n*BigInt(q)**2n, gtn=tot*barD*es-den*(barN*es+BigInt(C)*barD);
 return {good:gtn>=0n,nom:Number(tot)/Number(den),err:C/Number(es),lb:Number(tot)/Number(den)-C/Number(es)};
 }
 let checks=0,bad=[],weak={lb:Infinity},trials=0;
 for(let d=1;d<=Dmax;d++){let dd=0,ff=0;for(let p=1;p<238*d;p++){if(gcd(d,p)!==1||p%d===0&&p/d<=9)continue;checks++;dd++;const C=196*(1110*d*d+10*p*p-90*d*p)+245*(45*d+p)**2;
 let q=1;while(C*40>3*96*q*q)q*=2;let a;
 for(;q<=32768;q*=2){trials++;a=test(d,p,q,C);if(a.good)break;}
 if(!a.good){bad.push({d,p,q,...a});ff++;}if(a.lb<weak.lb)weak={d,p,q,...a};
 }text({d,cases:dd,fail:ff});}
 return {checks,trials,bad,weak};
};
console.log(JSON.stringify(run(6)));
```

Archive receipt: 611 [S90x root-of-unity coordinates](https://github.com/eliottcassidy2000/math/commit/0283b396f19398a22523ce9a042749d2840a74ba) motivates keeping the literal periodic grid; 612 [S90y Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) distinguishes a coordinate change from a transport theorem; 613 [S90z parameter relabeling](https://github.com/eliottcassidy2000/math/commit/a7d8f2927f551699a9080de4da8c056302a73529) is a reminder that a shared scalar chart does not equate observables. These are archive analogies; no knot, relativity or chemical implication is asserted. The explicit analytic handoff is the earlier continuous cubic, not the discrete bound. Atlas A02/A20: exact integration and certified transport on separate variables. Next 614.
