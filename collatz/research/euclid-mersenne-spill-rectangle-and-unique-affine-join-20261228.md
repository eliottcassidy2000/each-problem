# Signed Mersenne spill join: all-depth affine uniqueness and a rectangular exclusion

Corpus pass 75, chunk 48, lines 16721–17113. The marked 31 and 63 ascent arms meet at 182 by the adjacent Mersenne identity. We isolate what can and cannot generalize to nonadjacent exponent gaps, keeping both actual times.

Use the shortcut T_s(x)=x/2 on even x and (3x+s)/2 on odd x, s=±1. Let a>0 odd, k,d≥1, and take the two starting rows 2^k a−s and 2^(k+d)a−s. Their initial odd runs land at X=R−s and Y=3^dR−s, R=3^k a. Both are even. Let b≥1 be the number of subsequent shortcut steps after X; c≥0 the number of *pure halving* steps after Y (so c≤v₂(Y)).

**Theorem.** In the rectangle max(b,c)≤k+1, equality T_s^b(X)=Y/2^c is possible only for d=1, b=c≥2, with the lower post-spill word 010^(b−2) (0 even, 1 odd). This exactly describes the uniform affine join at all lengths: for any fixed words and d,b,c, an identity in R is possible only in this adjacent case. It is actually realized whenever 3^k a≡−s mod4: the first lower halving gives an odd input, then the odd step lands at Y/4; subsequent common even steps give every legal larger b=c. The theorem concerns the marked spill segments, not every possible meeting of the full orbits.

**Additional theorem.** For the genuine Mersenne family a=1 on both signed rails, no nonadjacent d≥2 join occurs at *any synchronized depth* b=c while the upper arm is purely cooling, with no cutoff on b.

## 1. Ghost numerator register

After a word starting with the forced 0 at X, write its endpoint as (3^h R+s z)/2^b, where h counts odd steps. Starting z=-1, the even step keeps z, and an odd step at zero-based index i changes z to 3z+2^i. At i=1 an odd step keeps -1; at i≥2 any odd step sends -1 to a positive value and stays positive thereafter. Thus z=-1 iff the word is all zero, or is 010^(b−2). In particular z≥−1. For b≥1,

    z ≤ 3^(b−1)−2^b.

At b=1 this is -1. It is attained by taking every odd step after the initial even; the first possible odd is tied with even. Inductively after i≥2 a running maximum ≥−1 is increased by taking an odd step since 2z+2^i>0. This proves the bound exactly.

The lower endpoint and upper half chain agree iff
    R(2^c 3^h−2^b 3^d)=−s(2^c z+2^b).

If the slopes agree, unique factorization forces h=d and b=c. Then z=-1, and h=d≥1 forces exactly one odd step at index 1. This proves all-depth uniqueness of the formal identity. To realize it physically, note X/2 odd iff R≡−s mod4, and direct calculation gives T_s(X/2)=(3R−s)/4. Conversely if X/2 is even, the named word cannot be used.

## 2. Exclude unequal slopes even for individual parameters

If b≥c, divide the equality by 2^c to get
    R(3^h−2^(b−c)3^d)=−s(z+2^(b−c)).
The absolute value on the right is ≤3^(b−1), with strict inequality if c>0, or if z is below its maximum. At b≤k+1 it is at most 3^k. A nonzero coefficient has absolute value at least 2: if h≥1 it is divisible by 3; if h=0 the second term is at least 3. Since R≥3^k, impossibility follows even at equality of the bound.

If b<c, divide by 2^b instead:
    R(2^(c−b)3^h−3^d)=−s(2^(c−b)z+1).
For z=-1 the magnitude is 2^(c−b)−1<3^(c−1). For z≥1 it is bounded by 2^(c−b)(3^(b−1)−2^b)+1 <3^(c−1). Thus at c≤k+1 the RHS is less than 3^k. Any nonzero integer slope coefficient has magnitude ≥1, impossible. This excludes all accidental joins in the stated rectangle. The word identity covers the actual surviving joins without any statistical parity assumption.

