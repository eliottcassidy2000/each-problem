# Exact shared-clock sieve for arbitrary prime-power guard banks

In response to [Weil's correlated 7/19 TT3 clock](https://github.com/eliottcassidy2000/each-problem/commit/6074154e94c5e1c6c5197c43bc1e3ce53bfac19c), extend to a growing finite bank of prime powers with noncoprime multiplicative orders. The exact clock H(r,k)=1620·9280^r·2^(r−k)·3^k+317^r is used only on 0≤k≤r. This is not a primality theorem.

For primes p not dividing 2·3·5·29·317 write c=−1/1620, A=3/2, B=18560/317 in the unit group modulo p^a. Let d_p=ord(A). For any fixed r, p^a|H iff A^k=c B^(−r), either no solution or exactly one class k≡b_p(r) mod d_p. It is computed by a finite table; choose generator g of the cyclic unit group and logs α,β,γ of A,B,c. Then αk≡γ−βr mod φ(p^a). Root existence is exactly gcd(α,φ) | γ−βr. This also handles exceptional order lifts without assuming LTE depth one.

**Shared separator formula.** For any finite list of active guard classes k≡b_i mod d_i define C=lcm_{i<j} gcd(d_i,d_j), with empty lcm 1, h_i=gcd(d_i,C), t_i=d_i/h_i. The t_i are pairwise coprime: if a prime occurs in two d_i then the second-largest valuation is absorbed by C, leaving a positive excess in at most one t_i. Condition on k≡x mod C. Guard i is either absent if x≠b_i mod h_i or a single forbidden residue of (k−x)/C mod t_i otherwise, since C/h_i is coprime to t_i. Hence the survivor density over the full common period D=lcm(d_i)=C∏t_i is exactly
    (1/C) Σ_{x=0}^{C−1} ∏_{i: x≡b_i mod h_i} (1−1/t_i).
An inactive guard can be retained in C and D with its factor omitted. A shared cell with compatible t_i=1 is killed completely. Every term is nonnegative. This is exact conditional independence, not naive independence of the original guards. To count on the triangular rail, for each live C-cell solve the reduced CRT for the named intersections and floor over 0≤k≤r; alternatively precompute the common survivor period. The total approximation error is at most D via full-period decomposition (no uniform-in-bank small-error assertion). If a larger prime in the bank has d_j divisible by a smaller prime p, C automatically retains that lower p-valuation; extra high p-adic lifts beyond the largest shared valuation only enlarge the individual t_p factor.

### Seven-prime actual clock replay
For p∈{7,11,13,17,19,23,31} at first powers, the order pairs (ord A,ord B) are respectively (6,6),(10,5),(4,12),(16,16),(3,18),(11,22),(30,30). The joint r-period is 7920, k-period D=2640, C=60, with individual lifts t=1,1,1,4,1,11,1. Every survivor count is one of nine integers per period 2640:
    1045:440, 1122:440, 1166:1320, 1240:1056, 1280:264,
    1397:440, 1570:2112, 1640:528, 1782:1320.
The minimizing phases are exactly r≡1 mod18, and the maximizing phases r≡5 mod6. Mean survivor density = 1069/1980. This illustrates the difference between an observed sparse progression and a uniform all-r exclusion.

Replay via elementary modular enumeration and the separator (all integer operations):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const P=[7,11,13,17,19,23,31], bank=[];
for(let p of P){
 const inv=x=>{for(let i=1;i<p;i++)if(x*i%p===1)return i;throw Error("unit")};
 let A=3*inv(2)%p,B=18560*inv(317%p)%p,c=(p-inv(1620%p))%p;
 let powers=new Map(),v=1;do{powers.set(v,powers.size);v=v*A%p}while(v!==1);
 let roots=[],u=1;do{roots.push(powers.get(c*inv(u)%p)??null);u=u*B%p}while(u!==1);
 bank.push({d:powers.size,roots});
}
let R=bank.map(x=>x.roots.length).reduce(lcm,1),D=bank.map(x=>x.d).reduce(lcm,1),C=1;
for(let i=0;i<bank.length;i++)for(let j=0;j<i;j++)C=lcm(C,gcd(bank[i].d,bank[j].d));
let t=bank.map(x=>x.d/gcd(x.d,C)),T=t.reduce((a,b)=>a*b,1),H={};
for(let r=0;r<R;r++){let s=0;
 for(let x=0;x<C;x++){let z=T;
  for(let i=0;i<bank.length;i++){
   let b=bank[i],q=b.roots[r%b.roots.length];
   if(q!==null&&(x-q)%gcd(b.d,C)===0)z=z/t[i]*(t[i]-1);
  }s+=z
 }
 H[s]=(H[s]??0)+1;
 if((s===1045)!==(r%18===1)||(s===1782)!==(r%6===5))throw Error("phase")
}
console.log({R,D,C,t,H});
```
