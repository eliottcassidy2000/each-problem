# Six-outlier far tail at 440 by physical pair overlap

Improves the [471 far-tail certificate](https://github.com/eliottcassidy2000/each-problem/commit/053fd0d726910f61888a07a927bd3a8d5ed86a2b). For any six-element core P within {1,...,12}, and any six distinct integer outliers at least **440**, the maximum of the minimum distance to an integer is strictly greater than 2/25. No assumption on outlier ratios, offsets, or common phase is made. This is not closure of the full sixth-radius case.

For each core use either its full good set E at threshold 2/25 or its longest good component. For each outlier w let B_w be its bad set intersected with E. In units of |E|, the predecessor gives exact marginal mass via its periodic primitive, with tail envelope 4/25 + (#components)·84/(625 w |E|). Upper-round each capacity to integer millionths. A possible cover by six distinct speeds requires each of its speeds to have rounded capacity at least one million minus the sum of the five largest available capacity upper bounds. Initialize the largest-capacity bank with six copies of the tail envelope beyond 4000 and then scan the physical candidates 440 through 4000. This controls the infinitely many unused candidates even with repeated envelope entries; they only give an upper bound. For either E choice whose six largest bounds already total strictly below one million, no pair check is needed.

There are 13 remaining core shapes. Their necessary individual threshold is strictly above 4/25, so the decreasing tail envelope bounds every candidate from above; extend the scan until the rounded envelope itself drops below that threshold. At most 129 candidates survive on a core. Sort by marginal capacity. In each increasing-index branch, add the capacities of the next highest candidates for a rigorous upper bound on the eventual sum. Subtract the largest lower-rounded measured pair intersection among already chosen candidates. This is valid pointwise: for any fixed pair its intersection was counted twice in the marginal sum, and removing that one count still majorizes the union. No independence assumption enters. The exact physical pair intersection is measured by a two-pointer merge of the two bad-tooth banks, then clipped to E. Use grid Luv, L=693000, for two integer speeds u,v; all endpoints are integral since L is divisible by 25. All branches on the 13 shapes close after just 23 pair evaluations.

Positive uncovered measure implies a point strictly above the threshold, because the equality walls for finitely many speeds form a null set. This is a finite rigorous certificate for all outliers at least 440, not a claim that 440 is sharp.

## Replay arithmetic

All geometric endpoints, primitive numerators and denominators are safe integers; the pair-grid assertions verify this in the inner loop. The only floating operations in the bound comparisons are conversion of a nonnegative rational n/d≤1 to integer millionths. The error of the two binary64 operations (division and multiplication by 10^6) is <10^−8 in the scaled value. The directed cushion 10^−6 covers it, including the rounding in the final addition/subtraction. All subsequent comparison totals are integers. For a completely rational variant replace U and D by ceiling and floor of BigInt(Q)*BigInt(n)/BigInt(d) respectively; that can only tighten the bounds. No tolerance is used to accept a zero margin.

```javascript

const L=693000,Q=1000000,N=440;
function U(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0||n>d) throw Error("unsafe upper");return Math.ceil(Q*(n/d)+1e-6)}
function D(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0||n>d) throw Error("unsafe lower");return Math.max(0,Math.floor(Q*(n/d)-1e-6))}
function good(P){let A=[[0,L]];for(let w of P){let B=Array.from({length:w},(_,i)=>[(25*i+2)*(L/(25*w)),(25*i+23)*(L/(25*w))]);A=A.flatMap(([a,b])=>B.map(([c,d])=>[Math.max(a,c),Math.min(b,d)]).filter(([a,b])=>a<b))}return A}
function F(x){let q=Math.floor(x/L),u=x%L;return 4*L*q+Math.min(2*L,25*u)+Math.max(0,25*u-23*L)}
function bank(A){
 const M=A.reduce((s,[a,b])=>s+(b-a),0);
 const env=w=>U(100*w*M+84*A.length*L,625*w*M);
 const cap=w=>U(A.reduce((s,[a,b])=>s+F(w*b)-F(w*a),0),25*w*M);
 let W=4000, top=Array(6).fill(env(W+1)),vals=[];
 for(let w=N;w<=W;w++){let q=cap(w);vals.push([q,w]); if(q>top[5]){top[5]=q;top.sort((a,b)=>b-a)}}
 return {M,A,env,cap,W,vals,top,six:top.reduce((a,b)=>a+b,0)};
}
function certify(b){
 let {M,A,env,cap,W,vals,top,six}=b;
 if(six<Q)return null;
 const T=Q-top.slice(0,5).reduce((a,b)=>a+b,0);
 if(T<=160002)throw Error("no finite threshold");
 for(let w=W+1;env(w)>=T;w++) vals.push([cap(w),w]);
 let list=vals.filter(a=>a[0]>=T).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
 let cache=new Map();
 function pair(u,v){
  let key=u+" "+v;if(cache.has(key))return cache.get(key);
  let X=L*u*v,S=X/25,idx=0,ans=0;
  if(!Number.isSafeInteger(X)||!Number.isSafeInteger(S/u)||!Number.isSafeInteger(S/v))throw Error("unsafe tooth grid");
  let i=0,j=0;
  while(i<=u&&j<=v){
   let [l,h]=[Math.max(0,(25*i-2)*(S/u),(25*j-2)*(S/v)),Math.min(X,(25*i+2)*(S/u),(25*j+2)*(S/v))];
   if(l<h){while(idx<A.length&&A[idx][1]*u*v<=l)idx++;for(let k=idx;k<A.length&&A[k][0]*u*v<h;k++)ans+=Math.max(0,Math.min(h,A[k][1]*u*v)-Math.max(l,A[k][0]*u*v));}
   if((25*i+2)*(S/u)<(25*j+2)*(S/v))i++;else j++;
  }
  let v0=D(ans,M*u*v);cache.set(key,v0);return v0;
 }
 let nodes=0,stk=[];
 function search(i,s,p){nodes++;let need=6-stk.length;if(!need){if(s-p>=Q)throw Error("undischarged");return;}
 for(let j=i;j+need<=list.length;j++){
  let up=s;for(let k=0;k<need;k++)up+=list[j+k][0];if(up-p<Q)break;
  let [cap,w]=list[j],m=p;for(let u of stk)m=Math.max(m,pair(u,w));if(up-m<Q)continue;
  stk.push(w);search(j+1,s+cap,m);stk.pop();
 }}
 search(0,0,0);return {candidate:list.length,pairs:cache.size,nodes};
}
let scanned=0, residual=0,pairs=0,max=0,details=[];
for(let mask=0;mask<4096;mask++){
 let P=Array.from({length:12},(_,i)=>i+1).filter((_,i)=>mask>>i&1);
 if(P.length!==6)continue;
 const A=good(P),long=A.reduce((a,b)=>b[1]-b[0]>a[1]-a[0]?b:a);
 let b1=bank(A),b2=bank([long]),b=b1.six<=b2.six?b1:b2;
 const r=certify(b);
 if(r){residual++;pairs+=r.pairs;max=Math.max(max,r.candidate);details.push({P,...r});}
 scanned++;
}
console.log(JSON.stringify({scanned,residual,pairs,max,details}));

```

## Related mechanisms

- [Historical hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) multiply after a scale-separation bound; the present method instead reads one physical pair, allowing arbitrary ratios.
- [Corrected Hamilton second moment](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) cannot drop the named conflicting overlap. Here a single measured overlap gives the exact direction needed to charge the union.
- [Filtered Mondrian contact cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) prune to the small residual before applying physical constraints; here most core shapes need no overlap read at all.
- The [joint phase quotient](https://github.com/eliottcassidy2000/each-problem/commit/f7bee4120faf3fcb376d0f9134aa0c322f3ace91) and [marked phase atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cyclic-clocks/marked-phase-deficit-and-grid-shift-euclid.md) distinguish actual pair coherence from two marginal orders.
