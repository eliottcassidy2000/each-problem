# One-sided Pascal payment dominates tensor rank
The [raw-parity block certificate](https://github.com/eliottcassidy2000/each-problem/commit/759f93f00f2cec77a9ee6fd8c998b3052af3db02) writes the old binary block B=P_d C P_e^T. Its rank certificate is bounded above by either the number of nonzero columns of C P_e^T, or the number of nonzero rows of P_d C. Indeed the omitted transform is invertible and cannot zero a nonzero column or row. Therefore the maximum of the two counts is a rigorously stronger payment certificate before applying the full transform. It is computed from the same raw prefix. On disjoint aligned blocks the counts are additive lower bounds. There is no prime independence hypothesis.

Strict example at fixed balanced split d=e=1: take C=[[1,0],[1,0]], P=[[1,0],[1,1]]. Then rank C=1 while C P^T has two nonzero columns. The actual B has rows [1,1] and [0,0], so the partial certificate is exact and the rank one is not. Taking C with all entries 1 instead shows rank can also be exact despite C having two nonzero columns; the mark must be taken *after the appropriate one-sided transform*.

This is a raw-data alternative to conflating two projections, analogous to the [cross-scale rank tariff](https://github.com/eliottcassidy2000/each-problem/commit/70a7ad85c5da82d6eca13e145fd52976df5b4fef). It does not supply a prime-adjacency lower bound or strengthen a certificate that already reads the literal full binary block.

## Exact finite check
50,000 appends, ending at prime 611969, with 19029 fallback cases. Cap 4 falls from the old worst 117 positions to 89. Cap 128 now certifies all cases (old rank bank missed four); cap 256 still misses one. This still does not prove a uniform cutoff.

```js
const N=50000,lim=700000,ps=[],flag=new Uint8Array(lim+1);
for(let p=2;p<=lim;p++)if(!flag[p]){ps.push(p);if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)flag[j]=1;if(ps.length>=N+2)break}
let raw=[],prefix=[],stats=[4,8,16,32,64,128,256].map(cap=>({cap,hit:0,sum:0,within2:0,eq:0,max:0})),fallback=0;
function oldBit(h,j){let b=0;for(let m=j;;m=(m-1)&j){b^=raw[h-1-m]&1;if(!m)break}return b}
function rankblock(h,start,len){
let r=1<<Math.floor(Math.log2(len)/2),s=len/r,X=new Uint8Array(len),a=0,b=0;
for(let i=0;i<len;i++){for(let m=start;;m=(m-1)&start){X[i]^=raw[h-1-m-i]&1;if(!m)break}}
let Y=X.slice();for(let t=1;t<s;t*=2)for(let i=0;i<len;i++)if(i&t)X[i]^=X[i^t];
for(let j=0;j<s;j++){let z=0;for(let i=0;i<r;i++)z|=X[i*s+j];a+=z;}
for(let t=s;t<len;t*=2)for(let i=0;i<len;i++)if(i&t)Y[i]^=Y[i^t];
for(let i=0;i<r;i++){let z=0;for(let j=0;j<s;j++)z|=Y[i*s+j];b+=z;}
return Math.max(a,b)}
function bound(h,L,need,cap){let p=L,stop=Math.min(h,L+256),sum=0;while(p<stop){let len=1;while(len*2<=stop-p&&p%(len*2)===0&&len<cap)len*=2;sum+=rankblock(h,p,len);p+=len;if(sum>=need)return p-L}return null}
for(let i=0;i<N;i++){let x=(ps[i+2]-ps[i+1])/2,h=raw.length,L=prefix.length,y=x,newp=[y],last=y>1?0:-1;
 for(let j=0;j<L;j++){y=Math.abs(y-prefix[j]);newp.push(y);if(y>1)last=j+1}
 if(y>1&&L<h){let need=y-1,d=0,bds=stats.map(x=>bound(h,L,need,x.cap));fallback++;
 for(let j=L;j<h&&y>1;j++){y-=oldBit(h,j);newp.push(y);d++;if(y>1)last=j+1}
 bds.forEach((b,i)=>{if(b!==null){if(y>1||b<d)throw "rank violation";let s=stats[i];s.hit++;s.sum+=b;s.max=Math.max(s.max,b);if(b<=2*d)s.within2++;if(b===d)s.eq++}})}
 prefix=newp.slice(0,last+1);raw.push(x)}
console.log({fallback,stats,last:ps[N+1]})

```
