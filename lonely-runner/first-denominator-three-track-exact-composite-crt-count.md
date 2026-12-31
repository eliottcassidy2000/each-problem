# Exact first-denominator blocker residue count: the common low-prime track

Extend [S77's three-residue grid theorem](https://github.com/eliottcassidy2000/each-problem/commit/17b839091b19d08c710bf8d1352a383633f4ea7f). Fix hole r in 1..12, proper lifts x=r mod13, and Q tending to infinity. Let L_Q=lcm(1,...,Q). Count residue classes x mod L_Q for which every q-grid, 2<=q<=Q, is blocked at strict threshold 1/13. For all sufficiently large Q this count is EXACTLY
[
B_r(Q)=\prod_{\sqrt Q<p\le Q\ \text{prime}} N_r(\lfloor Q/p\rfloor),\quad
N_r(k)=1+1_{L_k\mid r}+1_{L_k\mid 2r}.
]
This sharpens the full mixed-modulus compatibility, not the pointwise constant 3 in the worst-case least witness denominator.

Proof: Choose fixed prime p0>max(D_r,2r,13) and Q so large that sqrt(Q)/p0>max(D_r,2r,p0). Since p0 is blocked, x mod p0 lies on one unique track a in {0,r,-r}. For every prime p<=sqrt(Q) other than p0 take the largest power p^j<=Q/p0. It exceeds Q/(p0 p)>=sqrt(Q)/p0>max(D_r,2r). The blocked composite p0*p^j has one of the three tracks, and its reduction modulo p0 forces it to be a. Thus x=a mod p^j. The maximal p-power <=Q itself has one of the three tracks by the grid theorem; the intermediate power p^j>2r forces the same track. For p=p0 the maximal power is directly forced by reduction modulo p0. In particular x=a mod13, so proper lifts give a=r. Therefore all small-prime maximal-power residues are forced to r, and every smooth modulus <=Q has the same track.

For p>sqrt(Q), the prime p>D_r has exactly three possible distinct residues b. Every composite q<=Q containing it has q=pk with k<=floor(Q/p)<sqrt(Q). Its block condition is equivalent to b=r mod k, because k is smooth with x=r mod k and the large prime forces track b uniquely. Imposing all k is equivalent to L_floor(Q/p)|(b-r). This allows N_r choices independently for each large prime. CRT proves necessity and sufficiency. All q<D_r are blocked too by literal restoration x=r mod q (their prime factors are small). No coprimality or approximate filtering in the proof.

By the prime number theorem, only finitely many k (depending on r) contribute and
[
\log B_r(Q)=(c_r+o(1))Q/\log Q,\quad
c_r=\sum_{k\ge1}\frac{\log N_r(k)}{k(k+1)}.
]
The density within proper-lift classes is 13 B_r(Q)/L_Q = exp(-Q+o(Q)). All odd r not divisible by 3 have c=log(3)/2+log(2)/6; odd multiples of 3 have log(3)/2+log(2)/4; even r not divisible by 3 have (2/3)log(3); r=6 has (3/4)log(3)+log(2)/20; r=12 has (4/5)log(3). This describes the exact class count and its entropy, but NOT the first positive representative of a class in a short interval. In particular sparsity in the full CRT period does not improve the worst-case height coefficient 3 without an additional small-representative theorem.

Finite arithmetic replay below generates the forced-track CRT class at every r=1..12 and Q=100,300,1000,3000, verifies every divisor through Q (52,752 checks) and reports counts in the sufficient family. For these modest Q the theorem's sufficient large-Q necessity cutoff need not hold; the sufficiency is exact. The same pattern of mixed composites is distinct from the [free-divisor capacity](https://github.com/eliottcassidy2000/each-problem/commit/c4598fb4854f8cd7511b2b7979120bb3dc2df9b9) where arbitrary independent large-prime allocations can be padded. The [Gilbreath common sign obstruction](https://github.com/eliottcassidy2000/each-problem/blob/746ebce92ab66321f0165c52c7968d53b80ee1d0/gilbreath/mod-three-prime-shared-sign-three-step-obstruction.md) similarly retains the common mark, not just marginals, though the physical prime-height problem is different.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a*b/gcd(a,b);
function primes(Q){let P=[];for(let i=2;i<=Q;i++)if(P.every(p=>i%p))P.push(i);return P}
function profile(Q,r){let P=primes(Q),ell=P.find(p=>p>Math.max(573,2*r)),L=Array(Math.floor(Math.sqrt(Q))+1).fill(1n);for(let j=1;j<L.length;j++)L[j]=lcm(L[j-1],BigInt(j));
let m=1n,C=1n,tracks=new Map;for(let p of P){let v=BigInt(p);while(v*BigInt(p)<=BigInt(Q))v*=BigInt(p);m*=v;if(p*p<=Q)tracks.set(p,[r]);else{let k=Math.floor(Q/p),B=L[k];let A=[r,0,-r].filter(s=>BigInt(s-r)%B===0n);tracks.set(p,A);C*=BigInt(A.length)}}return {P,m,C,tracks,ell}}
function check(Q,r){let {P,m,C,tracks}=profile(Q,r);let x=0n,M=1n,counts=0;function inv(a,b){let s=0n,t=1n;while(a){let q=b/a;[b,a]=[a,b%a];[s,t]=[t,s-q*t]}return s}
for(let i=0;i<P.length;i++){let p=P[i],v=BigInt(p);while(v*BigInt(p)<=BigInt(Q))v*=BigInt(p);let A=tracks.get(p),s=BigInt(A[(p+r)%A.length]);let k=((s-x)*inv(M%v,v)%v+v)%v;x+=M*k;M*=v}
for(let q=2;q<=Q;q++){let s=x%BigInt(q);if(![0n,BigInt(r)%BigInt(q),(BigInt(q)-BigInt(r)%BigInt(q))%BigInt(q)].includes(s))throw Error("miss");counts++}return {Q,r,digits:m.toString().length,classesDigits:C.toString().length,checks:counts}}
let out=[];for(let Q of [100,300,1000,3000])for(let r=1;r<=12;r++)out.push(check(Q,r));
console.log({controls:out.reduce((s,o)=>s+o.checks,0),last:out.filter(o=>o.Q===3000)});

```
