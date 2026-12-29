# Uniform polylogarithmic simultaneous switch bank for the equal-clock Collatz compiler

2026-12-29. Extends [Shannon's arbitrary fixed-prime switch bank](https://github.com/eliottcassidy2000/each-problem/commit/b4287f199b50828e74e62c58cc6d0218e40019c4) and the previous [fixed-prime translation compiler](https://github.com/eliottcassidy2000/each-problem/commit/eb91300fff1c367ec4ba52444ddce655ec9f9eb5). **No factorization of the modulus and no bound on the number of distinct primes are needed.** The carry-code idea is transferred from [Nemenyi's paired tournament address theorem](https://github.com/eliottcassidy2000/math/commit/2e612cb9663ff0b307240840f62332ae8ab7456e).

Let M≥5, gcd(M,6)=1, A=9/8, C=27/16, S=AC=243/128 (units mod M). Let F(h)=(9h+19)/8, G(h)=(27h+65)/16 be the previously verified physical Collatz macro words with h=4x+1. The 2-call words FG and GF have equal slope S and intercept difference δ=−9/8 (up to composition direction), a unit. For K consecutive independently chosen order-switch slots, the possible intercepts are a fixed translate of δ times the subset sums of 1,S,…,S^(K−1), with the obvious reversal of index orientation. Therefore it is enough to make the binary random subset sum law strictly positive on Z/M.

## One rational recurrence is a complete short Fourier address
Put L=1+ceil(log_128 M) and ρ=cos(π/371). For any character a mod M, in any block of L consecutive powers write x_i=centered(a S^i mod M) with |x_i|<M/2. The integer carry c_i=(128x_(i+1)−243x_i)/M satisfies |c_i|≤185. The word of L−1 carries determines a uniquely within that block: if two carry words agree, differences satisfy 128 d_(i+1)=243 d_i as equalities of integers. Thus 128^(L−1) divides d_0, whereas |d_0|<M. So d_0=0 and the initial S^i is a unit. In particular zero carry word occurs only for the trivial character.

If a carry is nonzero, at least one of its two centered readings has absolute value at least M/371. A reading occurs in at most two carries. A character with s nonzero carries therefore has at least s/2 factors of magnitude ≤ρ in the normalized one-block Fourier multiplier
    |μhat_block(a)| = ∏_i |cos(π x_i/M)|.
At most binom(L−1,s)·370^s characters have that support size (the carry alphabet has 370 nonzero possibilities).

Now take J consecutive blocks. Hölder applied to the products of Fourier multipliers over nontrivial characters gives
    Σ_(a≠0) |μhat_all(a)| ≤ (1+370 ρ^(J/2))^(L−1)−1.
The right side is less than 1 as soon as
    J = ceil[2 log(1480(L−1))/(-log ρ)].
Indeed the parenthesis power is at most exp(1/4). Fourier inversion implies every residue has strictly positive probability, so **K=LJ=O(log M log log M) switch slots suffice, with absolute constants simultaneously over all moduli coprime to 6**. More generally replacing 1480 by 1480/ε gives relative error at most ε for 0<ε≤1. No independence of different CRT coordinates is assumed, and the bound holds simultaneously for every target intercept mod M. The constant is large; this is an asymptotic compilation theorem, not a claim of finite search efficiency.

## Equal clock, slope one
Use the relation lattice Λ={(f,g)∈Z² : A^f C^g=1 mod M}. Its index Δ≤φ(M). Since the exponent matrix of A and C in 2,3 has determinant ±1, any nonzero lattice vector yields a nonzero integer numerator divisible by M on clearing denominators. That numerator is bounded in magnitude by exp(c(|f|+|g|)) for absolute c, hence the shortest nonzero vector λ≥c' log M. A shortest primitive basis vector and a second with perpendicular projection Δ/λ and parallel component ≤λ/2 give covering radius O(Δ/λ+λ)=O(Δ/log M), using λ²=O(Δ) in dimension 2. Choose a lattice point near (K+R,K+R) with R above the covering radius. Its two coordinates f,g≥K have sum O(K+Δ/log M).

Use the K two-call switching slots followed by f−K fixed F and g−K fixed G. The fixed padding is unit-affine, so still every intercept is realized. The final common slope is 1 mod M, the total macro call count is O(log M log log M+φ(M)/log M) and all choices share counts of F,G and their physical duration. For each chosen word its own dyadic cylinder has representatives in every residue modulo M, by CRT; this is not one physical initial integer that can freely choose its path. The neutral padding is still the larger asymptotic cost in some moduli; the polylogarithmic statement is about variable slots.

For a fixed prime-power modulus the prior p-adic height improvements still apply and can be combined with this uniform switch bank. For many growing prime rungs the above proof needs no p-adic uniformity and no CRT-by-digit scheduling.

## An elementary complementary bound
Without Fourier, [Kneser's addition theorem](https://arxiv.org/abs/1303.3539) also yields O(M^(1−α) log M) slots, α=log(2)/log(243). Indeed rational-root nonvanishing plus numerator height <243^ℓ makes all 2^ℓ binary sums of consecutive S^i distinct modulo each divisor d whenever ℓ≤floor(log_243 d), and ℓ=1 always gives two. Apply Kneser to the final sumset modulo its stabilizer quotient of order d, grouping length max(1,floor(log_243 M)) blocks: each projected block has at least 1+(1/4)d^α different sums, using just the first min(block length,max(1,floor(log_243 d))) slots. With ≥4M^(1−α) blocks, aperiodic sumset growth exceeds d unless the stabilizer quotient is trivial. The Fourier carry result is much stronger; this alternate proof highlights why arbitrary composite moduli cannot evade the block argument via a hidden subgroup.

## Exact finite check of the carry register
For each M≤1000 coprime to 6, let L as above (compute by integer multiplication). Enumerate all a, generate centered readings x_(i+1)=Sx_i mod M and their carries. The injectivity and carry bound can be checked at every phase because multiplying by S is a permutation. The following also measures actual minimum slot counts by a cyclic bitset. Checked 166,332 characters overall; largest actual count 370 at M=371. This exception is natural: 243+128=371=7·53, so S≡−1 modulo 371 and K signed-unit subset sums occupy at most K+1 consecutive residues, forcing exactly M−1 slots there. This also explains why the absolute asymptotic constant need not be small. The theorem does not depend on this finite census.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let checked=0, max=0, arg=0;
for(let m=5;m<=1000;m++)if(gcd(m,6)===1){
 let inv=1;while((128*inv)%m!==1)inv++;
 let S=(243*inv)%m, L=1,p=1;
 while(p<m){p*=128;L++;}
 let seen=new Set;
 const center=x=>x>m/2?x-m:x;
 for(let a=0;a<m;a++){
  let x=center(a),w=[];
  for(let j=1;j<L;j++){let y=center(((S*x)%m+m)%m),c=(128*y-243*x)/m;
   if(!Number.isInteger(c)||Math.abs(c)>185)throw Error("carry");
   w.push(c);x=y;
  }
  let z=w.join(",");if(seen.has(z))throw Error("collision");seen.add(z);checked++;
 }
 const M=BigInt(m), mask=(1n<<M)-1n;let bits=1n,s=1,k=0;
 while(bits!==mask){let j=BigInt(s);bits|=((bits<<j)|(bits>>(M-j)))&mask;s=s*S%m;k++;}
 if(k>max){max=k;arg=m;}
}
console.log(checked,max,arg);
```

The [quartic Kneser density threshold](https://github.com/eliottcassidy2000/math/commit/5e60c6b42f1a709f469a5279a6a9bc9a5464e2b7) keeps the stabilizer quotient explicit, and [two-rail quartic rational-root separation](https://github.com/eliottcassidy2000/math/commit/b8aee74cb30b62fd4beba8435b3e2bb1758b3c65) uses exact denominator restrictions rather than an empirical collision test. Nemenyi's paired carry code is the direct mechanism transfer.

No ordinary Collatz convergence, common physical seed, or infinite trajectory control is claimed. A next bottleneck is controlling neutral-padding height uniformly across growing collections of primes.
