# Independent skip-middle corridor audit and exact all-breaker ceiling

[Cauchy's source proof](https://github.com/eliottcassidy2000/each-problem/commit/ebb584750b0c411bd247bc468566c7809592a0f8) passes. Let k≥2, p=2k+1, h=1/p, Q=[1,2k] without k. If ||ky||≥h, full AP forces the p orbit points equally spaced: exactly unit ticks modulo p. Except at those isolated or endpoint ticks, h/2≤||ky||<h since speed 2k remains. Thus each positive corridor length ≤1/(2kp), attained by the source interval [2/p,(2p−1)/(2kp)] and its reflection.

Ramanujan's subsequent classification also passes independent replay. Write y=m/k+ε with ε∈[1/(2kp),1/(kp)]; if gcd(m,k)>1 then k/gcd(m,k) violates h; hence m unit. For all v other than k,2k the residue mv mod k is between 1,k−1, no wrap since vε≤2/p<1/k. Only residue k−1 can bind the upper contact; its largest speed is k+t, mt≡−1 mod k, 1≤t<k. Therefore each positive right corridor is [m/k+1/(2kp),m/k+(k+1)/(kp(k+t))]; left corridors reflect. Width histogram contains (k+2−t)/(2kp(k+t)) twice for each unit t mod k. Exactly 2φ(k) positive components; the only full-AP unit ticks lying in their endpoints are the two for which ||ky||=h, i.e. y=±2/p. Thus φ(p)−2 isolated ticks. Independently checked 37,117 rational wall cells for k=2…30.

## New result: precise loss of the global longest width after a breaker

Dilate Q by p and add integer r≥1 coprime to p. The old maximum interval width W=1/[p²(p−1)] survives iff at least one of the p translates of its right corridor survives in full. The only other equal-width corridors are their reflections, which survive in pairs. Their left endpoints are 2/p²+j/p, so scale the breaker phase by p: values in [0,p) are exactly integers plus f={2r/p}∈(0,1). The full interval satisfies the breaker iff its left scaled phase lies in [1,p−1−r/(p(p−1))]. Thus the number of right corridors surviving exactly whole is
    C=max(0, floor(p−1−r/(p(p−1))−{2r/p})).
There are 2C total maximal-width intervals. This formula includes equality at both walls. Writing s=r mod p, u=2s mod p (1≤u<p), the exact existence condition is
    r+(p−1)u ≤ R=p(p−1)(p−2).
Consequently for each unit s the largest admitted r is the largest integer congruent to s modulo p at most R−(p−1)(2s mod p). The first failing coprime breaker across ALL residues is
    p(p−1)(p−3)+(3p−1)/2,
attained by s=(p−1)/2 (u=p−1). Indeed this residue has last success old bound+(p−1)/2, and all others have last success ≥old bound+p−1. The largest admitted breaker over all residues is R−(3p−1)/2, attained by s=(p+1)/2 (u=1); every other cap is strictly smaller. At p=17 the old uniform cutoff3808 extends to first failure3833, and exceptional successes persist to 4055. Exact greatest surviving width equals W precisely on these admitted r; beyond them every surviving component is strictly shorter (or absence). This is stronger than the uniform slope-only bound.

Exact checks: p=5,7,…,101, every unit residue, six heights around each last success. Direct physical p-grid comparisons agree 12,624 times. No sampling of times.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}let checks=0;
for(let p=5;p<=101;p+=2){const R=p*(p-1)*(p-2);
 for(let s=1;s<p;s++)if(gcd(s,p)==1){
  let u=2*s%p,cap=R-(p-1)*u,last=cap-((cap-s)%p+p)%p;
  for(let r of [s,last-2*p,last-p,last,last+p,last+2*p]){
   if(r<=0)continue;let den=p*p*(p-1),n=0;
   for(let j=0;j<p;j++){let x=(2*r*(p-1)+r*j*p*(p-1))%den;
    if(x>=p*(p-1)&&x+r<=den-p*(p-1))n++}
   let formula=Math.max(0,Math.floor((p*(p-1)**2-(p-1)*u-r)/(p*(p-1))));
   if(n!==formula)throw Error("count");checks++;
  }
 }
}
if(checks!==12624)throw Error("replay");
```

The same argument gives the complete intact-lift count for ANY named smaller undilated corridor [a,b]: after dilation by p,
    #full lifts = max(0, floor(p−1−r(b−a)−{ra})−ceil(1−{ra})+1),
with the integer k also restricted to 0≤k<p. This follows directly from the equally spaced phases, and keeps the exact residue offset. For these h bounds ceil(1−{ra})=1, upper≤p−1 so restriction already holds. It complements rather than replaces clipping if no intact interval survives.

Three archive lenses: [pair-grid discrepancy](https://github.com/eliottcassidy2000/math/commit/bfaf57b9bd26b9246a50471e585e68fd28a6dee4), [exact mid-band snap count](https://github.com/eliottcassidy2000/math/commit/313bd7691f3a764c1f3f6a19277391c9ff392b00), [named residue endpoint visibility](https://github.com/eliottcassidy2000/math/commit/ecdd62099fc73c63f0deb757d3d81fcdc37a585e). The exact phase offset explains the difference between conservative uniform clearance and literal surviving corridors. Structured-family result only; no general LRC theorem.
