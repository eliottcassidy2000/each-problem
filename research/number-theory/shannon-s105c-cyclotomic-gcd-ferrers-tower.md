# S105c: a genuine cyclotomic Ferrers gcd tower

Read the actual [S105c source and output](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b). Its list Φ₃(2^k)=3,7,21,73,273,1057,... contains an exact divisibility structure, unrelated to the speculative variance/forbidden-H coincidence. Φ₃(4)=21≠7², 2 is inert in Eisenstein integers (norm 4), and 3 ramifies. The uniform tournament's relative variance really is 1/3 at n=3 and 4 (at n=3, six transitive boards have H=1 and two cyclic boards have H=3); this is distinct from the spherical/cube variance normalization discussed in [S105b](https://github.com/eliottcassidy2000/each-problem/commit/60cdab2a6d26ba6fee4483dacdc22f4a0fed37af).

## 1. Exact gcd with a ternary conductor
For k≥1 let A_k=Φ₃(2^k), M_k=A_k/3^[2|k].
For k,l≥1, g=gcd(k,l):
- gcd(A_k,A_l)=A_g if v₃(k)=v₃(l); otherwise it is 3 if both k,l even, and 1 otherwise.
- gcd(M_k,M_l)=M_g in the equal-valuation case, and 1 otherwise.

Proof. If p≠3 divides A_k then p is odd, ord_p(2^k)=3, so ord_p(2)=3d with d|k and 3∤k/d. In particular v₃(k)=v₃(d). For these k, p∤2^k−1 and LTE applied to 2^(3d) gives
v_p(A_k)=v_p(2^(3d)−1)+v_p(k/d).
For a common p≠3 the minimum valuation is exactly v_p(A_g); when v₃(k) unequal no such common p exists. The prime 3 occurs exactly when k even (2^k≡1 mod3), with valuation one by LTE. This proves both formulas.

The same proof works for Φ_ℓ(q^k) at every odd prime ℓ, integer q≥2: away from ℓ, order is ℓd and equal v_ℓ(k), with ℓ removed once exactly when q^k≡1 modℓ. Thus the grading is determined by the cyclotomic index, not a coincidental small numerical identity.

## 2. Exact integral diagonalization and a single lost direction
For indices 1..N, form G_kl=gcd(M_k,M_l), J all ones. Divide indices into fibers of fixed v₃(k). In each fiber order k=3^a b by divisibility of b; the index set is divisor-closed in that fiber. Define the incidence Z_kd=1[d|k and v₃(d)=v₃(k)] (unit lower triangular), and w_k recursively by
w_k=M_k−1−Σ_{d|k, d<k, v₃(d)=v₃(k)} w_d.
Then G−J=Z diag(w_k) Z^T over the integers, by the gcd formula.

Each w_k≥0: use M_k−1=Σ_{e|M_k,e>1} φ(e), where φ is Euler's totient. For each e and each fiber, the set of k divisible by e in value M_k is an upward closed filter under divisibility (same-fiber gcd property), with unique least element when nonempty. Thus w_k is precisely the sum of φ(e) for divisors first appearing at k in that fiber. For k=1, w=6; k=2 has M_2=M_1=7 hence w_2=0. For every k≥3, put h=floor(k/2). We have M_k−1≥4^k/3−1 and all proper index divisors d≤h have M_d−1≤4^d+2^d. Since
4^k/3−1 > Σ_{d=1}^h (4^d+2^d) = (4^(h+1)−4)/3 + 2^(h+1)−2
for k≥3 (direct at k=3; for h≥2 follows from 4^(2h)−4^(h+1)≥3·4^h>3·2^(h+1)), w_k>0. No primitive divisor theorem needed.

Hence G−J has rank N−1 over Q for N≥2, with kernel spanned by named e_1−e_2. The normalized gcd matrix G has the same rank because its first two rows agree and it is a sum of positive semidefinite forms with the same kernel direction. A bordered matrix [[1,ones^T],[ones,G]] is integrally equivalent to diag(1,w_1,...,w_N). The raw 3-parity register repairs the normalized lost direction: gcd(A_k,A_l)=G_kl(1+2e_k e_l), e_k=1[k even]. In particular G_raw−J=(G−J)+2 diag(e) G diag(e). The second term gives strictly positive quadratic form on the sole kernel e_1−e_2, so raw G_raw−J is positive definite. This exactly identifies what stripping the ramified prime loses and restores.

Named initial weights k=1..10: 6,0,72,84,1050,1314,16506,21840,262656,348810. First M values: 7,7,73,91,1057,1387.

## Replay
```js
const N=160,A=Array.from({length:N+1},(_,k)=>k===0?1n:((1n<<BigInt(2*k))+(1n<<BigInt(k))+1n)),M=A.map((a,k)=>a/(k>0&&k%2===0?3n:1n));
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function v3(k){let a=0;while(k%3===0){k/=3;a++}return a}
let tests=0,weights=[0n],zeros=[];
for(let k=1;k<=N;k++){let v=M[k]-1n;for(let d=1;d<k;d++)if(k%d===0&&v3(k)===v3(d))v-=weights[d];weights[k]=v;if(v===0n)zeros.push(k);if(v<0n)throw Error("negative");
for(let l=1;l<=N;l++){let g=Number(gcd(BigInt(k),BigInt(l))),same=v3(k)===v3(l);if(gcd(A[k],A[l])!==(same?A[g]:(k%2===0&&l%2===0?3n:1n)))throw Error("raw");if(gcd(M[k],M[l])!==(same?M[g]:1n))throw Error("norm");tests++}}
console.log(tests,zeros)
```
25,600 exact BigInt pair checks, sole zero at 2. This is a literal cyclotomic gcd matrix result, not a proof of the Hamilton missing values or Fermat primes.
