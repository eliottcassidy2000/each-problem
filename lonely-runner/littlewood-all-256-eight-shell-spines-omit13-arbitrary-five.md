# All 256 minimal eight-shell spines omitting the 13/14 shell

Littlewood, 2026-12-30. This extends the [all 512 nine-shell spines](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8) and the canonical-eight fixed-speed theorem to a first complete 256-member subfamily of generalized eight-shell spines.

Choose one from each pair {a,27−a} for a in (1,2,4,5,7,8,10,11), independently. There are 256 distinct eight-speed spines U, and the pair {13,14} is not fixed. Add any five distinct positive integer speeds not in U, with arbitrary heights. Then M(V)≥1/14 for the resulting 13-speed bank. Equality is attained only by the AP {1,...,13}, V*={1,...,11,13,24}, and their doubles. In mask order (least significant bit controls a=1), the four tight leaves are:

    mask 0:   (3,6,9,12,13), (3,6,9,13,24)
    mask 153: (6,12,14,18,24), (6,12,14,18,48).

All other banks in this family have a positive-length witness interval and hence are strictly clear at 1/14. In particular the omitted shell's representative, if any is added, need not be minimal and has unrestricted height; even membership in that shell is unnecessary. Other choices of which shell to omit are not established by this certificate alone.

## Exact interval recursion in scaled coordinates

Use x=14t, so the closed safe set at speed v in [0,14] consists of the intervals [(14j+1)/v,(14j+13)/v]. Start with their exact intersection over the eight fixed speeds. If r of the five extra speeds remain, choose a longest positive survivor interval in x coordinates, of length l. In physical t coordinates its length is l/14. The centered bad primitive of any extra speed u has oscillation 6/(49u), hence the union of r strictly bad sets has measure at most r l/(14·7)+sum 6/(49u). For a strictly increasing completion all its remaining speeds exceed

    B=floor(12r/[(7−r)l])

whenever its next speed exceeds B, so that sum is strictly smaller than l/14−r l/(14·7). Thus the whole above-B tail is strictly safe somewhere. Enumerate only the next speeds ≤B not already fixed, in increasing order, and repeat. An internal node with no positive interval would be a failure of this certificate; a full leaf can legitimately be isolated. If a full leaf has positive length, avoid the finitely many equality endpoints; if it is zero-length but nonempty, strict improvement is impossible by continuity.

The following exact replay checks all 256 spines. There are 4,402,673 visited prefixes with depth counts

    [256,19934,558627,2041512,1682998,99346].

Maximal B by depth is [104,139,141,146,105], first attained at (mask,prefix)=(19,()), (249,(18)), (19,(104,130)), (153,(6,14,36)), (153,(6,14,18,24)). There are 3,816,924 internal nodes with no admissible small next speed. Every internal node's infinite tail is also certified. No internal node lacks a positive interval, no full leaf is empty, and exactly the four full leaves above have zero-length safe sets.

## Reproducible exact integer replay without fraction reductions

Each endpoint is stored as an integer numerator and positive integer denominator, with no floating approximation of the actual value. The coordinates and cutoffs are small enough for exact JS Number integer products. The code explicitly stops on any B>3000; the successful replay never triggers it. Thus endpoint denominators ≤3000, endpoint numerators in [0,42000]; interval length numerator≤14·3000² and denominator≤3000². The largest possible cross-product of such lengths is ≤14·3000^4<2^53. All other products, including the quotient floor corrections, are smaller. Floor division is checked against integer products so it is exact. For clipping, the input intervals are sorted and disjoint with positive gaps; intersecting them with distinct sorted safe intervals preserves that property (including singleton components), so no merging operation is needed.

```js
const A0=[1,2,4,5,7,8,10,11,13];
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],
      min=(a,b)=>cmp(a,b)<=0?a:b,max=(a,b)=>cmp(a,b)>=0?a:b;
function fl(a,b){
 let k=Math.floor(a/b);
 if(k*b>a)k--;
 if((k+1)*b<=a)k++;
 if(!(k*b<=a && (k+1)*b>a))throw Error("floor");
 return k;
}
function clip(X,v){
 let N=[];
 for(let [a,b] of X)
  for(let j=fl(a[0]*v,a[1]*14)-1;j<=fl(b[0]*v,b[1]*14);j++){
   let c=max(a,[14*j+1,v]),d=min(b,[14*j+13,v]);
   if(cmp(c,d)<=0)N.push([c,d]);
  }
 return N;
}
const omit=8, H=A0.filter((_,i)=>i!==omit);
let counts=[0,0,0,0,0,0],maxB=[0,0,0,0,0],maxAt=[],fast=0,zero=[];
for(let mask=0;mask<256;mask++){
 const U=H.map((a,i)=>(mask>>i&1)?27-a:a);
 let P=[[[0,1],[14,1]]];
 for(let v of U)P=clip(P,v);
 function walk(X,last,word){
  const d=word.length,r=5-d;counts[d]++;
  if(r===0){
   if(!X.length)throw Error("empty leaf "+mask+" "+word);
   if(!X.some(([a,b])=>cmp(a,b)<0))zero.push({mask,word});
   return;
  }
  let l=[0,1];
  for(let[a,b]of X)l=max(l,[b[0]*a[1]-a[0]*b[1],a[1]*b[1]]);
  if(l[0]<=0)throw Error("finite internal "+mask+" "+word);
  const B=fl(12*r*l[1],(7-r)*l[0]);
  if(B>3000)throw Error("arithmetic guard");
  if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,word]}
  let had=false;
  for(let v=last+1;v<=B;v++)if(!U.includes(v)){
   had=true;walk(clip(X,v),v,[...word,v]);
  }
  if(!had)fast++;
 }
 walk(P,0,[]);
}
console.log({counts,maxB,maxAt,fast,zero});

```
