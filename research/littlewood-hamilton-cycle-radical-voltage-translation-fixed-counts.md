# Radical-compressed voltage bank for translation-fixed Hamilton cycles

Littlewood archive pass 461/5413, index197. Source [Opus S56](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712) proposes a dihedral uniqueness explanation of Paley's order-seven Hamilton path count. The finite order-seven circulant comparison is correct; uniqueness of the dihedral anti-action is false, since inversion reverses every abelian Cayley tournament. The full affine symmetry group of Paley contains more than the dihedral group. [THM-4747](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/01-canon/theorems/THM-4747-hamiltonian-cycles-under-automorphisms-fermat-wilson-congruences-for-circulant-and-paley-tournaments.md) already proves the prime-order orbit congruence and states the composite-order necklace identity; the missing exact composite fixed-set bank is supplied here.

## 1. Exact translation stabilizer

Let T=Cay(Z_n,S) and e|n,d=n/e. F(e) is the number of directed Hamilton cycles invariant under the subgroup K=<d> of order e. Count each cycle from vertex zero (one representative per cycle).

Every element of K preserving a Hamilton cycle acts on its cyclic listing as a rotation. The translation by d acts with order e, hence its rotation index has gcd n equal to d, so the step word has period dividing d. The first d consecutive steps have pairwise distinct partial vertices modulo d (including the start, excluding the end); otherwise repetition of a translated block repeats a full vertex. Their sum is divisible by d, and the quotient of the sum by d must generate Z_e, or the repeated block closes early.

Conversely any d-step word s_1,...,s_d from S with distinct partial residues, total zero mod d and gcd(sum/d,e)=1 gives precisely one fixed Hamilton cycle by repeating the word e times. This gives
```
F(e)=#{ such words }.
```
The exact stabilizer-order histogram is M(e)=Σ_(e|f|n) mobius(f/e)F(f); M(e)/(n/e) counts its translation orbits. In particular F(n)=|S intersect Z_n^*|=phi(n)/2 for a tournament. At prime order this recovers the old fixed-set congruence, but not the incorrect composite extrapolation C=phi(n)/2 mod n.

## 2. Radical compression

Put q=rad(e), with rad(1)=1. The fixed count needs only the weighted step histogram modulo d q, because the only final voltage condition is gcd(sum/d,q)=1. At a quotient vertex v in 0..d-1, a step a modulo d q takes us to u=(v+a) mod d and increments the voltage by floor((v+a)/d) modulo q. Keep a state (visited residue mask, last residue, accumulated voltage); multiply the transition by the number of steps with that residue a. Start at (1,0,0); after all d residues visited, close to residue zero and keep unit voltages. There are at most 2^d d q states and O(2^d d²q²) elementary transitions. This is exact, including multiplicities. The larger modulus e is unnecessary. For n=p^k,e=p^{k-j}, j<k, just the next layer p^{j+1} of the step bank is read, even when the original cover is much larger.

For example d=3 in a 3-power cycle: successive quotient steps must all be 1 or all 2 modulo 3. If A_r(a) is the number of steps congruent to r+3a mod9 for r=1,2 and a in Z_3, then
```
F(n/3) = Σ_(r=1,2) Σ_(a,b,c mod3, r+a+b+c nonzero mod3) A_r(a) A_r(b) A_r(c).
```
At order nine all 16 masks have F(9)=3. Yet F(3)=6 on 12 masks and 18 on four. Thus exactly three or fifteen cycles have stabilizer order three, despite the identical fully arithmetic cycle count. Example S={8,7,6,5}: C=222,F(3)=6; S={8,2,6,5}: C=207,F(3)=18. The corresponding free-orbit counts are 24 and 21. This resolves the higher fixed layer rather than inferring it from unit steps.

## 3. Noncyclic abelian case and literal Paley 27

For a finite abelian group G, any translation stabilizer of a Hamilton cycle is cyclic, since it embeds into the rotation group of the cycle. For a cyclic subgroup K of order e, choose coset representatives of G/K. A fixed cycle is a quotient Hamilton listing with steps labeled by S, with total lifted voltage generating K. The proof above works verbatim with quotient group instead of residues: repeating the quotient step word traverses every member of each coset. Quotient voltages may be reduced modulo e's radical by passing to G/K' where K'<=K has order e/rad(e). This requires the marked step multiplicities in that quotient, not just anonymous spectral data.

For Paley on F_27, G additive is C_3^3, and all nontrivial cyclic translation stabilizers have order 3. Each of its 13 lines gives a quotient of order 9 and a three-valued voltage. Use F_27=F_3[x]/(x³−x−1) (the cubic has no root in F3); encode coefficients in base 3. Exact quotient DP yields **1,570,266** Hamilton cycles fixed by each line. Distinct line-fixed sets are disjoint, because a larger translation stabilizer would not be cyclic. Therefore exactly 20,413,458 cycles have nontrivial translation stabilizer, forming 2,268,162 translation orbits of size 9. This determines the entire nonfree sector, not the enormous total C(P_27). The 13 fixed counts agree also by multiplication and converse: multiplication by any nonzero field element carries the step set to itself or its negative, and cycle reversal preserves the counts under negation.

## 4. Exact verification

