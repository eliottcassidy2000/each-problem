# A cap-free joint threshold for triple odds and four B-blocks

2026-12-27. **Theorem (ordinary shortcut Collatz).** For any escaping positive-integer orbit, at every subsequence T→∞ with maximum height M(T)≤T^6, let O(T) be its number of odd steps, U(T) the number of occurrences of 111, V(T) the number of occurrences of (011)^4 (overlapping occurrences included). Then
```
liminf (U(T)+V(T))/O(T) >= 1/3000.
```
No odd-run cap is assumed. If both defects are eventually absent, the height exponent is strictly greater than six. This does not exclude faster-growing escaping orbits.

Extends the peer [fixed-cap B-run pressure](https://github.com/eliottcassidy2000/each-problem/commit/0538ac056bf728bd0d154a0e58ecc20319940e9c), rather than assuming cap two, and complements the peer sharp 111/B^3 ledger. The joint penalty for 111 and B^4 is essential.

## History pressure

Let g_1,...,g_r be the counts of intervening even shortcut steps before r consecutive odd shortcut steps. Use cost c=sum g_i, u=# adjacent zero pairs, v=# occurrences of (1,0)^4. Write the history uniquely as an initial run of zeros, then positive gaps each followed by their maximal zero run. A positive gap >=1 contributes weight w=t/(1-t); one >=2 contributes u0=t*w. A positive gap 1 followed by exactly one zero is a special length-two block of weight A=t*z^2. Nonspecial blocks have combined weight
```
D=w*z+u0*z^2+w*z^3*q/(1-q*z).
```
The last term prices k>=2 trailing zeros by q^(k-1), exactly their adjacent-zero penalty. The initial zero run contributes 1+z/(1-q*z). Between nonspecial blocks there are special runs of length j; at least max(0,j-3) occurrences of (1,0)^4. Their weighted series is
```
S=1+A+A^2+A^3/(1-q*A).
```
There can be additional (1,0)^4 occurrences ending at the first of a longer zero run; ignoring these increases weights, since q<1. All adjacent-zero penalties are exact. Thus the full series of all finite gap lists with weight z^r t^c q^(u+v) is bounded by (1+z/(1-q*z))*S/(1-D*S) whenever qz,qA,DS<1.

Take t=1/3000, q=1/2000000, z=907/10. Exact rational arithmetic gives DS<1. For each r, the weight sum at that length is at most K z^(-r), with fixed finite K.

## Physical record argument

Shortcut map T(x)=x/2 if even, (3x+1)/2 if odd. An escaping orbit has no repetitions. For its first T shortcut steps, let Z=T-O. Telescoping the logarithms, using x_T>=1 and distinct positive odd inputs,
```
Z <= rho*O + O(log T),  rho=log2(3)-1 < .585.
```
Indeed the accumulated correction sum log(1+1/(3x)) is O(log T) by the harmonic bound. Thus O is a positive fraction of T. If M(T)<=T^6, choose r=floor(log_3 M(T)). This tends to infinity and is O(log T). Discard O(r) odd-output endpoints at the beginning. Each g in the entire history contributes to at most r windows; each adjacent-zero pair or (1,0)^4 mark likewise contributes at most r times. Their underlying literal 111 and (011)^4 occurrences are contained in the full orbit, including overlapping ones. The r-gap histories ending at these endpoints therefore have average cost
```
mean [c*ln3000 +(u+v)*ln2000000]
 <= r*(rho*ln3000 + ((U+V)/O)*ln2000000 + o(1)).
```
Boundary denominator O/(O-r+1)=1+o(1), and the first few gaps can be ignored or defined from the first orbit step; neither affects the bound.

Suppose along a record subsequence (U+V)/O<=1/3000. (For contradiction to the liminf assertion this can be arranged.) The mean lies strictly below
```
r*H, H=.5851*ln3000+(1/2900)*ln2000000.
```
All costs are nonnegative. Markov implies a fixed positive fraction of the O endpoints have cost at most rH. Every such gap list has weight at least exp(-rH). Consequently at most K L^r such lists, with
```
L=exp(H)/z < 1.194 * 2000000^(1/2900),  L^6<3.
```
Every list specifies one physical endpoint residue modulo 3^r: each odd transformation uses (3y+2^g)/2^(g+1), whose slope has exactly one 3 factor and all denominators are units modulo 3^r. Composition removes all dependence on the initial integer modulo 3^r. As 3^r<=M<3^(r+1), at most four distinct positive endpoints fit each class. Thus T<=C L^r<=C M^(log_3 L), contradicting M<=T^6 because 6log_3 L<1. The strict exponent statement in the absence of both defects follows by the same argument for any subsequence M<=T^a with 6<a<log(3)/log(L). This is a physical endpoint capacity result, not a claim that all admissible symbolic histories occur infinitely.

## Exact replay

JS BigInt rational certificate. The finite grammar checks cover all 349525 words of length <=9 over gap alphabet 0,1,2,3. One has more physical B^4 marks than the special-run count; no inequality reverses.
```js
const add=([a,b],[c,d])=>[a*d+b*c,b*d],mul=([a,b],[c,d])=>[a*c,b*d],div=([a,b],[c,d])=>[a*d,b*c],sub=([a,b],[c,d])=>[a*d-b*c,b*d],pow=(a,k)=>Array.from({length:k}).reduce(x=>mul(x,a),[1n,1n]),one=[1n,1n],t=[1n,3000n],q=[1n,2000000n],z=[907n,10n],w=div(t,sub(one,t)),u0=mul(t,w),A=mul(t,pow(z,2)),D=add(add(mul(w,z),mul(u0,pow(z,2))),div(mul(mul(w,pow(z,3)),q),sub(one,mul(q,z)))),S=add(add(add(one,A),pow(A,2)),div(pow(A,3),sub(one,mul(q,A)))),DS=mul(D,S);
for(const a of [DS,mul(q,z),mul(q,A)])if(a[0]>=a[1])throw Error("series");
if(!(3n**10000n<2n**15850n))throw Error("rho");
if(!(3000n**5851n*10000n**10000n<(907n*1194n)**10000n))throw Error("bracket");
if(!(1194n**17400n*2000000n**6n<3n**2900n*1000n**17400n))throw Error("exponent");
let checks=0,strict=0;
for(let n=0;n<=9;n++)for(let k=0;k<4**n;k++){
 let g=Array.from({length:n},(_,i)=>(k>>(2*i))&3);
 let U=0,V=0,up=0,vp=0;
 for(let i=1;i<n;i++)U+=g[i-1]===0&&g[i]===0;
 for(let i=0;i+8<=n;i++)V+=g.slice(i,i+8).every((x,j)=>x===(j%2?0:1));
 let i=0,r=0;while(i<n&&g[i]===0)i++;up+=Math.max(0,i-1);
 while(i<n){let a=g[i++],k=0;while(i<n&&g[i]===0){i++;k++}up+=Math.max(0,k-1);if(a===1&&k===1){r++;if(r>=4)vp++}else r=0}
 if(up!==U||vp>V)throw Error(g.join(""));strict+=vp<V;checks++;
}
console.log({checks,strict})
```

Archive connections: [Fibonacci trit collision pressure](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/rule30_trit_fibonacci_fibers_collision_pressure_20261211.md) separates word counts from physical fibers; [prime-power randomized renewal pole](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/riemann-arithmetic-tensor-prime-power-randomized-renewal.md) motivates the positive rational pole certificate; [named deletion run factorization](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/lagrange-path-tournament-named-deletion-run-factorization.md) motivates distinct weights for special and nonspecial blocks. Here the two marks can overlap, so the pressure must price their joint grammar.
