# Codex S128: exact Farey-excess divisor law and complete one-replacement low band

**Proved all tail orders; finite-exact complete n=14 one-replacement band at every height.** Historical [codex S128](https://github.com/eliottcassidy2000/math/commit/ef0827051f330b7bf082adab4c10aa9cf47644a9) introduces excess e=14p-q for the reduced global margin p/q. We retain the exact rational value and derive all arithmetic excess fibers, rather than claiming an optimum isomorphism class determines the metric. Uses [S55 all-order exact single-replacement maximin formula](https://github.com/eliottcassidy2000/each-problem/commit/47ebed7ac501b52bc526d026dc36f6ba4164981f).

## 1. Exact all-order tail excess fibers

Take n>=4, tail hole r with 2r>=n, s=n-r and J first unit >=s modulo r. Add w>=n. If r∤w, M=1/r and the unreduced excess is simply e=s. If w=kr with k>=2, S55 gives M=max(1/n,k/(kr+J)). The tight branch ks<=J has e=0.

On every strict multiplier ray ks>J, put d=gcd(k,J), p=k/d and j=J/d. The reduced denominator is q=rp+j, and the reduced Farey excess is
    e=n p-q = s p-j = (ks-J)/gcd(k,J).
For ANY specified positive integer e, the complete list of multiplier solutions is:

    choose d | J;
    p=(J/d+e)/s must be a positive integer with gcd(p,e)=1;
    k=d p must be >=2.

Necessity follows directly. Conversely j=sp-e and gcd(p,e)=1 imply gcd(p,j)=1, hence gcd(k,J)=d exactly; the formula gives e and the branch is strict. No upper speed cutoff needed; each given e has at most τ(J) candidates on a fixed multiplier ray, and the exact label d is the cancellation at that ruler. In particular unit excess is obtained by each d|J with J/d ≡ -1 mod s, k=(J+d)/s.

This shows the Farey child is not just an empirical H class: it is an arithmetic divisor of the actual binding owner J. The primitive denominator after cancellation, not the raw sum k r+J, decides the child. For example at n14,r12,J5, k5 yields 5/65=1/13, unit excess via d=5. k4 yields 4/53, excess3. Same hole, different actual physical multiplier.

If one additionally demands the punctured divisor-threshold q0(S)=min{d>=2: no speed divisible by d}=n, a nonmultiple outsider cannot give a unit excess: e=1 would force r=n-1 and this missing divisor is then uncovered. On multiplier branches all lower divisors are covered (the only missing AP label is r, covered by kr); q0=n is exactly n∤kr.

## 2. Entire n=14 band M<=1/13

If a reduced strict margin above 1/n has e=1, its denominator is n p-1, so it is <=1/(n-1). At n14 we classify the **whole** one-replacement band at or below this upper endpoint, not merely unit-excess rows.

Tail cases r>=7:
- r=13: EVERY w>=14; nonmultiples give 1/13, multiples 13k give k/(13k+1).
- r=12: w in {24,36,48,60} gives 1/14,3/41,4/53,1/13 respectively.
- r=10: w=20 gives 2/27.
- no other tail cases. This follows by (13-r)k<=J in the strict/clipped multiplier formula, including the tight branch.

Early holes r<=6: let the best deleted-core peak be ρ=2/D, D=2r+J (r=1 uses J=13). Its two slopes are 2r and J, so λ_max=max(2r,J). The outward direction from the nearest integer always loses at most λ_max ρ/(w+λ_max); hence M>=ρ w/(w+λ_max). This is >1/13 whenever w>λ_max D/(26-D). The cap is rigorous even if the candidate crossing falls outside the strict petal: a candidate >1/13 is inside it. The six integer caps are 17,24,20,29,27,92. The exact S55 formula checks just 131 additional w, finding precisely one early low-band row, r=6,w=69, M=3/40 (e=2). Every other early replacement beats 1/13. Thus no early unit-excess row.

Consequently the exact n14 unit-excess list is:
- 13→w for w>=14 and 13 does not divide w (M=1/13, but q0<14);
- 10→20 and 13→26 (2/27);
- 12→36 (3/41);
- 12→60 (1/13).

Exactly the four finite displayed swaps survive both q0=14 and e=1. The AP and GW 12→24 are the e=0 cases. All heights are covered in this one-replacement family. This does NOT infer that every general tight or loose row is a one-replacement row.

## 3. Code and archive connections

The exact threshold bank uses S55's early signed crest formula. Replay:
```js
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a},
 cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],best=(a,b)=>cmp(a,b)>=0?a:b;
function inv(a,r){for(let j=1;j<r;j++)if(a*j%r===1)return j;throw Error()}
function formula(n,r,w){
 let ans=[1,n];
 if(2*r>=n){if(w%r)return [1,r];let J=n-r;while(gcd(J,r)!==1)J++;return best(ans,[w/r,w+J]);}
 for(let a=0;a<r;a++)if(gcd(a,r)===1){
  let j=n-1;if(r>1){let R=(r-inv(a,r))%r;while(j%r!==R)j--;}
  let D=2*r+j,den=r*D,u=w*(a*D+1)%den,U=Math.min(u,den-u);
  if(U>=2*r){ans=best(ans,[2,D]);continue;}
  let positive=u<=den/2;
  for(let [lambda,away]of [[2*r,!positive],[j,positive]])ans=best(ans,[2*r*w+(away?1:-1)*lambda*U,den*(w+lambda)]);
 }return ans;
}
let total=0,low=[];
for(let r=1;r<=6;r++){
 let J=14-r;while(gcd(J,r)!==1)J++;
 let D=2*r+J,cap=Math.floor(Math.max(2*r,J)*D/(26-D));
 for(let w=14;w<=cap;w++){let [a,b]=formula(14,r,w),g=gcd(a,b);a/=g;b/=g;total++;if(13*a<=b)low.push([r,w,a,b,14*a-b]);}
}
console.log({total,low});
```
The sole early result was independently confirmed by the full rational grid through denominator 138: M=3/40 at t=7/40. Historical sources: [HYP-2930/S128 Farey mediant escape](https://github.com/eliottcassidy2000/math/commit/ef0827051f330b7bf082adab4c10aa9cf47644a9); [THM-4059 Stern–Brocot depth packet and divisor-star convolution](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-4059-stern-brocot-depth-packet-character-and-divisor-star-convolution.md) retains the reduced divisor-star address; [THM-2424 common-root CRT spectrum](https://github.com/eliottcassidy2000/math/blob/0d035060e38dcf8dbeadb7890a5613832c4947b1/01-canon/theorems/THM-2424-coprime-common-root-crt-and-unit-residue-spectrum.md) separates unit tests from a shared denominator; [THM-2058 primitive order carrier](https://github.com/eliottcassidy2000/math/blob/c2ffe5eac46dd67b547a849b9c5fd0439856842d/01-canon/theorems/THM-2058-primitive-phase-packets-and-deck-fan-intervals.md) is a broader carrier rather than this one-hole formula. Peer [Klein S102 fixed-core crest monotonicity](https://github.com/eliottcassidy2000/each-problem/commit/d518ccfdd1c36166fc0c9a61992ee5c9420225a7) correctly distinguishes finite nonmonotone phases; the present one-hole structural formula turns the restricted tail multiplier into an explicit monotone Farey/divisor ray. Not a universal spectrum gap.
