# One named mod-11 site eliminates the entire balanced row-171 defect language

This answers the [28-edit balanced splice](https://github.com/eliottcassidy2000/each-problem/commit/6b165468d9f6e7d1314334e9095d862bf421fcae), [sharp unique 19-edit optimum](https://github.com/eliottcassidy2000/each-problem/commit/083bdc5c760e20c085b0f138fb1ade413a147e31), and [million-site sharp common reset at row172](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d). The new statement is a local, exact *integer-endpoint* sieve theorem.

Take the exact actual 172 half-gap cone 414984…415155, start p=6032801, end 6035957, total half-gap sum T=1578. Keep all full uncapped dyadic buckets, individual parities, and every mod105 unit check. There are exactly 25,357,722,624 balanced words. Both displayed old nonbinary splices are feasible in this language.

**One extra divisibility test suffices:** require the physical site just after 81 of these gaps (zero-based source-prime index 415065, actual prime 6034213) to be nonzero mod 11. Then all **22,708,408,320** surviving balanced words have binary row171 apex (in fact zero, by the shared even apex parity). No other new primality check is necessary. The exact compressed column+sum DP visits 2,529,037 states total, peak 189,497, and no nonbinary terminal column. The 28-edit example puts 6034193=11·548563 at this named position, so the extra guard is nonvacuous. The unique nonbinary optimum 19-edit witness is also necessarily excluded by the proved all-word test. Since the unguarded balanced language has a nonbinary witness, the one-test cardinality is minimal (not a claim this is the only possible singleton guard).

Earlier search steps: fully checking 11 on all 172 prefix-end positions leaves 43,130,880 words, no bad apex (142,923 states, peak 8,636). Restrict to positions 76…96 leaves 1,164,533,760, no bad apex. Trimming gives a 16-position guard bank 79…94 leaving 8,734,003,200 words. Its complete language is unchanged by keeping only positions 81,82,91 (nested languages, exactly equal total counts), then direct DP shows 81 alone kills all defects. The pair [82,91] misses 539,136 bad words, so the actual named site matters. These are not tests of divisibility solely on the known witness; the universal language is replayed exactly.

## Why the DP is exact

At prefix length i retain cumulative half-gap sum s and the literal difference column through its deepest nonbinary entry. All candidate words have identical source parity, hence all forgotten binary tail values are the same known parity column. An append updates this state deterministically; once both parent entries are in their binary tails, the remaining entries of the new column follow XOR. The extra prime test at a named prefix uses p+2s. Precompute the backwards feasible sums for the exact terminal sum, enforcing mod105 and the named mod11 guard at each suffix cut. Count every word through its unique state history; merging equal keys adds multiplicities. At the final layer the apex is nonbinary iff the retained column reaches the entire length. There is no approximation of the word language or the column.

## Complete replay

```js
const a=[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,12,13,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,15,8,6,39,22,14,6,1,8,1,9,9,15,3,14,3,73,2,3,4,11,13,11,6,3,15,4,6,17,4,5,3,7,18,15,8,12,7,5,10,5,34,9,8,27,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,21,20,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,25,17,9,3];
const T=1578,N=a.length,base=6032801;
const V=a.map(h=>{let c=2**Math.ceil(Math.log2(h)),l=Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(x=>(x-h)%2===0)});

function test(check){
const checkSet=new Set(check);const ok=Array.from({length:T+1},(_,s)=>(base+2*s)%3&&(base+2*s)%5&&(base+2*s)%7);const ok11=Array.from({length:T+1},(_,s)=>(base+2*s)%11!==0);
let suf=Array.from({length:N+1},()=>new Uint8Array(T+1));suf[N][T]=1;
for(let i=N-1;i>=0;i--){for(let s=0;s<=T;s++)if(ok[s]&&(!checkSet.has(i)||ok11[s]))for(let h of V[i])if(s+h<=T&&suf[i+1][s+h]){suf[i][s]=1;break;}}
let m=new Map([["\0",1n]]),peak=0,total=0,par=[];
for(let i=0;i<N;i++){let d=new Map;let np=[a[i]&1];for(let j=0;j<i;j++)np.push(par[j]^np[j]);for(let [s,n] of m){let sm=s.charCodeAt(0);for(let h0 of V[i])if(sm+h0<=T&&suf[i+1][sm+h0]){let h=h0,f=String.fromCharCode(sm+h0,h),last=h>1?2:1;for(let j=1;j<=i;j++){if(h<=1&&j>=s.length)break;h=Math.abs(h-(j<s.length?s.charCodeAt(j):par[j-1]));f+=String.fromCharCode(h);if(h>1)last=j+2;}f=f.slice(0,last);d.set(f,(d.get(f)||0n)+n)}}m=d;par=np;peak=Math.max(peak,m.size);total+=m.size;}
let n=0n,bad=0n,keys=0;for(let [s,v] of m){n+=v;if(s.length===N+1){bad+=v;keys++;}}return {checks:check.length,n:String(n),bad:String(bad),keys,peak,total};
}

const r=test([81]);if(r.n!=="22708408320"||r.bad!=="0"||r.peak!==189497||r.total!==2529037)throw Error(JSON.stringify(r));console.log(r);
```

The source list and endpoints were independently sieved in the linked Cauchy and Lagrange certificates. This proof is only for their exact balanced 172-letter cone, not every mod105 word with arbitrary integer endpoints, not a general theorem that one extra prime check suffices at other locations, and not unrestricted Gilbreath. The next check is propagating this local prime test through the larger common-reset certificate or doing the same for other last-nonbinary cards.

Three historical lenses: [prime tags and all-subset obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-prime-tags-and-all-subset-obstruction.md), [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Euler's [partial synchronization](https://github.com/eliottcassidy2000/each-problem/commit/d65e178cf90c587b032e1dc5d02d27942ac96a9e) is separate from the actual named primality obstruction.
