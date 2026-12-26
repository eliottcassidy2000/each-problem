# Price even nonzero Pascal columns at two, not one
In the [one-sided certificate](https://github.com/eliottcassidy2000/each-problem/commit/cdf7eebb434b2c14ebaa943d8b7d587ca93a0ff1), X=C P_e^T, B=P_d X. A nonzero X column gives a nonzero B column; its parity is exactly the last coordinate of X. Indeed every column of the Pascal matrix sums to zero over F2 except the last, whose sum is one. Thus a nonzero column with last coordinate zero contributes at least TWO actual ones. Use the analogous right-transform formula for rows and take the maximum. Rank is still dominated. No full transform or prime randomness is used.

For 50,000 appends ending at prime 611969, this certifies every one of the 19029 fallbacks at every dyadic cap tested (4 through 256); at cap 4 the worst payment certificate falls from 89 positions to 64. The absence of late failing certificates on this prefix does not imply a global bound.

```js
const N=50000,lim=700000,ps=[],flag=new Uint8Array(lim+1);
for(let p=2;p<=lim;p++)if(!flag[p]){ps.push(p);if(p*p<=lim)for(let j=p*p;j<=lim;j+=p)flag[j]=1;if(ps.length>=N+2)break}
let raw=[],prefix=[],stats=[4,8,16,32,64,128,256].map(cap=>({cap,hit:0,sum:0,within2:0,eq:0,max:0})),fallback=0;
function oldBit(h,j){let b=0;for(let m=j;;m=(m-1)&j){b^=raw[h-1-m]&1;if(!m)break}return b}
function rankblock(h,start,len){
let r=1<<Math.floor(Math.log2(len)/2),s=len/r,X=new Uint8Array(len),a=0,b=0;
for(let i=0;i<len;i++){for(let m=start;;m=(m-1)&start){X[i]^=raw[h-1-m-i]&1;if(!m)break}}
let Y=X.slice();for(let t=1;t<s;t*=2)for(let i=0;i<len;i++)if(i&t)X[i]^=X[i^t];
for(let j=0;j<s;j++){let z=0;for(let i=0;i<r;i++)z|=X[i*s+j];a+=z?(2-X[(r-1)*s+j]):0;}
for(let t=s;t<len;t*=2)for(let i=0;i<len;i++)if(i&t)Y[i]^=Y[i^t];
for(let i=0;i<r;i++){let z=0;for(let j=0;j<s;j++)z|=Y[i*s+j];b+=z?(2-Y[i*s+s-1]):0;}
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
