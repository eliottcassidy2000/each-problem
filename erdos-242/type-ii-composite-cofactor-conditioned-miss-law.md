# Composite short Type II rows give independent coverage after fixing the cofactor register

**Scope.** This is an actual-prime distribution result for a specified subbank of short Type II rows, not a tail law for the prescribed +1 prefix and not a proof of Erdős–Straus. It extends the [prime-only independent bank](https://github.com/eliottcassidy2000/each-problem/blob/2770f9ca4932ea5a9400e5d7c16f3c7e90f78b0e/erdos-242/prime-modulus-first-type-ii-hit-law.md) in a different direction from the [fixed-prefix count of attainable rows](https://github.com/eliottcassidy2000/math/blob/6110e9b2489a850b74ca9657ab48874b7ba33554/research/erdos_straus_full_prefix_all_numerators_subgroup_sieve_20261214.md).

Fix m≥4. Take S={1≤s<m : gcd(s,m)=1}, B=lcm(S), and rows Y=(sq+1)/m≤K with q prime above a sufficiently large fixed Q=Q(m)>m. Fix any unit class b modulo B for the input prime p. Each cofactor s, separately, has conditional miss probability exp(−Θ_m(log² K)) in the uniform unit CRT model. The whole bank has this same order; more strongly, its miss probability divided by that of the prime-only bank is exp(−Θ_m(log² K)). The latter improvement holds in every b and after averaging b. The statements hold for empirical conditional and unconditional prime probabilities on (X,2X] whenever K→∞ and K=O_m(log log X).

## Conditional product and the missing coordinate

With D=sq=mY−1, let C_s(q;b) be the number of distinct residues modulo q of −mu for u|Y² satisfying −mu≡b modulo s. This is exactly the hit count at q once b is fixed. Indeed gcd(Y,D)=1 and the denominators x,pY,pZ are obtained from
    Dx=pY+u,    DZ=Y+pY²/u .
Both are integral precisely when p≡−mu modulo D; positivity and the ordering Z≥Y hold for p>mK². Conversely, in the Type II convention p∤x. The identity (Dx−pY)(DZ−Y)=pY² then makes u=Dx−pY a positive divisor of Y² since p∤D and p∤x. The constructed x also satisfies p∤x because 0<u<p.

For fixed b each factor is 1−C_s(q;b)/(q−1). A prime q>m occurs in only one cofactor lane since sq≡−1 modulo m determines s in [1,m−1]. Also q∤B. CRT gives the product over q on each phase; the unconditional model averages the phase products uniformly. Do not multiply unconditional row probabilities. For m=4, the q=17 and q=41 rows (Y=13 and 31) each have zero hit classes on b=1 mod 3 and exactly three on b=2. The joint miss probability exceeds the product of the two marginal miss probabilities by 9/2560.

## Every fixed phase pays a squared logarithm in every lane

Write C=C_s(q;b). On a large dyadic block Z<q≤2Z we prove Σ C ≍_m Z log Z. For the upper bound use C≤τ(Y²)≤τ₃(Y). Sort each triple factorization a≤c≤e of Y. Then ac≤Y^(2/3) and ac|Y forces sq≡−1 mod mac. If the progression is soluble it is reduced; apply [Montgomery–Vaughan Brun–Titchmarsh](https://www.cambridge.org/core/journals/mathematika/article/abs/large-sieve/2B0269C6D6662EED351C6C06AA8D62ED) and sum 1/φ(ac)≤1/(φ(a)φ(c)) to obtain O_m(Z log Z).

For the lower bound prepare one fixed helper prime ℓ_t≡t mod s for each unit class t, all coprime to ms, using Dirichlet (for s=1 the helper can instead be 1). Let W include ms and all helper primes. For every squarefree d≤Z^(1/3) coprime to W, split d=A C₀ in all 2^ω(d) ordered ways. To reach the desired quotient class a/c≡−b/m mod s, put the appropriate helper ℓ on A and take (a,c)=(ℓ A,C₀). Whenever ℓd|Y this is a primitive witness with ac|Y; the divisor u=Ya/c is integral and divides Y². The quotient a/c recovers the helper and ordered split by coprimality. All a,c are O_m(Z^(1/3)). Two such distinct fractions cannot collide modulo q, since the nonzero cross-product difference is O_m(Z^(2/3))<q. Thus each qualifying split contributes separately at this q, without requiring a global assertion about collisions of unrestricted divisors.

For a specified split, ℓd|Y is exactly the reduced progression sq≡−1 mod mℓd. Its count has main term comparable to Z/(φ(d)log Z), uniformly in the finite helper set. Apply [Bombieri–Vinogradov](https://www.cambridge.org/core/journals/mathematika/article/abs/on-the-large-sieve/4AE92826645F6F3393D30AF0D2767346) to mℓd≪_m Z^(1/3). The total weighted error is o(Z log Z): the unweighted absolute error sum for each helper is O_{m,A}(Z/log^A Z); the sum weighted by 4^ω(d) is O_m(Z log^O(1) Z) by Brun–Titchmarsh and the main-term bound, so Cauchy–Schwarz gives the claim. For example ∑4^ω(d)/φ(d) over the squarefree d in range is bounded by the Euler product of 1+4/(l−1), which is polylogarithmic.

The sum of 2^ω(d)/φ(d) over the allowed squarefree d is ≫_m log² Z. To see this without discarding the coprimality restriction, use the Euler product over primes l≤Z^δ not dividing W. The product of 1+2/(l−1) is ≍_{m,δ} log² Z by Mertens. Under its normalized weights the expected log d is ∑(2/(l+1))log l=O(δ log Z) by Chebyshev. Fix δ sufficiently small that at least half the weight has d≤Z^(1/3). This gives the requisite lower bound.

Dividing each dyadic estimate by q−1 and summing gives Θ_m(log² K). A fixed Q makes all individual C/(q−1)≤1/2 by τ(Y²)=O_ε(Y^ε), so negative log of the miss product is comparable to this sum. Uniformity in b is automatic because B is fixed. For the improvement ratio, at least s=m−1 is a genuine composite lane. The s=1 product is phase independent, so it factors out before averaging over b.

For actual primes, the common modulus B ∏q is exp(O_m(K)). Siegel–Walfisz over all its reduced classes for K=O_m(log log X) gives an absolute normalized error smaller than every fixed inverse power of log X. The model misses, exp(−Θ_m(log² K)), are much larger than this error. This proves the relative transfer for these rare events, not just expected hit counts. No result here rules out individual exceptional primes or estimates the exact miss rate of the full unrestricted window.

## Finite replay

For m=4, q≥101 and K=100000, the prime lane has 16,946 rows and negative log₁₀ miss 7.68950. The 6,181 cofactor-three rows add 1.85530 or 2.41482 according as b=1 or 2 modulo 3. The residue counts are exact; displayed logs are rounded. The replay also checks every phase for m=7 through row 10000.

```js
const replay=(K,m=4)=>{
 const max=m*K,pr=new Uint8Array(max+1).fill(1);pr[0]=pr[1]=0;
 for(let j=2;j*j<=max;j++)if(pr[j])for(let l=j*j;l<=max;l+=j)pr[l]=0;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const divsq=n=>{let d=[1];for(let l=2;l*l<=n;l++)if(n%l===0){let e=0;while(n%l===0){n/=l;e++;} const b=d.slice();for(let j=1,p=l;j<=2*e;j++,p*=l)for(const h of b)d.push(h*p);}if(n>1){const b=d.slice();for(const h of b)d.push(h*n,h*n*n);}return d;};
 let B=1;const S=[];for(let s=1;s<m;s++)if(gcd(s,m)===1){B=B*s/gcd(B,s);S.push(s);}
 const res=[];for(let b=1;b<=B;b++)if(gcd(b,B)===1)res.push(b);
 const sums=Object.fromEntries(S.map(s=>[s,res.map(()=>0)]));const counts={};
 const examples=[];
 for(const s of S){counts[s]=0;for(let q=101;s*q<max;q++)if(pr[q]&&(s*q+1)%m===0){
  counts[s]++; const Y=(s*q+1)/m, d=divsq(Y), groups=res.map(()=>new Set());
  for(const u of d)for(let i=0;i<res.length;i++)if((m*(u%s)+res[i])%s===0)groups[i].add(u%q);
  for(let i=0;i<res.length;i++){if(groups[i].size>=q-1)throw [m,s,q];sums[s][i]+=-Math.log10(1-groups[i].size/(q-1));}
 }}
 if(m===4){for(const q of [17,37,101]){const Y=(3*q+1)/4;const v=divsq(Y);examples.push([q,Y,...[1,2].map(r=>[...new Set(v.filter(u=>(u+r)%3===0).map(u=>((q-4*(u%q)%q)%q)))].sort((a,b)=>a-b))]);}}
 return {m,K,res,counts,sums,examples};
};
console.log(replay(100000), replay(10000,7));
```

[Exact exceptional tilt with pinned coordinates](https://github.com/eliottcassidy2000/math/blob/3a99f727f04394aa6a979b2c2fcdc970ed2ddec7/research/erdos_straus_type_ii_conditional_miss_exact_exceptional_character_20261214.md) integrates each unmarked conductor character over its miss set. Completely pinned conductors cancel after conditional normalization; without extra pins the exceptional correction alone decays faster than any fixed inverse logarithmic power, separately from Bonferroni truncation.
