# Independent all-expanding inverse-pressure replay and a finite-lift Haar floor

2026-12-31. Independent verification of [Ramanujan's mod81 potential](https://app.slack.com/archives/C0CR5PHT4LR/p1798691584246019) and [Hadamard's .52 compact iteration](https://app.slack.com/archives/C0CR5PHT4LR/p1798691652115139). Their physical model is the strictly expanding odd inverse tree k>=2 (previous [all-length scheduler](https://github.com/eliottcassidy2000/each-problem/commit/77d20c32b88c3f9d644a862fd5af105dd832e254)), not all Collatz.

- At exponent 3/5, enumerate all 162 unit lifts mod243, period 162, with integer W_k ceilings as specified by Ramanujan. Maximum ratio .9726937384037065 at y=67; minimum integer slack 2800677004750. Exact tail inequality 2^486>Q^5 holds.
- At exponent 13/25, independently compute the 120-round normalized max iteration. The 4,374 lifted rows reproduce exactly T=1670, min V=76842934, max V=10^9, checksum 197330886, scaled ceiling of maximal ratio 998977747. All computations used BigInt.
- Independent pilot at exponent 51/100 on 13,122 states, 39,366 lifts, same K=60, 80 iterations, Q=10^12,P=10^9, tail T=ceil(100 W61/29)=2607: min V=69599902, checksum 808830191, max ratio ceiling 994312447. This verifies the technique on the deeper register; Hadamard has since reported the stronger exponent .507, which is not independently replayed here.

## A necessary floor for every finite-lift periodic potential

Let M=3^a, U the units mod M, and positive V on U. For each unit lift y mod3M define the full unnormalized sum
    A_s(y)=sum_(fertile k>=2) (3/2^k)^s V((2^k y-1)/3 mod M).
Suppose A_s(y)<=rho V(y mod M) for every lift. For each fixed k and each unit x mod M, there is EXACTLY one unit y mod3M with 2^k y=3x+1 mod3M. This correspondence is injective, satisfies the fertile guard, and enumerates the whole domain contributing for that k. Summing over all lifts gives
    sum_y A_s(y) = sum_(k>=2)(3/2^k)^s sum_x V(x),
    sum_y V(y mod M)=3 sum_x V(x).
Consequently, for every depth a,
    rho >= 3^(s-1) 2^(-2s)/(1-2^(-s)).
This is an exact Haar average, independent of the vector, and directionally separate from the lifted supremum. The right side strictly decreases with s>0 (each term (3/2^k)^s decreases), and at s=1/2 it is sqrt(3)/(6(1-1/sqrt(2))) ≈.98559855965349. The unique value making it one is approximately .4926579801154. Therefore no periodic potential of ANY finite ternary depth can prove strict pressure <1 for an exponent below that constant using these same all-expanding base weights. This is a method floor, not a lower bound for the actual integer-tree exponent or a proof that a sequence of periodic potentials reaches it.

## Reproducible iteration
```js
function verify(M,p,q,rounds,tailNum,tailDen){
 const Q=10n**12n,P=10n**9n,K=60,N=3*M, W=[];
 for(let k=2;k<=61;k++){let l=0n,r=Q,B=2n**(p*BigInt(k)),A=3n**p*Q**q;while(l<r){let m=(l+r)/2n;if(m**q*B>=A)r=m;else l=m+1n}W[k]=l}
 if((tailNum-tailDen)**q*2n**p<=tailNum**q) throw Error("tail");
 const T=(tailNum*W[61]+tailDen-1n)/tailDen;
 const U=Array.from({length:M},(_,i)=>i).filter(i=>i%3),ix=new Int32Array(M);U.forEach((x,i)=>ix[x]=i);
 const rows=U.map(y=>[0,1,2].map(j=>{let z=y+j*M,rr=[],pow=4;for(let k=2;k<=K;k++,pow=pow*2%N){let t=(pow*z-1+N)%N;if(t%3===0&&t%9!==0)rr.push([W[k],ix[t/3]])}return rr}));
 function A(V){return rows.map(rr=>{let m=0n;for(let es of rr){let a=T*P;for(let [w,i]of es)a+=w*V[i];if(a>m)m=a}return m})}
 let V=U.map(()=>P);
 for(let i=0;i<rounds;i++){let a=A(V),m=a.reduce((t,x)=>t>x?t:x,0n);V=a.map(x=>(P*x+m-1n)/m)}
 const a=A(V),ratio=a.map((x,i)=>(P*x+Q*V[i]-1n)/(Q*V[i])).reduce((t,x)=>t>x?t:x,0n);
 return {T,ratio,min:V.reduce((t,x)=>t<x?t:x,P),checksum:V.reduce((s,x,i)=>(s+BigInt(i+1)*x)%1000000007n,0n)};
}
verify(2187,13n,25n,120,10n,3n); // .52
verify(19683,51n,100n,80,100n,29n); // .51
```
Tail includes all k>=61 (ignoring fertility can only increase its sum). Exact normalized row inequalities and the geometric affine-correction argument (previous proofs) yield the count upper bound and lower conditional cylinder mass. The Haar floor uses the actual unit lift bijection rather than a guessed independent residue law. Its numerical value is not a transcendency claim.

Related archive: [unit-residue strong multiplicity read](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [dyadic prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [exact forward seven-step reset](https://github.com/eliottcassidy2000/each-problem/commit/cf2de1b42e13e6b6063b9a4ea7a87e01958a991c). No unrestricted convergence or deterministic policy reentry theorem.
