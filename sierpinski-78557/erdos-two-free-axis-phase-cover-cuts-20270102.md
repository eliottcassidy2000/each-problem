# Two-free-axis phase-cover cuts strengthen the physical progression step lower bound

For a pairwise-coprime progression of L=100001 terms k2^(r+iM)+1, the support-only obstruction is that every active prime order t<=L/2 must share a prime axis with M. The two-axis locked phase branch analyses of the seminar can be strengthened by simultaneous *projection-cover cuts*. In particular for k=67607, the weak branch r=0 modulo 9 forces two additional specific axes, 2731 and 9349, by a five-phase certificate; neither is forced by one-axis propagation. Adding these cuts and optimizing the exact residual prime product yields bitlength >=14240 for that candidate, rather than the preceding independent 14215-bit weighted bound. This is only a necessary finite-bank step-size bound.

## General cut

Write t=ord_p(2), n_p the unique phase for an active guard p. For a proposed progression, if h=t/gcd(t,M)<=floor(L/2), then r cannot match n_p modulo gcd(t,M): in that case the progression hits the same prime at least twice. This claim does not require that all terms be composite.

Suppose certain prime powers are compulsory divisors of M, and the start r has known residues there. For a guard, remove each **full** prime-power factor of t compatible with and contained in a locked prefix. If an incompatible contained factor occurs the guard cannot repeat, so discard it. Let the residual order u be the product of unremoved prime powers. When u<=floor(L/2), every remaining physical start must avoid the projected guard modulo gcd(u,M).
- If the residual is supported on a single prime q, that axis is compulsory and the associated full q-primary cylinder is forbidden.
- If the residual is supported on q and s, then assuming s does NOT divide M forces that guard to act as a unary q-primary cylinder. Its full q-coordinate is forbidden (even if its projected depth at M is smaller).
- Combine these unary cylinders with the original unary bank on q. If their union covers every q-adic residue consistent with the known q-prefix, omission of s is impossible. Thus s is compulsory, independently of the chosen squarefree-step optimization or q's unknown valuation.
The same proof works for any bank of projected cylinders whose omitted axes lie in a proposed set S: the resulting necessary hyperedge is that M must contain at least one member of S. The key is a full residue cover, not a pairwise overlap or an assumed independence.

## Literal five-guard witnesses at k67607

The necessary branch locks are r=3 mod8, r=0,5,or8 mod9, 8*9|M. On the r=0 mod9 branch, the five cylinders on q=5 cover all residues.
- To force s=2731, take (prime,order,phase):
  (11,10,5), (31,5,3), (41,20,19), (81931,27310,12617), (327721,54620,1111).
  The q=5 residues are 0,3,4,2,1. The dyadic factors are fully absorbed, the relative orders are <=50000, and if 2731 is omitted all five are unary.
- To force s=9349, replace the last two by (93491,93490,47121), (841411,841410,169227). Here the q=5 residues are 1,2, the ternary factor 9 of the last order matches r=0 mod9, and the residual orders 5*9349<=50000. Again the five cover all residues.

These two individual cuts raise the weakest branch's forced axis count from 1028 to 1030. On the two other branches r=5,8 mod9 the same pair-cover scan adds 33,32 individual axes before weighted optimization (no extra 5-adic lock is required for this bound).

## Reproducible complete finite bank and weighted optimization

The following JavaScript reads all primes p<=2,000,000, computes exact orders by factor stripping, and recovers actual guard phases using BSGS. We only need t/gcd(t,72)<=50000: every eligible order after removing the 2/3 locked factors has this property, and all original t<=50000 are included. Number arithmetic is exact here: every modular product is below 4*10^12<2^53. Product comparisons use BigInt. The branches and compulsory powers are separately checked by the actual projected guard cylinders. The optimizer uses inclusion dominance, singleton forcing and safe cheaper-axis replacement, then exact memoized branch minimum of prime products. It checks every selected optimum against the original unpruned bank.