## 3. Synchronized true Mersennes: no nonadjacent cold join anywhere

For b=c a nonadjacent join has nonzero slope; then z+1>0 and
    R(3^h−3^d)=−s(z+1),  0<z+1<3^(b−1).
For s=+1 it requires h<d and 3^d−3^h≥2·3^(d−1). Hence b≥k+d+1 (a≥1). For a=1, put r=k+d≥3. By the standard elementary factorization/LTE, v₂(3^r−1)=1 for r odd, and 2+v₂(r) for r even; at r≥3 this is ≤r. Thus b≤v₂(Y)≤r contradicts b≥r+1.
For s=−1 it requires h>d and 3^h−3^d≥2·3^(h−1), hence b≥k+h+1. For a=1, v₂(3^r+1) is 2 for r odd and 1 for r even, contradiction. This says nothing about later upper nonhalving segments or asynchronous collisions outside the rectangle.

## 4. Exact replay

524,287 word-register bounds through length 19; 680,231 actual spill/cooling endpoint comparisons (k≤12, d≤18, odd a≤99, both signs). The adjacent type accounts for 1,186 of 1,191 coincidences in the larger finite bank; exceptions outside the rectangular range emphasize its scope. Code:
```js
let words=0,actual=0,ties=0,adj=0,first=[];
function go(b,i,z,h){if(i===b){words++;if(z< -1n||z>(b===1?-1n:3n**BigInt(b-1)-2n**BigInt(b)))throw Error("z bound");return}go(b,i+1,z,h);go(b,i+1,3n*z+2n**BigInt(i),h+1)}
for(let b=1;b<=19;b++)go(b,1,-1n,0);
const T=(n,s)=>n%2n===0n?n/2n:(3n*n+s)/2n;
for(let k=1;k<=12;k++)for(let d=1;d<=18;d++)for(let a=1;a<=99;a+=2)for(let s of [-1n,1n]){
 let x=3n**BigInt(k)*BigInt(a)-s,y=3n**BigInt(k+d)*BigInt(a)-s;
 let X=[x],Y=[y];for(let b=1;b<=k+4;b++)X.push(T(X.at(-1),s));while(Y.at(-1)%2n===0n)Y.push(Y.at(-1)/2n);
 for(let b=1;b<X.length;b++)for(let c=0;c<Y.length;c++){actual++;if(X[b]===Y[c]){
 let affine=d===1&&b===c&&b>=2&&X[1]%2n===1n&&X.slice(2,b).every(n=>n%2n===0n);
 if(Math.max(b,c)<=k+1&&!affine)throw Error("rectangle "+[k,d,a,s,b,c]);if(affine)adj++;else if(Math.max(b,c)===k+2&&first.length<10)first.push([k,d,a,String(s),b,c]);ties++;
 if(a===1&&b===c&&d>=2)throw Error("Mersenne sync");
 }}
}
console.log({words,actual,ties,adj,first})
```

Three archive lenses: [marked octal rails and Fermat offsets](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md) supply distinct rail/branch coordinates; [prime-three gate and fixed moduli ascent](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/micro_macro_descent_atlas_20261205/OCTAL-CARRY-PRIME-THREE-COLLATZ.md) separates a local descent chart from global ascent; [diffusive Mersenne coalescence hypothesis](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/hypotheses/HYP-9243-diffusive-coalescence-of-the-mersenne-line-and-the-limit-of-deletion-descent.md) deliberately concerns subsequent collisions, not our finite deterministic exclusion. [Atlas signed-table overlap](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-signed-table-overlap-and-return-quotient-spectrum.md) retains a physical mark rather than confusing endpoint quotient agreement with a meeting. A peer's [exact FRACTRAN inverse bank](https://github.com/eliottcassidy2000/each-problem/commit/30aa13c8fa09a08a812fed541a21e428cef35832) likewise needs legal branches rather than merely equal symbolic coefficients.

Next: classify joins where the upper branch takes its first odd step after the cooling segment; that introduces a second ghost numerator rather than a constant −1. No proof of Collatz convergence, general coalescence, or unbounded merge-arm multiplicity.
