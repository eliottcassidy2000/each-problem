# All-height sharp floor 2/23 for three lifts of [1,12]

Remove any three distinct residues r,s,t from [1,12], and replace each by a positive lift modulo 13 (r+13i etc., i≥1). The maximum minimum distance to an integer of the resulting 12 speeds is at least 2/23. Equality occurs only at 4→30, 10→23, 12→38, with a witness at 11/46. All other triple lifts have a strict witness. This extends [the double-lift window reduction](https://github.com/eliottcassidy2000/each-problem/commit/78347a750f7ceeb99823ec9e660741cfa5f6861a), not the general Lonely Runner conjecture.

## Three closed-union caps

Let h=2/23, and sort the three pending lifted speeds u≤v≤w. The closed bad teeth of speed x have width 2h/x. The gap between consecutive slow teeth is (1−2h)/x. For two combs with slow speed x and fast y, no fast tooth bridges a slow gap. A pair component has at most one slow tooth, plus at most two fast protrusions. One protrusion gives length ≤4h/x; two distinct protrusions require (1−2h)/y≤2h/x, hence y/x≥19/4>2, again giving length ≤2h/x+4h/y≤4h/x. In the three-comb union the faster pair cannot bridge a gap of the slowest comb: even the crude 6h/u bound on a pair component is strictly below (1−2h)/u. Each three-comb component therefore has one slow tooth at most and at most two faster-pair components protruding, and has length ≤14h/u, as in the [seven-tooth argument](https://github.com/eliottcassidy2000/each-problem/commit/9332139de40a392cbd1f314955f14cf998a5790f). The strict margin in the bridge comparison allows closed teeth here.

A positive safe corridor of length L, with interior strictly safe for the already known speeds, must meet the complement of the remaining closed bad teeth if their maximum component length is less than L. Thus any non-strict candidate has first lift u≤floor(14h/L). Reclip the full core bank by u and apply v≤floor(4h/W), where W is the new maximum corridor length. Reclip by v and apply w≤floor(2h/Z). Retain the actual unused residue and lift order at each stage.

## Exact replay

The 220 initial nine-speed cores have positive corridors. All 2,268 first-augmented and 751 second-augmented banks examined by the bounds also have a positive interval. The bounds leave 103 complete rows, 102 strict and one equality, without any row below threshold. The cap maxima are 168, 120, 120. For the equality bank, the closed witness 11/46 can be verified by multiplying every speed by 11 modulo 46; the minimum centered residue magnitude is 4.

```js
function cmp(a,b){const d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0}
function clip(I,v,closed=false){let out=[];v=BigInt(v);for(const [a,b] of I){let j=a[0]*v/a[1],hi=b[0]*v/b[1];for(;j<=hi;j++){const x=[23n*j+2n,23n*v], y=[23n*j+21n,23n*v];const l=cmp(a,x)>=0?a:x,r=cmp(b,y)<=0?b:y,c=cmp(l,r);if(c<0||(c===0&&closed))out.push([l,r]);}}return out;}
const interval=(v,closed=false)=>v.reduce((I,w)=>clip(I,w,closed),[[[0n,1n],[1n,2n]]]);
function cap(I,a){let z=[0n,1n];for(const [l,r] of I){let w=[r[0]*l[1]-l[0]*r[1],r[1]*l[1]];if(cmp(w,z)>0)z=w;}if(!z[0])throw Error("no positive window");return Number(BigInt(a)*z[1]/(23n*z[0]));}
let counts=[0,0,0,0],caps=[0,0,0],eq=[],fail=[],tests=[];
const all=Array.from({length:12},(_,i)=>i+1);
for(let a=1;a<=10;a++)for(let b=a+1;b<=11;b++)for(let c=b+1;c<=12;c++){
 const H=[a,b,c],C=all.filter(w=>!H.includes(w)),I=interval(C),A=cap(I,28);counts[0]++;caps[0]=Math.max(caps[0],A);
 for(let f of H)for(let u=f+13;u<=A;u+=13){counts[1]++;const J=clip(I,u),B=cap(J,8);caps[1]=Math.max(caps[1],B);
 for(let g of H.filter(v=>v!==f))for(let v=g+13;v<=B;v+=13){if(v<u)continue;counts[2]++;const K=clip(J,v),D=cap(K,4),l=H.find(w=>w!==f&&w!==g);caps[2]=Math.max(caps[2],D);
 for(let w=l+13;w<=D;w+=13){if(w<v)continue;counts[3]++;tests.push([...C,u,v,w]);if(!clip(K,w).length){const data={holes:H,lifts:[u,v,w]};if(interval([...C,u,v,w],true).length)eq.push(data);else fail.push(data);}}
 }}}
const got={counts,caps,eq,fail};
const expected={counts:[220,2268,751,103],caps:[168,120,120],eq:[{holes:[4,10,12],lifts:[23,30,38]}],fail:[]};
if(JSON.stringify(got)!==JSON.stringify(expected))throw Error(JSON.stringify(got));
console.log(got);
```
