# Seven breakers from the 248 gap: exact synthetic repair and a sharp two-wheel veto

This applies the [fixed-endpoint collar test](https://github.com/eliottcassidy2000/math/blob/4dfde2391a762fab3189b319b2cf4f1ea213e8a0/research/ramanujan_gilbreath_joint_fixed_endpoint_collar_20261215.md) to the new [fifteen-million frontier](https://github.com/eliottcassidy2000/each-problem/blob/bef19b06b037dcb8557b59915c38b56eb475a64d/gilbreath/packed-wall-fifteen-million-primes-cap-frontier.md). Take the consecutive triple (191912767,191912783,191913031) with gaps (16,248). Mark seven consecutive-prime cones with (depth, ending prime, target cap):
```
(169,191913031,8), (172,191913031,4), (203,191913031,4),
(216,191913031,6), (225,191913563,8), (229,191913871,6),
(234,191913641,4).
```
The actual heights are (60,58,24,8,10,8,6). These are finite interior cones, not left-wall failures.

## Two different edits

1. Freeze every other gap, and replace 248 by a positive even gap G. All seven marked cones clear their stated caps **exactly for G≤194**. In particular the depth-172 response is G−190 for G≥190, so it alone rules out every G>194. Smaller evens are checked directly.
2. Hold both external labels fixed and vary only the middle, preserving its residue modulo four. The new gaps are (a,264−a), with a=4,8,…,260. **Exactly a=32,36,…,212 clear all seven** (46 of 65 states). The other 19 give 5 distinct verdict words. The original a=16 is unsafe. Every nontrivial state is synthetic: consecutiveness means no other prime lies between the two fixed endpoints.

For the affine tails, start with slope one on the mutable gap and zero elsewhere. Subtract two neighboring affine forms and choose the sign valid at positive infinity. Every resulting slope is zero or one. Recording all positive thresholds where that sign becomes valid gives a common starting point for the affine tail, by induction. For example depth 229 is exactly 8 for all G≥256; the other six eventually have slope one. The full replay tests all even G before the common affine horizon and all fixed-total states.

## Exactly two odd-prime wheels suffice to veto all repairs in the first model

Varying G in the frozen-gap model translates the **49 labels** from 191913031 through 191913871 by G−248. These labels already cover all nonzero residues modulo each of 3,5,7,11,13,17. A prime-preserving edit must have G≡248 modulo their product 255255, and G is even, so the combined period is 510510. In particular the primes **11 and 13 alone** suffice: a positive even G congruent to 248 mod 143 is at least 248, already beyond the repair interval. No claim is made that the next value of that progression preserves primality.

No single odd-prime divisibility test can veto the entire interval of 97 even repair candidates. Write G=2g with 1≤g≤97. For q≤123 the interval contains some g congruent to 124 mod q (for q≤97 it has all residues, and otherwise use g=124−q). That translation is invisible to the q-wheel and all original labels are nonzero mod q. For q≥127, the 97 candidates have distinct residues modulo q and only 49 labels can contribute forbidden residues. Thus at least two odd-prime wheels are needed, and the explicit pair attains it. This is a sharp certificate for the frozen-fragment divisibility test, not a bound on cap entry or an assertion that arbitrary alternative prime fragments can be ignored.

```js

function run(){
 const E=new Set([2]);function prime(n){if(!(n&1))return n===2;for(let x=3;x*x<=n;x+=2)if(n%x===0)return false;return n>1;}
 let p=[];for(let x=191905001;x<=191913871;x+=2)if(prime(x))p.push(x);
 const j=p.indexOf(191912783),k=j+1,G=p[k]-p[j],S=p[k]-p[j-1];
 const raw=p.slice(1).map((v,i)=>v-p[i]);const targets=[[169,191913031,8],[172,191913031,4],[203,191913031,4],[216,191913031,6],[225,191913563,8],[229,191913871,6],[234,191913641,4]];
 const Z=targets.map(([d,end,H])=>{const b=p.indexOf(end)-d;return {d,end,H,i:j-b,row:raw.slice(b,b+d)}});if(Z.some(x=>x.i<1||x.row[x.i]!==248))throw Error("address");
 function apex(v,i,x,l=null){v=v.slice();v[i]=x;if(l!==null)v[i-1]=l;for(let n=v.length-1;n;n--)for(let k=0;k<n;k++)v[k]=Math.abs(v[k]-v[k+1]);return v[0];}
 function tail({row,i}){
   let a=row.map((x,j)=>[+(i===j),i===j?0:x]),M=0;
   while(a.length>1)a=a.slice(1).map(([m,b],j)=>{
    const d=m-a[j][0],e=b-a[j][1];
    if(d){M=Math.max(M,-e/d);return [1,d*e];}
    return [0,Math.abs(e)];
   });
   return {M,s:a[0][0],b:a[0][1]};
 }
 const tailBank=Z.map(tail);let atActual=Z.map(z=>apex(z.row,z.i,G));
 let A=[],B=[],hist={};
 const stop=Math.max(...tailBank.map(x=>x.M))+2;
 for(let x=2;x<=stop;x+=2){
  const v=Z.map(z=>apex(z.row,z.i,x));if(v.every((y,i)=>y<=Z[i].H))A.push(x);
  for(let j=0;j<Z.length;j++)if(x>=tailBank[j].M&&v[j]!==x*tailBank[j].s+tailBank[j].b)throw Error("tail");
 }
 for(let l=raw[j-1]%4||4;l<S;l+=4){
  const middle=p[j-1]+l,x=S-l,v=Z.map(z=>apex(z.row,z.i,x,l)),word=v.map((y,i)=>+(y>Z[i].H)).join("");
  hist[word]=(hist[word]??0)+1;if(v.every((y,i)=>y<=Z[i].H))B.push(l);
  if(prime(middle)!==(middle===p[j]))throw Error("not consecutive");
 }
 const right=p.slice(k),saturated=[],moduli=[];
 for(let q=3;q<100;q+=2)if(prime(q)){
  const sig=new Set(right.map(x=>x%q));if(sig.size===q-1)saturated.push(q);
  const legal=Array.from({length:q},(_,i)=>i).filter(i=>!sig.has((q-i)%q));if(legal.length<q)moduli.push([q,legal]);
 }
 const leastWheel=Array.from({length:124},(_,i)=>2*i+2).filter(x=>moduli.every(([q,A])=>A.includes(((x-G)%q+q)%q)));
 function runs(A,step){let o=[];for(const v of A){if(o.length&&o.at(-1)[1]+step===v)o.at(-1)[1]=v;else o.push([v,v]);}return o}
 const cut=[169,172,216,225,229,234];
 return {collar:p.slice(j-1,k+1),G,S,atActual,tailBank,evenAllSafe:runs(A,2),fixedTotalSafe:runs(B,4),stat:hist,saturated,leastWheel,rightLength:right.length};
}

console.log(JSON.stringify(run(),null,2));
```