```js
const N=2000000,T=50000,spf=new Int32Array(N+1),ps=[];
for(let p=2;p<=N;p++)if(!spf[p]){
 ps.push(p);for(let m=p;m<=N;m+=p)if(!spf[m])spf[m]=p}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function pow(a,b,p){let r=1;for(;b;b=Math.floor(b/2),a=a*a%p)if(b%2)r=r*a%p;return r}
function fac(n){let a=[];while(n>1){let p=spf[n];a.push(p);while(n%p===0)n/=p;}return a}
function qpow(t,q){let g=1;while(t%(g*q)===0)g*=q;return g}
function ord(p){let t=p-1;for(let q of fac(t))while(t%q===0&&pow(2,t/q,p)===1)t/=q;return t}
function dlog(z,t,p){let m=Math.ceil(Math.sqrt(t)),map=new Map(),a=1;
 for(let i=0;i<m;i++,a=a*2%p)map.set(a,i);
 let g=pow(2,(t-m%t)%t,p);
 for(let i=0;i<=m;i++,z=z*g%p)if(map.has(z))return(i*m+map.get(z))%t;
 throw Error("no log");
}
const K=[21181,22699,24737,55459,67607],banks=K.map(()=>[]);
for(let p of ps){if(p===2)continue;let t=ord(p);
 if(t/gcd(t,72)>T)continue;let a=fac(t);
 for(let i=0;i<5;i++){let k=K[i]%p;if(k&&pow((p-k)%p,t,p)===1){
  let z=pow((p-k)%p,p-2,p),r=dlog(z,t,p);
  if((K[i]*pow(2,r,p)+1)%p!==0)throw Error("phase");
  banks[i].push({p,t,r,a});
 }}}
function allowed(rows,q,M,mode){let a=[];for(let r=0;r<M;r++){
 if(!rows.some(e=>{let g=qpow(e.t,q);if(mode==="full"&&g>M)return false;
 g=Math.min(M,g);return r%g===e.r%g}))a.push(r)}return a}
const D=[8,8,8,4,8],R=[4,6,7,2,3],rs=[[2,5,8],[1],[1,4,7],[1,4],[0,5,8]];
for(let i=0;i<5;i++){
 let bank=banks[i],u2=bank.filter(e=>e.a.length===1&&e.a[0]===2&&e.t<=T);
 let v=1;while(!allowed(u2,2,2**v,"project").length)v++;
 if(v!==[3,3,4,2,3][i]||allowed(u2,2,D[i],"full").join()!=String(R[i]))throw Error("2 lock");
 let u3=bank.filter(e=>e.a.includes(3)&&e.a.every(q=>q===2||q===3)&&qpow(e.t,2)<=D[i]&&R[i]%qpow(e.t,2)===e.r%qpow(e.t,2)&&qpow(e.t,3)<=T);
 if(allowed(u3,3,3,"project").length||allowed(u3,3,9,"full").join()!=rs[i].join())throw Error("3 lock");
 if(i===1){let v2=bank.filter(e=>e.a.includes(2)&&e.a.every(q=>q===2||q===3)&&qpow(e.t,3)<=9&&e.r%qpow(e.t,3)===rs[i][0]%qpow(e.t,3)&&qpow(e.t,2)<=T);
 if(allowed(v2,2,8,"project").length)throw Error("22699 16 lock")}
}
function covers(es,old){if(!es.length)return false;
 let m=Math.max(old.m,...es.map(e=>e.g));let mark=new Uint8Array(m);
 for(let e of es)for(let z=e.r;z<m;z+=e.g)mark[z]=1;
 for(let r=old.r;r<m;r+=old.m)if(!mark[r])return false;return true}
function optimize(raw){
 let f=new Set(),es=raw.map(e=>e.slice()),changed=true;
 while(changed){changed=false;let keys=new Set();
 es=es.filter(e=>{let k=e.join(",");if(keys.has(k))return false;keys.add(k);return true}).sort((a,b)=>a.length-b.length);
 let keep=[];for(let e of es)if(!keep.some(a=>a.every(q=>e.includes(q))))keep.push(e);es=keep;
 let single=es.filter(e=>e.length===1).map(e=>e[0]);
 if(single.length){for(let q of single)f.add(q);es=es.filter(e=>!e.some(q=>f.has(q)));changed=true;continue}
 const inc=new Map();es.forEach((e,i)=>e.forEach(q=>{if(!inc.has(q))inc.set(q,new Set());inc.get(q).add(i)}));
 let dom=new Set();for(let [v,I] of inc)for(let [u,J] of inc)if(u<v&&[...I].every(i=>J.has(i))){dom.add(v);break;}
 if(dom.size){es=es.map(e=>e.filter(q=>!dom.has(q)));changed=true}
 }
 let memo=new Map;function solve(es){if(!es.length)return [1n,[]];let key=es.map(e=>e.join(",")).join(";");if(memo.has(key))return memo.get(key);
 let best=null,first=es.reduce((a,b)=>a.length<=b.length?a:b);
 for(let q of first){let v=solve(es.filter(e=>!e.includes(q))),z=BigInt(q)*v[0];if(!best||z<best[0])best=[z,[q,...v[1]]]}memo.set(key,best);return best}
 let v=solve(es),S=new Set([...f,...v[1]]),prod=[...S].reduce((a,q)=>a*BigInt(q),1n);
 if(!raw.every(e=>e.some(q=>S.has(q))))throw Error("bad optimum");return [prod,S.size]
}
let out=[];
for(let [i,bank] of banks.entries())for(let r3 of rs[i]){
 let lock=new Map([[2,{m:D[i],r:R[i]}],[3,{m:9,r:r3}]]),rows=new Map,pairs=new Map,forced=new Set([2,3]),E=[],wit=[];
 for(let e of bank){let a=[],ok=true;for(let q of e.a){let g=qpow(e.t,q),l=lock.get(q);if(l&&l.m>=g){if(l.r%g!==e.r%g){ok=false;break}}else a.push({q,g,r:e.r%g,p:e.p})}
 if(!ok)continue;if(!a.length)throw Error("branch inconsistent");if(a.reduce((x,z)=>x*z.g,1)>T)continue;
 E.push(a.map(z=>z.q));
 if(a.length===1){let z=a[0];forced.add(z.q);if(!rows.has(z.q))rows.set(z.q,[]);rows.get(z.q).push(z)}
 if(a.length===2)for(let j=0;j<2;j++){let z=a[j],s=a[1-j].q,key=z.q+","+s;if(!pairs.has(key))pairs.set(key,[]);pairs.get(key).push(z)}
 }
 let before=forced.size;
 for(let [key,es] of pairs){let [q,s]=key.split(",").map(Number);if(forced.has(s))continue;
 let x=[...(rows.get(q)??[]),...es],l=lock.get(q)??{m:1,r:0};
 if(covers(x,l)){forced.add(s);wit.push(s)}}
 let [prod,size]=optimize([...bank.filter(e=>e.t<=T).map(e=>e.a),...E,...[...forced].map(q=>[q])]);
 let extra=[12n,24n,24n,6n,12n][i];
 out.push({k:K[i],r3,before,after:forced.size,extra:wit.length,bit:(prod*extra).toString(2).length,size});
}
console.log(out);
```

