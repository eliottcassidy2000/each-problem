# Exact spatial-period cost of a two-coset triangle packing

The [single-coset baseline construction](https://github.com/eliottcassidy2000/math/commit/b4719678c5f122e17989418789fba27de935d527) removes the quadratic term because no step joins two perturbed sites. Here a two-coset perturbation still saturates at large baseline, but its least possible spatial period for integer triangle coefficients jumps from the weight period 121 to **12,009,599,006,321,323**.

Use the ternary carrier of orbit length 165 on n=(2^165+1)/9 sites. Define, modulo 121, f(0)=f(1)=1, f(11)=f(12)=-1 and f=0 elsewhere. The sheet counts are T+f with T a positive multiple of three. They are balanced: each mod-11 fiber sum of f is zero and the steps visit all lifts of every represented unit residue class. For any spatially m-periodic solution of the full triangle arc equations, take m to be the least period, so m divides n. The arc capacities are also m-periodic, and the step-1 capacity profile has least period 121 (its values at starts 0 and 11 are different). Thus 121 divides m.

Let C_j be the total capacity of step j in one spatial period m. The linear contribution of f has sum zero. The quadratic contribution over one period 121 is nonzero only for the step residues 1,111,12, with values 2,-1,-1, respectively. Their indices in a step period 55 are 0,20,35; no opposite of these steps belongs to the orbit. Thus
```
  C_j = m T² + (m/121)c_j,   c_0=2, c_20=c_35=-1 (modulo 55 in j).
```
The cyclic type equations 2x_j+x_(j−1)=C_j have an integer solution only if 2^165+1 divides sum_j (-2)^j C_j. The constant term passes because T is divisible by three. The weighted quadratic total is (m/121)W(1+(-2)^55+(-2)^110), where W=2−2^20+2^35. Cancel the same factor from 2^165+1; the required divisibility is (2^55+1) | (m/121)W. Since gcd(W,2^55+1)=363=3·121, this is equivalent to m being a multiple of m_0=(2^55+1)/3. In particular no adjustment of the starting phase or of the nonnegative solution can preserve period 121.

Conversely m_0 divides n because (2^110−2^55+1)/3 is integral. The step modulo m_0 has order 55 and the balances above still hold. At modulus m_0 and 55 step types the integral cyclic type condition holds, so the [named signed lifting theorem](https://github.com/eliottcassidy2000/each-problem/blob/ef8c6a5615e3c1d6d106ddbf7a3419c68ea681c5/tournaments/repeated-step-signed-lifting-and-parallel-cycle-packing.md) gives a signed solution. Along the baselines T=3k the capacities are 9k²+3k(f_u+f_v)+f_uf_v; differences of the signed lifts at two baselines give a signed lift of the linear term after subtracting the uniform term. The 3k² uniform coefficient then dominates all the other terms, so for sufficiently large k the lifted solution is nonnegative, and by detachment it is a literal packing on the original weighted carrier. The spatial period is exactly m_0 by necessity. This does not assert a small-baseline threshold.

```js
const d=121,S=[1];
for(let j=1;j<55;j++) S.push((d-2*S.at(-1)%d)%d);
const f=x=>x===0||x===1?1:x===11||x===12?-1:0;
const z=S.map(s=>Array.from({length:d},(_,x)=>f(x)*f((x+s)%d)).reduce((a,b)=>a+b,0));
if(z.some((c,j)=>c!==(j===0?2:j===20||j===35?-1:0))) throw Error("correlation");
const gcd=(a,b)=>b?gcd(b,a%b):a;
const m=2n**55n+1n,W=2n-2n**20n+2n**35n,g=gcd(m,W);
if(g!==363n) throw Error("gcd");
console.log(String(121n*m/g));
```
