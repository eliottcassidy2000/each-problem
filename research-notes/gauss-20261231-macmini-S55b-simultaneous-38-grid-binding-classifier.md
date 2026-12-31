# The simultaneous 38-grid local maximum classifier

[Source mac-mini S55b](https://github.com/eliottcassidy2000/math/commit/0559a173ff4430e93ef4563c9eaea7436c453582) shows that the stacked grid template is satisfiable if it requires only a single level-3/38 witness with a binder. The new necessary filter retains the opposite-sign binders at EVERY safe numerator. It gives a complete finite residue classification of the simultaneous 19/38 local tests, not a proof that M=3/38 is impossible.

## Setup
Let V be a 12-element positive integer speed bank with M(V)=3/38 and a reduced denominator-38 maximizer. (The source's k=1 binding pair stratum is included. We do NOT assume all maximizers occur at this denominator.) Put G=U(19)/{+/-1}, a nine-cycle indexed by x_i=[2^i], i modulo9. A folded numerator x_i has a unique pair of odd unit lifts mod38.

No velocity can be 0 mod38, since a unit numerator witness exists. An odd nonneutral velocity v belongs in column i if its folded inverse mod19 equals x_i. It kills that numerator at margin 3/38 (bad residue +/-1). An even velocity v=2u not divisible19 belongs in column i if [u^(-1)]=x_i; it kills that numerator at bad residue +/-2. Each column has two signed odd residue types and two signed even types. Velocity 19 mod38 is neutral throughout the unit 38-grid, but blocks the entire 19-grid.

Let Z be the set of empty kill columns. These are exactly the folded numerators whose clearance is at least 3/38. At every such numerator BOTH a +3 binder and a -3 binder must exist. Otherwise all minimum-distance slopes have one sign (nonzero since speeds positive), and an arbitrarily small directed perturbation increases the exact clearance, contradiction. Because [3]=[2^4] in G, the two opposite signed odd residue types must both occur in column i-4 for every i in Z. In particular Z is disjoint from Z-4, and each such binder pair consists of odd actual speeds which sum to a positive multiple of38. If the actual sum is38, both are the least positive representatives of their residue types. The source's equal-even candidate pair cannot bind at a REDUCED denominator38; the cofactor k>1 needs a separate argument.

If there is no neutral velocity (none divisible19), every folded numerator of the 19-grid must be blocked at 3/38: its bad residues are +/-1, since ceil(19*3/38)=2. At column i this requires an odd velocity in i or an even velocity in i+1. Hence every i in Z requires an even velocity at i+1, and Z is disjoint from Z+1 too. Conversely the two-column conditions (opposite odds at i-4 for every zero, and odd at i OR even at i+1 for every i if no neutral) are sufficient for no margin above 3/38 on the two named grids and for every safe unit 38 numerator to be a strict local maximum. They say nothing about other real times.

## Sharp saturated residue profile
For no-neutral banks put z=|Z|. Forced odd-pair positions P=Z-4 and forced even positions E=Z+1 cost 3z velocities in total. They already block the 19-grid at all positions of P union Z (size2z). Each of the other 9-2z 19-numerators requires an additional distinct velocity, since every velocity kills exactly one 19-numerator. Thus the bank has size >=9+z, and z<=3. Equivalently the zero pattern avoids cyclic differences +/-1, +/-4; literal enumeration of the 512 subsets gives 9 singleton, 18 double and 3 triple patterns, none larger. The triples are exactly {i,i+3,i+6} for i=0,1,2 (either enumerate 512 masks or use the fact that cyclic adjacent gaps >=2 and cannot equal4, and three gaps sum9).

When z=3, all 12 speeds are charged without slack: six forced signed odd binders at P, three forced even velocities at E, then three extra velocities covering the remaining 19-grid positions (exactly E). Each forced even velocity has two sign choices. Each extra velocity has four choices: one of the two odd signs at E or even signs at E+1=P. Hence **3*2^3*4^3=1536 distinct residue MULTISETS**, classified constructively; no factor of 12! for named permutations. In fact each is a set since the optional types are disjoint from already forced types. At the three patterns the minimal actual opposite binder pairs (if all their sums are38) are
- {3,35},{17,21},{5,33};
- {11,27},{1,37},{7,31};
- {15,23},{9,29},{13,25}.
Each of the 1536 residue charts is valid for these two-grid local constraints. They are not asserted to admit M=3/38 at some physical realization.

If there is a neutral velocity, the 19 criterion disappears and Z need only avoid cyclic step4; that cycle itself allows at most four zeros. The local filter still requires one opposite odd pair per zero, even though the no-neutral saturated tariff no longer applies.

## Full multiset counts
Let zvar mark the number of velocities (to distinguish from z=|Z|). On each column with o/e sign pairs allowed, a positive odd group has generating series (1-zvar)^(-2)-1; a forced opposite odd group has zvar²/(1-zvar)². An empty group has weight1. Even groups use the positive-group weight. A neutral coordinate has repeatable identical residue 19, giving series zvar/(1-zvar) when at least one occurs. For every zero pattern sum over odd/even nonemptiness flags, forcing every predecessor pair and every 19-grid edge when no neutral is present. Product of series, coefficient zvar^12, gives the exact counts of residue multisets satisfying those tests:

|safe folded 38 numerators|no neutral|at least one neutral|
|---:|---:|---:|
|1|6,322,176|39,628,800|
|2|218,304|6,773,760|
|3|1,536|426,720|
|4|0|7,218|

No zero-safe class counted, as a 38-grid maximizer is assumed. These are necessary residue profiles, not a count of actual equality families. The signs at each folded coordinate are kept in the generating functions; only the actual ordering of the 12 named input speeds is forgotten.

### Replay of counts
```js
const N=12;
function comb(n,k){let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
function poly(f){return Array.from({length:N+1},(_,i)=>BigInt(f(i)))}
function mul(a,b){let c=Array(N+1).fill(0n);for(let i=0;i<=N;i++)if(a[i])for(let j=0;j<=N-i;j++)c[i+j]+=a[i]*b[j];return c}
let one=poly(i=>+(i===0)),pos=poly(i=>i?i+1:0),pair=poly(i=>i>=2?i-1:0),neutral=poly(i=>+(i>=1)),nonzero=poly(i=>i?comb(i+3,3):0),pairAll=mul(pair,poly(i=>i+1));
let nn=Array(5).fill(0n),ny=Array(5).fill(0n),zc=Array(5).fill(0);
for(let mask=1;mask<512;mask++){
 let Z=Array.from({length:9},(_,i)=>i).filter(i=>mask>>i&1),z=Z.length;
 if(Z.some(i=>Z.includes((i+4)%9)))continue;
 let P=Z.map(i=>(i+5)%9);
 let f=neutral;for(let i=0;i<9;i++)if(P.includes(i))f=mul(f,pairAll);else if(!Z.includes(i))f=mul(f,nonzero);
 ny[z]+=f[N];
 if(Z.some(i=>Z.includes((i+1)%9)))continue;zc[z]++;
 let E=Z.map(i=>(i+1)%9),Oflag=[],Eflag=[];
 function rec(i,f){if(i===9){if(Oflag[8]||Eflag[0])nn[z]+=f[N];return}
  for(let o=0;o<2;o++)for(let e=0;e<2;e++){
   if((!o&&!e)!==Z.includes(i)||(!o&&P.includes(i))||(!e&&E.includes(i)))continue;
   if(i>0&&!Oflag[i-1]&&!e)continue;
   Oflag[i]=o;Eflag[i]=e;
   let g=mul(f,o?(P.includes(i)?pair:pos):one);g=mul(g,e?pos:one);
   rec(i+1,g)
  }
 }rec(0,one);
}
console.log({noNeutral:nn.map(String),neutral:ny.map(String),zc,tot:nn.map((a,i)=>String(a+ny[i]))})
```
### Independent literal replay of every saturated chart
```js
function fold(x,q){x%=q;return Math.min(x,q-x)}
function inv(x,q){for(let i=1;i<q;i++)if(x*i%q===1)return i;throw Error('not unit')}
function oddInv(i){let x=2**i%19;if(x%2===0)x+=19;return inv(x,38)}
function vals(i,even){let v=oddInv(i);if(even)v=2*v%38;return [v,38-v]}
let count=0,seen=new Set();
for(let z=0;z<3;z++){
 let Z=[z,z+3,z+6],P=Z.map(i=>(i+5)%9),E=Z.map(i=>(i+1)%9);
 let A=P.flatMap(i=>vals(i,false));
 for(let mask=0;mask<8;mask++){let B=A.concat(E.map((i,j)=>vals(i,true)[mask>>j&1]));
 for(let m=0;m<64;m++){let V=B.concat(E.map((i,j)=>{let x=(m>>(2*j))&3;return vals(x<2?i:(i+1)%9,x>=2)[x%2]}));let key=V.slice().sort((a,b)=>a-b).join(',');if(seen.has(key))throw Error('dup');seen.add(key);
 let S=[];for(let i=0;i<9;i++){let a=2**i%19;if(a%2===0)a+=19;let r=V.map(v=>v*a%38);if(r.every(x=>fold(x,38)>=3)){S.push(i);if(!r.includes(3)||!r.includes(35))throw Error("binder")}
 if(V.every(v=>fold(v*a,19)>=2))throw Error("19")}
 if(String(S)!==String(Z))throw Error([V,S,Z]);count++;
 }}
}console.log({count})
```
All 1536 distinct charts have exactly the asserted safe folded numerators, both signed binders at each, and no q19 improvement.

The next arithmetic step is to keep candidate actual sums38k at all safe columns simultaneously; residue feasibility alone still cannot settle the global ceiling. This is not a proof of the 3/38 gap or of an unrestricted LRC result.

Three archive lenses: [Pascal boundary price](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) suggests charging each forced row separately; [rigid Narayana strata](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) separates a saturated grammar from all possible configurations; [zero-loss flips](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) retains opposite contacts rather than only the total count. Euler's [odd-prime-power transfer](https://github.com/eliottcassidy2000/each-problem/commit/4972a02440c3fc58005684a26a121b3d9a7f6041) and Ramanujan's quotient-block compression use actual multiplicative cycles too; here two different multipliers (2 and3) constrain the same marked nine-cycle.
