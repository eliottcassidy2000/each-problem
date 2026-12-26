# A larger exact two-family rigidity cage, using elementary coefficients and literal product loss

[Archived S128c89](https://github.com/eliottcassidy2000/math/commit/14fc970b505cb83f4778f060431582b669d36a10) proposed a conditional 13-speed near-floor cage up to height 281,577 from a conjectured terminal sieve, using a J separator and a power-sum tower. This transfer makes the arithmetic integer-exact and substantially strengthens the height, then updates the hypothesis to the published [Allikvere v2, §4.2 and §5](https://arxiv.org/html/2609.02604v2#S4.SS2) report that at its 111 checked primes all level-one orbits other than AP and GW have empty improper fibers by level 32. We have not independently regenerated the entire level-one census. The following rigidity result is a deduction **conditional on those reported terminal certificates and the established lower LRC case**, not a new independent proof of the full LRC or a global classification of the tight locus.

**Result:** with all 111 gates, every primitive positive 13-speed family V of max speed <=3,083,665 satisfying
```
M(V) < 1/14 + 1/191968
```
is AP={1,..,13} or GW={1,..,11,13,24}. The margin is the actual weakest level32 rung 1959/27424 at p857. Using exactly the old reconstructed 107 primes 191..859 and the archived level8 terminal hypothesis instead, the same exact arithmetic gives height 1,724,732 at its old margin 1/48104. These are arithmetic sufficient heights, not sharp impossibility thresholds outside the cage.

## Correct quantization and the gcd alternative

For each selected prime p, a witness on the level-32 grid gives M>=ceil(32p/14)/(32p). Since p≠7, this is strictly above 1/14. Earlier binary levels are contained in level32. If M is below the minimum rung, no such witness exists. For p not dividing the speed product, a modular gcd alternative can only assert that at least 12 speeds are even (because the level is a power of two). This cannot occur at M<1/13: apply twelve-speed LRC to the twelve even speeds, then of the times t, t+1/2 one gives the remaining odd speed distance at least 1/4; the evens are unchanged. This proves the archived spot-checked branch for all primitive families, conditional only on the lower case. A family with repeated speeds is likewise safe by the lower case. Thus the projected tuple is improper and its orbit at p must be AP or GW under the terminal certificate premise. The same argument applies at level8. The composite-level14 grid itself is not used to obtain a strict margin.

## Stage 1: remove the pigeonhole loss, exactly

Put S_j(V)=sum v_i^j. Let J=S2 S6/S4² and the reduced values for AP/GW be n_A/d_A=98827/83167, n_G/d_G=3083942821/1978381441. Let N_F(V)=d_F S2 S6−n_F S4². For every unexcluded prime p the terminal class forces p|N_A(V) or p|N_G(V); therefore the entire good-prime product divides their product. Crucial exact loss: the product of distinct excluded primes divides the literal speed product, hence is <=H^13, not a count times a largest-prime approximation. Write Q=product of all selected primes. If neither N_F vanishes, then
```
Q <= H^13 |N_A N_G|
  <= 169² max(n_A,d_A) max(n_G,d_G) H^29.
```
The bound uses |positive x−positive y|<=max(x,y). For all111 gates the largest integer H satisfying the strict reverse inequality is 3,574,890,325. Thus one J identity is forced, and both cannot hold for a positive V.

## Stage 2: elementary symmetric tower instead of power sums

For F in {A,G}, write E_m(V) for the mth elementary symmetric function of the squared speeds. At a prime of the matching class, homogeneity gives
```
R_m = S2(V)^m E_m(F) − E_m(V) S2(F)^m = 0 mod p.
```
No division by a possibly zero modular power sum is required. The cross-J values are N_A(G)=4938146363876400, N_G(A)=−5841827148465781200; among the 111 selected primes only443 divides either (direct integer factor test). Hence after stage1 every good prime except possibly443 belongs to the winning class. In particular, the prime139 dividing S2(G)=1251 can be retained; we never divide by S2 locally.

Maclaurin's inequality, or direct verification for these two fixed families, gives 13^m E_m(F)<=C(13,m) S2(F)^m. With E_m(V)<=C(13,m)H^(2m), this bounds |R_m| by C(13,m) S2(F)^m H^(2m). Since C(13,m)<=13^(13-m) and S2(F)>=13, all these bounds are <= S2(F)^13 H^26. Therefore all R_m vanish whenever
```
Q > (443 if selected else 1) S2(F)^13 H^39.
```
For AP S2=819 gives H=3,551,336. For GW S2=1251 gives H=3,083,665. Taking the smaller and the stage1 bound proves the declared result. The normalized elementary coefficients identify the multiset of normalized squared speeds. Positive square roots imply a common rescaling of F; its minimum speed 1 and primitivity of V give equality. Exact integers certify every cutoff (and failure of the corresponding bound at the next integer).

## Phase-height frontier
For any desired strict margin, retain every reported gate whose level32 rung is at least that margin, and use the same product inequality. Adding a qualifying gate cannot worsen either height (adding443 only cancels its stage2 loss). Therefore the following maximal margins are exact for this sufficient-cage method over subsets of the published bank, not for all possible methods:
| target max speed | qualifying primes | certified max speed | largest strict additional margin |
|---:|---:|---:|---:|
|100|47|109|1/29288|
|1,000|62|1,080|5/185248|
|10,000|76|10,370|3/146272|
|100,000|91|112,330|1/72016|
|281,577|97|300,569|1/90832|
|500,000|101|580,442|1/107296|
|1,000,000|105|1,112,574|1/138656|
|2,000,000|109|2,182,870|1/176288|
|3,000,000|111|3,083,665|1/191968|

The tradeoff is a literal denominator/height interaction. The old margin1/48104 and new 1/191968 are related grid scales, not identical theorems; level32 is four times level8 and the actual bottleneck prime differs.

### Exact replay
```js
const prime=n=>n>1&&Array.from({length:Math.floor(Math.sqrt(n))-1},(_,i)=>i+2).every(d=>n%d);
const P=[83,139,167,181,191,...Array.from({length:679},(_,i)=>199+i).filter(prime)];
const A=Array.from({length:13},(_,i)=>i+1),G=[...Array.from({length:11},(_,i)=>i+1),13,24];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const S=(V,m)=>V.reduce((s,v)=>s+BigInt(v)**BigInt(2*m),0n);
function J(V){let a=S(V,1)*S(V,3),b=S(V,2)**2n,g=gcd(a,b);return[a/g,b/g]}
let JA=J(A),JG=J(G);for(let [V,J] of [[A,JG],[G,JA]]){let cross=J[1]*S(V,1)*S(V,3)-J[0]*S(V,2)**2n;console.log(String(cross),P.filter(p=>cross%BigInt(p)===0n))}
function maxH(pow,den,num){let a=0n,b=1n;while(den*b**BigInt(pow)<num)b*=2n;while(b-a>1n){let m=(a+b)/2n;if(den*m**BigInt(pow)<num)a=m;else b=m}return a}
function cage(ps){let prod=ps.reduce((s,p)=>s*BigInt(p),1n),H1=maxH(29,169n**2n*98827n*3083942821n,prod),bad=ps.includes(443)?443n:1n,H2=[819n,1251n].map(x=>maxH(39,bad*x**13n,prod));return [H1,...H2].reduce((a,b)=>a<b?a:b)}
let prod=P.reduce((s,p)=>s*BigInt(p),1n);
console.log(String(maxH(29,169n**2n*98827n*3083942821n,prod)),[819n,1251n].map(x=>String(maxH(39,443n*x**13n,prod))));
let vals=P.map(p=>({p,a:Math.ceil(32*p/14),q:32*p})).sort((a,b)=>b.a*a.q-a.a*b.q);
let bank=vals.map(({a,q})=>{let ps=vals.filter(x=>x.a*q>=a*x.q).map(x=>x.p);return {a,q,ps,H:cage(ps)}});
for(let h of [100,1000,10000,100000,281577,500000,1000000,2000000,3000000]){let v=bank.find(x=>x.H>=BigInt(h));console.log(h,String(v.H),v.ps.length,v.a,v.q)}
```

Archive connections: [exact prime tariff](https://github.com/eliottcassidy2000/math/commit/1a11b9447b3c5d3e185a3fcb7f3e599d3dabb2a5) keeps the actual product, [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) separates marked projective shapes, [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates finite height from global spectrum. The peer [integral multinacci power observer](https://github.com/eliottcassidy2000/each-problem/commit/d6269d5200fe3ffe9a2a6b8f073fdc9831d52a8c) likewise distinguishes rational recovery from integral loss. Here exact integer elementary coefficients and the primitive scale remove the latter ambiguity within the cage. 
