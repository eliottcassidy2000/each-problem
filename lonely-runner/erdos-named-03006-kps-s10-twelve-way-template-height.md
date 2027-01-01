# Transfer 724 — sharp divisibility-only template height
Actual source [LRCTemplateSurface.lean at frozen math archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCTemplateSurface.lean), KPS July 5 S10 receipt ec46d55aeead984ca0efd941fc350ee5334b2507, logical index 3006. The source is explicitly marked DEAD: later [S11 refutation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_q50_refutation_kps_S11.md) gives counterexamples to fixed modulus templates. This note strengthens the obstruction quantitatively, not a new LRC proof or Lean replay.

## Theorem
For each sufficiently large integer N there exists a primitive distinct positive compressed Fin-13 covering family, with a unique largest peeled speed, non-tight base of twelve, such that:
* every modulus q<=N divides an actual retained speed;
* the base has a real 2/25 witness, indeed margin >=1/4;
* its height H satisfies log H = (1/12+o(1))N.

Consequently any universal height-dependent denominator cap for this loose predicate must reach at least (12-o(1)) log H along these families. The constant 12 is sharp **for the specific obstruction mechanism of blocking each q by divisibility**, not necessarily for all template failures.

Proof: let L=lcm(1,...,N) and C=lcm(1,...,floor sqrt N). For each prime p<=N put e_p=p^a its maximal power <=N. By the prime number theorem in Chebyshev form log L=psi(N)~N, and log C=O(sqrt N log N). Choose distinct primes >N/2 and multiply them until m^12 >= L(CN)^11, stopping at first crossing. Such a choice exists for all sufficiently large N: log product of primes in (N/2,N]~N/2, while log threshold=(log L+11 log(CN))/12~N/12. The overshoot in log m is <=log N. These selected primes divide no other moduli we use.

Assign all remaining e_p>sqrt N to 11 bins, initially all equal C, multiplying the currently smallest bin by e_p. Write these final products m_i (i=1..11). If the last multiplication in a maximal bin used e_p<=N, its previous value was at most the geometric mean of the then-current 11 bin products. Total final product <= C^11 L/m. Thus max m_i <= C N (L/m)^(1/11) <= m. An untouched bin is C<=m. The same greedy argument ensures the extra-products (m_i/C) are balanced within a multiplicative factor N, and their product has logarithm ~11N/12 (omitting small maximal powers costs O(sqrt N log N)); hence each bin has a non-2 assigned prime for large N. Bin products have disjoint assigned prime-power increments above the common C, so they are distinguishable even after dyadic scaling.

Set w_i=2^(least k>=0 with 2^k m_i>=m) m_i, w_12=m, and peeled speed w_13=2m. All retained w_i lie in [m,2m), and their distinctness follows from the named non-2 increments or the disjoint large-prime support of m. Their gcd is 1 because each w_i for i<=11 is coprime to m (m is a product of selected odd primes >N/2). Non-tight follows immediately (the base gcd is 1). The factor-two height range gives stronger compression than the source's 13 condition. Every q<=N either has all its maximal prime powers <=sqrt N, so divides C, or has exactly one maximal prime power >sqrt N; the remaining part divides C. If this large power is from a selected prime >N/2 then q is that prime itself and divides m. Otherwise q divides the corresponding m_i. This proves physical divisibility for every q<=N, including the covering predicate at q<=14. At every k/q with q<=N a named retained speed has zero residue. But t=1/(4m) gives all base phases in [1/4,1/2), hence margin >=1/4. Even the peeled runner is at phase 1/2. Finally H=2m and the logarithm of the crossing target gives the asymptotic.

For the reverse tariff in this mechanism, if every q<=N divides at least one of twelve retained speeds <=H then L divides their product, so psi(N)<=12 log H. Thus the limiting constant 12 cannot be improved by a pure divisibility-cover construction. A residue-based failure can occur without such divisibility, and this does not supply a global upper bound on the first successful modulus. Here psi(N) means the exact sum of logarithms of all maximal prime powers <=N.

## Replay
Exact BigInt construction for every N=100..2000: 1,901 successful distinct primitive families, 1,996,050 literal divisor checks. At N=2000 the height has 96 decimal digits; N/log H is about 9.1140. At N=10000 the height has 407 digits and ratio ~10.6926. These are lower bounds on the actual minimum successful denominator, not measured exact first successes.

```js
function build(N){
 let p=[];for(let x=2;x<=N;x++)if(p.every(q=>q*q>x||x%q))p.push(x);
 let L=1n,C=1n,P=[],s=Math.floor(Math.sqrt(N));
 for(let q of p){let e=q;while(e*q<=N)e*=q;L*=BigInt(e);
   let t=1;while(t*q<=s)t*=q;C*=BigInt(t);if(e>s)P.push([q,BigInt(e)]);}
 let m=1n,marked=new Set(),cut=L*(C*BigInt(N))**11n;
 for(let q of p.filter(x=>x>N/2).reverse()){m*=BigInt(q);marked.add(q);if(m**12n>=cut)break;}
 if(m**12n<cut)return;
 let a=Array(11).fill(C);
 for(let [q,e] of P.filter(([q])=>!marked.has(q)).sort((x,y)=>x[1]>y[1]?-1:1)){
   let i=a.indexOf(a.reduce((a,b)=>a<b?a:b));a[i]*=e;
 }
 if(a.some(x=>x>m))throw Error("bin");
 for(let i=0;i<a.length;i++)while(a[i]<m)a[i]*=2n;
 a.push(m);
 if(new Set(a.map(String)).size!==12||a.some(x=>x>=2n*m))throw Error("distinct");
 const gcd=(a,b)=>b?gcd(b,a%b):a;if(a.reduce(gcd)!==1n)throw Error("primitive");
 for(let q=1;q<=N;q++)if(a.every(x=>x%BigInt(q)))throw Error("coverage");
 return {base:a,largest:2n*m};
}
let n=0,checks=0;for(let N=100;N<=2000;N++){if(build(N)){n++;checks+=N;}}
console.log(n,checks);
```

Archive: [residue-liar actual rational escape](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28800-L28809), [apex-shell vs primitive denominator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48700-L48709), [kernel/residue atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60100-L60109). Compare Weil's [mixed-prime support packing](https://github.com/eliottcassidy2000/each-problem/commit/b6f667bcffb9200e5c4dd66e1f4f6455598fef0c): the actual prime-support assignment rather than the scalar total creates the witness. Here the product logs balance but selected primes in the distinguished modulus remain disjoint, ensuring primitivity.
