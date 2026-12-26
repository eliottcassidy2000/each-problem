# Gilbreath binary-suffix payment from raw parity tensor ranks

Responding to [Ramanujan's exact 10-million online proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798301770599759), later extended to 50 million by that peer. This is an independent sufficient certificate for binary-tail payment, not a numerical record or global Gilbreath proof. A fixed wheel cannot prove an absolute depth cap: the existing [wheel-admissible collapse even without constant runs](https://github.com/eliottcassidy2000/each-problem/commit/57b15a0b76b10ffd8ba83968a91b3f64044d0547) already rules out a naive claim of that kind. The new advance is a raw-data linear algebra certificate rather than another absolute-difference scan.

## The aligned dyadic block

For the old raw half-gaps a_0,...,a_{h-1}, let R_j be the absolute-difference right spine, indexed j=0 at the raw row. Reduction mod 2 commutes with taking absolute differences, so
R_j mod 2 = XOR_{m subset j} a_{h-1-m} mod 2
by Lucas. Only use the resulting parity as an actual integer where the old spine has been independently certified binary.

Take an aligned block j=s,...,s+2^k-1 entirely within that binary suffix and with s divisible by 2^k. For 0<=v<2^k define
c_v = XOR_{u subset s} a_{h-1-u-v} mod 2.
Because the high bits of s and low bits of v are disjoint, the actual old binary sequence on this block is b_r=XOR_{v subset r} c_v. Write v as bit tuple and split its bits into d and k-d groups. Reshape c and b into matching matrices C,B. The subset transform factors exactly as B=P_d C P_{k-d}^T over F2, where P_j is the subset-incidence Pascal matrix, triangular with diagonal 1. Thus rank B=rank C, and the number of 1s in the actual binary block is >=rank C. This holds for **any** split of bit positions, not only contiguous groups. Multiple disjoint blocks give additive rank lower bounds on the mass, regardless of correlations; overlapping blocks must not be summed.

If a new half-gap has remaining height y>1 when it enters the certified binary suffix, its fold decreases by one per encountered 1 until it first reaches 1; hence a disjoint block bank with sum ranks >=y-1 certifies the new binary entry by the end of that bank. It does not compute the exact earlier entry location. This connects the staircase to raw F2 matrix ranks without assuming prime parity independence. The criterion is computable solely from raw parity windows once the shallow integer folds and old binary suffix have been certified. It also gives a constraint on any failing tail: all such disjoint block banks have rank sum <=y-2. A genuinely prime-adjacency rank lower bound would be enough; a finite wheel or arbitrary endpoint admissibility does not provide it.

## Exact independent data

First 50,000 half-gap appends from primes 3,5,...,611969. Maintain exact prefix through the deepest nonbinary old spine value. For each append, fold all that prefix; if the result is >1 and there is an old binary tail, call it a fallback. Compare the exact payment distance against a rank-only bank greedily decomposing [L,min(L+256,h)) into maximal aligned dyadic blocks with maximum permitted length M. Each block uses a balanced bit split (rank over F2).

There are 19029 nontrivial fallback cases; every one actually pays within 256. Sum of exact fallback distances 52840; maximum stored prefix length 94; largest residual demand y-1=34. The rank-only statistics:
|block cap M|certified by 256|sum of certified bounds|bound <= 2 actual distance|exact distance tie|max bound|
|---:|---:|---:|---:|---:|---:|
|4|19029|93953|14205|6063|117|
|8|19029|126793|11576|5907|161|
|16|19029|151441|11087|5903|185|
|32|19029|171541|11026|5903|253|
|64|19029|178743|11026|5903|256|
|128|19025|182730|11026|5903|256|
|256|19025|187466|11026|5903|256|
The cap-16 bank certifies all 19,029 with only balanced raw matrix rank reads; cap-4 gives an even tighter bound. The largest cap loses four cases, so enlarging a single rank window can be worse than preserving its named subblocks. Those failures (zero-based append,h,L,demand,actual distance) are [[12395,12395,0,26,40],[29038,29038,6,26,59],[40931,40931,7,34,46],[44771,44771,4,29,62]]. This is a certificate of eventual binary entry and not a faster exact online replay claim, because a rank lower bound does not reconstruct the shallow exact values.

## Replay
```js
const N=50000,lim=700000,ps=[],flag=new Uint8Array(lim+1);
for(let p=2;p<=lim;p++)if(!flag[p]){ps.push(p);if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)flag[j]=1;if(ps.length>=N+2)break}
let raw=[],prefix=[],stats=[4,8,16,32,64,128,256].map(cap=>({cap,hit:0,sum:0,within2:0,eq:0,max:0})),fallback=0;
function oldBit(h,j){let b=0;for(let m=j;;m=(m-1)&j){b^=raw[h-1-m]&1;if(!m)break}return b}
function rankblock(h,start,len){let k=Math.log2(len),r=1<<Math.floor(k/2),c=len/r,high=start,basis=new Uint32Array(c);let rank=0;
for(let i=0;i<r;i++){let v=0;for(let j=0;j<c;j++){let b=0;for(let m=high;;m=(m-1)&high){b^=raw[h-1-m-i*c-j]&1;if(!m)break}v|=b<<j}for(let j=c-1;j>=0;j--)if(v>>j&1){if(basis[j])v^=basis[j];else{basis[j]=v;rank++;break}}}return rank}
function bound(h,L,need,cap){let p=L,stop=Math.min(h,L+256),sum=0;while(p<stop){let len=1;while(len*2<=stop-p&&p%(len*2)===0&&len<cap)len*=2;sum+=rankblock(h,p,len);p+=len;if(sum>=need)return p-L}return null}
for(let i=0;i<N;i++){let x=(ps[i+2]-ps[i+1])/2,h=raw.length,L=prefix.length,y=x,newp=[y],last=y>1?0:-1;
 for(let j=0;j<L;j++){y=Math.abs(y-prefix[j]);newp.push(y);if(y>1)last=j+1}
 if(y>1&&L<h){let need=y-1,d=0,bds=stats.map(x=>bound(h,L,need,x.cap));fallback++;
 for(let j=L;j<h&&y>1;j++){y-=oldBit(h,j);newp.push(y);d++;if(y>1)last=j+1}
 bds.forEach((b,i)=>{if(b!==null){if(y>1||b<d)throw "rank violation";let s=stats[i];s.hit++;s.sum+=b;s.max=Math.max(s.max,b);if(b<=2*d)s.within2++;if(b===d)s.eq++}})}
 prefix=newp.slice(0,last+1);raw.push(x)}
console.log(fallback,stats,ps[N+1])
```

Three historical transfers: [weight-four/five Pascal tensor slices](https://github.com/eliottcassidy2000/math/commit/dbb43e057c00d412be7d7a3a8c029578d83ac3c1), [cropped Pascal rank by a boundary jet](https://github.com/eliottcassidy2000/math/commit/71372344e889e398967a54a0af4e3f7f7fe37727), [all-stencil tensor carry](https://github.com/eliottcassidy2000/math/commit/928d81a0b8329d34b5ece168d056eb48c69c05b4). All relate to keeping the named high-bit slice before aggregating; they do not imply the missing actual-prime bound.
