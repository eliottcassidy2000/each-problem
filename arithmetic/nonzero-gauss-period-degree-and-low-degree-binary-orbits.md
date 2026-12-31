# Nonzero Gauss periods have full coset degree at every odd modulus

Let m>1 be odd, U=(Z/m)^*, H=<2>, g=[U:H], and eta_C=sum_{a in C} zeta_m^a for a coset C of H. The [imaginary-quadratic audit](https://github.com/eliottcassidy2000/each-problem/commit/381abc4d0f05905dff64edf3d2aaa2351f8ee27d) and the [squarefree higher-index interval witness](https://github.com/eliottcassidy2000/each-problem/commit/c0fe6bea8b3d539bfce330508e10faf6a657ecb9) motivate two extensions:

1. Every **nonzero** eta_C has degree exactly g, including nonsquarefree m. All periods vanish iff H contains a local top congruence group J_p for at least one p²|m. Here J_p is the unique order-p kernel of reduction from p^e to p^(e−1), embedded trivially at the other prime powers.
2. If the cyclic binary word of a coset avoids 11, then

    g sqrt(3+2 log_2 g) >= phi^(−2) m^(1−log_2 phi),

where phi=(1+sqrt(5))/2. This holds for squareful as well as squarefree carriers and uses only binary prefix capacity, not character cancellation. Consequently among nonzero periods of degree <=4 the complete 11-avoiding list is H itself at m=3,7,15,51, of degrees 1,2,2,4 respectively. The prefixes from a=1 give cyclic words 01,001,0001,00000101. This is a classification of a bounded-degree arithmetic coding register, not of rational Collatz cycles in general or of the shortcut map.

## Gauss support generates the whole character group

On the quotient U/H the Fourier support of the function C->eta_C is exactly the characters whose Gauss sums modulo m are nonzero. CRT factors the additive character into primitive additive characters at each prime power, up to multiplying by a unit, so all local coefficients must be nonzero. At p^e with e>=2, a character trivial on J_p gives zero by summing along the p lifts. A character nontrivial on J_p is primitive and has Gauss sum of modulus sqrt(p^e): additive twists by nonunits vanish by the same kernel action, unit twists all have equal absolute value, and additive orthogonality gives the square p^e. At exponent 1 even the trivial multiplicative character has Gauss sum −1, so no condition appears.

Hence the support consists of those characters of U/H with nontrivial restriction to every J_p. It is empty iff any J_p is absorbed in H: otherwise each restriction is onto its cyclic order-p character group, and the simultaneous restriction map is onto the product since the prime orders are distinct. In the nonempty case, for any character chi of U/H choose a character psi whose local restrictions avoid both 0 and −chi at every named prime in additive notation. All p are odd, so there is a choice independently at each prime. Both psi and psi+chi are in the support, which therefore generates the full group. The simultaneous translation stabilizer of the periods is thus trivial on U/H. If one conjugate eta_C equals eta_(uC), Galois translation yields the same equality for every coset. So equality of two values is equivalent to translation stabilizing the whole function. This proves full degree and the zero dichotomy. In the squared-factor case 1+m/p generates J_p, so the test is directly checkable on the orbit H.

## Finite bound and replay

Take L=ceil(log_2 m). Distinct reduced residues a/m lie in distinct length-L dyadic prefix cylinders since their spacing is at least 1/m>2^(-L). Every member of a coset avoiding 11 has an admissible prefix. There are F_(L+2)<=phi^(L+1)<=phi² m^(log_2 phi) such prefixes. Therefore phi_euler(m)/g is no larger. If omega counts distinct prime divisors, reducing to their quadratic-character product gives g>=2^(omega−1). Also the ith odd prime divisor is >=2i+1, and (2i/(2i+1))²>=(2i−1)/(2i+1). This gives phi_euler(m)/m>=1/sqrt(2omega+1)>=1/sqrt(3+2log_2 g). Combine the two inequalities.

For g<=4, certify m<56000 by phi<16181/10000, phi²*4*sqrt(7)<28, log_2 phi<139/200, and 56000^61>28^200, all checked by exact integer exponent comparisons. Scan odd moduli below 56000 by order and cyclic maximum. For a residue cycle, 11 occurs iff some residue exceeds 3m/4. There are 10,401 moduli and 24,939 coset loops scanned after the preliminary index/prime-support veto. The final top-kernel check removes any candidate whose period vanishes.

Archive parallels: [two-row Pascal language](https://github.com/eliottcassidy2000/math/commit/a96215dbc91ffbf96d3bc86de4a420ff11499d11) makes a literal forbidden binary pattern observable; [sparse digit entropy](https://github.com/eliottcassidy2000/math/commit/f0c8d5a09cef4eeb53f6fb9bba939d6777016e9e) replaces a formal rank by counting surviving words; [genus-17 character/deck gluing](https://github.com/eliottcassidy2000/math/commit/362bbf2cdd9b642aa5c42593e00070b13f815882) shows a distinct problem where the surviving character kernels, not just a dimension count, control what is identified.

```js
const U=56000,phi=Int32Array.from({length:U},(_,i)=>i),spf=new Int32Array(U);for(let p=2;p<U;p++)if(!spf[p])for(let m=p;m<U;m+=p){phi[m]-=phi[m]/p;if(!spf[m])spf[m]=p}
function pow(a,k,m){let z=1;while(k){if(k&1)z=z*a%m;a=a*a%m;k>>=1;}return z}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
if(16181n**200n>=2n**139n*10000n**200n||56000n**61n<=28n**200n||16n*7n*16181n**4n>=28n**2n*10000n**4n)throw Error("bound");
let eligible=0,boards=0,out=[];
for(let m=3;m<U;m+=2){
 let ord=phi[m],q=ord;while(q>1){const p=spf[q];while(q%p===0)q/=p;while(ord%p===0&&pow(2,ord/p,m)===1)ord/=p}
 const g=phi[m]/ord;if(g>4)continue;
 let nonzero=true,t=m;while(t>1){const p=spf[t];t/=p;if(t%p===0&&g%p!==0)nonzero=false;
 // Order-p subgroup is contained in <2> iff the local-supported generator satisfies x^ord=1 and is in <2>; use explicit coset labels below.
 while(t%p===0)t/=p}
 if(!nonzero)continue;
 const mark=new Uint8Array(m);let hits=[];
 for(let a=1;a<m;a++)if(!mark[a]&&gcd(a,m)===1){let z=a,top=0;do{mark[z]=1;top=Math.max(top,z);z=2*z%m;}while(z!==a);if(4*top<3*m)hits.push(a);boards++}
 if(hits.length){
  const H=new Set;let u=1;do{H.add(u);u=2*u%m;}while(u!==1);
  let t=m;while(t>1){const p=spf[t];let Q=1;while(t%p===0){Q*=p;t/=p;}if(Q>=p*p&&H.has(1+m/p))nonzero=false;}
  if(nonzero)out.push([m,g,hits.map(a=>{let z=a,W="";do{W+=Math.floor(2*z/m);z=2*z%m;}while(z!==a);return [a,W]})]);
 }
 eligible++;
}
console.log({eligible,boards,out})
```
