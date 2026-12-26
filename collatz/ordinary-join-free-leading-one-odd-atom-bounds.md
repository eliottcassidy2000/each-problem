# The dominant one-odd ascent atom: rigorous ordinary fraction between 24.8672% and 26.0246% of odd starts

From the [marked ordinary word law](https://github.com/eliottcassidy2000/each-problem/commit/66023b538bf815f9c5e2978aff17dd64b9736185), the relative density of finite completely join-free odd ascents with exactly one odd step is (3/2)ν({4/3}). In fact, its only possible safe extraction is e=2, the multiplier 4/3. For unit target addresses, λ*≤4/3, so the atom is simply 2/3 minus Haar{λ*<4/3}. We compute an exact conservative interval for this leading atom.

First-crossing words at threshold τ=4/3 have E<2+(h−1)log₂3. The strict integer cap is F₁=1 and F_h=2+floor(log₂(3^{h−1})) for h≥2. Maintain the prefix ternary residue R_j=Σ_{i=1}^j3^{i−1}2^{−E_i}; at a first crossing it defines exactly one cylinder modulo3^h. Enumerate h≤18 into a packed bitset. Refinement to 3^18 gives 191,064,060 covered addresses; because nonunits are never covered, the remaining unit lanes are 67,216,266. A second independent cutoff h15 gives 7,073,105 covered and 2,492,833 remaining unit lanes. The h18 bank visits 1,201,200 nodes and 225,210 first crossings; all values exact.

The omitted first-crossing mass at h19..400 is bounded by exact integer composition counts times 3^(−h), 0.00771511429438… . Beyond h400 the geometric tilt P(e)=3·4^(-e) gives ratio ≤τ²=16/9 and surviving prefixes require E400≥F400+1, so the rational Chernoff bound (16/9)(9/5)^400(2/3)^(F400+1) <3.48·10^(-10). Therefore
0.165781816750427… ≤ ν({4/3}) ≤ 0.173496931392288… .
Multiplying by 3/2 gives the asserted ordinary density interval (both conservative rounded endpoints). If combined with the separately reported full join-free 30.146–30.432% interval, this says roughly 82–86% of all join-free starts have just one odd step. The leading atom bounds are proved independently here; the full integral numerical bounds remain attributable to the other agents.

## Exact replay
```js
const H=18,M=3**H,p3=Array.from({length:H+1},(_,i)=>3**i),F=Array.from({length:H+1},(_,i)=>i===0?-1:i===1?1:2+(3n**BigInt(i-1)).toString(2).length-1),ip=[1];
for(let e=1;e<=F[H];e++)ip.push((ip.at(-1)+(ip.at(-1)%2?M:0))/2);
let marked=new Uint32Array(Math.ceil(M/32)),total=0,heads=0,nodes=0;
function rec(j,E,rr){nodes++;if(j&&E<=F[j]){heads++;let mod=p3[j],r=rr%mod;for(let k=r;k<M;k+=mod){let a=k>>>5,b=1<<(k&31);if(!(marked[a]&b)){marked[a]|=b;total++}}return}
if(j===H)return;let cap=F[H]-(H-j-1);for(let e=1;E+e<=cap;e++)rec(j+1,E+e,(rr+p3[j]*(ip[E+e]%p3[H-j]))%M)}
rec(0,0,0);if(total!==191064060||heads!==225210||nodes!==1201200)throw Error("overlay");
const safe=2*M/3-total;
const L=400,G=Array.from({length:L+1},(_,i)=>i===0?-1:i===1?1:2+(3n**BigInt(i-1)).toString(2).length-1),cap=G[L],den=3n**400n,P3=Array.from({length:L+1},(_,i)=>3n**BigInt(i));let dp=Array(cap+1).fill(0n);dp[0]=1n;let num=0n;
for(let h=1;h<=L;h++){let next=Array(cap+1).fill(0n),sum=0n,first=0n;for(let e=1;e<=cap;e++){sum+=dp[e-1];if(e<=G[h])first+=sum;else next[e]=sum}if(h>H)num+=first*P3[L-h];dp=next}
let tN=16n*9n**400n*2n**BigInt(G[L]+1),tD=9n*5n**400n*3n**BigInt(G[L]+1);
let loN=BigInt(safe)*den*tD-num*BigInt(M)*tD-tN*BigInt(M)*den,loD=BigInt(M)*den*tD;
if(3n*loN*1000000n<=2n*loD*248672n||3n*BigInt(safe)*1000000n>=2n*BigInt(M)*260246n)throw Error("interval");
```
The low-trit modular product is reduced before multiplication so every intermediate stays below 2M, exactly representable even at h18. Tails are rational BigInt. This is a marked physical density theorem, not an all-orbit descent proof.
