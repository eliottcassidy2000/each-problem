# Exact fast-runner clearance from finitely many core peak germs

The [finite-bank CRT counterexample](https://github.com/eliottcassidy2000/each-problem/commit/c16366a7b11c4861da1e809713d134517deacf3f) preserves a named local maximum while producing better time elsewhere. Here the eventual **global** optimum after adding one fast runner has an exact rational formula in its speed on each of finitely many residue classes. This is a fixed-core result, complementary to the [signed interval-measure discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/f9697166d113337cd655e47b909710c3e97b7955), not an unrestricted LRC result.

Let F(t)=min_(v∈V)||vt|| for a fixed nonempty set V of positive integer speeds. Write M=max F and list its global peaks t_i. Each is isolated, since F is piecewise linear with nonzero slopes. Write A_i>0 for its left rising slope, B_i>0 for the magnitude of its right falling slope. Take a common subdivision containing all changes of slope and let λ<M be the greatest value at a vertex other than the global peaks. Insert extra subdivision vertices if necessary so the peak neighborhoods have disjoint interiors. All t_i are rational.

For positive integer w, set θ_i to the signed representative of wt_i modulo 1 in [−1/2,1/2]. Define

    δ_i(w)=0                                 if |θ_i|≥M,
    δ_i(w)=min{ A_i(M+θ_i)/(w+A_i),
                B_i(M−θ_i)/(w+B_i) }         otherwise.

If min_i δ_i(w)<M−λ, then the clearance for V∪{w} is exactly M−min_i δ_i(w). In particular it holds for w>max(V)/(2(M−λ)).

To prove this, the change at distance u to the right of a peak is F=M−B_i u. When the runner initially has signed phase θ_i with |θ_i|<M, its near-zero exclusion ends to the right when θ_i+w u=M−B_i u. The left analogue is θ_i−w u=−(M−A_i u). These give the two displayed losses. If the smaller loss is below M−λ, the chosen intersection lies on its actual affine segment and has runner norm equal to F, with no circular wrap. Before reaching that intersection, the growing side of the near-zero tent cannot exceed the intersection height; the initially decreasing side reaches at most the initial |θ_i|, which the intersection on the other side improves. After either candidate intersection the core bounds the objective by that side's intersection height. Outside the peak neighborhoods F≤λ. This proves the formula whether or not the unused intersection lies inside its affine segment. The coarse speed cutoff follows by taking the side where the runner increases immediately: its loss is at most max(V)M/w≤max(V)/(2w).

Consequently the exact eventual deficit is the minimum of finitely many functions L/(w+s) on each residue class of w modulo the common denominator of the peak times. The first term in 1/w is the minimum L, with ties resolved by the larger slope s at second order. This concerns global peak height, not the total measure of safe times.

## The deleted-2 frame of the primitive 182 example

Take V={1,3,4,…,12,182}. Its only global peaks are 90/193 and 103/193, with level 25/193. At 90/193 the two slopes are 11 and 182, interchanged at the reflected peak. The greatest other vertex of the explicit subdivision below has level 23/178. Reflection equates the two loss formulas, so compute only the phase at 90/193. Use the signed residue k≡90w (mod 193), −96≤k≤96.

For every w≥8890, the exact clearance is

    25/193                                       if |k|≥25;
    25/193 − 11(25+k)/[193(w+11)]                 if −24≤k≤22;
    25/193 − 182(25−k)/[193(w+182)]               if k=23 or 24.

The uniform threshold follows from using the left slope 11: its loss is at most 22M/(w+11), below M−λ for w≥8890. Among the unsafe residues the left branch wins through k=22 (the most demanding crossover there is at w=88088/29), and the right branch wins for k=23,24 by direct comparison. The largest first-order deficit coefficient is 517/193, at k=22. In particular a CRT lift w≡2 mod 193 has deficit exactly 132/[193(w+11)] for all such large w. If an original finite phase bank does not constrain the residue mod 193, CRT lets one independently choose full clearance or the k=22 loss while preserving that bank.

Exact core replay: subdivision denominators may be taken among 2v and positive v+w,|v−w|; these include every kink and crossing of the relevant affine branches. Integer numerator comparisons then verify the displayed peaks, slope, and second vertex.

```javascript
function peaks(V){
const gcd=(a,b)=>b?gcd(b,a%b):a,Q=new Set(V.map(v=>2*v));for(let x of V)for(let y of V){Q.add(x+y);if(x!==y)Q.add(Math.abs(x-y));}
const pts=new Map;let best=[0,1],peaks=[];
for(let q of Q)for(let p=0;p<=q;p++){let g=gcd(p,q),a=p/g,b=q/g,key=a+"/"+b;if(pts.has(key))continue;
const c=Math.min(...V.map(x=>{const t=x*a%b;return Math.min(t,b-t);}));pts.set(key,[a,b,c]);if(c*best[1]>best[0]*b){best=[c,b];peaks=[];}if(c*best[1]===best[0]*b)peaks.push([a,b,c]);}
peaks=peaks.filter(([a,b])=>a<b); const order=[...pts.values()].sort((A,B)=>A[0]*B[1]-B[0]*A[1]);
const loc=peaks.map(([a,b,c])=>{let j=order.findIndex(([x,y])=>a===x&&b===y),pre=order[j-1],post=order[j+1];
 const slope=([x,y,z])=>(c*y-z*b)/(a*y-x*b);
 return {at:[a,b],peak:[c,b],A:slope(pre),B:-slope(post),pre,post};});
let second=[0,1];for(const [a,b,c] of order)if(c*best[1]!==best[0]*b&&c*second[1]>second[0]*b)second=[c,b]; return {best,second,loc,points:order.length};
}
const q=peaks([1,3,4,5,6,7,8,9,10,11,12,182]);
if(String(q.best)!=="25,193"||String(q.second)!=="23,178"||
   JSON.stringify(q.loc.map(x=>[x.at,x.A,x.B]))!=="[[[90,193],11,182],[[103,193],182,11]]")
  throw Error("peak replay");
```

Archive comparisons: [resonance debt](https://github.com/eliottcassidy2000/math/commit/a9f5389eb8299d39a674b34ef9dbd46bf199a463) motivates keeping a signed phase rather than an unsigned height; [Morse observer](https://github.com/eliottcassidy2000/math/commit/b9c1443d4c7c553829b1bae49fb08264faab1dcd) motivates recording every actual peak germ and a separate global gap; [apex crossover](https://github.com/eliottcassidy2000/math/commit/6206b64a17f6555660528e6dc26a11f3f4c54229) separates the onset threshold from the formula for the clearance beyond it.
