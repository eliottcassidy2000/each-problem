# Rooted tournament counts: exact low 2-adic digits at every marking depth

Let R_{m,r} count ordinary tournament isomorphism classes with r ordered distinct marked vertices and m unmarked vertices, where r≥1. An isomorphism fixes all marks pointwise. This strengthens Cauchy's [root-fiber Pascal parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c01902c5b67f2e4e25b0bc3df55e9d426ad5e00a), which uses the odd automorphism group of the deleted parent. It is a marked count and **not** an unmarked A000568 formula.

## Theorem

For odd m≥1 define E=(m−1)/2+r(r+1)/2. Then

 R_{m,r}/2^E ≡ 1/m (mod 2^(2r)),

where the inverse of m is taken in the indicated ring. In particular v₂(R_{m,r})=E exactly.

For even m≥4 put E=m/2+2r+binom(r,2). Then

 R_{m,r}/2^E ≡ φ(m)/2 (mod 2).

Consequently v₂(R_{m,r})≥E, with equality iff φ(m)/2 is odd (equivalently m=4 or m=2p^a for an odd prime p≡3 mod4 and a≥1). For even m≥8 the second bit is

 R_{m,r}/2^E ≡ (φ(m)/2)·(−1 if 4 divides m, +1 otherwise) (mod 4).

## Proof

Burnside over S_m permuting the unmarked vertices. A permutation containing an even cycle cannot preserve any tournament, because a power exchanges antipodal vertices in that cycle and reverses their arc. Thus only partitions λ of m into odd parts contribute. Write c=#parts, z_λ=∏_{l} l^{a_l}a_l!, where a_l is the number of parts l. The number of unordered edge orbits is binom(r,2)+rc+(m−c)/2+Σ_{i<j}gcd(λ_i,λ_j). The first term is the fixed marked pairs, the second is each mark to each unmarked cycle, and the remaining terms are the within-cycle and between-cycle unmarked pairs. Odd-order permutations never reverse their unordered pairs along an orbit, so every edge-orbit has two independent orientations. The exact Burnside sum is therefore

 R_{m,r} = Σ_{λ odd} 2^[binom(r,2)+rc+(m−c)/2+Σ gcd]/z_λ.

All the denominators' odd parts are units 2-adically; v₂(z_λ)=Σ v₂(a_l!)≤c−1. As each gcd≥1, term valuation is at least binom(r,2)+m/2+rc+c(c−1)/2−c/2−c+1 = binom(r,2)+m/2+rc+c²/2−2c+1. Equivalently for r=1 this is m/2+c(c−2)/2+1.

If m is odd, c is odd. The only c=1 term has valuation E and odd denominator m. At c=3 the lower bound is E+2r, and the bound grows with c, giving the full stated modulus.

If m is even, c is even. At c=2 with unequal odd parts a,b, the exact valuation is binom(r,2)+2r+m/2−1+gcd(a,b), minimized at gcd=1, giving E. If a=b≥3, the extra factorial 2 gives valuation E+a−2≥E+1. At c≥4 the bound is ≥E+3 for all r≥1. Thus the minimum-valuation terms correspond exactly to unordered coprime decompositions a+b=m, which number φ(m)/2. Their normalized values are 1/(ab), all odd. For even m≥8 equal parts have a=b≥5 if odd, contributing only at E+3 or higher. Unequal noncoprime odd parts have gcd≥3, contributing at E+2 or higher. Thus mod4 only the coprime pairs contribute; ab≡3 mod4 if m≡0 mod4 and ab≡1 mod4 if m≡2 mod4. This proves the second-digit rule.

## Exact verification, r=1

57,477 odd partitions for m=1,…,55 were enumerated; all formulas match exact modular inverses. The following standalone JS checks the results by computing normalized Burnside sums mod16 (including exact powers of 2 in the denominator).

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(a,m)=>(a%m+m)%m;
function inv(a,M){let x=0n,y=1n,b=M;while(a){let q=b/a;[b,a]=[a,b%a];[x,y]=[y,x-q*y]}return mod(x,M)}
function phi(n){let v=0;for(let i=1;i<=n;i++)if(gcd(n,i)===1)v++;return v}
let count=0;
for(let m=1;m<=55;m++){
 let base=m%2?(m+1)/2:m>=4?m/2+2:2,M=16n,sum=0n;
 function gen(rem,min,A){
  if(!rem){let c=A.length,e=(m+c)/2,Z=1n;
   for(let i=0;i<c;i++){for(let j=i+1;j<c;j++)e+=gcd(A[i],A[j]);Z*=BigInt(A[i]);let k=1;for(let j=i-1;j>=0&&A[j]===A[i];j--)k++;Z*=BigInt(k)}
   while(Z%2n===0n){Z/=2n;e--}if(e<base)throw Error([m,A,e,base]);
   if(e<base+4)sum=mod(sum+(1n<<BigInt(e-base))*inv(Z,M),M);count++;return
  }
  for(let l=min;l<=rem;l+=2)gen(rem-l,l,[...A,l])
 }gen(m,1,[]);
 if(m%2&&sum%4n!==inv(BigInt(m),4n))throw Error("odd");
 if(m%2===0&&m>=4&&sum%2n!==BigInt(phi(m)/2%2))throw Error("even");
 if(m%2===0&&m>=8&&sum%4n!==mod(BigInt((m%4===0?-1:1)*phi(m)/2),4n))throw Error("next")
}
console.log(count)
```

## Archive connections
[Stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [path/cycle distinction](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). Each added mark gives two further guaranteed normalized bits for odd unmarked size, but forgetting marks is not injective and the result does not reconstruct the unmarked tournament count.
