# Full affine congruence for every Paley odd-cycle packing coefficient

Transfer 333/5413, actual index 69, [Opus March S12](https://github.com/eliottcassidy2000/math/commit/f7fef84cc2c42db7f10a9bc9e60e2e09cf5c1b66). The archive asked why the third packing coefficient of Paley(11) is divisible by 55. We prove the entire coefficient residue mod p(p−1)/2, extending [Shannon's two-coloured orbit/stabilizer ledger](https://github.com/eliottcassidy2000/each-problem/commit/bab1b188c46ac959b21238a34d4eb1b2ae05029a) from its two-colour fixed-point count to the actual uncoloured cycle-count variable. This does not assert real-rootedness or Hamilton extremality.

Let p≡3 mod 4 be prime, m=(p−1)/2, and P(x)=Σ α_k x^k count disjoint collections of actual directed odd cycles of length ≥3 (including the empty collection). Let G=F_p⋊C_m be the square affine action. For d>1 dividing m let F_d(x) count packings fixed by the centered subgroup C_d, weighted by actual number of cycles, and μ the Möbius function.

**Theorem:** coefficientwise for k≥1,
α_k ≡ m·1[k=1] − p Σ_{d|m,d>1} μ(d) [x^k]F_d(x) (mod pm).
The empty coefficient is exactly 1.

Proof. A nonempty translation-invariant packing must be a single spanning directed cycle: the p-cycle translation cannot permute fewer than p distinct cycles nontrivially, and each invariant support must be all sites. A spanning cycle commuting with all translations is the successor permutation x↦x+s with s a nonzero square, so there are exactly m and each has stabilizer precisely C_p (a nontrivial multiplier changes its step). Every other nonempty packing has no nontrivial translation in its stabilizer. If its stabilizer contains two nontrivial multipliers with distinct fixed centers, their commutator is a nonzero translation (their slopes commute, and the affine maps commute exactly when their centers coincide). Thus a nontrivial stabilizer has a unique center and is a subgroup of the cyclic multiplier group there. At a fixed center the coefficient of Σ_{d>1}−μ(d)F_d counts exactly packings with any nontrivial centered stabilizer, since Σ_{d|s,d>1}−μ(d)=1 for s>1 and is zero for s=1. Translate to p centers; there is no double counting among nonempty nontranslation packings. Remaining packings have free affine orbits of size pm. This proves the congruence, including the exceptional spanning-cycle term.

## Voltage-sensitive fixed polynomial

Fix generator g of C_d. Representatives r_i index (p−1)/d nonzero multiplicative orbits. Center 0 cannot be in any fixed packing, since the successor of a fixed vertex would also have to be fixed. A fixed packing is a partial successor permutation commuting with g; its occupied nonzero orbits are whole and its quotient successor is a permutation. For each quotient oriented cycle of odd length r (allowing a loop), choose allowed voltage h along edge i→j exactly if r_i→g^h r_j is a physical Paley arc. For total voltage v mod d, its lift has gcd(d,v) cycles of length rd/gcd(d,v). Hence the weight is x^gcd(d,v) if that length is ≥3; otherwise discard. For r=1, the forbidden zero voltage is already excluded by absence of loops. Odd d means all lifted lengths odd iff r is odd. Conversely these lifted pieces give exactly all fixed packings, unique from the named edge shifts. Multiply these weights over disjoint quotient cycles and sum over quotient collections. This is the desired F_d.

For prime d=ℓ, the weight is x if v≠0 and x^ℓ if v=0. The quotient transfer therefore needs only the finite cyclic voltage register; summing weights without the voltage loses cycle multiplicity. For composite d, the gcd register matters, so the same construction applies to every divisor in the theorem. At x=2 the *uncoloured* weighted fixed polynomial does not equal the two-coloured fixed count: a single quotient cycle can have multiple lift cycles permuted by g, so invariant colours only give two choices, as in Shannon's proof.

## Safe-prime corollary

If m is prime, the quotient has exactly two sites, each of which is its own odd loop option with (m−1)/2 possible nonzero voltages. Therefore F_m(x)=(1+(m−1)x/2)^2. Consequently
- α_1 ≡ m+p(m−1) mod pm;
- α_2 ≡ p((m−1)/2)^2 mod pm;
- α_k ≡0 mod pm for every k≥3.

This explains 1155=55·21 for p=11, but only the factor 55 is forced by this orbit argument; the factor 21 is not claimed universally. For p=23 the forced factor is 253 for k≥3. At p=19, m=9, only d=3 has nonzero Möbius weight. The six-orbit voltage replay gives F_3 coefficients [1,1122,1623,902,1065,168,124], so the full packing polynomial coefficients modulo 171 are [1,123,57,38,57,114,133]. Their evaluation at 2 is zero modulo 171, agreeing with the free path action, but the coefficient constraints are much stronger.

## Archive replay

Correct cycle enumeration by fixing least vertex and counting all possible completions gives p=3,7,11 coefficient vectors respectively [1,1], [1,80,7], [1,21169,10879,1155]. All evaluate at x=2 to 3,189,95095. The archived auxiliary script had both a break after the first cycle on each support and a stray arithmetic intermediate: 1+2·21169=42339, not 43339. The final claimed coefficients are correct and sum exactly to 95095. The all-cycle count for p11 by odd length 3,5,7,9,11 is [55,594,3960,11055,5505].

Exact JS replay for p≤11 and the prime multiplier quotient:
```js

function pack(p){
let A=Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>i!==j&&new Set(Array.from({length:p-1},(_,k)=>(k+1)**2%p)).has((j-i+p)%p)?1:0)),N=1<<p,cy=Array(N).fill(0),counts=Array(p+1).fill(0);for(let r=0;r<p;r++){let q=(1<<r),D=Array.from({length:N},()=>new Int32Array(p));D[q][r]=1;for(let s=q;s<N;s+=2*q){if(!(s&q)||s&(q-1))continue;let k=s.toString(2).replace(/0/g,"").length;for(let i=r;i<p;i++)if(D[s][i]){if(k>=3&&k%2&&A[i][r])cy[s]+=D[s][i];for(let j=r+1;j<p;j++)if(!(s>>j&1)&&A[i][j])D[s|1<<j][j]+=D[s][i];}counts[k]+=cy[s];}}
let F=Array.from({length:N},()=>Array(Math.floor(p/3)+1).fill(0));F[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;F[s]=F[s^b].slice();for(let c=s;;c=(c-1)&s){if(c&b&&cy[c])for(let k=1;k<F[s].length;k++)F[s][k]+=cy[c]*F[s^c][k-1];if(!c)break;}}return {p,counts,alpha:F[N-1],H:F[N-1].reduce((x,y,k)=>x+y*2**k,0)}}


function quotient(p,l){
let qr=new Set(Array.from({length:p-1},(_,k)=>(k+1)**2%p));
let pow=(g,a)=>{let v=1;while(a--)v=v*g%p;return v};
let g=[...qr].find(g=>g!==1&&pow(g,l)===1);let reps=[],seen=new Set([0]);for(let i=1;i<p;i++)if(!seen.has(i)){reps.push(i);for(let a=0;a<l;a++)seen.add(i*pow(g,a)%p)}
let m=reps.length,N=1<<m,W=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>Array.from({length:l},(_,a)=>Number(qr.has((reps[j]*pow(g,a)-reps[i]+p)%p)))));
let coeff=Array.from({length:N},()=>[0,0]),perm=(s,a=[])=>{if(!s){let d=Array(l).fill(0);d[0]=1;for(let i=0;i<a.length;i++){let w=W[a[i]][a[(i+1)%a.length]],e=Array(l).fill(0);for(let u=0;u<l;u++)for(let v=0;v<l;v++)e[(u+v)%l]+=d[u]*w[v];d=e}let mask=a.reduce((s,i)=>s|1<<i,0);coeff[mask][0]+=d.slice(1).reduce((a,b)=>a+b,0);coeff[mask][1]+=d[0];return}for(let i=0;i<m;i++)if(s>>i&1)perm(s^(1<<i),[...a,i])};
for(let s=1;s<N;s++)if(s.toString(2).replace(/0/g,"").length%2){let b=s&-s;perm(s^b,[Math.log2(b)])}
let F=Array.from({length:N},()=>Array(Math.floor(p/3)+1).fill(0));F[0][0]=1;for(let s=1;s<N;s++){let b=s&-s;F[s]=F[s^b].slice();for(let c=s;;c=(c-1)&s){if(c&b){let [a,z]=coeff[c];for(let k=1;k<F[s].length;k++){F[s][k]+=a*F[s^c][k-1]+(k>=l?z*F[s^c][k-l]:0)}}if(!c)break;}}
return {p,l,g,reps,alphaFixed:F[N-1],res:F[N-1].map(x=>x%l)}}

console.log([pack(3),pack(7),pack(11)]);
console.log([quotient(7,3),quotient(11,5),quotient(19,3),quotient(23,11)]);
```

Three archive lenses: [fiber-marked voltage automorphisms](https://github.com/eliottcassidy2000/math/commit/fcce70010f03512678a4f31c559b7119af77396f) keeps the physical partition and marks; [both phase orbits](https://github.com/eliottcassidy2000/math/commit/6d3780f84d84b3f1335e8595f1d7525a9fb10bdf) keeps distinct orbit shapes rather than a single witness; [dyadic phase-lock weight waves](https://github.com/eliottcassidy2000/math/commit/43fdfe8904b97f3ea76e8e007c9484099389cb77) illustrates why coefficient and residue distinctions matter. The peer's [Paley II defining-prime divisibility](https://github.com/eliottcassidy2000/each-problem/commit/641d552380c18cc78c28d4cf1ca116905b6dc105) likewise separates free and fixed translation pieces. Here a full affine modulus arises by adding the centered multiplier register.
