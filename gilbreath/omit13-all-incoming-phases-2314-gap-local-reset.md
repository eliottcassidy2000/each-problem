# Omit 13: any number of changes and all starting phases on a local 2,314-gap tape

The [omit-17 counterexample](https://github.com/eliottcassidy2000/each-problem/commit/b8eb6591d83bb5858373093d8e49e79e2e58bbed) lies inside the interval from 191889059 through 191933647. Consider the 2,315 consecutive primes **in** this closed interval (the last prime is 191933603). Use only their 2,314 half-gap parity and upper dyadic-bin observations. For each observed value v retain every positive integer a congruent to v modulo 2 with t/2 < a ≤ t, where t is the least power of two ≥ v. Add 2a to the running endpoint. The initial endpoint and every subsequent endpoint must be prime to

    G = 3 · 5 · 7 · 11 · 17 · 23 = 451605.

Neither endpoint is pinned. There is no limit on displacements or their number. All phases modulo G are included; each can be lifted to an arbitrarily large positive odd start, even with a prescribed residue mod 4.

**Finite theorem.** For all such phase/word pairs, every one of the 2,076 length-239 windows has row-238 apex at most one. The sole possible nonbinary row-237 event is value 2 ending at half-gap index 1282 (zero-based, actual right prime 191913703), and it occurs. This is a sharp depth for the segment. It does not prove that the omitted guard is redundant globally or prove Gilbreath. It is a local variant of the [four-extra-prime prefix test](https://github.com/eliottcassidy2000/each-problem/commit/261a631dbc8608a789046a5c2f56b1096652060c), with **three** extras and arbitrary entry, including choices unrealizable as prime tapes.

## Exact phase synchronization

Run the forward endpoint automaton from all 168960 unit phases. Its first singleton is after 92 gaps. The final set is a singleton too. Prune backwards only phases admitting no continuation through the specified observations. Now the viable phases first coincide after just **five** gaps; the largest viable set has size 10. At entry its full list, as differences from the actual start modulo G, is

    −72, −60, −52, −48, −28, −16, 0, 8, 20, 24.

A single endpoint does not reset the already accumulated differences. For that reason the next pass carries the entire rightmost column from depth 0 through 237 along with each viable phase. Appending a gap takes the absolute difference between the new value and the old column, iterating downwards. Emit the value at depth 238 before dropping it; it is unnecessary for any later depth-238 test. Equal states have identical futures by induction, including multiplicities via addition. Backward viability guarantees every emitted event has an extension. Across the nonempty prefixes the peak is 1,696 states and their sizes sum to 170,740. The total count of (start residue, word) pairs is

    1222960369492038546182059029512329274978324398688477166136294428452303824651080595080983784978924416532480000000000000000000000000

This counts neither distinct prime lists nor distinct apex values. A second run dropping the binary tail of each stored column and reconstructing it by forced parity gave the same counts.

## Reproducible full-column check (JavaScript)

The segmented sieve uses all possible divisors through the square root. The byte array is safe: every admissible initial value is at most 128 here, and absolute differences cannot enlarge the maximum. The code restricts the viability search **only** by the allowed phases and true bin/parity data, not a physical shift limit. No floating-point counts are used.

~~~js
const run = (gs=[3,5,7,11,17,23])=>{
const lo=191889059,hi=191933647,s=new Uint8Array(hi-lo+1);for(let i=2;i*i<=hi;i++)for(let j=Math.ceil(lo/i)*i;j<=hi;j+=i)s[j-lo]=1;
let P=[];for(let x=lo;x<=hi;x++)if(!s[x-lo])P.push(x);
let G=gs.reduce((v,p)=>v*p,1),n=P.length-1;
let A=[new Set()],first=-1,opts=[];
for(let x=0;x<G;x++)if(gs.every(p=>x%p))A[0].add(x);
for(let i=0;i<n;i++){
 let v=(P[i+1]-P[i])/2,t=2**Math.ceil(Math.log2(v)),S=new Set(),O=[];
 for(let a=1;a<=t;a++)if(2*a>t&&!(1&(v-a)))O.push(a);
 opts.push(O);
 for(let x of A[i])for(let a of O){let y=(x+2*a)%G;if(gs.every(p=>y%p))S.add(y)}
 A.push(S);if(S.size===1&&first<0)first=i+1
}
let sizes=A.slice(0,first+1).map(S=>S.size),ends=A[n].size;
for(let i=n-1;i>=0;i--)for(let x of A[i])if(!opts[i].some(a=>A[i+1].has((x+2*a)%G)))A[i].delete(x);
let early=A.findIndex(S=>S.size===1);let starts=[...A[0]].map(x=>x-P[0]%G);
if(opts.some(O=>O.some(a=>a>128)))throw Error('capacity');
let ref=[],counts=new Map(),d=new Map(),newMax=-1,peak=0,sum=0,flags=[];
for(let x of A[0])d.set(x,new Map([['',1n]]));
let buff=new Uint8Array(239);
for(let i=0;i<n;i++){
 let R=[(P[i+1]-P[i])/2];for(let j=0;j<Math.min(i,238);j++)R.push(Math.abs(R[j]-ref[j]));
 let D=new Map(),m=0;
 for(let [x,H] of d)for(let g of opts[i]){
  let y=(x+2*g)%G;if(!A[i+1].has(y))continue;
  if(!D.has(y))D.set(y,new Map());let L=D.get(y);
  for(let [key,c] of H){
   let z=g,p=0;
   for(let j=0;;j++){
    buff[j]=z;
    if(z>=2){p=j+1;if(j>newMax)newMax=j}
    if(j===238||j===i)break;
    z=Math.abs(z-(j<key.length?key.charCodeAt(j):ref[j]%2))
   }
   if(p>=238)counts.set(i+':'+buff[237],1);
   if(p>=239)throw Error('not binary at '+i);
   let a=String.fromCharCode(...buff.subarray(0,Math.min(i+1,238)));if(!L.has(a))m++;
   L.set(a,(L.get(a)||0n)+c)
  }
 }
 peak=Math.max(m,peak);sum+=m;d=D;ref=R
}
let count=0n;for(let H of d.values())for(let c of H.values())count+=c;
return {early,G,n,first,ends,starts,maxViable:Math.max(...A.map(S=>S.size)),peak,sum,newMax,spots:[...counts.keys()],total:String(count)}
};
console.log(run());
~~~