Observed bitlengths by branch, including the necessary factors 2^v and 3^2, are:
- 21181, residues 2,5,8: 14829,14935,14909.
- 22699, residue 1: 14047.
- 24737, residues 1,4,7: 14014,14043,14147.
- 55459, residues 1,4: 13836,14088.
- 67607, residues 0,5,8: **14240,14616,14746**.

The first four independently agree with Hadamard's concurrent weighted branch bounds. The fifth is new because the pair-projection exclusions are not implied by the unary or support-only relaxation. In particular 67607's unconditional bound rises by 25 bits. The other two branches would allow further 5-primary locking, not needed for the stated minimum.

Archive lenses: [marked interval gain obstructions](https://github.com/eliottcassidy2000/math/commit/393324ab580a8cbfe0912aac07974d12f8e8b93b) distinguish exact forbidden phase from support; [the original order/smooth-period barrier](https://github.com/eliottcassidy2000/math/commit/c157ae2f97832b14dcc0569491255e29fbe41e76) uses only positive-anchor norm data; [rational phase filter](https://github.com/eliottcassidy2000/each-problem/commit/cfd8626b8d9b217b7a2ead7880f2415c770c7bec) likewise rejects spurious power-norm guards with an exact phase read. This is a necessary lower bound for a finite bank of actual guards, not the existence or optimality of a long progression and not a proof that any of the five multipliers is non-Sierpiński.
