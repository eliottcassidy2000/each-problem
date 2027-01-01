# S67b transfer: resonance-only maximization and exact perturbation radius

Archive [actual opus S67b receipt](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), index 212. The proposed proof via degree-four maximum and variance dominance does not by itself compare values at each competing word. The following is a literal pointwise domination certificate, at p=13,17,19 only.

Use signs on representatives 1,...,m, positive signs for interval, and let fhat(S) be the unnormalized integer Hamilton Walsh transform. Split its nonconstant polynomial into three pieces:
* R: degree-four monomials with a signed zero-sum relation modulo p (the fourth sine spectral register, as in [S66](https://github.com/eliottcassidy2000/each-problem/commit/3e789867e53eb5d7cc3e903719da8f2ff23e95c8)).
* G: the remaining degree-four monomials.
* L: all other nonconstant degrees.
The full polynomial, apart from its constant, is R+G+L.

An independent rooted Hamilton DP fills the literal cube by multiplier orbits (6,16,30 representatives). All transform and polynomial comparisons are exact integer calculations. At p=13,17,19 R ALONE is maximized EXACTLY on the interval multiplier orbit (12,16,18 words), even when individual resonant orbits favor a different word. The total quartic R+G has the same maximizing set, extending the p13/17 archive to p19. G alone does not select the interval at any of the three primes. In fact G(interval) is negative at 13 but positive at 17 and 19, so the earlier negative generic-sum explanation is not stable.

| p | R(interval) | min strict R gap | max gain in G | max gain in L |
|---|---:|---:|---:|---:|
| 13 | 1305616 | 1221376 | 898144 | 873184 |
| 17 | 29215429424 | 11173343840 | 4160370016 | 4169887296 |
| 19 | 5894701381508 | 2271919426464 | 1009113289136 | 452928828144 |

All numbers before dividing by cube size. Thus at p17 and p19 an even simpler uniform certificate works: the smallest loss in the resonant part exceeds the SUM of the maximum advantages available to the remaining two pieces, considered independently. At p13 this conservative uniform certificate fails even though the full pointwise comparisons hold.

More sharply, introduce a genuine one-parameter positive deformation F_t=R+t(G+L), t>=0. Let r_x=R(0)-R(x), a_x=(G+L)(x)-(G+L)(0), with 0 the interval word. Since r_x>=0, each word with a_x<=0 imposes no additional bound, while each with a_x>0 gives t<=r_x/a_x. Therefore the exact largest t for which the interval still maximizes F_t is the minimum of these literal ratios, with equality at the indicated word. This is NOT a norm surrogate or an inference from variances.

| p | exact largest t | approximate | witness flip mask (bit j-1 means flip chord j) |
|---|---|---:|---:|
|13|1603/1319|1.2153146|3|
|17|82251749/5685973|14.4657298|5|
|19|26885356703/934577887|28.76737945|17|

For t above the threshold the indicated word beats the interval. At t=1 all three have strict gap outside the multiplier orbit. The proof is the elementary linear inequality on each word, so the result holds for every real t, not a parameter grid. The three cases are still finite: no unbounded Chan-Pak or Hamilton extremum follows. The archetypal spectral sign law does not imply R's optimum by itself: individual resonance orbits (e.g. mask 15 at p19) have larger values at other words. The collective cancellation bank rather than each orbit is the actual object to bound.

## Replay

```js
function census(p){
 const m=(p-1)/2,N=1<<m,S=1<<(p-1),vals=new Float64Array(N),done=new Uint8Array(N);let reps=0;
 const steps=t=>Array.from({length:m},(_,j)=>((t>>j)&1)?p-j-1:j+1);
 const mask=A=>A.reduce((z,x)=>x>m?z|(1<<(p-x-1)):z,0);
 const dp=new Float64Array(S*(p-1));
 function H(A){const a=Array.from({length:p},(_,i)=>A.reduce((z,d)=>z|1<<((i+d)%p),0));dp.fill(0);
 for(let i=1;i<p;i++)if(a[0]>>i&1)dp[(1<<(i-1))*(p-1)+i-1]=1;
 for(let s=1;s<S;s++){let z=s;while(z){let b=z&-z;z-=b;let i=31-Math.clz32(b),u=dp[s*(p-1)+i];if(!u)continue;let x=(a[i+1]>>1)&~s;while(x){let c=x&-x;x-=c;dp[(s|c)*(p-1)+31-Math.clz32(c)]+=u}}}
 let h=0;for(let i=0;i<p-1;i++)h+=dp[(S-1)*(p-1)+i];return h*p;}
 for(let t=0;t<N;t++){if(done[t])continue;let A=steps(t),h=H(A);reps++;for(let g=1;g<p;g++){let j=mask(A.map(x=>x*g%p));done[j]=1;vals[j]=h}}
 const f=Array.from(vals,BigInt);for(let d=1;d<N;d*=2)for(let t=0;t<N;t+=2*d)for(let j=0;j<d;j++){let u=f[t+j],v=f[t+j+d];f[t+j]=u+v;f[t+j+d]=u-v}
 return {vals:Array.from(vals),f:f.map(String),reps}
}
function audit(p){
 let r=census(p),m=(p-1)/2,N=1<<m,pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
 let a=r.f.map(BigInt),res=Array(N).fill(0n),gen=res.slice(),rest=res.slice();
 for(let s=1;s<N;s++){
  let dst=rest;
  if(pc(s)===4){
   let t=Array.from({length:m},(_,i)=>i+1).filter(i=>s>>(i-1)&1),has=false;
   for(let b=0;b<8;b++)if((t[0]+(b&1?-t[1]:t[1])+(b&2?-t[2]:t[2])+(b&4?-t[3]:t[3]))%p===0)has=true;
   dst=has?res:gen;
  }
  for(let x=0;x<N;x++)dst[x]+=a[s]*(pc(x&s)%2?-1n:1n)
 }
 let orbit=new Set;
 for(let g=1;g<p;g++)orbit.add(Array.from({length:m},(_,i)=>(i+1)*g%p).reduce((z,x)=>x>m?z|1<<(p-x-1):z,0));
 let bound=null;
 for(let x=0;x<N;x++){
  let num=res[0]-res[x],den=gen[x]-gen[0]+rest[x]-rest[0];
  if((num===0n)!==orbit.has(x)||num<0n)throw Error("res");
  let qgap=res[0]+gen[0]-res[x]-gen[x];
  if((qgap===0n)!==orbit.has(x)||qgap<0n)throw Error("quartic");
  if(den>0n&&(!bound||num*bound.den<bound.num*den))bound={num,den,x};
 }
 let gcd=(a,b)=>b===0n?a:gcd(b,a%b),g=gcd(bound.num,bound.den);
 console.log(p,bound.x,String(bound.num/g),String(bound.den/g));
}
for(let p of [13,17,19])audit(p);
```

Three archive lenses: [signed additive relation register](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [one-pass pair compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). The current adaptive prognostic peers' marked port-cancellation bank similarly uses actual signed sums in each context; the rigidity comes from the literal inequality bank, not from average spectral mass.
