# S133 — entire bounded near-floor spectra stabilize, with exact converse multiplicities

**Proved for every fixed multiplicative budget; explicit full shells through 5/3 of the minimum.** Uses the inherited [S133 SCC core floor and Busch minimum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md). A core has no singleton SCCs; H counts raw Hamiltonian vertex words. General Chan–Pak realization remains open.

For a core of order N=3k+r≥6, r∈{0,1,2}, the inherited minimum is g(N)=3^k(5/3)^r. Let gamma=125/81. For every fixed real C≥1, the normalized spectrum

    { H(T)/g(N) : core T of order N, H(T)≤C g(N) }

is eventually EXACTLY constant along each residue class modulo 3. More strongly, the entire list of exceptional nontriangle SCC multisets is then constant. The number of ordinary classes in each relative shell is polynomial in k for sufficiently large k; the self-converse and converse-merged counts are quasipolynomial of period dividing 2 in k (period 6 in N).

## Proof: a finite exceptional-component bank

For a strong component of size s with H=h, charge R(s,h)=h³/3^s. A triangle has charge1, precisely. For every s≥4, Busch's strong minimum gives R≥gamma^(s/4). This is elementary to check at sizes4,5,6 (charges gamma,3,125/27); increasing s by3 multiplies the minimum charge by125/27 > gamma^(3/4). SCC multiplicativity gives the exact product of charges, no probabilistic assumption.

Let D be the total number of vertices outside triangle SCCs, let d be the count of exceptional components, and let P be their product of H counts. If H≤Cg(N), then

    gamma^(D/4) ≤ H³/3^N ≤ C³ gamma^r,
    D ≤ 4 log_gamma(C³ gamma^r).

Thus after triangles are deleted there are only finitely many possible multisets of exceptional SCC isomorphism classes, with a bound independent of N. Conversely any such multiset with D≡r mod3 and D≤N can be completed by t=(N−D)/3 triangles, in any SCC order, giving normalized ratio P·3^r/(5^r·3^((D−r)/3)). Its charge and ratio do not depend on t. Once N exceeds the bound, no new multiset can appear. This proves stabilization.

Group exception types by (order s,H=h), with multiplicities m_i, ordinary class counts a_i and self-converse counts b_i. For a fixed profile its exact ordinary multiplicity is

    M = (t+d)!/(t! prod m_i!) · prod a_i^m_i.

Here SCC order is uniquely determined by dominance, so no extra isomorphism quotient is needed. M is a polynomial in t of degree d, multiplied by a constant. For self-converse class count, reflect the SCC order and take each component's converse. Include the triangle type with multiplicity t and a=b=1. Write the full type multiplicities as n_i. If more than one n_i is odd, no self-converse word exists. Otherwise choose the left half:

    M_sc = floor((t+d)/2)! / prod floor(n_i/2)! · prod a_i^floor(n_i/2)

times b_j if there is one odd type j (the forced central component), and times1 if all n_i even. The right half is forced by converse. This is a polynomial on each parity of t; no assumption that every component is self-converse. The merged count is (M+M_sc)/2. Summing over the stabilized finite profile bank yields the claimed (quasi)polynomials.

## Complete shells up to 5/3

Use symbols B=(s=4,h=5), C_h=(5,h), D=(6,15), E=(7,25). Triangles omitted from each profile are always filled back in to order N. The following is the COMPLETE list; retain only rows with total indicated defect size ≤N. In particular every listed profile fits for N≥20. Ratios are H/g(N).

| r | Ratio | Exceptional profile(s) |
|---|---|---|
|0|1|empty|
|0|125/81|B³|
|0|5/3|D; B C9|
|1|1|B|
|1|125/81|B⁴|
|1|5/3|E; B D; B² C9|
|2|1|B²|
|2|27/25|C9|
|2|33/25|C11|
|2|125/81|B⁵|
|2|39/25|C13|
|2|5/3|B E; B² D; B³ C9|

There are no other normalized counts up to and including 5/3 of the exact floor. In particular the eventual *second* distinct H is 125g/81 for r=0,1 and 27g/25 for r=2, and its set of ordinary isomorphism classes has size respectively

    binom(k−1,3), binom(k−1,4), 2k.

The self-converse subset of these runner-up classes has sizes

    r=0: (k−2)/2 if k even, else 0;
    r=1: binom(floor((k−1)/2),2);
    r=2: 2 if k odd, else 0.

These formulas are valid once the second-shell defect fits (N≥12,16,8 respectively along each residue), and all earlier eligible cases are settled by the table. Thus a high multiplicity shell can contain zero self-converse classes on an entire parity subsequence even as its ordinary multiplicity grows polynomially.

### Finite enumeration and exactness

The maximum allowed component charge is (5/3)^3 gamma² < 12. The minimum at size8 is 45³/3^8 >13, and the Busch charge strictly increases thereafter, so no component order≥8 is possible. The finite strong atlas is complete by the standard Hamiltonian-cycle theorem for strong tournaments (also used in the source S133 census). Fix one directed Hamiltonian cycle, vary every free arc, deduplicate using lexicographic minimum grouped by score classes. A score-sorted canonical representative is invariant under isomorphism; all equal-score vertex orders are tried. Hamilton path counts use endpoint subset DP. This yields the needed class counts:

