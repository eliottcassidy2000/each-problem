# C030 — Primitive square-layer paths: an exact Euler product and four-layer blockade

Scope: fixed length and fixed offsets, with starting square root growing. The result concerns ordered, primitive, positive square-sum paths with distinct vertices, not Hamiltonicity on an initial interval. Source: conversation rotation chunk 30 (lines 9940–10388), the marked eighth-wedge/primitive-edge and incidence-compatible compression discussion.

## 1. General marked path sieve

Fix nonnegative integer offsets h_0=0,h_1,...,h_(r−1) (distinct, increasing for the corollaries). For n≥2 and 1≤x<n² set x_0=x, x_(i+1)=(n+h_i)²−x_i. Define
```
C_i(n)=Σ_(j<i) (-1)^j(n+h_j)²,
x_i=(-1)^i(x−C_i(n)).
```
The ith edge is primitive iff gcd(x_i,n+h_i)=1. For a prime p and residue a=n mod p, the forbidden residues of x are the **set** D_p(a)={C_i(a) mod p : a+h_i≡0 mod p}. Thus the local success factor is
```
L_p=1−p^(-2) Σ_(a mod p) |D_p(a)|.
```
The limiting proportion of primitive paths among all pairs 2≤n≤X, 1≤x<n² is exactly Π_p L_p. For simple paths with increasing offsets, positivity and distinctness do not change this limit.

Proof: for a fixed finite bank of primes, CRT and the asymptotic equidistribution of (n,x) modulo a fixed modulus give its product, since each n-residue has asymptotic weight X³/(3q) in the triangular pair region and each x-residue has fraction 1/q. For primes >Y, at most r(X/p+1)(X²/p+1) pairs can fail at p. Only p≤X+max h_i occur. Summing over integers as an upper bound gives O_r(X³/Y+X² log X+X²), and the sample size is ~X³/3. Now take X→∞ then Y→∞. Convergence follows from Σ|D_p(a)|≤r for every p. For each fixed offset tuple, x_even=x+O(n), x_odd=n²−x+O(n), so positivity excludes only O(n) starts for each n. Strictly increasing roots make each parity subsequence strictly increasing (successive same-parity difference is (n+h_(i+1))²−(n+h_i)²>0); each opposite-parity equality excludes at most one start. Thus the lost mass tends to zero. In particular the product is positive iff no prime p≤r has L_p=0. This is a finite local-obstruction criterion, not a uniform variable-length result.

## 2. Arithmetic progression of roots: all factors explicit

Take h_i=i h with fixed positive step h and r≥1. For an odd prime p dividing h, all roots have equal residue: if a=0 then all C_i(a)=0, otherwise no contact is constrained. Hence L_p=1−1/p². For odd p not dividing h, each hit index lies in a single congruence class modulo p; there are min(r,p) possible a. Any two successive hit indices i,i+p have
```
C_(i+p)−C_i ≡ (-1)^i h² Σ_(j=0)^(p−1) (-1)^j j²
             = (-1)^i h² p(p−1)/2 ≡ 0 (mod p).
```
Thus all hits in that root class impose the SAME endpoint condition, not one independent condition per hit. Consequently L_p=1−min(r,p)/p². This is exactly the corresponding star factor at odd primes.

At p=2, if h is even, even n requires x odd throughout and odd n has no condition, giving L_2=3/4 at every length. If h is odd:
- r=1: L_2=3/4;
- r=2: L_2=1/2;
- r=3: L_2=1/4 (n must be odd, x even);
- r≥4: L_2=0.

Indeed, two even roots separated by one odd root give opposite forbidden x parities: x_i must be odd on an even-square edge, the intervening odd-square edge toggles parity, and the next even-square edge is then impossible. For r≥4 each n parity has such a triple. This is an **absolute** blockade, not merely density zero. The factor at 2 follows by counting the four pairs (n mod2,x mod2).

Therefore the exact density for three consecutive square layers is
```
(1/4) Π_(p odd) (1−3/p²) > 0.
```
No primitive path visits four consecutive increasing square layers in their natural order. Yet for every fixed r and even step h there are positive-density primitive paths across r successive roots of step h. For h=2 the density is (3/4)Π_(p odd)(1−min(r,p)/p²); for any r the odd factors remain positive. At r=1 the ordinary 6/π² reappears, while r=2 and step 1 gives Π_p(1−2/p²), not (6/π²)². This is an incidence distinction, not a numerical implication about primes or Collatz.

## 3. Connections and proof obligation

- Gauss's [shared primitive star Euler product](https://github.com/eliottcassidy2000/each-problem/commit/ee5e65db478703e38e358752910704740539868e) keeps a fixed middle vertex and counts hit root classes. A path carries alternating endpoint translations; the two observers agree at odd primes for arithmetic root progressions, but disagree catastrophically at 2 from the fourth layer.
- [The endpoint-aware 24→25 decoder](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/decoder_prime_square_20260925.md) marks 11–25–24, whose layer roots 6 and 7 are consecutive. The two-root factor permits that attachment; it cannot be blindly iterated for four layers.
- [Signed odd diagonals and Collatz rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-signed-odd-diagonals-and-collatz-rails.md) keep two signed prime-power tests separately; our D_p is likewise a literal named-residue union, not a Jacobi product.
- [Paired tilings and multiplication wedge](https://github.com/eliottcassidy2000/math/blob/57d67e95a184de2238725c2a5723f09770bb82b6/05-knowledge/results/paired_tilings_multiplication_wedge_20261209/README.md) retains sign through quotienting. Here alternating signs cancel the p-step sum only for odd p; two is the indispensable separate chart.

Next test: allow a non-arithmetic sequence of offsets with both parities. Can we characterize exactly which offset permutations give D_p(a) of size one for every odd p, while avoiding the dyadic blockade? A positive-density fixed pattern does not give a bounded-height Hamilton construction, a Collatz descent or a Fermat prime exclusion.

## 4. Exact replay (JavaScript)

```js
const primes=[2,3,5,7,11,13,17,19,23,29,31,37,41];
const mod=(x,p)=>(x%p+p)%p;
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
let checks=0,paths=0,positive=0;
for(let h=1;h<=12;h++)for(let r=1;r<=20;r++)for(let p of primes){
 let good=0;
 for(let n=0;n<p;n++){
  let c=0; const bad=new Set();
  for(let i=0;i<r;i++){
   const a=mod(n+i*h,p); if(!a)bad.add(c);
   c=mod(c+(i%2?-1:1)*a*a,p);
  }
  good+=p-bad.size;
 }
 let expected=p*p-(h%p===0?1:Math.min(r,p));
 if(p===2&&h%2)expected=[0,3,2,1][r]??0;
 if(good!==expected)throw Error("local factor");
 checks++;
}
for(let n=10;n<=100;n++)for(let h=1;h<=6;h++)for(let r=1;r<=8;r++){
 for(let x0=1;x0<Math.min(n*n,100);x0+=3){
  let x=x0,good=true,distinct=new Set([x0]);
  for(let i=0;i<r;i++){
   const a=n+i*h,y=a*a-x;
   if(y<=0||distinct.has(y)||gcd(x,y)!==1)good=false;
   distinct.add(y);x=y;
  }
  if(good){positive++;if(h%2&&r>=4)throw Error("blockade");}
  paths++;
 }
}
console.log({checks,paths,positive});
```
Verified: 3,120 exact local factors, 144,144 physical path tests (40,652 positive primitive simple paths).
