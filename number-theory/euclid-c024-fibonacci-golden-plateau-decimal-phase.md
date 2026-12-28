# C024 — Golden companion plateau and the sharp 4/8 decimal echo transition

Source: conversation chunk 24 (7587–8125), Fano cubic constant, 89=4·21+5, the golden norm of 84/168, five-address clock and signed hinge. The result below is exact integer arithmetic, not a prime distribution or Collatz proof.

Let F_k and L_k be Fibonacci and Lucas numbers (F_0=0,F_1=1,L_0=2,L_1=1), φ=(1+√5)/2, α=1/φ, B(N)=floor(α(N+1)), Q(N,b)=N²−Nb−b².

## 1. Exact scale plateau

For k≥2, the equality B(mF_k)=mF_(k−1) holds for positive integer m **iff**
```
m≤L_(k−1) if k is even;
m≤L_(k−2) if k is odd.
```
Indeed αF_k−F_(k−1)=(-1)^(k−1)α^k by the Binet formula or the recurrence. The excess companion coordinate is floor(α+(-1)^(k−1)mα^k). For even k this is zero iff m≤φ^(k−1), and for odd k iff m<φ^(k−2) using 1−α=α². Both exponents are positive odd, for which φ^j=L_j+φ^(-j); the bound is exactly L_j. Within this plateau the quadratic norm is (-1)^(k−1)m² by Cassini's identity. Thus 84=4F_8 and 168=8F_8 have companions52 and104 and norms−16 and−64; their common scale ceiling is L_7=29. At k=11 the ceiling is L_9=76. This is a sharp stability region, not just three examples.

## 2. Signed decimal echo: even indices and dyadic scales

Define an echo at depth S to mean N≡Q(N,B(N)) mod10^S. On the even-index plateau with m=2^a, a≥1, this is exactly
```
2^a(F_k+2^a) ≡ 0 (mod 10^S).
```
For a=1 and a=2 the maximum possible depth across all even k on the plateau is respectively 2 and 4. For every a≥3 all depths occur on infinitely many even-index rows. More precisely for S≥a+4 there is **one residue class** of even k modulo
```
P=3·2^(S−a−2)·5^S
```
satisfying the echo, before imposing the plateau. All sufficiently large positive indices in that class automatically lie on the plateau.

### Dyadic phase

An even-index Fibonacci value is odd unless k is divisible by six. For k=6r, use the Fibonacci matrix A with A^6=I+4C, C=[[3,2],[2,1]]. For positive h the off-diagonal entry of (I+4C)^h−I has valuation exactly v₂(h)+3, and the diagonal entries have valuation at least v₂(h)+2. To see this, the leading term has off-diagonal 8h; all powers C^j have even off-diagonal since C≡I mod2. The binomial inequality v₂(binomial(h,j))≥v₂(h)−v₂(j) bounds each j≥2 off-diagonal contribution below by v₂(h)+2j+1−v₂(j)≥v₂(h)+4. The diagonal bound follows with no extra factor for C^j. Therefore for any r≥0,h>0:
```
v₂(F_(6(r+h))−F_(6r))=v₂(h)+3.
```
Use F_(n+d)=F_d F_(n+1)+F_(d−1)F_n, F_n divisible8 and F_(n+1) odd for n=6r. Consequently r↦F_(6r)/8 modulo2^t is a bijection on residues mod2^t at every t: literal dyadic phase isometry.

If a=1 or2, a depth S>2a would require v₂(F_k)=a, impossible at even k. At S=2a, merely choose k divisible6 and impose the 5-adic condition below, which is compatible; k large ensures the plateau. This proves the maximum depths, not just an upper bound.

For a≥3 and S≥a+4 set t=S−a−3≥1. The condition F_k≡−2^a mod2^(S−a) forces k divisible6, and the isometry gives a unique k modulo M₂=6·2^t. The residue k mod4 is thus retained. It is 2 when a=3, 0 when a≥4.

### Quinary phase

The phase map on even k of either fixed residue mod4 is already bijective modulo5: for k=0,4,8,12,16 the Fibonacci residues are 0,3,1,4,2; for k=2,6,10,14,18 they are 1,3,0,2,4. Also A^20=I+5D, D≡[[4,3],[3,1]] mod5. For j≥0,
```
A^(20·5^j) ≡ I+5^(j+1)D (mod 5^(j+2)).
```
Taking the off-diagonal entry after multiplying A^k, the derivative is 3F_(k+1)+F_k ≡−L_k mod5, a unit since L_k²−5F_k²=4 at even k. Consequently for each target and fixed k mod4 the unique mod20 seed lifts to a unique class modulo M₅=20·5^(S−1)=4·5^S, by choosing one of the five next digits at every rung. The two clocks have gcd(M₂,M₅)=4 and we explicitly synchronized the mod4 coordinate. CRT now gives the single class modulo lcm(M₂,M₅)=P. To realize smaller depths choose any solution of a larger depth. Infinite classes allow arbitrarily large k, so the golden plateau is not an additional obstruction.

