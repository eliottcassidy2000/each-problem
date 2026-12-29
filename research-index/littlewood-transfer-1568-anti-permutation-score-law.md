# Transfer 1568 — anti-cycle score law and a regularity obstruction at 24→25

Source [Oracle May29 S3](https://github.com/eliottcassidy2000/math/commit/eb2c21268d80ea514086ed6c7ccd782c0f79d650), actual1304/raw1305. Its anti-palindrome bijection is valid for any anti-automorphism, but its sketch calls the map an involution without assuming φ²=1. We retain actual permutation cycles and compute the full score law, exposing a new distinction between being self-converse and admitting a specified anti-permutation on a regular chart.

## Exact compatibility and score distribution

A permutation φ admits a tournament for which it reverses every arc iff its nontrivial cycles have lengths 2d_i with d_i odd, and it has at most one fixed point f∈{0,1}. Write g_ij=gcd(d_i,d_j). On fixed labels, the number of compatible tournaments is
```
2^{sum_i d_i + 2 sum_(i<j) g_ij + f k},    k=#nontrivial cycles.
```
For uniform compatible orientations, write s_i=2 outdegree(i0)−(n−1) at a distinguished site i0 in cycle i. The even positions in its cycle have score s_i, the odd positions −s_i; the fixed site, if present, has zero score.

The joint score vector is an independent signed-generator sum. The internal contribution to s_i is
```
U_i=2 sum_(r odd, 1≤r<d_i) ε_ir + ε_i,d_i + f ε_i,* ,
```
with independent fair signs. For each i<j take independent E_ij,O_ij, each a sum of g_ij fair signs, also independent of internal terms. Add to s_i the value (d_j/g_ij)(E_ij+O_ij) and to s_j the value (d_i/g_ij)(O_ij−E_ij). All pair banks are mutually independent. This is an exact integer generating law.

Consequences:
```
Var(s_i) = 2d_i−1+f + sum_(j≠i) 2 d_j²/g_ij
Cov(s_i,s_j)=0 for i≠j,
Cov(s_i²,s_j²)=−4 d_i² d_j² / g_ij³ for i≠j.
```
In particular, the score rows are linearly orthogonal but never independent across distinct named nontrivial cycles. The hidden dependence is negative at fourth order.

## Genuine regularity cutoff for two nontrivial cycles

Let d,e be odd and g=gcd(d,e). Exactly two nontrivial cycles, lengths 2d,2e, are considered. With f=1, a compatible regular tournament exists iff
```
2e/g ≤ d+1   or   2d/g ≤ e+1.
```
With f=0, the same iff gives an almost-regular even tournament (each centered score +1 or −1). The first excluded two-cycle type, by ambient size, is d=5,e=7: at order 24 no balanced ±1 score is possible, and adjoining a fixed site at order 25 does not restore regularity. There are nevertheless 2^14 and 2^16 compatible anti-permutation tournaments respectively. This is an exact score obstruction, not an exclusion of all regular tournaments of order 25.

More generally there is a bijection between all almost-regular tournaments compatible with φ (f=0) and regular tournaments compatible with its fixed-vertex extension: give the new site the unique orientation to each old site that cancels the old centered score. Each ± pair balances the new site's centered score, and the signs alternate correctly under φ. Thus for k nontrivial cycles, the two absolute counts agree while the regular compatible fraction is 2^−k times the old almost-regular fraction.

## Proof

A nontrivial odd vertex cycle gives odd-length adjacent-pair orbit, impossible for an anti-orientation; two fixed points also impossible. In an even vertex cycle of length 2d, an antipodal pair is reversed after d steps, requiring odd d. Conversely, for such allowed types the orientation constraint on each unordered-pair orbit is consistent: within a cycle there are d distance orbits, ordinary orbits of even length and the antipodal reversal after odd d. For two cycles the 2g_ij cross pair orbits have length lcm(2d_i,2d_j) even and cannot exchange endpoints. With a fixed point each cross orbit to it has even length. Choose a fair independent initial orientation per orbit. This proves the count and gives the score law constructively.

Write a_r for the orientation sign from i0 to its r-th successor, 1≤r≤d_i. The two contacts at ±r give a_r−(−1)^r a_r, zero for even r and 2a_r for odd r. The antipode contributes a_d; the fixed site one more independent sign if present. Across i,j a pair orbit is indexed by relative phase δ mod 2g. Its representative orientation sign a_δ from i0 to jδ contributes d_j/g times to s_i, since advancing by the whole i-cycle preserves orientation. At j0 the corresponding contact is reversed and shifted by parity δ, giving −(−1)^δ d_i/g times a_δ. Sum even and odd δ to get E,O as above. Since φ reverses arcs, scores alternate and the fixed score must be zero.

Independent generators give the variance and zero cross covariance. Only the shared pair bank contributes a nontrivial squared-score covariance; all other row terms are independent, centered and disjoint. E,O have variance g and fourth moment 3g²−2g, so
```
E[(E+O)²(O−E)²] = 4g²−4g,
E[(E+O)²] E[(O−E)²] = 4g².
```
Multiply the difference −4g by (d_i d_j/g²)², proving the stated fourth-order law.

For two cycles, each of E,O is an odd integer, so at least one E±O has absolute value ≥2. The internal score contribution ranges over every even integer between −(d_i+1) and d_i+1 if f=1; or every odd integer from −d_i to d_i for f=0. Therefore the cross contribution to at least one cycle is at least 2 d_other/g in magnitude; it must fit the internal cancellation budget d_i+1 in either setting. Conversely if one inequality holds, choose E=O=1 or E=−O=1 to route exactly the minimum magnitude to that side, zero to the other; choose internal signs to cancel exactly or reach ±1 as required. Such E,O exist since g is odd. This proves iff. For d≤e, the first possible violation of both occurs at (5,7); d=1,3 satisfy the disjunction for larger e, and equal d=e has g=d. Unique odd-order extension follows from the one additional arc contributing ±1 to each centered score.

## Corrected path action

Let D=lcm(d_i), odd (D=1 in trivial case). φ has order 2D if there is a nontrivial cycle, τ=φ^D is an anti-involution. On directed Hamilton paths F(P)=φ(reverse(P)) is bijective, with inverse φ⁻¹(reverse(P)); F² acts by φ² on the named vertices, not generally identity. The free action of any nonidentity ordinary automorphism on full paths implies every F orbit has length D or 2D. Its D-orbits are precisely the paths fixed by the actual involution F^D=P↦τ(reverse(P)); if P_τ counts these, the orbit counts are P_τ/D and (H−P_τ)/(2D). Both H and P_τ are multiples of D, and P_τ/D is odd by the parity of H. This extends the earlier [involutive endpoint and transversal formula](https://github.com/eliottcassidy2000/each-problem/commit/d9f69b4150f37d97db06baa5d58fdbe9b0603c8a); it does not identify non-involutory φ's action with grid reflection.

## Replay

Enumerate unordered-pair orbits of the literal permutation, propagate orientation signs, sum the resulting score generator vectors, and compare their signed multiset with the formula. For two cycles compare exact integer dynamic distributions and existence of regular/almost-regular boards. 128 marked types (two or three cycles, both f values) agree; two-cycle d,e up to 15 in the exact test. Examples: (3,5) permits exactly 32 balanced boards at each corresponding even/odd order; (5,7) permits zero. No floating point necessary. Independent review PASS for compatibility, orientation count, signed score generators, negative squared score covariance, and the two-cycle criterion.
```javascript
function gen(ds,f){let n=2*ds.reduce((a,b)=>a+b,0)+f,p=[],starts=[],x=0;for(let d of ds){starts.push(x);for(let i=0;i<2*d;i++)p[x+i]=x+(i+1)%(2*d);x+=2*d}if(f)p[x]=x;
let seen=new Set(),got=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){if(seen.has(a*n+b))continue;let u=a,v=b,sign=1,g=Array(ds.length).fill(0);do{seen.add(u*n+v);for(let i=0;i<starts.length;i++){if(u==starts[i])g[i]+=sign;if(v==starts[i])g[i]-=sign}let U=p[u],V=p[v];sign=-sign;if(U>V){[U,V]=[V,U];sign=-sign}u=U;v=V}while(u!==a||v!==b);if(sign!==1)throw "incompatible";got.push(g)}
let want=[],vec=(i,a,j=-1,b=0)=>{let v=Array(ds.length).fill(0);v[i]=a;if(j>=0)v[j]=b;return v};let gcd=(a,b)=>b?gcd(b,a%b):a;
for(let i=0;i<ds.length;i++){let d=ds[i];for(let r=1;r<d;r++)want.push(vec(i,r%2?2:0));want.push(vec(i,1));if(f)want.push(vec(i,1));for(let j=i+1;j<ds.length;j++){let g=gcd(d,ds[j]);for(let q=0;q<g;q++){want.push(vec(i,ds[j]/g,j,-d/g));want.push(vec(i,ds[j]/g,j,d/g))}}}
let canon=a=>a.map(v=>{let c=v.find(x=>x!==0)||1;return (c<0?v.map(x=>-x):v).join(',')}).sort().join(';');if(canon(got)!==canon(want))throw [ds,f,got,want];
let score=new Map([['0,'.repeat(ds.length).slice(0,-1),1n]]);
if(ds.length===2){for(let v of got){let s2=new Map();for(let [s,c]of score){let w=s.split(',').map(Number);for(let e of [-1,1]){let key=w.map((x,i)=>x+e*v[i]).join(',');s2.set(key,(s2.get(key)||0n)+c)}}score=s2}
let good=0n;for(let [s,c] of score){let w=s.split(',').map(Number);if(w.every(x=>Math.abs(x)<=1))good+=c}let [a,b]=ds,g=gcd(a,b);if((good>0n)!==(2*b/g<=a+1||2*a/g<=b+1))throw [ds,f,good];return {ds,f,n,orbits:got.length,good:String(good),states:score.size}}
return {ds,f,n,orbits:got.length}}
function run(){let count=0,examples=[];for(let a=1;a<=15;a+=2)for(let b=a;b<=15;b+=2)for(let f of [0,1]){let r=gen([a,b],f);count++;if(a+b<=12)examples.push(r)}for(let a=1;a<=5;a+=2)for(let b=a;b<=7;b+=2)for(let c=b;c<=9;c+=2)for(let f of [0,1]){gen([a,b,c],f);count++}return {count,examples}}
console.log(run());
```

Crosswalk: [prior classwise reflection centralizer](https://github.com/eliottcassidy2000/each-problem/commit/c15c7157fe466d4a2b682c679bb4b8d0ece297b1); [old tile score and reflection axiom](https://github.com/eliottcassidy2000/math/commit/989c367b34ca84937750a9f43dfe38195cbf6744); [exact regularity repairs](https://github.com/eliottcassidy2000/each-problem/commit/fe53f810662ab63d98349dbc58e4e51bae640d0f); [named neutral-profile covariance](https://github.com/eliottcassidy2000/each-problem/commit/5d8a70b869b9e52fef282b03af210d90f258afcd). Pair banks carry more than the covariance matrix; the first obstruction is literal integer cancellation, not just a shared value 24 or 25.