| atom | ordinary | self-converse |
|---|---:|---:|
| triangle |1|1|
| B |1|1|
| C9 |2|2|
| C11 |1|1|
| C13 |1|1|
| D |2|0|
| E |1|1|

The following independent exact replay includes every strong order≤7 presentation with a fixed cycle (16,933 presentations). It retains all possible components with h≤30, a safe cutoff since h³≤12·3^7 implies h<30. The subsequent recursion uses exact BigInt inequalities, not floating logs. It produces the full profile list above (including disallowed-at-smaller-N profiles, which must be filtered by D≤N).

```js
function* perms(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)
for(let p of perms(a.filter((_,j)=>i!==j)))yield [a[i],...p]}
function canon(out,n){let gs=new Map;
for(let i=0;i<n;i++){let d=out[i].toString(2).replace(/0/g,"").length;
if(!gs.has(d))gs.set(d,[]);gs.get(d).push(i)}
let order=[...gs.keys()].sort((a,b)=>a-b).map(d=>gs.get(d));let best=Infinity;
function walk(k,p){if(k===order.length){let v=0;for(let i=0;i<n;i++)
for(let j=i+1;j<n;j++)v=v*2+(out[p[i]]>>p[j]&1);best=Math.min(best,v);return}
for(let t of perms(order[k]))walk(k+1,p.concat(t))}
walk(0,[]);return best}
function H(out,n){let dp=new Uint32Array((1<<n)*n);
for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(s>>i&1){
let v=dp[s*n+i];if(!v)continue;let rem=out[i]&~s;
while(rem){let b=rem&-rem,j=31-Math.clz32(b);dp[(s|b)*n+j]+=v;rem^=b}}
let h=0;for(let i=0;i<n;i++)h+=dp[((1<<n)-1)*n+i];return h}
let data={},checks=0;
for(let n=3;n<=7;n++){let free=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
if(j!==i+1&&!(i===0&&j===n-1))free.push([i,j]);let g={};
for(let mask=0;mask<1<<free.length;mask++){let out=Array(n).fill(0);
for(let i=0;i<n;i++)out[i]|=1<<((i+1)%n);
for(let k=0;k<free.length;k++){let [i,j]=free[k];if(mask>>k&1)out[i]|=1<<j;else out[j]|=1<<i}
let h=H(out,n);checks++;if(h<=30){if(!g[h])g[h]=new Map;
let a=canon(out,n);if(!g[h].has(a)){let b=canon(out.map((v,i)=>((1<<n)-1)^(1<<i)^v),n);g[h].set(a,a===b)}}}
data[n]=Object.fromEntries(Object.entries(g).map(([h,s])=>[h,[s.size,[...s.values()].filter(Boolean).length]]))}
let atoms=[];for(let [n,z] of Object.entries(data))if(+n>3)
for(let [h,c] of Object.entries(z))atoms.push({s:+n,h:+h,c});
let rows=[];for(let r=0;r<3;r++){let rr=[];
let maxnumer=5n**BigInt(3*(r+1)),maxden=3n**BigInt(3+4*r);
function walk(i,D,H,types){if(H**3n*maxden>3n**BigInt(D)*maxnumer)return;
if(D%3===r){let a=H*3n**BigInt(r),b=3n**BigInt((D-r)/3)*5n**BigInt(r);
let g=(a,b)=>b?g(b,a%b):a;let d=g(a,b);rr.push({fraction:String(a/d)+"/"+String(b/d),D,types})}
for(let j=i;j<atoms.length;j++){let x=atoms[j];walk(j,D+x.s,H*BigInt(x.h),types.concat(x.s+":"+x.h))}}
walk(0,0,1n,[]);rows.push(rr)}
console.log({checks,data,rows});
```

## Connections and limits

* [S124 attachment/cut response and packing restrictions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S124.md): the triangle-count restriction is not sufficient for all H values, but the present bound is on total exceptional SCC vertices and controls the entire relative low-energy spectrum.
* [S117 alternating skew-double transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S117.md): fixed local interfaces give finite enumerators. Here the fixed near-floor factor creates such a finite bank *from the full core*, not from a declared construction family.
* [S123 C5-composition capacities](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S123.md): a graded bounded resource separates realizable profiles from scalar counts. The present integer resource H³/3^N is multiplicative, enabling exact multiset restoration.
* Littlewood [S185 interior volume fence](https://github.com/eliottcassidy2000/each-problem/commit/b3e2d2aa321512e70253cbf14b3a2f959b472769): an exponential volume cost bounds actual interior length. The new exceptional-component fence binds length outside the cheap triangle phase; the two inequalities have different carriers.

Neither this stabilization (fixed relative budget) nor its exact polynomial multiplicities estimates the unrestricted H spectrum or establishes that every admissible odd H occurs. It does give a finite, recursively exact near-minimal source dictionary for the odd/even converse metagraph.