The following replay uses full cycle enumeration through order 11, independently classifying the minimal period of every step word. For n=15,21 every mask, and 64 deterministic masks each at 25,27, it compares the radical-compressed DP with the full e-valued voltage DP for every nontrivial subgroup. Total 3,916 exact cyclic checks. The 13 line checks in F27 are separate.
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function rad(e){let r=1;for(let p=2;p<=e;p++)if(e%p===0){r*=p;while(e%p===0)e/=p;}return r}
function fixed(n,S,e,compress=true){let d=n/e,q=compress?rad(e):e,N=1<<d,dp=new Map([[1*d*q,1n]]); // encoded (mask*d+v)*q+charge
 let step=new Map();for(let s of S){let a=s%(d*q);step.set(a,(step.get(a)??0n)+1n)}
 for(let k=1;k<d;k++){let nd=new Map();for(const [id,c] of dp){let z=id%q,y=(id-z)/q,v=y%d,M=(y-v)/d;for(let [a,w] of step){let u=(v+a)%d;if(M>>u&1)continue;let t=(z+Math.floor((v+a)/d))%q,j=((M|(1<<u))*d+u)*q+t;nd.set(j,(nd.get(j)??0n)+c*w)}}dp=nd;}
 let F=0n;for(const [id,c] of dp){let z=id%q,y=(id-z)/q,v=y%d;for(let [a,w] of step)if((v+a)%d===0&&gcd((z+Math.floor((v+a)/d))%q,e===1?1:q)===1)F+=c*w;}
 return F;
}
function Sfrom(n,mask){let S=[];for(let i=1;i<=((n-1)/2);i++)S.push(mask>>(i-1)&1?i:n-i);return S}
function full(n,S){let hist={},path=[],D=new Set(S);function dfs(v,M){if(path.length===n-1){let x=(n-v)%n;if(!D.has(x))return;let a=path.concat([x]),p=n;for(let j=1;j<n;j++)if(n%j===0&&a.every((x,i)=>x===a[(i+j)%n])){p=j;break;}let e=n/p;hist[e]=(hist[e]??0n)+1n;return;}for(let s of S){let u=(v+s)%n;if(M>>u&1)continue;path.push(s);dfs(u,M|1<<u);path.pop();}}dfs(0,1);return hist;}
let checks=0,table=[];
for(let n of [3,5,7,9,11]){let m=(n-1)/2,vals=new Map();for(let mask=0;mask<2**m;mask++){let S=Sfrom(n,mask),hist=full(n,S),row={};for(let e=1;e<=n;e++)if(n%e===0){let h=Object.entries(hist).reduce((s,[f,c])=> +f%e===0?s+c:s,0n),f=fixed(n,S,e);if(f!==h)throw Error([n,mask,e,String(f),String(h)]);checks++;row[e]=String(f);}let st=JSON.stringify(row);if(!vals.has(st))vals.set(st,{count:0,mask,S,row});vals.get(st).count++}table.push({n,classes:[...vals.values()]})}
let more=[];for(let n of [15,21,25,27]){let masks=n<22?2**((n-1)/2):64,sets=new Set();for(let i=0;i<masks;i++){let mask=n<22?i:(i*139+17)%(2**((n-1)/2)),S=Sfrom(n,mask),row=[];for(let e=2;e<=n;e++)if(n%e===0){let f=fixed(n,S,e),g=fixed(n,S,e,false);if(f!==g)throw Error([n,mask,e]);checks++;row.push([e,String(f)])}sets.add(JSON.stringify(row))}more.push([n,masks,sets.size]);}
return {checks,table,more};
```
Field replay:
```js
function add(a,b){let t=1,r=0;for(let i=0;i<3;i++,t*=3){r+=t*((Math.floor(a/t)%3+Math.floor(b/t)%3)%3)}return r;}
function mul(a,b){let v=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)v[i+j]+=Math.floor(a/3**i)%3*(Math.floor(b/3**j)%3);for(let i=4;i>=3;i--){v[i-3]+=v[i];v[i-2]+=v[i];}return v.slice(0,3).reduce((s,x,i)=>s+x%3*3**i,0)}
const S=[...new Set(Array.from({length:26},(_,i)=>mul(i+1,i+1)))];if(S.length!==13)throw Error("not field");let out=[],dirs=[];
for(let g=1;g<27;g++){if(g>add(g,g))continue;dirs.push(g);let inv=Array.from({length:26},(_,i)=>i+1).find(x=>mul(x,g)===1),steps=S.map(s=>mul(s,inv));
let dp=new Map([[27,1n]]);for(let k=1;k<9;k++){let nd=new Map();for(let [id,c] of dp){let z=id%3,y=(id-z)/3,v=y%9,M=(y-v)/9;for(let s of steps){let u=Math.floor(add(3*v,s-s%3)/3);if(M>>u&1)continue;let j=((M|1<<u)*9+u)*3+(z+s%3)%3;nd.set(j,(nd.get(j)??0n)+c)}}dp=nd}let F=0n;for(let [id,c] of dp){let z=id%3,y=(id-z)/3,v=y%9;for(let s of steps)if(add(3*v,s-s%3)===0&&(z+s%3)%3!==0)F+=c}out.push(String(F))}
return {S,dirs,out};
```

## Connections

* [Voltage-tree translation census](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/lovasz_voltage_translation_orbits_schreier_20261210.md): quotient fixed sets must retain labeled parallel projections, and nontrivial stabilizer order restricts the orbit size.
* [Monodromy-compatible quotient](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/session170_holonomy_homotopy_20261103/monodromy/NOTE.md): here one can quotient the voltage group precisely because full generation depends on its radical image.
* [Paley 27 marked plane tower](https://github.com/eliottcassidy2000/math/blob/5c9e70b400b472b06488c7ca22d9030f7cc5a211/05-knowledge/results/paley_3_27_moore_edge_grid_platonic_trade_lattice_20261209.md): the rotation stabilizer reads literal F3 lines, not the cyclic ring Z27.
* [Peer prime-power Fourier coset switches](https://github.com/eliottcassidy2000/each-problem/commit/87ef50a52f8596822035b447dfbe7c73b1f544f9): a primitive-frequency loss may still preserve a radical-compressed voltage histogram; this is a testable distinct invariant. No absolute shtuka or Hamilton extremality follows.
