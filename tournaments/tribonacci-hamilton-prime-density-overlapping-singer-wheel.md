# Prime positions in the strong score-one Tribonacci chain: an overlapping Singer wheel

We strengthen Euler's [four-clock prime-position fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798334522340779). For any positive integer initial triple of the Tribonacci recurrence, the upper asymptotic density of prime terms is **below 0.47** (in fact below 0.469867424). This therefore applies to the strong score-one extension chain started from any rooted strong tournament. It does not constrain prime Hamilton counts in other tournament families. The six-prime-run obstruction at p=3 is optimal as a finite local divisibility test on freely chosen initial triples; an actual six-prime run or a rooted-core realization is not asserted.

## One projective zero set makes overlap useful

Write f(X)=X³−X²−X−1. For primes p≤3000 with p=3 or p≡2 mod3, first test f for no root; then in F_p[X]/(f), test that α=X has order q=p²+p+1 by factoring q and making the proper-power tests. Its norm is 1. Here gcd(q,p−1)=1, so α induces a regular cycle on every projective state and the zero test on the first coordinate is a single projective line, with p+1 points. Every nonzero initial state gives a translate of this same zero set Z_p in Z/q; a zero state only reduces prime survival.

Let M be the lcm of all earlier retained periods. The shared piece of the current clock is d=gcd(q,M). Each fixed time class modulo M has q/d equally frequent lifts in the current clock, precisely one residue class modulo d. If z is the smallest of the d counts of Z_p in these classes, the new sieve multiplies the old upper bound by at most 1−z/(q/d), for every initial phase. Taking the minimum rather than the global mean is the key: no independence was assumed at the shared modulus. For example at p=113 the period 12,883 shares 13 with the old wheel, but every fiber still has at least 6 zero positions among 991 possible new positions.

To compute the fiber profile, identify initial vector (1,0,0) with 1 in F_{p³}, and multiplication by α with advancement of the recurrence. Its first two nontrivial iterates are (0,0,1) and (0,1,1); the zero-line points are therefore represented by α(b−1)+α² for b∈F_p, and α itself. Map each representative v to v^((p−1)q/d), and compare with powers of α^((p−1)q/d), a generator of the d-th roots. The scalar representative cancels; this gives the named exponent class mod d without a long orbit enumeration. As a control the bin counts b_i satisfy Σ b_i(b_i−1)=q/d−1, since any nonidentity projective translation takes the zero line to another line meeting it in one point.

Insert p=31 as a separate finite orbit ledger: directly scanning its 31³ states gives 30 cycles each of period 331 with 7,12,13 zeros respectively (and the all-zero fixed point). Its period is coprime to earlier ones in the selected order. Increasing p and retaining only z>0 keeps 63 banks. The product is computed with integers in the replay, and is strictly below 47/100. Positive initial data grow unboundedly, so each finitely many primes equal to a term excluded by the sieve can affect only finitely many indices.

## Why six is a sharp *local* threshold

For p=2,3,5 one can start with (1,1,1), (1,1,2), (1,1,2) respectively and the first six terms are all nonzero in the corresponding field. For each p≥7 a zero at any of six specified positions imposes a nonzero homogeneous linear equation on the three initial terms, since the advance matrix is invertible. Six planes occupy at most 6p²<p³ states, so there is a local initial triple avoiding all six. Chinese remaindering therefore produces arbitrarily large positive odd triples whose six consecutive terms avoid every prime in any prescribed finite sieve. This does not force any of those six terms to be prime. The mod-3 cycle already disallows seven consecutive primes once the terms exceed 3.

