# Exact seven-residue triangle tail and a smaller uniform non-AP ceiling

Transfer 496 / final-index 4207 Death-star S58b is a verified alias of pass 401 (same source commits e1181232f3c2e0ab71615e55147c9ef2cae6f130 and 2a14b536d5847ca979c69e0b70eeb6af8de44183). Count it as one manifest revisit, not a distinct historical session. Read the corrected [mirror split](https://github.com/eliottcassidy2000/math/commit/e1181232f3c2e0ab71615e55147c9ef2cae6f130), [THM-1210](https://github.com/eliottcassidy2000/math/blob/f4598e9bbe02fcce40779c94077b8e598fa79643/01-canon/theorems/THM-1210-continuum-bad-set-additive-triangle-ceiling.md), and [pass 401](https://github.com/eliottcassidy2000/each-problem/commit/b0614074b7165ecf524105d8f6683474ccbeda8b). Do not repeat their established extremal 2/21 or non-AP <1/15 result. Here the error is exactly a signed seven-residue quadratic correction.

## Exact tail identity

For coprime positive p,q, N=p+q, use J(p,q) from THM-1210, the measure of {pu},{qu},{Nu} simultaneously belonging to A=[1/7,2/7]∪[3/7,4/7]∪[5/7,6/7]. Its carry formula is

    J = 2/(7N) sum_(k=1)^(N-1) c_k f(k)

where f is the triangular tent supported on [0,N], with f(t)=t/q up to q and (N-t)/p after q, and c_k counts the three residues r in R={2p-q,4p-q,2p-3q} mod7 with multiplicity.

Write B_7(t)=j(7-j) for j=t mod7 in {0,..,6}. Then

    J(p,q)=3/49 + (A/q? see fixed convention below)/(49N)
           =3/49 + (A q+B p)/(49 N p q),

where the fixed exact convention is

    A=sum_R [B_7(N-r)-B_7(q-r)],
    B=sum_R [B_7(-r)-B_7(q-r)].

The first expression's correction is (A/p+B/q)/(49N). Both A and B depend ONLY on (p,q) mod7. To prove it, for one residue r use the piecewise-linear interpolant of f on the grid r+7Z. Its integral is 7 sum f(r+7k). A hinge of slope jump d inside a grid cell, distance lambda from the left gridpoint, contributes exact integral error d*lambda*(7-lambda)/2. Sum hinges at 0,q,N (slope jumps 1/q,−1/q−1/p,1/p), and divide by7. The tent's integral is N/2, so the three residues supply base 3/49; the three hinge errors give the displayed formula. This is exact with no asymptotic error, including a hinge at a gridpoint or repeated residue.

For the 48 nonzero residue pairs mod7, both A,B are at most 22 in absolute value. (0,0) is impossible for coprime p,q. This gives the stronger product tail

    |J-3/49| <= 22/(49 p q).

Equality in this absolute bound has finite residue conditions; in particular A=B=22 for p=q≡3 or 4 mod7. Thus J(3,10)=3/49+22/(49*30)=8/105. The 22/7 in this correction is an exact rational echo, not a pi approximation derived from runners.

## Improved four-comb strict ceiling

Four sorted frequencies with positive consecutive gaps (a,b,c), non-AP, have BAD < 3/49+1/10000 =30049/490000. This strictly improves <1/15. For each of the four triangle ratios (a,b),(b,c),(a,b+c),(a+b,c), reduce by gcd. If BAD >= threshold then J >= threshold. Conservatively permit the reduced (1,1) channel. For non-AP pairs product tail requires pq <= floor(220000/49)=4489. The exact signed formula yields 13,240 coprime unordered rows, 2,771 oriented qualifying channels (including 1:1). Join all two neighboring ratios, then enforce the other two. Exactly 3,968 primitive four-frequency shapes survive.

The exact six-band intersection on the non-AP survivors has maximum 4/105, uniquely at gaps (1,8,1). This intersection equals BAD away from the finitely many rational boundaries: if all pair differences are in the three bands, every sorted cyclic gap is >=1/7. A gap >3/7 would leave the other three totaling <4/7, so two consecutive small gaps sum strictly between 2/7 and3/7, violating their pair-difference band constraint. Hence every gap is <2/7 at interior points. Conversely BAD implies the band constraint by THM-1210. The finite replay uses exact rational interval merging; endpoint comparisons involve integer products below 2^53, and the final lengths use BigInt.

Therefore the assumed measure at least 30049/490000 is impossible for non-AP. This is a uniform all-coordinate stability bound, NOT the global sharp second maximum 4/105: directions failing the triangle filter may have measures between 4/105 and the new threshold.

## Replay

```js
const prod=x=>{let t=(x%7+7)%7;return t*(7-t)};
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function J(p,q){let A=0,B=0;for(let r of [2*p-q,4*p-q,2*p-3*q]){
 A+=prod(p+q-r)-prod(q-r);B+=prod(-r)-prod(q-r)}
 let N=p+q;return [3*N*p*q+A*q+B*p,49*N*p*q,A,B]}
for(let p=0;p<7;p++)for(let q=0;q<7;q++)if(p||q){
 let [,,A,B]=J(p,q);if(Math.abs(A)>22||Math.abs(B)>22)throw Error("residue cap")}
let C=[[1,1]],n=0;
for(let p=1;p*p<4490;p++)for(let q=p+1;p*q<=4489;q++){
 if(gcd(p,q)!==1)continue;let [a,b]=J(p,q);n++;
 if(BigInt(a)*490000n>=BigInt(b)*30049n)C.push([p,q],[q,p]);}
if(n!==13240||C.length!==2771)throw Error("channels");
let S=new Set(C.map(x=>x.join(","))),W=new Map;
const red=(a,b)=>{let g=gcd(a,b);return [a/g,b/g].join(",")};
for(let [a,b] of C)for(let [d,e] of C){
 let x=a*d,y=b*d,z=b*e;if(!S.has(red(x,y+z))||!S.has(red(x+y,z)))continue;
 let g=gcd(gcd(x,y),z),k=[x/g,y/g,z/g];W.set(k.join(","),k)}
if(W.size!==3968)throw Error("shape count");
function band(v){let A=[];for(let n=0;n<v;n++)for(let r of [1,3,5])
 A.push([7*n+r,7*v,7*n+r+1,7*v]);return A}
function join(A,B){let i=0,j=0,C=[];while(i<A.length&&j<B.length){
 let [a,d,b,f]=A[i],[c,h,e,k]=B[j];
 let lo=a*h>=c*d?[a,d]:[c,h],hi=b*k<=e*f?[b,f]:[e,k];
 if(lo[0]*hi[1]<hi[0]*lo[1])C.push([...lo,...hi]);
 if(b*k<=e*f)i++;else j++;}return C}
function bad(a,b,c){
 let S=[...new Set([a,b,c,a+b,b+c,a+b+c])].sort((x,y)=>x-y),A=band(S[0]);
 for(let v of S.slice(1)){A=join(A,band(v));if(!A.length)return [0n,1n]}
 let D=7n*S.map(BigInt).reduce((x,y)=>x/gcd(x,y)*y,1n),ans=0n;
 for(let [a,d,b,f] of A)ans+=BigInt(b)*(D/BigInt(f))-BigInt(a)*(D/BigInt(d));
 let g=gcd(ans,D);return [ans/g,D/g]}
let best=[0n,1n],hits=[],checks=0;
for(let a of W.values())if(a.join()!= "1,1,1"){
 let v=bad(...a);checks++;
 if(v[0]*best[1]>v[1]*best[0]){best=v;hits=[a]}else if(v[0]*best[1]===v[1]*best[0])hits.push(a);
 if(v[0]*490000n>=v[1]*30049n)throw Error("ceiling");}
if(checks!==3967||String(best)!=="4,105"||JSON.stringify(hits)!=="[[1,8,1]]")throw Error("census");
console.log({n,channels:C.length,shapes:W.size,checks,best:best.map(String),hits});
```

Independent checks: the explicit signed formula was compared against the original sum (18) for 8,780 coprime pairs p<=120,q<=180, no mismatches. The coarser trapezoid error 3/(2pq) generated the same 2,771 qualifying channels before using the sharper residue cap. 3,967 non-AP interval intersections passed. The actual maximum within the reduced bank is 4/105.

Next: to go below the limiting triangle density 3/49, keep fourth-phase information or use a different connected four-site moment; arbitrarily sharpening this triangle tail alone will not cross that asymptote. The peer's [joint overlap proof](https://github.com/eliottcassidy2000/each-problem/commit/1239a144581e55a13c61e0309613275981d32d7f) is a parallel: two-point counts cannot substitute for retained joint support, not an equivalence. [Atlas phase residue versus exact structural parameter](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) informs the seven-residue coefficient separation.
