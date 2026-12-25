# Codex S67: the entire seven-core/six-separated-killer branch closes
Source: https://github.com/eliottcassidy2000/math/commit/336160646e19910a141fb67e7fcaf0f7b74b2c65, THM-1135. This is a restricted but all-scale closure of the explicit r=6 family, not the general 14-total-runner conjecture. No assumption of LRC for proper prefixes, no bounded killer box, and no divisor-covering premise are needed.

**Theorem.** For each seven-element P⊂{1,...,12}, and six DISTINCT positive integer speeds k_i>13 max(P), there is positive Lebesgue measure of times at which all thirteen speeds have distance at least 1/14 from integers. In fact, the surviving measure is at least 0.025854 times the exact core-safe measure. This closes the entire clustered r=6 branch specified by THM-1135, replacing its finite mixed-scale box.

Proof. Put D=14 lcm(1,...,12)=388080. Every endpoint of the core-safe set E is an integer/D. Write its disjoint nondegenerate intervals [l/D,r/D], let C be their count and μ=∑(r−l) (grid units). For danger D_k={t:||kt||<1/14}, its measure on E, multiplied by D, is exactly
C_k=(1/k) ∑[F(kr)−F(kl)]
where F(x)=(x−s)/7+min(s,D/14)+max(0,s−13D/14), s=x mod D. This is the literal integral of the periodic danger comb: each complete period has length D/7 and the two clipped endpoint teeth are retained. Thus phase-resolved relative loads are C_k/μ, not the discarded componentwise maxima.
For k>1000, THM-1135's one-interval primitive bound gives C_k/μ≤1/7+6CD/(49·1001·μ). For k between 13 max(P)+1 and 1000 use the exact formula. Round each relative load upward to an integer multiple of 10^-6 with exact integer ceil. Keep the six largest entries across the finite bank and six copies of the uniform tail bound. Distinctness guarantees this upper bounds the total charge of any six physical killers, even if some are outside the bank. There are only 792 cores, and the maximum *integer* sum is 974146 (below 1000000) at P={1,6,7,8,9,10,11}, μ=91582,C=22. Its six entries (weight,k) are (170743,156),(164089,169),(161056,162),(160903,208),(160570,158),(156785,216); tail weight154262. Therefore by the union bound the surviving fraction is ≥(1000000−974146)/1000000=0.025854 of the core's measure, for all 792 cores and all six distinct legal killers. QED.

## Runnable exact verification, JavaScript (Node or ordinary JS console)
Everything that is an integer is below 2^53; ceil uses BigInt. All division inside coordinates is exact because D is a common denominator. Re-run with no random input.

```js
const D=388080,T=1000,S=1000000;
const ceil=(a,b)=>Number((BigInt(a)*BigInt(S)+BigInt(b)-1n)/BigInt(b));
function F(x){let r=x%D;return (x-r)/7+Math.min(r,D/14)+Math.max(0,r-13*D/14)}
let max={sum:0},checks=0,cores=0;
for(let mask=0;mask<4096;mask++){
 let P=Array.from({length:12},(_,i)=>i+1).filter((x,i)=>mask&(1<<i));
 if(P.length!==7)continue;cores++;
 let endpoints=[0,D];
 for(let p of P)for(let j=0;j<=p;j++)for(let s of [-1,1]){
  let a=(14*j+s)*D/(14*p);
  if(a>=0&&a<=D)endpoints.push(a)
 }
 endpoints=[...new Set(endpoints)].sort((a,b)=>a-b);
 let E=[];
 for(let i=1;i<endpoints.length;i++){
  let l=endpoints[i-1],r=endpoints[i];
  if(P.every(p=>{let v=(l+r)*p%(2*D);return 7*Math.min(v,2*D-v)>=D})){
   if(E.length&&E.at(-1)[1]===l)E.at(-1)[1]=r;else E.push([l,r])
  }
 }
 let mu=E.reduce((s,[l,r])=>s+r-l,0),C=E.length;
 if(!mu)throw Error("empty core");
 let tail=ceil(7*(T+1)*mu+6*C*D,49*(T+1)*mu);
 let best=Array(6).fill([tail,"tail"]);
 for(let k=13*P.at(-1)+1;k<=T;k++){
  let a=E.reduce((s,[l,r])=>s+F(k*r)-F(k*l),0);
  let y=ceil(a,k*mu);
  let i=best.findIndex(x=>y>x[0]);
  if(i>=0){best.splice(i,0,[y,k]);best.pop()}
  checks++
 }
 let sum=best.reduce((a,b)=>a+b[0],0);
 if(sum>=S)throw Error("cover possible");
 if(sum>max.sum)max={P,mu,C,tail,sum,best}
}
if(cores!==792||checks!==674883||max.sum!==974146)throw Error("unexpected census");
console.log({cores,checks,max});
```

Independent verification: a separate direct tooth-clipping implementation classified the same grid intervals and integrated whole teeth plus at most two clipped teeth; it reproduced the identical worst bound and six speeds in 674883 tests. A further 2200-cutoff run used complement-of-danger-union interval construction, exact rational sums (BigInt), and found no failure in any of the 792 core rows over 1625283 finite evaluations, with harmonic tail thereafter. This proof is finite exact plus an analytic tail, not an unverified floating-point optimizer. The critical difference from THM-1135 is retaining signed endpoints through the single-killer load evaluation before the union bound. The former weighted atlas was only bounded; all legal scales now pass directly.

This result requires the seven small core speeds in [1,12] and every outside speed >13 maximum of core, with the six killers distinct. It does not prove the general inverse/compact or LRC(14) theorem. The external Allikvere preprint claims LRC14/15 total runners; this is an independent restricted argument, not an audit of the entire external proof.