Archive bridges: [unscaled Singer repunits](https://github.com/eliottcassidy2000/math/commit/d7281e09c2fd0c4a66c6c0edf25e3ec686e0431c) gives the projective one-line intersection; [conditional marked wheel](https://github.com/eliottcassidy2000/math/commit/5e30e61cc8f50601729076806ce789a80a762e7e) separates a global mass from its conditional profile; [row-110 nine-prime panel](https://github.com/eliottcassidy2000/math/commit/7f7a94e9d3ed66d90211ab5f458783d21478ce22) motivates checking compatibility before charging additional primes.

## Exact replay (JavaScript)

```js
const mod=(n,p)=>(n%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function factors(n){let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){a.push(p);while(n%p===0)n/=p;}if(n>1)a.push(n);return a;}
function isprime(n){return n>=2&&factors(n)[0]===n;}
function mul(a,b,p){let z=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)z[i+j]+=a[i]*b[j];for(let j=4;j>=3;j--)for(let t=1;t<=3;t++)z[j-t]+=z[j];return z.slice(0,3).map(x=>mod(x,p));}
function power(n,p){let a=[0,1,0],b=[1,0,0];while(n){if(n%2)b=mul(a,b,p);a=mul(a,a,p);n=Math.floor(n/2);}return b;}
const id=a=>a[0]===1&&a[1]===0&&a[2]===0;
const list=[];for(let p=3;p<=3000;p++)if((p===3||p%3===2)&&isprime(p)){
 let root=false;for(let x=0;x<p;x++)if(mod(((x-1)*x-1)*x-1,p)===0){root=true;break;}if(root)continue;
 const q=p*p+p+1;const fs=factors(q);if(id(power(q,p))&&fs.every(r=>!id(power(q/r,p))))list.push({p,q,fs,z:p+1});
}

function pw(a,n,p){let b=[1,0,0];while(n){if(n%2)b=mul(a,b,p);a=mul(a,a,p);n=Math.floor(n/2);}return b;}
function gcdBig(a,b){while(b)[a,b]=[b,a%b];return a;}
function lc(a,b){return a/gcdBig(a,b)*b;}
function row(S,d){const {p,q}=S;if(d===q)return {min:0,max:1};
 const co=(p-1)*(q/d), base=power(co,p), index=new Map(),hist=Array(d).fill(0);let k=[1,0,0];
 for(let j=0;j<d;j++){index.set(k.join(),j);k=mul(k,base,p);}
 if(index.size!==d)throw Error('clock');
 for(let b=0;b<=p;b++){
   const v=b===p?[0,1,0]:[0,mod(b-1,p),1];
   const j=index.get(pw(v,co,p).join());if(j===undefined)throw Error('fiber');
   hist[j]++;
 }
 let sum=0,min=p+1,max=0;for(const k of hist){sum+=k*(k-1);min=Math.min(min,k);max=Math.max(max,k);}
 if(sum!==q/d-1)throw Error('difference set');
 return {min,max};
}
const n=31,N=n**3,A=new Uint8Array(N),C={};
for(let s=0;s<N;s++)if(!A[s]){let i=s,l=0,z=0;do{A[i]=1;let x=i%n,y=Math.floor(i/n)%n,w=Math.floor(i/(n*n));z+=!x;l++;i=y+n*w+n*n*((x+y+w)%n);}while(!A[i]);C[l+','+z]=(C[l+','+z]??0)+1;}
if(C['1,1']!==1||C['331,7']!==30||C['331,12']!==30||C['331,13']!==30)throw Error('31 orbits');
const current={p:31,q:331,z:7,fs:[331]};
let M=1n,num=1n,den=1n,res=[];
for(const S of [...list,current].sort((a,b)=>a.p-b.p)){const d=Number(gcdBig(M,BigInt(S.q))),z=S.p===31?7:row(S,d).min;if(!z)continue;const b=S.q/d;M=lc(M,BigInt(S.q));num*=BigInt(b-z);den*=BigInt(b);res.push([S.p,S.q,d,z]);}
if(!(num*100n<47n*den&&res.length===63))throw Error('wheel fence');
console.log({res,bound:(num*10000000000n/den).toString(),lt49:num*100n<49n*den,lt48:num*100n<48n*den,den:den.toString(),num:num.toString()});

```