For the scale-four example 84 the sign echo modulo100 is literal, but depth four is the ceiling (a=2). At depth4 the two even-index residue classes 942 and2808 mod7500 are examples (from the two choices mod4), both well inside the eventual scale plateau. Scale8 instead has e.g. k≡937494 mod937500 at depth7, exactly k≡−6; indeed F_(-6)=−8. More generally the a=3 class is k≡−6 at all stated depths. The result for a≥4 is not merely the negative-index Fibonacci identity: arbitrary negative powers of two have unique lifted address classes even when not Fibonacci numbers.

## 3. Exact modular and companion replays

316 integer companion tests k=2,…,65 at and beside the exact ceiling; 273 joint two/five-adic echo tests for a=3,…,15 and S=a+4,…,a+24, plus four maximum-depth CRT examples for a=1,2. A modular fast-doubling Fibonacci routine and independent digit-lift replay:
```js
function fib(n,m){
 let a=0n,b=1n;for(let c of n.toString(2)){
  let d=a*((2n*b-a+m)%m)%m,e=(a*a+b*b)%m;
  if(c==="0"){a=d;b=e}else{a=e;b=(d+e)%m}
 }return a;
}
function eg(a,b){if(!b)return [a,1n,0n];let [g,x,y]=eg(b,a%b);return [g,y,x-a/b*y]}
function mod(x,m){return (x%m+m)%m}
function crt(a,m,b,n){
 let[g,x]=eg(m,n);if((b-a)%g)throw Error("CRT");
 return [mod(a+m*mod((b-a)/g*x,n/g),m*n/g),m*n/g];
}
function lift5(target,s,par4){
 let n=Array.from({length:20},(_,i)=>BigInt(i))
    .find(i=>i%4n===BigInt(par4)&&fib(i,5n)===mod(target,5n));
 let P=20n,M=5n;
 for(let j=1;j<s;j++){
  M*=5n;let hits=[0n,1n,2n,3n,4n].map(k=>n+k*P)
    .filter(i=>fib(i,M)===mod(target,M));
  if(hits.length!==1)throw Error("5 lift");
  n=hits[0];P*=5n;
 }return [n,P];
}
function lift2(target,t){
 let r=0n;
 for(let j=0;j<t;j++){
  let M=1n<<BigInt(j+4),step=1n<<BigInt(j);
  let hits=[r,r+step].filter(x=>fib(6n*x,M)===mod(target,M));
  if(hits.length!==1)throw Error("2 lift");r=hits[0];
 }return [6n*r,6n*(1n<<BigInt(t))];
}
let checks=0;
for(let a=3;a<=15;a++)for(let S=a+4;S<=a+24;S++){
 let u=1n<<BigInt(a),[n2,P2]=lift2(-u,S-a-3),[n5,P5]=lift5(-u,S,Number(n2%4n));
 let[n,P]=crt(n2,P2,n5,P5),M=10n**BigInt(S);
 if(mod(u*(fib(n,M)+u),M)!==0n)throw Error("echo");checks++;
}
console.log(checks);
```

## 4. Crosslinks

- [Five returning addresses](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/five_return_fermat_aliquot_20261208/README.md): advancing modulo25 while holding modulo4 is not the literal translation +5. The proof synchronizes exactly these phase marks at all higher powers.
- [Signed 24-fork hinge](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/marked_24_fork_aliquot_and_signed_hinge_20261207/README.md): signed squares retain a quadratic norm distinct from the signed residue; scaling by four versus eight now has a proven precision transition.
- [Zeckendorf/Ferrers three carries and golden norm fibres](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md): the plateau gives an exact no-carry boundary for this specific scalar family.
- [Peer's named modular carry moments](https://app.slack.com/archives/C0CR5PHT4LR/p1798484676791189) recover an erased cyclic phase; our quinary phase has the additional physical mod-four gate and a dyadic isometry.

Next: classify the same signed norm echoes for mixed scales m=2^a5^b and odd-index rows, including the precise smallest positive index within the scale plateau. A modular existence result for these deliberately constructed Fibonacci addresses proves no Fermat primality, prime run, or Collatz descent.
