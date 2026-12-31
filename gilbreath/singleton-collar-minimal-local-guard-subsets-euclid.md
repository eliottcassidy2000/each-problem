# Local minimal guard subsets on the 16M singleton collars

Extends [Cauchy's complete singleton collar census](https://github.com/eliottcassidy2000/each-problem/commit/50e8ade3c6ed27f6d474b4a65cb943b8c9bc4ec1) and [Hadamard's full-residue criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798750112579109). The new read is adaptive to the actual incoming prime-only endpoint frontier, not all possible translations of the collar or arbitrary guard-only language.

At the start i of a maximal singleton collar (half-gaps 1,2,3,4, p_i>7), every live alternative is p_i+delta with positive delta a multiple of 4. Inside the collar every allowed step is literal, so that branch continues as p_j+delta. For every named guard q, let tau_q(delta) be the first j-i>=1 with q dividing p_j+delta, or infinity. Then the exact guard-only reset time for guard subset S and incoming offsets E is max_(delta in E) min_(q in S) tau_q(delta). This follows from the literal translation; independent branch survival is a conjunction of local nondivisibility tests and hence no optimization relaxation is involved. Minimize first cardinality of S and then reset time, using increasing bitmask order for remaining ties. The true physical prime-only death time is at most the guard certificate time, since larger divisors can kill sooner.

## Exact full 16M replay

Same prime sieve and parity/ceiling-bucket dynamic, no terminal pin. Independent outputs: last 310248343, transitions 19417859, pinned prefixes 14588626, maximum displacement 172, final offsets 0 and 4. Same 3487 full {3,5,7} collars, of which 1837 enter nonpinned.

New minimum guard-cardinality distribution over those 1837:
- exactly 1832 require only ONE of {3,5,7} to certify death of all entering alternatives by the end;
- exactly five need TWO; none need all three.
With minimal-cardinality-first, then shortest prefix, then bitmask tie, chosen masks {3}, {5}, {3,5}, {7}, {3,7}, {5,7}, {3,5,7} have counts 602,832,1,398,3,1,0 respectively. The selected single guard certifies the *actual first reset time* for 1111 collars.
Using all three guards, certified first-reset time histogram for 1..7 gaps is 843,504,284,182,17,5,2. The excess over literal prime-only first reset has histogram 0..6: 1509,221,34,61,9,1,2. Thus all three small guards are sharp in time on 1509 collars, but sometimes substantially lag the actual death.

A six-gap excess witness at zero-based index 119058: actual primes 1570061,1570067,1570073,1570081,1570087,1570091,1570097,1570099; incoming offsets 12,36. Both actual translated endpoints die at the first step, but {3,5,7} only certifies both by gap 7; guard 5 alone suffices, none of guard 3 or 7 suffices alone. This is a named local difference between actual prime validation and small-divisor certification.

## Replay (JavaScript)
```js
const N=1<<24,limit=311000000;let b=new Uint8Array(Math.ceil(limit/16));
const test=n=>((b[n>>>4]>>((n>>>1)&7))&1)===0;
for(let p=3;p*p<limit;p+=2)if(test(p))for(let j=p*p;j<limit;j+=2*p)b[j>>>4]|=1<<((j>>>1)&7);
let P=new Uint32Array(N+2000),n=0;for(let p=3;n<P.length&&p<limit;p+=2)if(test(p))P[n++]=p;
if(n!==P.length)throw Error("sieve");
let cur=[0],tr=0,pins=0,full=0,live=0,maxOffset=0,distrib=[0,0,0,0],bankCounts=Array(8).fill(0),earlyHist={},extraHist={},maxDiff=0,witness=null,oneFast=0;
for(let i=0;i<N;i++){
 let g=(P[i+1]-P[i])/2;
 if(g<=4 && P[i]>7 && (i===0||P[i-1]<=7||P[i]-P[i-1]>8)){
   let end=i;while(end<N && P[end+1]-P[end]<=8)end++;
   let mask=[0,0,0];for(let j=i;j<=end;j++)for(let z=0;z<3;z++)mask[z]|=1<<(P[j]%[3,5,7][z]);
   if(mask[0]===6&&mask[1]===30&&mask[2]===126){full++;
     let deltas=cur.filter(d=>d>0).map(d=>4*d);
     if(deltas.length){live++;let deaths=deltas.map(d=>{for(let j=i+1;j<=end;j++)if(!test(P[j]+d))return j-i;throw Error("alive")});let actual=Math.max(...deaths);
       let costs=Array(8).fill(Infinity);
       for(let S=1;S<8;S++){let m=0;for(let d of deltas){let f=Infinity;
         for(let j=i+1;j<=end;j++){let hit=false;for(let z=0;z<3;z++)if((S>>z&1)&&((P[j]+d)%[3,5,7][z]===0))hit=true;if(hit){f=j-i;break}}
         m=Math.max(m,f)}costs[S]=m;
       }
       let min=4,chosen=0;for(let S=1;S<8;S++)if(costs[S]<Infinity){let pop=(S&1)+((S>>1)&1)+((S>>2)&1);if(pop<min||(pop===min&&costs[S]<costs[chosen])){min=pop;chosen=S}}
       if(!chosen||costs[7]<actual)throw Error("invalid");
       distrib[min]++;bankCounts[chosen]++;if(min===1&&costs[chosen]===actual)oneFast++;
       earlyHist[costs[7]]=(earlyHist[costs[7]]??0)+1;
       let diff=costs[7]-actual;extraHist[diff]=(extraHist[diff]??0)+1;
       if(diff>maxDiff){maxDiff=diff;witness={i,end,primes:[...P.slice(i,end+1)],deltas,actual,costs:costs.map(x=>Number.isFinite(x)?x:null)}}
     }
   }
 }
 let U=1;while(U<g)U*=2;let L=g===1?1:U/2+1,next=[];
 for(let h=L+(L%2!==g%2?1:0);h<=U;h+=2)for(let d of cur){let e=d+(h-g)/2, p=P[i+1]+4*e;if(p<3||p>=limit)throw Error("range");if(test(p)){tr++;if(!next.includes(e))next.push(e)}}
 next.sort((a,b)=>a-b);cur=next;if(cur[0]!==0)throw Error("lost prime");if(cur.length===1)pins++;maxOffset=Math.max(maxOffset,4*cur.at(-1))
}
console.log({last:P[N],tr,pins,maxOffset,final:cur,full,live,distrib,bankCounts,earlyHist,extraHist,maxDiff,witness,oneFast});
```

## Limits
The full-residue guard bank acts universally against any incoming displacement smaller than its product barrier, whereas these one- or two-guard certificates only apply to the actual named finite frontier. This does not replace the 16M row238 global finite guard-bank problem, establish its minimum guard count, or bound any hypothetical infinite alternative's drift. No proof of the actual Gilbreath conjecture follows.

Archive links: [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), [state-independent synchronizer](https://github.com/eliottcassidy2000/math/commit/44aed1729eb0c1af259b62a4f60572cd664ac171), [finite-height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
