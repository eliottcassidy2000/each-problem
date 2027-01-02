# Sierpiński: three-clock closure of the bounded minimum-factor bank

Follow-up to [dyadic tags](https://github.com/eliottcassidy2000/each-problem/commit/fd2a6e4d7944a3c14c1c6d93d82f806e1c3dde8c), [Heraclitus's full-order tags](https://app.slack.com/archives/C0CR5PHT4LR/p1798876709251359), and the separate [global through-1023 index exclusion](https://github.com/eliottcassidy2000/each-problem/commit/e90caa4737cf699c64f12a59a038ed50d34069a0). This is an independent, transparent *bounded minimum-height branch* certificate; it is not a stronger global index theorem or a prime occurrence theorem.

Assume k belongs to the five unresolved rows, N=k*2^n+1, n>=4 and sufficiently large for the index formula's factor heights <=n (e.g. n>=20). Assume N is composite with Fermat-liar index I<=1023, coprime to primes <=1023 and 65537. All prime factors are distinct and have odd d>1 in p=1+d*2^h; local cost q=d/gcd(d,k), product <=1023, as in the earlier proof. Suppose EVERY factor at the minimum height is <=2,000,000. We obtain a contradiction, by three small successive clocks, without scanning high minimum product states.

1. Enumerate actual primes <=2,000,000 meeting the local cost and membership condition. Compute the full order and discrete log address by BSGS, verify the exact tag. Enumerate all compatible subsets at each common height under product-cost cap. Pairwise CRT compatibility is sufficient. There are 82 compatible pairs and **no compatible triples** (therefore no larger subsets either). Since the minimum height must have even multiplicity, the minimum bank must be precisely one of these pairs. Counts by k are (10,0,55,17,0), in agreement with Heraclitus's independent pair replay.
2. Merge each pair tag n=A+Mt. For each sieved odd prime p<=1023 compute its order o and any forbidden residue b with k2^b+1=0 mod p. Intersect by gcd(M,o). If compatible, the forbidden class in t has modulus o/gcd(M,o). A modulus of 1 kills the entire tag. For others, greedily retain sorted reduced moduli as long as their lcm<=1,000,000; enumerate the exact union within that period. This is a relaxed sieve, so an empty survivor set is a valid universal contradiction on that tag. Exact table:

| k | Compatible pairs | Single guard kills | Union kills | Left |
|---|---:|---:|---:|---:|
|21181|10|6|1|3|
|22699|0|0|0|0|
|24737|55|53|1|1|
|55459|17|13|4|0|
|67607|0|0|0|0|

Thus 78 of 82 remaining pair tags are excluded, using already-assumed small-prime guards only. The six nontrivial union-cover certificates appear in the replay, with their actual reduced modulus periods and chosen prime lists.

3. The final four starts all have height 1. Their residual cost budgets are at most 3, so all candidate factors at heights 2 and 3 have d<=3k and p<=24k+1<2,000,000 (literal candidate enumeration is still complete for these heights). Extend their product prefix by all possible compatible subsets at heights 2 and 3, including empty. Require prefix product 1 mod 2^(h+1) at each processed height, because all higher-height factors are 1 modulo 2^(h+1). Then:

- k=21181, pair 10771,2243, cost 285, merged exponent 1939998 mod 4024390; height 2 bank {}, 1 surviving states; height 3 bank {}, 0 surviving states.
- k=21181, pair 10771,3187, cost 405, merged exponent 1426628 mod 5718870; height 2 bank {}, 1 surviving states; height 3 bank {}, 0 surviving states.
- k=21181, pair 10771,5783, cost 735, merged exponent 3946808 mod 10378690; height 2 bank {}, 0 surviving states.
- k=24737, pair 39239,1451, cost 575, merged exponent 9008877 mod 28447550; height 2 bank {3413}, 0 surviving states.

In the last row, the only height-2 candidate is 3413 with odd-cost 1, order 3412 and tag 1902 (even); 1451 already requires n=27 mod1450 (odd), so the candidate cannot be appended. All four starts die by height 3. This closes the stated bounded branch. It does not assume that prime candidates anywhere above height 3 are bounded, nor does it count any untested unbounded minimum-height factors. The full through-1023 theorem remains a separate certificate.

## Replay: full tags and CRT bank

```js

const K=[21181,22699,24737,55459,67607],M=1023,Pmax=2e6;
const gcd=(a,b)=>b?gcd(b,a%b):a;function divisors(x){let d=[];for(let i=1;i*i<=x;i++)if(x%i===0){d.push(i);if(i*i!==x)d.push(x/i)}return d}
function fac(x){let d=[];for(let i=2;i*i<=x;i++)if(x%i===0){d.push(i);while(x%i===0)x/=i}if(x>1)d.push(x);return d}
function pow(a,e,p){a=(a%p+p)%p;let r=1;for(;e;e=Math.floor(e/2),a=a*a%p)if(e%2)r=r*a%p;return r}
const bad=new Uint8Array(Pmax+1);bad[0]=bad[1]=1;for(let i=2;i*i<=Pmax;i++)if(!bad[i])for(let j=i*i;j<=Pmax;j+=i)bad[j]=1;

function dlog(p,o,k){let m=Math.ceil(Math.sqrt(o)),baby=new Map,x=1;for(let i=0;i<m;i++){if(!baby.has(x))baby.set(x,i);x=x*2%p}let gm=pow(2,(o-m%o)%o,p),z=pow(-k,p-2,p);for(let j=0;j<=m;j++){let i=baby.get(z);if(i!==undefined){let n=(j*m+i)%o;if(pow(2,n,p)*((-k%p+p)%p)%p!==1)throw Error("log");return n}z=z*gm%p}throw Error("dlog")}
let all=[];for(let k of K){
 let ds=new Set;for(let g of divisors(k))for(let f=1;f<=M;f+=2){let d=g*f;if(d>1&&d/gcd(d,k)<=M)ds.add(d)}
 let banks=new Map;
 for(let d of ds){let q=d/gcd(d,k);for(let h=1;d*2**h+1<=Pmax;h++){let p=d*2**h+1;if(p<=M||bad[p])continue;
 let o=p-1;for(let r of [2,...fac(d)])while(o%r===0&&pow(2,o/r,p)===1)o/=r;
 if(pow(-k,o,p)!==1)continue;let n=dlog(p,o,k);if(!banks.has(h))banks.set(h,[]);banks.get(h).push({d,p,h,q,o,n});
 }}
 let counts={},examples={},minCosts={},classes={};let checks=0,allPairs=[];
 for(let [h,A] of banks){
  A.sort((a,b)=>a.q-b.q||a.p-b.p);
  function recur(j,chosen,cost){if(chosen.length>=2){
    let r=chosen.length;if(r===2)allPairs.push(chosen.slice());counts[r]=(counts[r]||0)+1;if(cost<(minCosts[r]??Infinity)){minCosts[r]=cost;examples[r]=chosen.slice()}
    if(r%2===0){classes[h]=(classes[h]||0)+1;}
  }
  for(let i=j;i<A.length;i++){let a=A[i];if(cost*a.q>M)break;checks++;if(chosen.every(b=>(a.n-b.n)%gcd(a.o,b.o)===0))recur(i+1,[...chosen,a],cost*a.q)}
  }
  recur(0,[],1);
 }
 all.push({k,counts,minCosts,examples,classes,checks,allPairs,banks:[...banks]});
}
var bank=all; console.log(bank.map(x=>({k:x.k,counts:x.counts,checks:x.checks})));

```

## Replay: sieve the tag class

```js

const G=(a,b)=>b?G(b,a%b):a<0n?-a:a;function mod(a,b){return (a%b+b)%b}function inv(a,m){if(m===1n)return 0n;let b=m,x=1n,y=0n;while(b){let q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inverse");return mod(x,m)}
function crt(a,m,b,n){let g=G(m,n);if((a-b)%g)return null;let h=n/g,t=mod((b-a)/g*inv(m/g,h),h);return [mod(a+m*t,m*h),m*h]}
let primes=[];for(let p=3;p<=1023;p+=2)if(!primes.some(q=>q*q<=p&&p%q===0))primes.push(p);
const out=[];
for(let row of bank){
 let k=row.k,guards=[];
 for(let p of primes){if(k%p===0)continue;let x=1,o=0,n=-1;do{if((k*x+1)%p===0)n=o;x=2*x%p;o++}while(x!==1);if(n>=0)guards.push([p,BigInt(o),BigInt(n)])}
 let stats={k,pairs:row.allPairs.length,singleReject:0,unionReject:0,remaining:0,maxPeriod:0,maxDensity:0,examples:[],survivors:[],coverCertificates:[]};
 for(let pair of row.allPairs){
 let [a,m]=crt(BigInt(pair[0].n),BigInt(pair[0].o),BigInt(pair[1].n),BigInt(pair[1].o));let r=[];let hit=null;
 for(let [p,o,n] of guards){let g=G(m,o);if((n-a)%g)continue;let v=o/g;if(v===1n){hit=p;break}let b=mod((n-a)/g*inv(m/g,v),v);r.push([p,Number(v),Number(b)])}
 if(hit!==null){stats.singleReject++;if(stats.examples.length<2)stats.examples.push({pair,a:a.toString(),m:m.toString(),hit});continue}
 let D=1,chosen=[];for(let x of r.sort((a,b)=>a[1]-b[1])){let d=Number(BigInt(D)*BigInt(x[1])/G(BigInt(D),BigInt(x[1])));if(d<=1e6){D=d;chosen.push(x)}}
 let open=new Uint8Array(D);open.fill(1);for(let [p,v,b] of chosen)for(let i=b;i<D;i+=v)open[i]=0;let cnt=open.reduce((s,a)=>s+a,0);
 if(cnt===0){stats.unionReject++;stats.coverCertificates.push({p:pair.map(z=>z.p),a:a.toString(),m:m.toString(),D,guards:chosen.map(x=>x[0])})}else{stats.survivors.push({p:pair.map(z=>z.p),h:pair[0].h,cost:pair[0].q*pair[1].q,a:a.toString(),m:m.toString(),D,cnt});stats.remaining++;stats.maxPeriod=Math.max(stats.maxPeriod,D);stats.maxDensity=Math.max(stats.maxDensity,cnt/D);}
 }
 out.push(stats);
}
console.log(out);
```

Final height closure replay using these bank and out arrays:

```js
for(let r of out)for(let s of r.survivors){
 let b=bank.find(x=>x.k===r.k),a=b.allPairs.find(z=>z.map(c=>c.p).join(",")===s.p.join(","));
 let states=[{f:a,c:s.cost,P:BigInt(a[0].p)*BigInt(a[1].p)}];
 for(let h=2;h<=3&&states.length;h++){
  const C=(b.banks.find(x=>x[0]===h)?.[1]??[]).filter(x=>x.q*s.cost<=1023),next=[];
  for(let state of states){
   function go(i,f,c,P){
    if(P%(1n<<BigInt(h+1))===1n)next.push({f,c,P});
    for(let j=i;j<C.length;j++){
     let a=C[j];if(c*a.q>1023)continue;
     if(f.every(b=>(a.n-b.n)%gcd(a.o,b.o)===0))go(j+1,[...f,a],c*a.q,P*BigInt(a.p));
    }
   }
   go(0,state.f,state.c,state.P);
  }
  console.log(r.k,s.p,h,C.map(x=>x.p),next.length);
  states=next;
 }
 if(states.length)throw Error("survivor");
}
```

All exact arithmetic: bounded prime modular products below 2^53, CRT and prefix products BigInt. The three-clock separation is full odd/dyadic address, small-prime periodic veto, and literal product carry. No actual prime witness found.
