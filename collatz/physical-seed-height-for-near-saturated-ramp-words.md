# Physical seed height for near-saturated Collatz ramp words

Use the shortcut map even x→x/2, odd x→(3x+1)/2. Parse a word into zero-tokens 01^L, with cap 0≤L≤M. The ramp clock concerns legal choices of L; here we price realization by a positive integer. At every fixed cap M≥2, a word of j tokens with bounded total deficit Δ=Σ(M−L) needs an initial seed exponential in j. This holds for all near-saturated orders, not just the greedy order. It does not exclude realizations at the requisite high seeds.

## Exact price of a saturated run

Write A=3^M, B=2^(M+1), ρ=A/B>1, d=A−B, c=2A−B, γ=c/d. A saturated token takes x to (Ax+c)/B, so
```
d·T_M^t(u)+c = (A/B)^t (du+c).
```
Here d and A are odd. Integrality at the end of t consecutive saturated tokens forces B^t | du+c, hence du+c≥B^t and d·T_M^t(u)+c≥A^t. The divisibility is also the exact starting residue of this parity word. For a fixed parity word, affine integrality is equivalent to having the word: the parity of the constant term in its numerator fixes the first bit, and then division of the equation by 2 gives the same congruence for the remaining word. This also proves uniqueness of the prescribed class at its complete length.

For a fixed prefix P with affine map (A₀x+C₀)/B₀ (B₀ a power of two, A₀ a power of three), put a=dA₀, b=dC₀+cB₀ and Q_t=B₀B^t. The prefix followed by t saturated tokens is realized exactly on the class ax+b≡0 mod Q_t. Indeed its reduction mod B₀ forces the prefix, and the remaining equation is precisely the run condition. For Q_t>b its least positive seed is
```
x_t=(Q_t j_t−b)/a,
1≤j_t≤a,     j_t≡b Q_t^(-1) mod a.
```
Thus (x_t+b/a)/Q_t is exactly periodic with period ord_(a/gcd(a,b))(B), with period one at denominator one. For the canonical greedy ramp take P to be its unsaturated prefix, obtained by choosing L=min(M,floor(2(s+2)/3)) after s letters until the cap is first reached. For M=2 this prefix is 01 and the least greedy seeds for t=0,1,2,3 are 2,18,242,2034 (exactly 2^(2+3t)−2). Cap M=1 is different: repeated 01 actually occurs at the seed 2, the trivial cycle.

## All near-saturated orders, not only the greedy prefix

Let T be the number of saturated tokens and J the number of deficient ones, so J≤Δ and T≥j−Δ. For every L≤M the token map obeys T_L(x)+γ≤ρ(x+γ) on x>0, since both slope and intercept are bounded by the saturated ones. If the i-th maximal saturated run has length t_i, and S_i is the number of preceding saturated tokens, then its input u satisfies u+γ≤ρ^(S_i+J)(x+γ). Its exact divisibility gives
```
t_i ≤ H + λ S_i,
H=log_B(d(x+γ))+λ J,      λ=log_B ρ >0 .
```
There are at most J+1 such runs. Unroll S_(i+1)≤(1+λ)S_i+H from S₁=0 to get the physical seed bound
```
log_B(d(x+γ)) ≥ λ T/[(1+λ)^(J+1)−1] − λ J
             ≥ λ·(j−Δ)₊/[(1+λ)^(Δ+1)−1] − λΔ.
```
For the canonical greedy count after saturation, the minimum zero count at length m is ceil((m+C_M)/(M+1)), where C_M is the ramp's fixed burn-in deficit. At most K fewer odd steps gives at most K extra zeros, so Δ≤C_M+M+(M+1)K; a truncated final token is simply deficient. Hence for fixed M,K all such realizations require exp(Ω(m)) initial height. More generally Δ=o(log j) still forces log x≥j^(1−o(1)) at fixed cap. At fixed height the height bound rules out a long near-saturated word, independent of word-order optimization.

This uses the token grammar alone, so imposing the additional marked coast conditions can only reduce the realized set. Compare the [non-tight wall word asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/b4b7e7b51bffb81c5c07527ba2046fb63846a852) and the [L298 backward profile](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/d1/L298_floor_word/_proof.md): this is a physical seed constraint, not a proof of convergence or of a finite global cap.

Archive lenses: [periodic ramp quotas](https://github.com/eliottcassidy2000/math/commit/fe0bc51ea6206d4faaa2487c1324d7a2f5ebe179) distinguishes the combinatorial clock from its realization; [named boundary schedules](https://github.com/eliottcassidy2000/math/commit/e2ce4c9b35887d3b8fad0a9930e7999b1a73ea12) keeps the finite prefix; [movable four-root exit](https://github.com/eliottcassidy2000/math/commit/9ad403c39bc2c1035d9c531fe1ab35f0b95141fd) motivates pricing every actual run instead of assuming a single forced exit.

```js
const assert=x=>{if(!x)throw Error('certificate')};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,b)=>(a%b+b)%b;
function inv(a,m){let [r,s,u,v]=[a,m,1n,0n];while(s){const q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v];}assert(r===1n);return mod(u,m);}
function prefix(w){let A=1n,C=0n,B=1n;for(const b of w){
 if(b==='1'){A*=3n;C=3n*C+B;} B*=2n;
}return {A,B,C};}
function trajectory(x,w){for(const b of w){assert(Number(x&1n)===Number(b));x=b==='1'?(3n*x+1n)/2n:x/2n;}return x;}
let checks=0;const caps=[];
for(let M=2;M<=10;M++){
 let w='',n=0;
 for(;;){let l=Math.min(M,Math.floor(2*(n+2)/3));if(l===M)break;w+='0'+'1'.repeat(l);n+=l+1;}
 const {A,B,C}=prefix(w),a=3n**BigInt(M),b=2n**BigInt(M+1),d=a-b,c=2n*a-b;
 const H=d*A,T=d*C+c*B,g=gcd(H,T);
 let denom=H/g,jj=[];
 for(let t=0;t<=19;t++){
  const Z=B*b**BigInt(t),k=mod(T*inv(Z,H),H);
  let j=k;while(j*Z<=T)j+=H;
  const x=(Z*j-T)/H;
  assert(x>0n&&x<=Z&&mod(H*x+T,Z)===0n);
  const out=trajectory(x,w+('0'+'1'.repeat(M)).repeat(t));
  if(t>=1)assert(d*out+c>=a**BigInt(t));
  if(t<4)jj.push(x.toString());
  checks++;
 }
 caps.push([M,n,denom.toString(),jj]);
}
let seed=41;
const r=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;};
for(let rep=0;rep<600;rep++){
 const M=2+r(6),j=4+r(24),T=Array.from({length:j},()=>r(5)?M:r(M));
 const w=T.map(l=>'0'+'1'.repeat(l)).join(''),p=prefix(w),x=mod(-p.C*inv(p.A,p.B),p.B)||p.B;
 const rho=3**M/2**(M+1),b=2**(M+1),d=3**M-b,gamma=(2*3**M-b)/d,lambda=Math.log(rho)/Math.log(b);
 const D=T.reduce((s,l)=>s+M-l,0),runs=[];let v=0;
 for(const l of T){if(l===M)v++;else if(v){runs.push(v);v=0;}}
 if(v)runs.push(v);
 const total=runs.reduce((s,t)=>s+t,0);
 if(total){const bound=lambda*total/Math.expm1(runs.length*Math.log1p(lambda))-lambda*(j-total);
 assert(Math.log(d*(Number(x)+gamma))/Math.log(b)+1e-10>=bound);}
 trajectory(x,w);checks++;
}
console.log({checks,caps});
```
