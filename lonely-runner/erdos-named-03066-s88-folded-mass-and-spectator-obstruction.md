# Transfer 784: the folded mass identity needs its orbit, and the universal S88 spread tariff fails with a spectator

Archive [opus July 5 S88](https://github.com/eliottcassidy2000/math/commit/f0baee9967a777190fca7e27dafb7666d1006063), logical index 3066. I read its proof outline, actual fold_check script and printed output. The output itself contradicts the headline exact per-period mass: for [400,401,...,406] the first 401-comb mass is 800/5213, not 2/13. Two separate repairs follow.

## Exact folded mass tariff

Let 0<rho<1/2, beta=w/W=a+r, a=floor(beta) and 0<=r<1. Let theta be the phase of the w-comb at the start of a W-period. Its folded x-mass is

  m(theta) = [2 rho a + |[theta,theta+r] mod 1 intersect B_rho|]/beta,

where B_rho={||x||<=rho}. This follows by substituting y=theta+beta*x, x in [0,1]. The intersection has sharp interval bounds max(0,r+2rho-1) <= intersection <= min(r,2rho), attained by translating the two arcs. Hence the two-sided exact uniform discrepancy interval is

  [max(0,r+2rho-1)-2rho r]/beta <= m(theta)-2rho <= [min(r,2rho)-2rho r]/beta.

This is an exact formula for arbitrary starting phase, not an assertion that all phases occur on the clock. On the actual integer clock theta=k w/W mod1, after L=W/gcd(W,w) W-periods the total time is L/W, an integer number of w-periods. Thus the average m is exactly 2rho over all L periods, but not on each period separately. The corresponding full-orbit pairwise overlap with the base comb depends on the two reduced frequencies; it need not be the independent product 4rho². For instance w=W produces overlap 2rho rather than 4rho². At w=2W and rho=1/13, within the base band x∈[-rho,rho] the second ban intersects exactly [-rho/2,rho/2], length rho. Even over a complete orbit their overlap is 1/13, not 4/169. The source's tooth overlapping the base band is not automatically an independent uniform sweep; a separate phase argument is required.

## Universal spread bound counterexample for c>=8

S88 conjectures a universal largest covered component bound ell <= (2c-13)/(13 D)+C/W, where D is the total offset span, and claims an outline for all covered components. This is false for any finite universal C, even for primitive banks and FIXED D.

Take seven core speeds W,W+1,...,W+6. On I=[1/7-1/546,1/7+1/91]=[11/78,2/13], the seven offsets 0,...,6 have circular gaps 1/7+epsilon (six gaps) and 1/7-6epsilon (one), all <=2/13. Therefore for EVERY common phase Wt one of these seven speeds lies within distance 1/13 of an integer. Their bad intervals cover the whole I, of length 1/78. This is independent of W and uses the actual same time, not just an averaged mass.

Append the spectator W+D with D=19. Now c=8, span19, primitive since W,W+1 both present, and the same I is still covered. The proposed limiting bound is 3/(13*19)=3/247 <1/78. For W=10000 already 1/78>3/247+4/W (the finite-check tolerance in S88). For arbitrary fixed C, taking W sufficiently large defeats C/W. For any c>=8 append c-7 extra distinct offsets, including D>6(2c-13), ensuring D>=c-1; then the same strict inequality holds. The correct spread variable must relate to an active subcover, not the farthest named spectator. No conclusion on the special c=7 case or unrestricted LRC follows.

## Exact checks

For rho=1/13, scale the w-phase by 13W. On the kth period its endpoints are 13wk and 13w(k+1); the bad integer intervals have centers at multiples of 13W and radius W. The following integer replay verifies pointwise bounds and full orbit conservation on 6766 periods, 765 frequency pairs. It also checks the exact witness interval inequality.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0,orbits=0;
for(let W=1;W<=30;W++)for(let w=W;w<=40;w++){
 let L=W/gcd(W,w),tot=0,den=13*W,base=Math.floor(w/W),r=13*(w%W);
 for(let k=0;k<L;k++){
   let a=13*w*k,b=a+13*w,actual=0;
   for(let m=Math.floor(a/den)-1;m<=Math.floor(b/den)+1;m++)
     actual+=Math.max(0,Math.min(b,m*den+W)-Math.max(a,m*den-W));
   let lo=2*W*base+Math.max(0,r+2*W-den),hi=2*W*base+Math.min(r,2*W);
   if(actual<lo||actual>hi)throw Error("mass");
   tot+=actual;checks++;
 }
 if(tot!==2*w*L)throw Error("orbit average");
 orbits++;
}
if(checks!==6766||orbits!==765||!(247*10000>78*(3*10000+4*247)))throw Error("census/witness");
console.log("PASS");
```

The all-height seven-grid extremizer proof in [transfer 783](https://github.com/eliottcassidy2000/each-problem/commit/46d8ee1c0070d360d9832f2f0d58877d5b6bbc34) gives a precise positive sector, whereas this note is a hostile test of the all-c claimed extension. The idea of keeping the actual horizon rather than a global average parallels [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [joint local overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) and [local-update global-read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md).
