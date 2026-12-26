# Prime-gate resource ledger after the lattice flag bound

Archive [S128c87](https://github.com/eliottcassidy2000/math/commit/c1de53e1c96d1787f1c6727081f128efc7421fa4) estimated the older computational route. It needs a dated update, not another claim that fourteen runners are simply open in the literature. [Sungkawichai–Trakulthongchai, Table 1](https://arxiv.org/html/2604.23906v1#S6) actually lists **91**, not 73, primes for twelve speeds, with log sum 547.3806541087 (direct summation). [Allikvere v1](https://arxiv.org/html/2609.02604v1#S4) reports 111 closed gates for thirteen speeds; [v2, Theorem 1.1 and sections 3,5,6](https://arxiv.org/html/2609.02604v2) claims proofs for fourteen and fifteen runners, using a sharper flag bound. These are primary-source claims; this transfer independently checks arithmetic and a restricted lift slice, not all computational certificates.

The archived cost estimate of about 50 core-years predated that pipeline. V1 reports a 27-day campaign and 31,872 cloud vCPU-hours of available capacity plus other machines; available capacity is not measured total runtime. It is not comparable to the older extrapolation. The new log bound 341.031991 replaces 670.3498 for thirteen speeds. The forced divisor is lcm(2,...,14)=360360. It is coprime to the published gate primes.

## Exact subset resource optimum conditional on the published closed gates and flag theorem

Let P be the 111 closed primes from v1 Table 1. We use the exact rational flag constant
```
K=product_{r=1..12} (B_r-B_(r-1)), B_r=(2r/(14(14-r)))²
 = 89348172069691 / 3616460531462492894939937597619200000000.
```
Theorem 3.8 of v2 gives speed product < (101/(2600 sqrt K))^13. Squaring removes the irrationality. Thus for a gate product Q it suffices that (360360 Q)^2 > (101²/(2600² K))^13. All tests below compare exact integers.

* Least possible cardinality is **51**, using the largest 51 verified primes (547 through877); largest 50 insufficient.
* Least possible maximum prime is **509**, attained by the smallest 57 gates; all primes below 509 together are insufficient.
* For the earlier per-prime heuristic p^((k+1)/2)/(k2^k), k=13, minimizing total cost means minimizing sum p^7. The **smallest 57 gates are exactly cost-optimal**, with integer cost 99042692977833042945. An exact fractional-knapsack upper certificate on attainable log product proves no cheaper subset works. 115 recursion nodes, 57 fractional prunes.
* Without using the forced divisor, the exact minimum-cost subset is the smallest 59 through523. With the old MSS bound and forced divisor it is the smallest 108 through857; without credit the smallest 110 through863. Same exact procedure.
* At fourteen speeds (fifteen runners) the 71-prime list in v2 can lose any one prime and still meet the stated sufficient log threshold 401.9846; the largest prime is 569 and even deleting it leaves >402.47. No two deletions can meet this particular threshold, because even the least two logarithms exceed the available slack. This is a statement about the supplied numerical sufficient condition, not about necessity for all methods.

The cost is an optimization of a specified proxy, not a wall-time prediction, and does not verify any gate. The 57 vs 51 distinction separates marginal cost from cardinality. The result is not a new proof of LRC.

### Runnable exact resource certificate

Use an integer lower bound on log T and integer upper bounds on log p, scaling by 10^12. For x=(u-1)/(u+1), 1<=u<=2, the first 32 terms of log u=2 sum x^(2k+1)/(2k+1) give a lower bound; each scaled term is rounded down. Since x<=1/3 the remaining tail is less than 10^-12, so adding 33 integer units gives a valid upper bound. Decompose each argument as 2^j u. At any branch, fractional knapsack with upper log weights and exact integer costs overestimates the attainable scaled log. If that upper bound is less than the lower log target, discard. A cheaper feasible leaf is identified by the exact integer product threshold. Thus no floating comparison is needed for the optimality certificate.

```js
const prime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d);
const P=[83,139,167,181,191,...Array.from({length:679},(_,i)=>199+i).filter(prime)];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const f=(a,b)=>{let g=gcd(a<0n?-a:a,b);return[a/g,b/g]},mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
let K=[1n,1n],prev=[0n,1n];for(let r=1;r<13;r++){let B=f(BigInt(2*r)**2n,BigInt(14*(14-r))**2n);K=mul(K,sub(B,prev));prev=B}
const NUM=(101n**2n*K[1])**13n,DEN=(2600n**2n*K[0])**13n,L=360360n,S=10n**12n;
function isqrt(n){let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function small(a,b){let ap=a,bp=b,acc=0n;for(let k=0;k<32;k++){acc+=2n*S*ap/(BigInt(2*k+1)*bp);ap*=a*a;bp*=b*b}return[acc,acc+33n]}
const l2=small(1n,3n);
function logs(n){let j=n.toString(2).length-1,h=1n<<BigInt(j),v=small(n-h,n+h);return[BigInt(j)*l2[0]+v[0],BigInt(j)*l2[1]+v[1]]}
let Q=P.map(p=>({p,c:BigInt(p)**7n,w:logs(BigInt(p))[1]})).sort((a,b)=>a.w*b.c>b.w*a.c?-1:1);
function opt(T){let prefix=[],prod=1n;for(let p of P){prefix.push(p);prod*=BigInt(p);if(prod>=T)break}let W=logs(T)[0],best=prefix.reduce((s,p)=>s+BigInt(p)**7n,0n),ans=prefix,nodes=0,prune=0,hits=0;function go(i,c,w,prod,chosen){nodes++;if(c>=best)return;if(prod>=T){best=c;ans=chosen.slice();hits++;return}let gain=w,rem=best-1n-c;for(let j=i;j<Q.length&&rem>0n;j++){let a=Q[j];if(a.c<=rem){gain+=a.w;rem-=a.c}else{gain+=rem*a.w/a.c;break}}if(gain<W){prune++;return}if(i>=Q.length)return;let a=Q[i];chosen.push(a.p);go(i+1,c+a.c,w+a.w,prod*BigInt(a.p),chosen);chosen.pop();go(i+1,c,w,prod,chosen)}go(0,0n,0n,1n,[]);return {nodes,prune,hits,len:ans.length,max:Math.max(...ans),best:String(best)}}
let oldNum=(91n**12n)**13n,oldDen=13n**13n;
console.log(opt(isqrt(NUM/(DEN*L*L))+1n)); // 115,57,0,57,509
console.log(opt(isqrt(NUM/DEN)+1n));        // 119,59,0,59,523
console.log(opt(oldNum/(oldDen*L)+1n));      // 881,311,0,108,857
console.log(opt(oldNum/oldDen+1n));          // 563,263,0,110,863
```

Archive links: [prime-site modulus/bit frontier](https://github.com/eliottcassidy2000/math/commit/db77b255dba5164244ae564d5bc44ae270ef031e), [fixed-mass marked banks](https://github.com/eliottcassidy2000/math/blob/a45d58b1645fe8fbf2c06ccbe3e50c4622d22813/research/weil-jordan-fixed-mass-colored-extremes-physical-gamma-gaps.md), [named physical endpoint counts](https://github.com/eliottcassidy2000/math/commit/8c2cd801881f14fdf5f69c7dc3102bd8096f1138). The [adaptive 36-torus budget](https://github.com/eliottcassidy2000/each-problem/commit/b6103fcb82b4c73309ffb9a826d32f938d963b24) is a different optimization of named prime reads: here success is a deterministic product threshold, not mean-square signal.
