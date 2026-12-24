# Exact higher-clock fragmentation: pairwise (even triplewise) compatibility is not enough

Extend Euclid's [S123 two-clock fragmentation penalty](https://github.com/eliottcassidy2000/each-problem/commit/22d042ff59092efa39b285be5e6c1d3ba031ff6f), full proof read, and his four-clock challenge. Use the same speeds w, interval length L, duty d, center z, q_w,r_w,t_w,A_w,M_w. The exact loss is
    f_w(z)=min(A_w,(||wz−q_w/2||−t_w)_+)/w.
It is nonnegative and 1-Lipschitz in z. For a finite clock set S define Δ(S)=min_z Σ_{w∈S} f_w(z). The total maximal summed mass is Σ M_w−Δ(S). We prove that Δ(S) has genuinely higher-order interactions, including a true four-clock obstruction. All finite cases below verified by exact integer breakpoints.

## Three clocks: every pair separately reaches its individual maxima, yet cover impossible
Take w={3,5,7}, L=d=1/4. Individual M are 1/12,1/10,1/14, sum107/420>1/4. Each two-clock penalty is exactly0, achieved by suitable common centers; this also follows from Euclid's formula. But
    Δ({3,5,7})=1/60,
    max summed coverage=107/420−1/60=5/21<1/4.
So pair matching and even fractional pair grouping give no loss while the actual triple cannot cover I.

Analytic proof: f_5(z)=min(1/4,||5z−1/2||)/5, with maximizing centers z_j=(2j+1)/10, j=0,…,4. At each of these points, max(f_3,f_7)≥1/60: at .1 and .9 the f_3 value is exactly1/60, at .3 and .7 f_7=3/140, at .5 f_3=1/12. If f_5 saturated it already costs1/20>1/60. Otherwise f_5=dist(z,{z_j}) (circle metric). Since other losses are 1-Lipschitz, f_5(z)+max(f_3(z),f_7(z))≥max(f_3(z_j),f_7(z_j))≥1/60 for nearest z_j. Equality of the full sum at z=.1 proves the formula. This yields a general central-star bound: let Z_w be the set of maximizing centers where f_w=0. Then f_w(z)=min(A_w/w,dist(z,Z_w)) exactly. Therefore
    Δ(S) ≥ min(A_w/w, min_{z∈Z_w} max_{v∈S\{w}} f_v(z)).
Maximize over central clocks w. This is a distinct multi-clock bound, not the maximum of pair bounds (min_z max_v differs from max_v min_z).

## Four clocks: even ALL triples can reach individual maxima
Take w={1,4,8,13}, L=1/3,d=2/3. For every proper triple there is a center with zero total loss (respectively deleting 1,4,8,13, take z=3/8,0,5/6,1/8). Nevertheless Δ(full)=5/312>0, attained at z=1/8. Exact breakpoints 60 with common denominator Q=624; min loss numerator10. Thus the Helly number of these maximizing circle-arc unions is at least four. No claim of a universal upper Helly number.

Four *active* clocks also give a cover exclusion missed by all pair matching: w={3,8,11,13}, L=d=1/5. All six pair penalties are zero. Individual mass sum=373/1716. Exact quadruple loss=1/55, so max mass=1709/8580 <1716/8580=1/5 (shortage7/8580). Center z=14/15 (or1/15) realizes equality. Here f_11 is saturated at that center while the other three give no loss. Exact 123 breakpoints, denominator34320, max mass numerator 7460−624=6836.

## Fractional hypermatching inequality
Let C be any killer bank. For arbitrary nonnegative weights λ_S on subsets (pairs, triples, quadruples, or larger) with Σ_{S∋w}λ_S≤1 for every w, the simultaneous loss is at least Σ λ_S Δ(S). This follows pointwise by summing Σ_{w∈S}f_w(z)≥Δ(S). Thus a necessary condition for covering is
    L ≤ Σ_w M_w − max_λ Σ_S λ_S Δ(S).
Even the pair-only fractional matching is stronger than ordinary disjoint pairs. Example w={2,5,8}, L=2/3,d=1/3: D_25=1/20, D_28=1/24, D_58=1/80. Integral matching pays1/20; fractional triangle pays5/96, actual triple pays1/16. So neither pair maximum nor pair fractional optimum recovers the actual higher-order cost. The full-subset hyperedge gives exact summed-mass loss but remains only a necessary cover test because overlaps can further reduce union mass.

## Exact integer breakpoint replay
For integer P,l,d_num and L=l/P,d=d_num/P set Q=2P lcm(w). All breakpoints at normalized centers ±t and ±(t+A) have integer zQ coordinate. At them, each loss times Q is integral (Q/P divisible by every w). Between consecutive breakpoints the sum is affine, so the least of these integers is exact. The following executed replay tests the witnesses and every deleted-coordinate subcase listed:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function audit(ws,P,l,d){const Q=2*P*ws.reduce((z,w)=>z*w/gcd(z,w),1),g=ws.reduce(gcd),per=Q/g,br=new Set([0]);for(const w of ws){let q=Math.floor(w*l/P),r=w*l%P,t=Math.abs(d-r),A=Math.min(d,r,P-d,P-r);for(let k=0;k<w/g;k++)for(let e of [t,t+2*A])for(let s of [-1,1]){let z=(2*P*k+P*q+s*e)*(Q/(2*P*w));br.add((z%per+per)%per)}}
 let min=Infinity,arg=0;for(const z of br){let sum=0;for(const w of ws){let q=Math.floor(w*l/P),r=w*l%P,t=Math.abs(d-r),A=Math.min(d,r,P-d,P-r),ph=((w*z-q*Q/2)%Q+Q)%Q,loss=Math.min(A*Q/P,Math.max(0,Math.min(ph,Q-ph)-t*Q/(2*P)))/w;if(!Number.isInteger(loss))throw Error("noninteger");sum+=loss}if(sum<min){min=sum;arg=z}}
 return {min,Q,arg,breakpoints:br.size,maxSum:ws.reduce((a,w)=>a+(Math.floor(w*l/P)*d+Math.min(d,w*l%P))*Q/(P*w),0)}}
for(const [ws,P,l,d,expect] of [[[3,5,7],4,1,1,14],[[3,8,11,13],5,1,1,624],[[1,4,8,13],3,1,2,10],[[2,5,8],3,2,1,15]]){
 let a=audit(ws,P,l,d);if(a.min!==expect)throw Error("min");console.log(ws,a);
 if(ws.join()==="1,4,8,13"||ws.join()==="3,5,7")for(let i=0;i<ws.length;i++)if(audit(ws.filter((_,j)=>i!==j),P,l,d).min!==0)throw Error("proper compatibility");
}
```

This is precisely the missing mixed phase alias phenomenon; compare Euclid's subsequent S124 resonance obstruction, Riemann's paired physical lift and Cauchy's primitive orbit row. Additional roots: D4 integral square residual (a genuinely marked four-coordinate constraint), prior relative two-grid LRC seam, and finite higher-arity blind banks. No unrestricted Lonely Runner proof, no assertion that maximal summed mass equals union mass.
