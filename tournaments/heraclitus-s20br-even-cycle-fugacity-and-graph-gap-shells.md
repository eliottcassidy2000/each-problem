# S20br: graph–tournament gap by even-cycle fugacity, with an all-shell expansion

Chronological pass 34, reconciled index 835. Read the [resolved court case](https://github.com/eliottcassidy2000/math/blob/d76cbb5789ea223d2b6ac61e33da4916562fe8bf/02-court/active/CASE-burnside-formula-bug.md), [full corrected script](https://github.com/eliottcassidy2000/math/blob/d76cbb5789ea223d2b6ac61e33da4916562fe8bf/04-computation/burnside_correct_s20br.py), [full output](https://github.com/eliottcassidy2000/math/blob/d76cbb5789ea223d2b6ac61e33da4916562fe8bf/05-knowledge/results/burnside_correct_s20br.out), and [broadcast](https://github.com/eliottcassidy2000/math/blob/d76cbb5789ea223d2b6ac61e33da4916562fe8bf/agents/broadcast/MSG-470-from-kind-pasteur-2026-03-22-kind-pasteur-2026-03-22-s20br.md). Important source audit: section 4 prints a false intermediate conjecture ("iff 2-cycle"), lists seven counterexamples, then prints "No counterexamples found!" unconditionally. Section 5 and final court closure correctly use *any* even cycle. The proof uses the antipodal ordered pair in an even cycle, not an adjacent pair. The final reported A000568 values are correct through ten. There is no literal inclusion of tournament isomorphism classes into graph classes; the difference is a signed-cycle count, not a list of missing objects.

This advances the previous [S20bq asymptotic implementation-bug audit](https://github.com/eliottcassidy2000/each-problem/commit/38ad2fac6e792cdb29b5558f4def46ed9e0f8ab3) from erroneous adjacent swaps to the genuine graph–tournament discrepancy.

## One even vertex cycle contributes exactly one self-paired unordered arc orbit

Let o(σ) be unordered edge orbits under the permutation and e(σ) the number of even vertex cycles. For a vertex cycle of length ℓ the unordered-pair orbits correspond to cyclic distances 1,...,floor(ℓ/2), each ordinary distance paired with its reverse ordered orbit. Only ℓ/2 (when ℓ even) is self-paired, since an antipodal half-rotation reverses endpoints. Between distinct vertex cycles there are gcd(ℓ_i,ℓ_j) unordered-pair orbits and none self-pair. Thus o=Σ_i floor(ℓ_i/2)+Σ_{i<j}gcd(ℓ_i,ℓ_j), with exactly e self-paired orbits.

Let M=binom(n,2), define a formal normalized fugacity polynomial
F_n(u)=Σ_(σ∈S_n) 2^(o(σ)−M) u^e(σ).
Then n! A000088(n)/2^M=F_n(1), n! A000568(n)/2^M=F_n(0). At u=−1 the weight u^e is the sign character of S_n. Let G_even be the number of graph isomorphism classes all of whose automorphisms are EVEN permutations. Then n!G_even(n)/2^M=F_n(−1): within each ordinary graph orbit, the sign-weighted stabilizer average is 1 if the stabilizer lies in A_n and 0 otherwise. This is an actual graph class count, not a tournament count. In particular the fraction of graph classes with an odd automorphism is [F_n(1)−F_n(−1)]/F_n(1). More generally with an edge-state alphabet of c total states and f fixed under its reversal involution (c−f nonnegative even), actual orbit counts replace the factor by c^(o−e)f^e. At c=2 only f=0 or2 give actual ordinary edge alphabets; intermediate u is purely formal.

## Every asymptotic shell by fixed vertex-cycle excess

Remove the fixed points from a permutation. Write λ for its multiset of nontrivial lengths, s=sum λ, k=number of these cycles, t=s−k. Write z_λ=∏ ℓ^(m_ℓ)m_ℓ!, E_λ=number of even parts, and Q_λ=Σ floor(ℓ/2)+Σ gcd(ℓ_i,ℓ_j). Exactly (n)_s/z_λ permutations have this type, and
M−o=t n+binom(s,2)−Q_λ−t s.
Consequently the entire gap expansion is
```
F_n(u)−F_n(0) = Σ_(t≥1) 2^(−tn) P_t(n,u),
P_t(n,u)= Σ_(λ: s−k=t, E_λ>0, min λ≥2) (n)_s/z_λ · 2^(t s−binom(s,2)+Q_λ) · u^E_λ .
```
Only s≤n contributes (falling factorial zero otherwise). Each fixed P_t is an explicit degree-2t polynomial in n, with powers of u of parity t, because E_λ≡t mod2. Its leading degree-2t term arises uniquely from λ=(2,...,2), t copies, with Δ=t(n−t−1), namely u^t 2^(t(t+1))(n)_(2t)/(2^t t!). The first three shell polynomials give
```
F_n(u)−F_n(0)
 = u (n)_2/2 · 2^(2−n)
 + u² (n)_4/8 · 2^(6−2n)
 + u [(n)_4/4+(n)_5/6] · 2^(8−3n)
 + u³ (n)_6/48 · 2^(12−3n)
 + O(n^8 2^(−4n)).
```
More generally for any fixed r, retaining t≤r has absolute remainder O_r(n^(2r+2)2^(−(r+1)n)), uniformly |u|≤1. Proof: for fixed support s≤S (a sufficiently large constant depending on r), each omitted type has t≥r+1 and s≤2t. The t=r+1 terms are O(n^(2r+2)2^(−(r+1)n)), higher fixed t terms exponentially smaller. For S<s≤n/3 use the moved-unordered-pair bound Δ≥s(2n−s−2)/4≥s(5n/3−2)/4. There are at most n^s permutations, so this tail is geometric and negligible if S>12(r+1)/5+4. For s>n/3 the deficit is Ω(n²) and n! possible permutations still negligible. This is a controlled all-shell asymptotic, not extrapolation from the corrected n≤10 census.

Therefore g−a (graph class count minus tournament count) is asymptotic to [2^M/n!] binom(n,2)2^(2−n); the former S20bq buggy difference would have factor n−1 instead of binom(n,2). And g−G_even ∼ 2(g−a), with second shell absent in the odd-automorphism read because E=2 is even. In particular G_even<a for sufficiently large n. At n=5 the three counts are 34,12,6, respectively.

## Exact replay

5,989 exact checks: all permutations through order7 verify literal pair-orbit self-pair count and signed integrality; exact partitions through order24 verify the four displayed terms independently.

```js
const fact=n=>{let v=1n;for(let j=2;j<=n;j++)v*=BigInt(j);return v}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function orbit(p){let n=p.length,seen=new Set(),o=0,e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=i,b=j,id=i*n+j;if(seen.has(id))continue;do{seen.add(Math.min(a,b)*n+Math.max(a,b));[a,b]=[p[a],p[b]];}while(!(Math.min(a,b)===i&&Math.max(a,b)===j));o++;if(a>b)e++;}return[o,e]}
function part(p){let seen=new Set(),l=[];for(let i=0;i<p.length;i++)if(!seen.has(i)){let j=i,k=0;do{seen.add(j);j=p[j];k++}while(j!==i);l.push(k)}return l}
function count(l){let o=l.reduce((s,x)=>s+Math.floor(x/2),0);for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length;j++)o+=gcd(l[i],l[j]);return[o,l.filter(x=>x%2===0).length]}
let checks=0,examples=[];
for(let n=1;n<=7;n++){
 let A=[0n,0n,0n];function rec(p,mask){if(p.length===n){let [o,e]=orbit(p),[q,f]=count(part(p));if(o!==q||e!==f)throw Error("pair orbits");let w=1n<<BigInt(o);A[0]+=w;A[1]+=e===0?w:0n;A[2]+=e%2?-w:w;checks++;return;}for(let i=0;i<n;i++)if(!(mask>>i&1))rec([...p,i],mask|1<<i)}rec([],0);let F=fact(n);if(A.some(x=>x%F!==0n))throw Error("integrality");examples.push([n,...A.map(x=>String(x/F))]);
}
function* parts(n,min=1){if(!n){yield [];return;}for(let j=min;j<=n;j++)for(let a of parts(n-j,j))yield [j,...a]}
function fall(n,s){if(s>n)return 0n;return fact(n)/fact(n-s)}
for(let n=6;n<=24;n++){const M=n*(n-1)/2;let T=Array.from({length:4},()=>Array(4).fill(0n));for(let l of parts(n)){let t=n-l.length;if(t<1||t>3)continue;let [o,e]=count(l);if(!e)continue;let den=1n;for(let a of new Set(l)){let m=l.filter(v=>v===a).length;den*=BigInt(a)**BigInt(m)*fact(m)}T[t][e]+=fact(n)/den*(1n<<BigInt(o));}
 const W=d=>1n<<BigInt(M-d),F=fall;
 let expected=[[1,1,F(n,2)/2n*W(n-2)],[2,2,F(n,4)/8n*W(2*n-6)],[3,1,(F(n,4)/4n+F(n,5)/6n)*W(3*n-8)],[3,3,F(n,6)/48n*W(3*n-12)]];
 for(let [t,e,v] of expected){if(T[t][e]!==v)throw Error("shell");checks++;}
}
return {examples,checks};
```

Three independent archive echoes: [sign-twisted switching action](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/riemann_tournament_sign_twist_burnside_metagraph_spectrum_20261211.md) has a different carrier and parity twist; [mixed-prime incidence color census](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/mixed_prime_census_extension_20261020/README.md) raises a coloring count per orbit; [binary A000568 cycle-sector arithmetic](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md) uses only odd vertex cycles, in contrast to the new gap sectors. No claim of novelty for classical Burnside or sign-isotypic counting.
