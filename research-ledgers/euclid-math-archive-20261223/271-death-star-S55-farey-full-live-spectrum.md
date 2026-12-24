# Pass 271 — The entire canonical live spectrum, as an exact Farey carrier

Source [Death-star S55 / THM-991](https://github.com/eliottcassidy2000/math/commit/63024013d8deadb712ca0ed97273926b392e4ab3) obtains zero live count off resonance and at least phi(h) equality points on resonance. [Pass 270](https://github.com/eliottcassidy2000/each-problem/commit/57ce3304da8756720a58854f6486a688fef85268) gives the first slack band. Here an elementary unimodular coordinate system classifies *all thresholds* and the primitive finite-grid carrier. This is a proof using standard Farey neighbors, not a claim that Farey theory itself is new.

Let h>=3, V={1,...,h-1}, L_h(x)=min_{v in V} ||vx||. Between adjacent fractions a/b<c/d of the Farey sequence F_{h-1}, we have bc-ad=1, b,d<=h-1 and b+d>=h. Then
`L_h(x)=min(bx-a,c-dx).`

Proof: write any possible witness vector (w,v), 1<=v<=h-1, as m(a,b)+n(c,d) with integers m,n by unimodularity. A fraction in the open interval would have m,n>0, hence v>=b+d>=h impossible. Both nonpositive are excluded by v>0. Thus m,n have opposite signs or one vanishes. Its residual is m(bx-a)-n(c-dx); its absolute value is at least min(bx-a,c-dx). The endpoint speeds attain both candidates, proving the identity, including boundary zeros. This removes all other speeds on each cell by an actual named two-coordinate relation.

## Real safe mass and complete onset list
For rho>0, each cell contributes the closed interval [a/b+rho/b,c/d-rho/d] if rho<=1/(b+d), empty otherwise. Its length is (1-rho(b+d))/(bd). Each ordered denominator pair (b,d) with gcd(b,d)=1, 1<=b,d<h and b+d>=h occurs exactly once (solve a*d≡-1 mod b, 0<=a<b, c=(1+a*d)/b). Consequently the exact survival mass is
`sum_{b,d} max(0,1-rho(b+d))/(bd)`.
The nonzero-threshold kinks are at reciprocal integers 1/M, h<=M<=2h-3, with actual distinct local peak points equal to reduced mediants of denominator M. Their count is
`# {b : M-h+1<=b<=h-1, gcd(b,M)=1}`.
For h=14 the multiplicities at M=14,...,25 are 6,6,6,10,4,8,4,4,2,4,2,2. In particular the first added points at rho=1/(h+1) are precisely the h+1 primitive fractions excluding numerators 1,h; their number is phi(h+1)-2. This answers [pass 270]'s boundary question and yields a new 14-to-15 phase onset. At h=14 the six new points have numerators 2,4,7,8,11,13 on denominator15. All earlier intervals continue across that boundary.

## Integer carrier in the Farey basis: primitive versus repeated
In the open cell a/b<c/d, write (p,q)=r(a,b)+s(c,d), r,s>=1 integral. Then b*p-a*q=s, c*q-d*p=r. The grid loss is min(r,s)/q and q=b*r+d*s. Gcd(p,q)=gcd(r,s) exactly. At every positive threshold rho, good multipliers in this cell are therefore precisely the positive lattice pairs
`b*r+d*s=q, r,s>=ceil(rho*q)`.
Their count is a one-dimensional arithmetic progression under the shift (r,s)→(r+d,s-b); primitive multipliers add gcd(r,s)=1, which can be counted by standard Möbius inversion over common divisors of q. Empty cells/zero thresholds are separated by the Farey endpoints. This is a direct integer obstruction and certificate, no floor of continuous measure. At rho=1/h, q>=h(r_min) and b+d>=h make equality possible only when b+d=h,r=s=q/h. Thus the exact canonical live law is phi(h)*1[h|q], including the missing upper bound in the archived session; primitive live points only at q=h.

## Replay
For h=3..20, q=2..70 and all p=1..q-1, compare actual integer min residue with min of the two endpoint residuals on the containing Farey cell. 43,470 exact checks, zero failures. Construct each cell from ordered denominator pair as above:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function inv(a,m){if(m===1)return 0;for(let x=1;x<m;x++)if(a*x%m===1)return x;throw Error()}
for(let h=3;h<=20;h++){
 let F=[];for(let b=1;b<h;b++)for(let d=1;d<h;d++)if(b+d>=h&&gcd(b,d)===1){
  let a=b===1?0:(b-inv(d,b))%b,c=(1+a*d)/b;F.push({a,b,c,d})
 }
 for(let q=2;q<=70;q++)for(let p=1;p<q;p++){
  let got=q;for(let v=1;v<h;v++)got=Math.min(got,v*p%q,q-v*p%q);
  let pred=-1;for(let {a,b,c,d} of F)if(a*q<=b*p&&d*p<=c*q)pred=Math.max(pred,Math.min(b*p-a*q,c*q-d*p));
  if(pred!==got)throw Error([h,q,p])
 }
}
```

The full consecutive base remains special; arbitrary sparse speed sets are not the Farey sequence of all fractions with bounded denominators. The result is a complete canonical live-spectrum, not unrestricted Lonely Runner.
