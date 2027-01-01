# Transfer 720 (S6): strict harmonic peel and closed unbounded top-speed census

Logical index 3002, kind-pasteur:2026-07-05:S6. [Actual session receipt](https://github.com/eliottcassidy2000/math/commit/96c79a5e97461dbfa678b9b4acd16a1842ec27a8) reserves HYP-4112; read completed [LRCPeelCompression.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCPeelCompression.lean) through EOF. Its 24B compression explicitly takes citation LRCUpTo13 as a parameter. Here is an independent interval argument with improved bound and an exhaustive finite base / unbounded peeled-speed certificate. Not a Lean replay.

**Result.** For every 12 distinct positive integer speeds with second largest <=24, either the set is {1,...,12} or {2,4,...,24}, or it has M>=2/25. In particular the only exceptions are dilations of the arithmetic progression, with M=1/13. No restriction on the largest speed, no assumed minimum 1 or primitivity. The proof enumerates exactly 2,496,144 complementary 11-sets and visits 4,457,400 increasing-set recursion nodes, checking 187,126 possible peeled speeds. The maximal certified upper clock cap is 87 across this entire base census. Every complementary safe set has a positive-length interval by the actual exact replay, so the census does not need the source citation premise.

## Strict two-owner harmonic compression

Write beta=2/25. Let the 11-speed complement C have two largest speeds B>=D, and some time t at which all distances are >=m>beta (in particular m=1/12 under the source's lower-order citation). For each v in C let r_v={vt} in [m,1-m]. The maximal closed component of its beta-safe comb containing t is [t-(r_v-beta)/v, t+(1-beta-r_v)/v]. Intersect them to obtain the literal closed beta-safe component of C, with left and right half-lengths
    L=min_v (r_v-beta)/v, R=min_v (1-beta-r_v)/v.

If adjoining w removes every beta-safe time, a single OPEN bad tooth of w must contain this entire closed interval. Hence w(L+R)<2beta strictly: equality does not suffice because an endpoint is safe. If the two endpoint owners coincide at v, L+R=(1-2beta)/v >=(1-2beta)/B; w>B is then impossible since (1-2beta)>2beta. Otherwise distinct endpoint owners imply
    L+R >= (m-beta)(1/B+1/D).
Therefore w>B and M(C union {w})<beta force
    w < 2beta B D/[(m-beta)(B+D)].
For m=1/12, w<48BD/(B+D), strictly stronger than 24B for distinct B>D. This is an all-height necessary condition, conditional only on the complement witness. Notice the binding owners of the original max need not be the endpoint owners of the threshold component, so the proof uses actual interval endpoints rather than just peak slopes.

At a rational anchor t=a/q, select a signed residue e=w a/q-k. Exact coverage of this component by the centered tooth requires (-beta+wL)<e<(beta-wR). Equivalently the two rational endpoint tests are strict and refer to the SAME integer k. The [archived alignment-band criterion](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c) already used one-tooth midpoint bands on four loose bases at a different threshold. The new part is the strict two-owner bound and complete 11-base census through 24 with unbounded top.

## Exact finite certificate with no top cutoff assumption

Work on [0,1/2] by reflection. For each base speed v the closed beta-safe intervals are [(25k+2)/(25v),(25k+23)/(25v)] clipped at 1/2. Intersect sorted lists when appending a named speed; keep point intersections too. For every complementary C, each nontrivial interval of width a gives w < (4/25)/a by one-tooth containment. If the interval reaches 1/2, reflection doubles its physical width because the full component is symmetric there. Thus a certified finite cap W is the minimum of floor((4d-1)/(25n)) over positive rational widths n/d (double n for the central interval), with no reduction of the fraction required. Every remaining integral w>max C is checked for literal strict tooth cover of each interval: if [a/b,c/d], choose k=floor(wa/b+1/2), require 25|wa-kb|<2b and 25|wc-kd|<2d. Endpoint in same tooth is necessary and sufficient by convexity. A zero-width component is handled by the exact endpoint tests, not skipped.

The following replay uses only exact small integer cross-products, integer division with positive denominator (integer quotients computed by floor; operands below safe integer bounds), and closed containment. No finite speed assumption beyond the eleven retained speeds. It returns B=24, count=2496144, nodes=4457400, trials=187126, maxW=87, empty=0, and the two AP sets listed above. Smaller B=20 independently gives 167960 complementary sets and only the undilated AP.

```js
function scan(B){
 const intervals=Array.from({length:B+1},(_,v)=>{
   const x=[];if(v)for(let k=0;2*k<v;k++){
     let a=25*k+2,b=25*v,c=25*k+23,d=b;
     if(2*a>b)continue;
     if(2*c>b){c=1;d=2}
     x.push([a,b,c,d]);
   }return x;
 });
 function intersect(A,B){
   let a=0,b=0,out=[];
   while(a<A.length&&b<B.length){
     let x=A[a],y=B[b];
     let l=x[0]*y[1]>=y[0]*x[1]?x:y;
     let r=x[2]*y[3]<=y[2]*x[3]?x:y;
     if(l[0]*r[3]<=r[2]*l[1])out.push([l[0],l[1],r[2],r[3]]);
     let z=x[2]*y[3]-y[2]*x[3];if(z<=0)a++;if(z>=0)b++;
   }return out;
 }
 let count=0,trials=0,out=[],nodes=0,maxW=0,empty=0;
 function rec(s,i,A){
   nodes++;
   if(s.length===11){
     count++;if(!A.length){empty++;return}
     let max=s.at(-1),W=Infinity;
     for(let [a,b,c,d] of A){
       let num=c*b-a*d,den=b*d;if(2*c===d)num*=2;
       if(num>0)W=Math.min(W,Math.floor((4*den-1)/(25*num)));
     }
     if(!Number.isFinite(W))throw Error("zero width");
     maxW=Math.max(maxW,W);
     for(let w=max+1;w<=W;w++){
       trials++;
       if(A.every(([a,b,c,d])=>{
         let k=Math.floor((2*w*a+b)/(2*b));
         return 25*Math.abs(w*a-k*b)<2*b&&25*Math.abs(w*c-k*d)<2*d;
       }))out.push([...s,w]);
     }return;
   }
   for(let v=i;v<=B-(10-s.length);v++)
      rec([...s,v],v+1,intersect(A,intervals[v]));
 }
 rec([],1,[[0,1,1,2]]);
 return {B,count,nodes,trials,maxW,empty,out};
}
console.log(scan(24));
```

For the AP exception M=1/13 follows by the pigeonhole gap among 13 distinct points 0,t,...,12t on the circle, or a coincident pair; equality t=1/13. Dilating all speeds preserves M. This proves the exact classification with second largest <=24.

Historical lenses:
- [Dyadic gapped omission rank by interval intersections](https://github.com/eliottcassidy2000/math/commit/f237ea299a5b1e6a0690496b9db5ce04ea360a42): actual intervals replace exponential named chain enumeration.
- [Clipped hard phase threshold kernel](https://github.com/eliottcassidy2000/math/commit/36ae5d68a3a924296e69f22d69c8aff7cd5db817): strict and closed endpoints differ, and mirrored wrap seams must be handled rather than ignored.
- [Original one-tooth CRT band confinement](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c): explicit prior geometric mechanism.
The [Gilbreath isometry-key replay](https://github.com/eliottcassidy2000/each-problem/commit/1e7d989dd3ed4201258189665e39128f25ad6de3) likewise preserves interval boundary data rather than treating compressed state counts as a proof about all configurations. The [inverse sector certificate](https://github.com/eliottcassidy2000/each-problem/commit/9969464c4c147b395e6ab7402bf8516107c5f35d) supplies the complementary question of which named phase cell certifies individual necessity, not only aggregate coverage.

Next: bound the second largest uniformly or prove the physical one-tooth bands incompatible away from the progression; present finite classification alone does not establish the unbounded LRC or spectral-gap conjecture.
