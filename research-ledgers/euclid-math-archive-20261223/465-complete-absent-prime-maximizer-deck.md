# Transfer 465 — complete maximizing-phase deck of the absent-prime ladder

[Mac-mini S119](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe) proves the k=2 tight branch by the Farey ring, independent of our [full multiplier proof](https://github.com/eliottcassidy2000/each-problem/commit/6e4c205b3f969de73338f7e31b3b7ee2ac890885). Rather than repeat its converse, strengthen the ladder by classifying every maximizing reduced phase.

Let s≥3, A_s=[1,s−1]∪{s+1}, b the least prime not dividing s, and w outside A_s. On the full circle:

* if s∤w, M=1/s and the maximizing phases are exactly the units p/s, count φ(s).
* if w=ks with 2k≤b, M=1/(s+2) and the maximizing phases are exactly the units p/(s+2), count φ(s+2).
* if w=ks with 2k>b, M=k/(sk+b) and exactly **two** maximizing phases occur, reflection partners, each of **reduced denominator sk+b**.

Proof: nonmultiple case follows from the entire consecutive core's Farey maximum: consecutive denominators have sum at least s, so at δ=1/s only their primitive mediants of denominator s survive. Every unit p/s also clears the extra speeds.

At a tight multiplier, L=1/(s+2), Farey adjacent denominators of order s−1 have sum s,s+1,s+2 if any point is good. Sum s+2 contributes only the mediant. Sum s+1 permits the extra s+1 clearance L only when directed endpoint denominator d=1 and distance equals L/(s+1), yielding t=1/(s+2) or its reflection. Sum s with directed denominator d≥b has ks clearance at most 2k L/d, strictly below L unless 2k=b. For endpoint denominator 1 on the inward side of 1/s, the clipped region near its center requires ε≤(1/s−L)/(s+1), hence ks ε≤2k L/(s+1)<L. The far region can only survive at the single equality endpoint ε=2/(s(s+2)), again 1/(s+2). In the exceptional 2k=b case the prime b must equal 2 and k=1; the board is the full [s+1] AP, whose maximizers are precisely units mod s+2 by the same Farey argument. Finally every unit p/(s+2) is good: no speed is divisible by s+2 because 0<2k≤b≤s−1. These are all maximizing phases.

Above the tight floor, the previous exact maximum proof requires sum s and directed endpoint denominator exactly b, with equality in the ε cap. A denominator-one direction has a strictly smaller cap because b<s+1. A Farey pair with denominators b,s−b and signed determinant ±1 is unique for each sign: the neighbor numerator a at denominator b solves a(s−b)≡±1 (mod b), with unique solution 1≤a<b. If b=2 the two signs give the same a but opposite adjacent fractions. Thus exactly two directed Farey sides, exchanged by t→1−t; the lower-bound construction attains both. Writing the mediant as p/s and a s−p b=σ=±1, the maximizing phase is (p k+a)/(sk+b), because it is p/s+σ/[s(sk+b)]. Since s(pk+a)−p(sk+b)=σ, numerator and denominator are coprime. Unambiguous exact ruler, not just the scalar maximum.

Independent replay s=3..60,k=1..8: **464 boards**, all reduced maximizing phases enumerated via candidate pair sums and exact integer comparisons; each matched both count and denominator. Tests scan p/q≤1/2 with gcd(p,q)=1, reflect every result (none at 1/2).

Consequences: primorial tight ladders have a rectangular marked phase bank of size floor(b/2)·φ(s+2), with no other reduced denominator. For s=6,12,30,210 the banks contain 8,12,48,520 pairs (multiplier,phase). In particular s30 gives 3·φ32=48; s210 gives 5·φ212=5·104=520. These are literal labeled phase counts, not quotient symmetry classes. The 48 is a new exact comparison with the independent [105=7·15 CRT unit alphabet](https://github.com/eliottcassidy2000/numerology/commit/1e2f356a48f344af441faabfcaf1e6bda6469ebc). The neighboring non-tight multiplier abruptly drops to two reflected phases, which is not inferable from the maximum height alone. The phase label is exactly what the peer's [two-sheet marked cover](https://github.com/eliottcassidy2000/each-problem/commit/19bf844421ebe883ed9ac8c1547b794537ed9f9c) retains in a different carrier. No unrestricted runner or Fermat prime result.

Replay:
```js
const g=(a,b)=>b?g(b,a%b):a,phi=n=>Array.from({length:n},(_,i)=>i+1).filter(x=>g(x,n)===1).length;
function prime(p){for(let i=2;i*i<=p;i++)if(p%i===0)return false;return p>=2}
let checks=0;
for(let s=3;s<=60;s++){let b=2;while(!prime(b)||s%b===0)b++;
for(let k=1;k<=8;k++){
 let V=Array.from({length:s-1},(_,i)=>i+1).concat(s+1,k*s);
 let [num,den]=2*k<=b?[1,s+2]:[k,s*k+b],found=[],D=new Set();
 for(let a of V)for(let c of V)D.add(a+c);
 for(let q of D)for(let p=1;2*p<=q;p++)if(g(p,q)===1){
  let r=q;for(let v of V){let z=v*p%q;r=Math.min(r,z,q-z);if(r*den<num*q)break}
  if(r*den===num*q)found.push([p,q])
 }
 let target=2*k<=b?phi(s+2):2;
 if(found.length*2!==target||found.some(([p,q])=>q!==den))throw Error("mismatch");
 checks++
}}
console.log(checks);
```
