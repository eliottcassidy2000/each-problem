# S411: the odd-column unit skeleton has strict negative two-site correlation

**PROVED** for the normalized endpoint skeleton, not a proof of Lonely Runner. This transfers the actual [S411 column/row reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-column-row-modes-s411.md), [source computation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_column_row_modes_s411.py), and [result table](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_column_row_modes_s411.out). Source codex:2026-05-31:S411.

The initial segment speeds 1,...,n−1 has exactly φ(n) points at threshold 1/n. Indeed if all n points 0,t,...,(n−1)t on the circle have pairwise distances at least 1/n, their cyclic gaps sum to one, so every gap equals 1/n. Hence t=a/n with gcd(a,n)=1, and conversely these all attain the threshold. Thus f(b)=φ(b)/b for odd b is the normalized size of the actual skeleton, not a proxy for a general speed bank. Along n=2^r b the profile φ(n)/n=f(b) if r=0 and f(b)/2 if r≥1. The first row seam is an exact half-loss; later rows preserve normalized density.

## Exact odd-column correlation

Average over odd b≤X with uniform weight. Then the following limits hold, with products over odd primes:

    E f(b)       → A = ∏(1−1/p²) = 8/π²;
    E f(b)^2     → B = ∏(1−2/p²+1/p³);
    E f(b)f(b+2) → C = ∏(1−2/p²).

In fact the third average equals C+O((log X)^2/X), the first equals A+O(log X/X). Pair covariance C−A² is strictly negative. The squared column increment converges to 2(B−C)>0. At every even row the same covariance and increment variance are quartered exactly.

Proof by finite divisor expansion: f(b)=Σ_{d|b} μ(d)/d. For b and b+2 simultaneously odd, d,e are odd, and the two divisibility conditions are incompatible unless gcd(d,e)=1. In the compatible case the normalized odd-site count is 1/(de)+O(1/X) by the CRT. Summing the errors against 1/(de) gives O(log² X/X). Extending the main double sum from d≤X,e≤X+2 to all coprime odd d,e costs O(1/X) because of the factors d^(-2)e^(-2). Euler factorization yields C. The analogous single divisor expansion yields A with the stated error. For the square, at a fixed prime p the local function is 1 except with probability 1/p, where it is (1−1/p)^2. The average is 1−2/p²+1/p³. Independence on each finite bank follows from CRT. The truncation error in mean is bounded by 2 Σ_{p>Y,p≤X} (1/p)(1/p+O(1/X)), which tends to zero as X→∞ then Y→∞. This proves B. Strict inequalities follow termwise: C<A² and C<B. Normalized doubling properties follow from the totient identity.

More generally for any finite list of distinct fixed even shifts h_i, average ∏_i f(b+h_i) has the absolutely convergent product

    ∏_{p odd} [ (1/p) Σ_{a mod p} (1−1/p)^(#{i:a≡−h_i mod p}) ],

with b large enough that all arguments positive. Each local residue is uniformly distributed along odd sites by CRT; the total truncation error is bounded by the number of shifts times the same first-moment tail. This retains the exact coincidence pattern of shifts mod every prime. Pair h=2 is special: no odd prime divides h, so the losses never overlap. Arbitrary composites with a shared odd-prime divisor have a different correction.

## A quantitative no-monotone-column obstruction

Let Δ=f(b+2)−f(b). Its mean telescopes to zero. As |Δ|≤1, we have E|Δ|≥EΔ²→2(B−C); hence liminf EΔ_+≥B−C and likewise E(-Δ)_+≥B−C. Therefore the lower proportions of both strictly increasing and strictly decreasing top-row moves are at least B−C≈0.03993. The same signs persist at every even row. This rules out any monotone top-column proof using only the scalar normalized unit skeleton. It does not exclude a marked-column repair that keeps divisor channels and height.

The [composite capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) keeps the actual shift and unit labels which this scalar intentionally discards. The [S400 frontier theorem](https://github.com/eliottcassidy2000/each-problem/commit/b4ee99c74fcd1f42ceb6d332f4999c8c048be698) gives the complementary multiplicative row law. Littlewood's [doubling-clock connectedness correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/17448e816ef8c8423efe755ef027696a55fe5981) makes the same distinction: counting units does not identify their physical multiplicative orbit or actual height.

## Numerical diagnostic (not proof of the limit)

100,000 odd b≤200,000 using an exact integer totient sieve. Means approximately (0.8105702988,0.6852005756,0.6452667210), compared with the Euler products truncated at 200,000 (0.8105697773,0.6851997301,0.6452686885). Positives 51,042, negatives 48,958. Euler products here are approximate diagnostics; exact limits are the expressions above.

```js
let max=200000,phi=new Uint32Array(max+3);
for(let i=0;i<phi.length;i++)phi[i]=i;
let m1=1,m2=1,m12=1;
for(let p=2;p<phi.length;p++)if(phi[p]===p){
 if(p>2){m1*=1-1/p**2;m2*=1-2/p**2+1/p**3;m12*=1-2/p**2}
 for(let j=p;j<phi.length;j+=p)phi[j]-=phi[j]/p;
}
let N=0,a=0,b=0,c=0,pos=0,neg=0;
for(let n=1;n<max;n+=2){
 let f=phi[n]/n,g=phi[n+2]/(n+2);
 N++;a+=f;b+=f*f;c+=f*g;
 if(phi[n+2]*n>phi[n]*(n+2))pos++;
 if(phi[n+2]*n<phi[n]*(n+2))neg++;
}
console.log({N,emp:[a/N,b/N,c/N],products:[m1,m2,m12],pos,neg});
```
