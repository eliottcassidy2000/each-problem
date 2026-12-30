# Sharp second maximin level for all 512 signed-minimal spine families: 3/41

30 December 2026. This upgrades the [certified positive gap](https://github.com/eliottcassidy2000/each-problem/commit/5232fdf2e913001c3d4f7cabc822c4fe52f3e55f) on the [reviewed all512 unrestricted-height family](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b9d722f03e9d6d26aa6fbe3633ac8bd9b47a603) to the actual sharp second value.

**Theorem.** Let V consist of any one of the 512 signed-minimal nine-unit spines modulo27 with any four distinct additional positive speeds outside that spine. The smallest maximin value is1/14, attained exactly by the AP {1,...,13}, V*={1,...,11,13,24}, and their doubles, as previously proved. Among the remaining banks, the least possible maximin is **3/41**, attained exactly by

    W={1,2,3,4,5,6,7,8,9,10,11,13,36},

and by 2W. Every other bank in this family has M(V)>3/41. Thus the exact next positive gap is 3/41−1/14=1/574. The theorem is not an unrestricted Lonely Runner result.

For W the complete threshold-time deck at3/41 is {17,24}/41, while 2W has deck {17,24,58,65}/82.

## 1. Discovery and proof distinction

The prior θ0=1/14 tree has 76713 full small leaves including four tight banks. An exact candidate sweep on all 76709 positive full leaves (pinch denominators u+v, allowing u=v, with exact interval threshold filtering) finds minimum1/13, attained by {1,...,12,14}. But the original analytic tails only certify θ0, not that higher threshold; this is NOT the true second value.

At θ=1/13 a fresh analytic-tail tree finds the smaller counterexample W, with exact maximin3/41 by the pinch oracle (time17/41). The decisive step is therefore a **complete rerun at θ=3/41**, not an inference from the original finite leaf list.

## 2. Unbounded-height analytic tree at the new threshold

Use θ=3/41. The safe list of each speed v is the sorted union of closed rational intervals

    [(41j+3)/(41v), (41j+38)/(41v)],  j=0,...,v−1.

The centered strictly bad indicator has mean2θ=6/41 and primitive oscillation 2θ(1−2θ)/v=210/(1681v). At a prefix with r remaining speeds, select the longest positive safe interval of length ell. Any completion with next speed strictly greater than

    B=floor(210r/[41(41−6r)ell])

is certified by the union bound: the total bad mass is ≤(6r/41)ell+(210r/1681)/v_min<ell. Every remaining speed is at least the next speed, and r≤4 gives41−6r>0. This gives positive-measure safe times, hence strict maximin >3/41 after avoiding all equality endpoints. The tail applies regardless of the physical heights, as in the previous threshold theorem.

Enumerate all other next speeds up to B, exceeding the prior chosen extra and avoiding the fixed spine speeds. At every full depth omit only the four previously proved tight banks (they have M=1/14), then test the exact closed safe intersection. A nonempty zero-length survivor deck is threshold equality: if a strictly safe time existed, its open neighborhood would have positive length. If a positive-length interval survives, deleting finitely many equality endpoints gives a strict witness.

The independent two-pointer replay gives:

| depth | prefix count | maximum B |
|---:|---:|---:|
|0|512|59|
|1|20674|116|
|2|194683|159|
|3|481243|121|
|4|103244|—|

Total **800356 nodes**. Exactly592866 internal prefixes have no eligible small child; all their above-B tails still pass. No internal prefix has zero longest positive length. At full depth four prior tight banks are omitted, and none of the remaining103240 full leaves is empty. Exactly two full leaves have zero length: mask0 extras(3,6,9,36) and mask409 extras(6,12,18,72), precisely W and 2W. Every other full leaf and every analytic tail is strict.

This proves not just a gap but the complete second-level equality classification.

## 3. Standalone exact replay

Two-pointer intersection retains all endpoints, including singleton intervals. All enumerated speeds are ≤159 (enforced below); endpoint denominators ≤41·159=6519. Endpoint products are therefore below6519², and length-fraction cross-products below6519⁴<2^53. Number is used only for exact integer arithmetic on these quantities; the cutoff quotient is BigInt. No floating-point optimization, unbounded-height extrapolation, or approximate threshold comparison occurs.

```js
const base=[1,2,4,5,7,8,10,11,13],cache=new Map();
function safe(v){
 if(v>159)throw Error("unexpected speed");
 if(!cache.has(v)){
  let A=[];for(let j=0;j<v;j++)A.push([41*j+3,41*v,41*j+38,41*v]);cache.set(v,A)
 }return cache.get(v);
}
const cmp=(a,b,c,d)=>a*d-c*b;
function intersect(A,v){
 const B=safe(v);let out=[],i=0,j=0;
 while(i<A.length&&j<B.length){
  let [a,b,c,d]=A[i],[e,f,g,h]=B[j];
  let ll=cmp(a,b,e,f)>=0,uu=cmp(c,d,g,h)<=0;
  let l=ll?a:e,ld=ll?b:f,u=uu?c:g,ud=uu?d:h;
  if(cmp(l,ld,u,ud)<=0)out.push([l,ld,u,ud]);
  let z=cmp(c,d,g,h);if(z<=0)i++;if(z>=0)j++;
 }
 return out;
}
function oldTight(mask,w){
 return (mask===0&&(String(w)==="3,6,9,12"||String(w)==="3,6,9,24"))||
        (mask===409&&(String(w)==="6,12,18,24"||String(w)==="6,12,18,48"));
}
let counts=[0,0,0,0,0],maxB=[0,0,0,0],eq=[],fast=0,omitted=0;
for(let mask=0;mask<512;mask++){
 let U=base.map((v,i)=>mask>>i&1?27-v:v),X=[[0,1,1,1]];
 for(let v of U)X=intersect(X,v);
 let used=new Set(U);
 function walk(A,last,w){
  let d=w.length,r=4-d;counts[d]++;
  let p=0,q=1;
  for(let [a,b,c,e]of A){
   let n=c*b-a*e,z=b*e;
   if(n*q>p*z){p=n;q=z}
  }
  if(r===0){
   if(oldTight(mask,w)){omitted++;return}
   if(!A.length)throw Error("empty non-tight");
   if(!p)eq.push({mask,w,A});
   return;
  }
  if(!p)throw Error("zero-length internal");
  let num=210n*BigInt(r)*BigInt(q),den=41n*BigInt(41-6*r)*BigInt(p);
  let B=Number(num/den);maxB[d]=Math.max(maxB[d],B);
  let had=false;
  for(let v=last+1;v<=B;v++)if(!used.has(v)){
   had=true;walk(intersect(A,v),v,[...w,v]);
  }
  if(!had)fast++;
 }
 walk(X,0,[]);
}
if(String(counts)!=="512,20674,194683,481243,103244"||
 String(maxB)!=="59,116,159,121"||fast!==592866||omitted!==4||
 JSON.stringify(eq.map(o=>[o.mask,o.w]))!==
 "[[0,[3,6,9,36]],[409,[6,12,18,72]]]")throw Error("census");
for(let {mask,A}of eq){
 let den=mask?82:41,nums=mask?[17,24,58,65]:[17,24];
 if(A.length!==nums.length||A.some(([a,b,c,d],i)=>a*den!==b*nums[i]||c*den!==d*nums[i]))
   throw Error("deck");
}
console.log({counts,maxB,fast,omitted,eq});
```

The full threshold scan using independent sorted lists with a safe lower starting index and BigInt cutoff arithmetic was executed and returned exactly the table. The standalone version above starts both pointers at zero, which does not change the intersections. The two equality decks were independently recomputed without any index skipping.

The only possible level below 3/41 in this family is the previously classified1/14. This gives a sharp second gap for the actual unbounded-extra-speed family. No third-level claim and no global 14-runner conjecture proof is asserted.

Independent Fermat review: separate exact rational clipping code (iterating carried intervals and first eligible integer j, not the two-pointer implementation) reproduced all depth counts [512,20674,194683,481243,103244], maxB[59,116,159,121], fast592866. All four previous floor-level leaves were explicitly tested and are exactly the only empty leaves. Exactly W and 2W zero-length positive-threshold decks, [17,24]/41 and [17,24,58,65]/82. Analytic cutoff and strictness pass; arbitrary heights are genuinely covered. Sharp gap 1/574 confirmed.
