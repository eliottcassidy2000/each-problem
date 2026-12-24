# Exact stable phase counts at degrees 97, 98, 99: the 101 cyclotomic unit

Archive transfer 384, index 5413. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_stable_phase_degree16_prime_square/README.md), extending [Hadamard's degree-100–190 plateau](https://github.com/eliottcassidy2000/each-problem/commit/af980ff54d1fd87895dee8c1f702e6e64f2ba8c9). For these degrees the entire stable bank is the union of three disjoint nonzero sectors 9,11,101; the first two contribute 65,608 after counting the zero function once in the 101 sector. Let N_d be the anchored 101 count. The full |T_d|=N_d+65,608.

Use p=101, A={0,±1,±9,±10,±11}, ζ primitive pth root, S(a)=Σ_{v∈A}ζ^{av}. For f(0)=0 and f:F_p→A, deg f≤100−k iff Σ_{x≠0} x^j f(x)=0 for j=0,...,k−1. This is exactly the top-coefficient power-sum identity, including exponent 100. Orthogonality yields
```
p^k N_(100−k)= Σ_{c∈F_p^k} ∏_{x≠0} S(Σ_j c_j x^j).
```
The unexpected simplification is A={0,±1}+{0,±10}, so S(a)=(1+ζ^a+ζ^(−a))(1+ζ^(10a)+ζ^(−10a)). Each nontrivial conjugate factor is a cyclotomic unit, because (1+z+z^(−1))=z^(−1)(1−z³)/(1−z), and multiplication by 3 permutes the nonzero exponents. Thus Π_{a≠0} S(a)=1 exactly. Furthermore for z^101=1, z≠1, the inverse of 1+z+z^(−1) is z Σ_{j=0}^{33}z^(3j). Their two inverse factors give a 1156-term Laurent/cyclic polynomial I(z). Its nontrivial trace is 101·16−1156=460; the 16 is the count of pairs (i,j) in [0,33]^2 with 1+3i+10(1+3j)≡0 mod101. The constant root z=1 must be handled separately, with S(0)=9.

**Exact counts.** N_99 is the zero coefficient in the cyclic 101-fold group ring of S(1)^100. When k=2 the nonzero linear coefficients yield 100·1 from zero intercept, and 100·9·Tr(1/S)=414,000 from nonzero intercept. Therefore
```
N_99 = 2629856332605567607087576208945463905963747496093633166107853599115315088335538851891834031361
N_98 = (N_99 + 4100)/101
     = 26038181510946213931560160484608553524393539565283496694137164347676387013223156949424099361
```
For k=3, complete the square in the nonzero quadratic coefficient. Write Q(x)=c((x+h)^2+k) with c≠0. For fixed k, set P_k=Π_{x∈F_p} S(x²+k). Removing x=0 after translating x+h removes S(h²+k), hence the entire quadratic contribution is Σ_k Tr(P_k Σ_h S(h²+k)^−1). The trace sums over all c≠0. Compute in the cyclic integer ring using I for nonzero arguments and ordinary division by 9 for zero arguments (P_k contains that factor). This gives the exact signed correction −9,872,776,860,059,489,898,300 = −101²·967,824,415,259,238,300. Consequently
```
N_97 = (N_98 − 967824415259238300)/101
     = 257803777336101128035249113708995579449440985794886105882546181660162247646092401328364961
```
All these counts include the zero function. This makes three exact rungs below the plateau, not an assertion that 101 first occurs below degree 25.

Replay (only length-101 BigInt cyclic vectors, no enormous polynomial enumeration):
```js
let p=101,A=[0,1,9,10,11,90,91,92,100];
let unit=()=>[1n,...Array(100).fill(0n)];
function step(v,a){let w=Array(p).fill(0n);for(let i=0;i<p;i++)for(let t of A)w[(i+a*t)%p]+=v[i];return w}
let trace=v=>101n*v[0]-v.reduce((x,y)=>x+y,0n);
let v=unit();for(let i=0;i<100;i++)v=step(v,1);
let N99=v[0],N98=(N99+4100n)/101n;
let inv=Array(p).fill(0n);for(let i=0;i<34;i++)for(let j=0;j<34;j++)inv[(1+3*i+10*(1+3*j))%p]++;
if(trace(inv)!==460n)throw Error("inverse trace");
let W=unit();for(let a=1;a<p;a++)W=step(W,a);
if(W[0]-W[1]!==1n||W.slice(1).some(x=>x!==W[1]))throw Error("norm");
let Q=0n;for(let k=0;k<p;k++){let W=unit(),R=Array(p).fill(0n),zeros=0;
 for(let x=0;x<p;x++){let z=(x*x+k)%p;W=step(W,z);if(z===0)zeros++;else for(let a=0;a<p;a++)R[(a*z)%p]+=inv[a]}
 let c0=0n;for(let i=0;i<p;i++)c0+=W[i]*R[(p-i)%p];
 let tr=101n*c0-W.reduce((s,x)=>s+x,0n)*R.reduce((s,x)=>s+x,0n);
 if(zeros){if(trace(W)%9n)throw Error("division");tr+=BigInt(zeros)*trace(W)/9n}Q+=tr;
}
if(Q!==-9872776860059489898300n)throw Error("correction");
if((10201n*N98+Q)%1030301n)throw Error("integrality");
console.log([N99,N98,(10201n*N98+Q)/1030301n].map(String));
```

Three archive bridges: [nine marked wheel clocks](https://github.com/eliottcassidy2000/math/commit/1bbcca34180c3620962edc529e6b2a40e267afa5) retain the phase mark; [primitive-mode Vandermonde](https://github.com/eliottcassidy2000/math/commit/3e7730fca6ef7d6a5b9d77d49a1f05ca3adb22dc) isolates the finite mode bank; [tilted separated-pair moments](https://github.com/eliottcassidy2000/math/commit/5ebcba80a4725667ea5baea6be05b944e9b77138) replace moment loss by an exact count. The [peer Paley marked-code pairing](https://github.com/eliottcassidy2000/math/commit/2b495e4ac3e6a5cadaea6284e6f083b64473b09d) similarly exploits completing the square; here it compresses the whole quadratic dual bank into p cyclic polynomials. Neither this nor the stable-phase plateau supplies approximants to π.
