# All-height sharp floor 8/89 for four lifts of [1,12]

Remove four distinct entries from [1,12] and replace each by a positive lift in its same residue class modulo 13. The maximum minimum circular distance is at least 8/89. Equality is unique, at 4→17, 5→18, 6→19, 12→168, and t=17/89 is an equality witness. This extends the [triple-lift all-height proof](https://github.com/eliottcassidy2000/each-problem/commit/a6f6f4d0bfab90f9d9bb3524c7f1d2a5359d838c), not the general Lonely Runner conjecture.

## Sharper three- and four-comb bounds for closed bad teeth

Write h for the distance threshold. For h≤1/8 any two combs with smaller speed x have closed bad components of width at most 4h/x: one slow tooth plus two different protruding fast teeth requires fast/slow≥(1−2h)/(2h)≥3; otherwise the two-tooth sum already gives 4h/x. All gaps used below are strict.

For x≤y≤z the three-comb width is at most 8h/x, not merely 10h/x. If y/x≥4/3, the standard one-slow-tooth argument bounds the width by 2h/x+8h/y≤8h/x. Here the faster pair cannot bridge a slow gap. If y/x<4/3 there can be only one middle tooth: the other two combs have width at most 4h/x, less than the middle gap (1−2h)/y. If also z/x<(1−2h)/(4h), the same argument leaves at most one fast tooth and width at most 6h/x. Otherwise, an overlap path joining the two extreme teeth uses at most one slow, one middle and three fast teeth (fast teeth are mutually disjoint). Its union covers the component and has width at most 4h/x+6h/z. Since z/x≥(1−2h)/(4h)≥3/2, this is at most 8h/x.

For h<1/10 this three-comb bound is strictly below the slow gap when a fourth, no-faster comb is added. Its component therefore has at most one slow tooth and two protruding triple components. Width is at most 18h/x. This supplies successive first-lift caps 18h/L, 8h/W, 4h/Z, 2h/U, where each denominator is the longest positive corridor after the previous clips. Strict escape holds beyond each cap because a connected interval longer than any closed bad component cannot be contained in their union.

## Exact replay at h=8/89

Sort the replacements and retain their named unused residues. The positive-stage counts are 495, 6,944, 13,526 and 5,164; the cap maxima are 172, 172, 126 and 254. The 458 final rows contain 457 strict witnesses and one equality bank, and no row fails the closed check. At t=17/89 the equality bank has minimum centered residue 8. Reflection justifies restricting all interval tests to [0,1/2].

```js
function cmp(a,b){const d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
function clip(I,v,closed=false){let out=[];v=BigInt(v);for(const [a,b] of I){let j=a[0]*v/a[1],hi=b[0]*v/b[1];for(;j<=hi;j++){const x=[89n*j+8n,89n*v], y=[89n*j+81n,89n*v];const l=cmp(a,x)>=0?a:x,r=cmp(b,y)<=0?b:y,c=cmp(l,r);if(c<0||(c===0&&closed))out.push([l,r]);}}return out;}
const interval=(v,closed=false)=>v.reduce((I,w)=>clip(I,w,closed),[[[0n,1n],[1n,2n]]]);
function cap(I,a){let z=[0n,1n];for(const [l,r] of I){let w=[r[0]*l[1]-l[0]*r[1],r[1]*l[1]];if(cmp(w,z)>0)z=w;}if(!z[0])throw Error("no positive window");return Number(BigInt(a)*z[1]/(89n*z[0]));}

let counts=[0,0,0,0,0],caps=[0,0,0,0],eq=[],fail=[],tests=[];
const all=Array.from({length:12},(_,i)=>i+1);
const factors=[144,64,32,16];
function rec(C,H,I,B){
let t=4-H.length;counts[t]++;
if(!H.length){tests.push([...C,...B]);if(!I.length){const data={V:[...C,...B]};if(interval(data.V,true).length)eq.push(data);else fail.push(data);}return;}
const A=cap(I,factors[t]);caps[t]=Math.max(caps[t],A);
for(const h of H) for(let u=h+13;u<=A;u+=13)if(!B.length||u>B.at(-1))rec(C,H.filter(j=>j!==h),clip(I,u),[...B,u]);
}
for(let a=1;a<=9;a++)for(let b=a+1;b<=10;b++)for(let c=b+1;c<=11;c++)for(let d=c+1;d<=12;d++){
const H=[a,b,c,d],C=all.filter(v=>!H.includes(v));rec(C,H,interval(C),[]);
}
const got={counts,caps,eq,fail};
const expected={counts:[495,6944,13526,5164,458],caps:[172,172,126,254],eq:[{V:[1,2,3,7,8,9,10,11,17,18,19,168]}],fail:[]};
if(JSON.stringify(got)!==JSON.stringify(expected))throw Error(JSON.stringify(got));
console.log(got);
```
