# Transfer 791: exact shifted-comb overlap and a seven-lift coupled-torus exclusion

Named source logical index 3073 kind-pasteur:2026-07-06:S20 (checkpoint [f1b0319a96e34ab6fb8f9be1391405b47eace8ab](https://github.com/eliottcassidy2000/math/commit/f1b0319a96e34ab6fb8f9be1391405b47eace8ab)). Read the completed [LRCTorusSplit.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCTorusSplit.lean) at the frozen archive: actual rho-parametric visit estimate, split rung, forced rectangle and product-torus exclusion. Its union bound handles at most six lifted runners at rho=2/25. The following pair overlap estimate excludes a further arithmetic subclass of seven-lift fibers.

Let alpha=2rho in (0,1), I be the centered open arc of length alpha. Consider two lifted forms r theta+A and s theta+B, with positive integer slopes. Write g=gcd(r,s), p=r/g, q=s/g. Their simultaneous bad mass in theta is
```
M = alpha² + [|I_q ∩ (I_p-delta)| - f_p f_q]/(pq),
f_i={i alpha}, delta=pB-qA mod 1,
```
where I_i is the actual remainder arc obtained by multiplying I by i, with length f_i. In particular the sharp lower and upper bounds over offsets are
```
alpha²-min(f_p f_q,(1-f_p)(1-f_q))/(pq)
alpha²+[min(f_p,f_q)-f_p f_q]/(pq).
```
Proof: replace theta by g theta modulo 1. Conditional on x=p theta+A, q theta+B takes p equally spaced values. Let n_p(t) count preimages of t in I under multiplication by p. Then n_p(t)=floor(p alpha)+1_{I_p}(t) almost everywhere, by unwrapping the centered arc as an interval of length p alpha. The conditional mass of the second event is n_p(qx+delta)/p. Integrate on x∈I, then push x through multiplication by q, giving M=(pq)^-1 ∫ n_q(t)n_p(t+delta)dt. Expansion gives the formula. The two bounds are sharp because two circular arcs of fixed lengths can be nested or placed with maximal separation. The possible loss from alpha² is at most 1/(4pq) since min(f_p f_q,(1-f_p)(1-f_q))<=1/4.

## Seven-lift cap

At a fixed base-clear t, let N(theta) count the l lifted bad teeth. If they cover the entire circle, then N>=1 and binom(N,2)<=l(N-1)/2; integrating yields
```
sum_{i<j} M_ij <= l(l alpha-1)/2.
```
For l=7 and alpha=4/25 the right side is 21/50=0.42. Since 21 alpha²=336/625=0.5376, coverage therefore requires
```
sum_{i<j} min(f_p f_q,(1-f_p)(1-f_q))/(pq) >=147/1250.
```
Every p,q is the reduced slope pair of those indices. If every reduced product pq>=47 the sum is at most 21/(4*47)<147/1250, contradiction. So under the same cited base witness as S20, seven lifted runners with every reduced pair product >=47 necessarily have a 2/25-clear point, uniformly in all couplings. The exact fractional-part sum is sharper still; if a slope is divisible by 25 after pair reduction its covariance loss vanishes completely. This is a necessary arithmetic resonance of any covered seven-lift system, not a sufficient condition for cover.

## Optional moving-phase refinement

Suppose the base remains clear on an interval of length L. With A=a_i t, B=a_j t, the pair arc intersection varies with period P=g/|r_i a_j-r_j a_i| if the determinant is nonzero. This follows from delta=(p a_j-q a_i)t. Its average over each P period is alpha² by integrating the shifted arc overlap. On the base-clear interval it contributes at least alpha² max(0,1-P/L) on average, since the integral on the remainder is nonnegative. Take the maximum of this lower estimate and the phase-free sharp pair lower bound above, then sum; if greater than l(l alpha-1)/2, coverage is impossible. For seven lifts and all nonparallel pairs with P<=L/5, the lower sum is at least 21(4/25)²(4/5)=0.43008>0.42. The source forced rectangle applies, and using its actual base count b<=5 provides length 2(1/(b+1)-rho)/max|w_i| around a cited witness (or any subinterval of length <=1).

## Exact replay

At alpha=4/25, the two remainder arcs have endpoints rational with denominator dividing 50. A shift grid delta=d/50 therefore contains every pair overlap extremum. The following literal theta-circle interval intersection check compares both extrema for every coprime p<=q<=40: 490 pairs, 24,500 exact phases, zero failures.
```js
let cases=0,pairs=0,fail=[];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function intervals(r,step,offset,rad,mod){let arr=[];for(let k=0;k<r;k++){let l=(step*k+offset-rad)%mod;if(l<0)l+=mod;let h=l+2*rad;if(h<=mod)arr.push([l,h]);else arr.push([l,mod],[0,h-mod])}return arr.sort((a,b)=>a[0]-b[0])}
function overlap(a,b){let s=0,i=0,j=0;while(i<a.length&&j<b.length){let [l,h]=a[i],[u,v]=b[j];s+=Math.max(0,Math.min(h,v)-Math.max(l,u));if(h<v)i++;else j++}return s}
for(let p=1;p<=40;p++)for(let q=p;q<=40;q++){if(gcd(p,q)!==1)continue;pairs++;let mod=50*p*q,A=intervals(p,50*q,0,4*q,mod),min=mod,max=0;for(let d=0;d<50;d++){let B=intervals(q,50*p,-d,4*p,mod),x=overlap(A,B);min=Math.min(min,x);max=Math.max(max,x);cases++}let a=4*p%25,b=4*q%25,lo=16*p*q-Math.min(a*b,(25-a)*(25-b)),hi=16*p*q+25*Math.min(a,b)-a*b;if(min*25!==2*lo||max*25!==2*hi)fail.push([p,q,min,max,lo,hi])}
console.log({cases,pairs,fail});
```
The proof does not rely on the finite replay, nor does it rebuild the source Lean module. The small reduced slope ratios and their simultaneous marked phase constraints remain a genuine residual, rather than a general gap closure.
