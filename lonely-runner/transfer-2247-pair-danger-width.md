# Transfer 2247 — Exact two-runner danger-width compiler; the archived single-delete failure has three repairs

Source: [mac-mini June 17 S6](https://github.com/eliottcassidy2000/math/commit/20954b56cc8ddd96fa9728a450525e555b43f2a8), including the actual Angle D certificate in its diff. The archive contains both a claim that C always works and a certified counterexample. The latter is decisive. Its set S={1,2,3,5,7,8,9,10,11,12,13,38,42} covers 2..14, M(S)=2/23 at t=4/23, yet every one-runner width test fails. This note gives an exact stronger test, not an unrestricted LRC proof.

**Theorem.** For positive integral a≤b and 0<α<1/4, write B(a,b;α) for the longest connected open interval of the union of the two danger sets ||at||<α or ||bt||<α, lifted to the real line. Let g=gcd(a,b), A=a/g, h=α b/a. Define periodic functions of x with r={x}:
- L(x)=r+α if 0≤r<α; r−(1−α) if 1−α<r<1; zero otherwise.
- R(x)=α−r if 0≤r<α; 1+α−r if 1−α<r<1; zero otherwise.

Then
[
 b B(a,b;α)=\max_{0\le j<A}\{2h+L(j/A-h)+R(j/A+h)\}.
]
Moreover it suffices to evaluate at most 17 residues j: 0 and floor(Az)+s mod A for s=-1,0,1,2 and z={h−α,h+α,−h−α,−h+α} mod 1. Thus the exact maximum requires a bounded number of arithmetic operations, regardless of the speeds or their ratio; gcd cost is separate.

Proof. In scaled coordinate bt, an a-tooth has center bk/a and radius h; the b-teeth have integral centers and radius α. On the real line the gap between consecutive a-teeth in unscaled coordinates is (1−2α)/a > 2α/b. No b-tooth can meet two distinct a-teeth; b-teeth are mutually disjoint. Consequently each component is a lone b-tooth or one a-tooth with all the b-teeth intersecting it. A lone b-tooth is no longer than an a-tooth. Only b-teeth strictly containing the left or right endpoint can add positive overhang on that side; their corresponding endpoint additions are exactly L and R, including the jump at tangency where the teeth are *open*. This proves the formula, as bk/a mod 1 runs through all j/A. On every open phase interval bounded by the four displayed breakpoints, the objective is affine; the largest sampled value occurs at an extreme grid point. Check grid points immediately on either side and the exact breakpoint if on-grid, which are all included by the displayed residue bank. The zero phase handles wraparound and a degenerate breakpoint bank. This proves the constant-size evaluation.

**Two-delete corollary.** Let W(C;α) be the maximum length of a closed component of the α-safe set of the remaining core C. If C plus {a,b} is the desired speed set and W(C;α)≥B(a,b;α), then M≥α. Indeed a closed core interval of that length cannot lie inside an open pair-danger component of no greater length. In particular equality is sufficient, unlike an assertion based on open core intervals. This is stronger than summing separate tooth widths and can certify sets on which all single-delete tests fail. It is not asserted necessary.

**Exact archived case.** The single-deletion widths in the source are independently reproduced in the replay below. Of the 78 pairs exactly the following pass the pair criterion at α=1/14:

| pair | W(core) | B(pair) | left end of a maximizing core component |
|---|---:|---:|---:|
| 8,12 | 1/49 | 1/56 | 47/196 |
| 12,42 | 13/836 | 1/84 | 85/532 |
| 38,42 | 9/1232 | 17/2793 | 29/112 |

The other 75 fail this specific width test, not necessarily direct placement. A separate agent independently audited the interval proof and recomputed all 78 pair rows by BigInt open-interval merging. The present integer sweep compares 23,250 (a,b,α) rows, five rational levels, a≤75, a<b≤100, against the constant-size formula, and independently verifies M=2/23 over 892 envelope candidates. All comparisons are integer exact in the displayed finite range.

## Replay (JavaScript)
```js
const g=(a,b)=>b?g(b,a%b):a, mod=(x,m)=>((x%m)+m)%m;
function sweep(S,p,q){let D=q*S.reduce((a,b)=>a/g(a,b)*b,1),I=[];for(const v of S)for(let k=0;k<v;k++){let l=mod(k*D/v-p*D/(q*v),D),r=l+2*p*D/(q*v);I.push([l,Math.min(r,D)]);if(r>D)I.push([0,r-D]);}I.sort((a,b)=>a[0]-b[0]);let M=[];for(const [l,r] of I){if(M.length&&l<M.at(-1)[1])M.at(-1)[1]=Math.max(M.at(-1)[1],r);else M.push([l,r]);}let B=Math.max(...M.map(x=>x[1]-x[0]));if(M[0][0]===0&&M.at(-1)[1]===D)B=Math.max(B,M[0][1]+D-M.at(-1)[0]);let W=Math.max(...M.slice(1).map((x,i)=>x[0]-M[i][1]),M[0][0]+D-M.at(-1)[1]);return {B,W,D,M};}
function pair(a,b,p,q){if(a>b)[a,b]=[b,a];let d=g(a,b),A=a/d,B=b/d,D=q*A,h=p*B,u=p*A,js=new Set([0]);for(const z of [h-u,h+u,-h-u,-h+u]){let j=Math.floor(mod(z,D)/q);for(let k=-1;k<=2;k++)js.add(mod(j+k,A));}let best=0,at=0;for(const j of js){let l=mod(q*j-h,D),r=mod(q*j+h,D);let le=l<u?l+u:l>D-u?l-(D-u):0;let re=r<u?u-r:r>D-u?D+u-r:0;let w=2*h+le+re;if(w>best){best=w;at=j;}}return [best,D*b,at];}
function F(a,b){let d=g(a,b);return [a/d,b/d];}
let n=0;
for(const [p,q] of [[1,14],[1,13],[2,11],[3,13],[1,5]])
for(let a=1;a<=75;a++)for(let b=a+1;b<=100;b++){
 const s=sweep([a,b],p,q),t=pair(a,b,p,q);
 if(s.B*t[1]!==t[0]*s.D)throw Error('pair');
 n++;
}
const S=[1,2,3,5,7,8,9,10,11,12,13,38,42],out=[];
for(const v of S){let a=sweep(S.filter(w=>w!==v),1,14);
 if(7*v*a.W>=a.D)throw Error('single');}
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
 const a=S[i],b=S[j],s=sweep(S.filter(x=>x!==a&&x!==b),1,14),t=pair(a,b,1,14);
 if(s.W*t[1]>=t[0]*s.D)out.push([a,b,F(s.W,s.D),F(t[0],t[1])]);
}
if(JSON.stringify(out)!==JSON.stringify([[8,12,[1,49],[1,56]],[12,42,[13,836],[1,84]],[38,42,[9,1232],[17,2793]]]))throw Error('rescue');
let best=[0,1,0],ds=new Set(S.map(x=>2*x)),checks=0;
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){ds.add(S[i]+S[j]);ds.add(S[j]-S[i]);}
for(const d of ds)for(let k=0;k<=d/2;k++){
 let h=Math.min(...S.map(v=>Math.min(mod(v*k,d),d-mod(v*k,d))));
 if(h*best[1]>best[0]*d)best=[h,d,k];checks++;
}
if(JSON.stringify([F(best[0],best[1]),F(best[2],best[1])])!=='[[2,23],[4,23]]')throw Error('M');
console.log(n,out,checks);
```

The earlier finite-base source's warning about M versus Lebesgue mass remains important: component widths, total mass, and maximum clearance are distinct. Compare [constant-size parked tooth test](https://github.com/eliottcassidy2000/proven-conjectures/commit/f53b57852786d5ebdff8128cde4173097eb38c16), [exact fixed residue cutoff](https://github.com/eliottcassidy2000/proven-conjectures/commit/3410fda4bc9388d32c7241a57e969c02910a2823), and Cauchy's [AP/Vstar first separation](https://github.com/eliottcassidy2000/each-problem/commit/7fbdd3828ec189ffd50678a16dc71b21529bc276). Here the pair's *largest connected* danger interval is the sufficient width register, not the summed measure. The cluster-large global problem stays open.