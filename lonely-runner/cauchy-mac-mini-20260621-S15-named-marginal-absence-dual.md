# S15: exact named level-(m−2) saturation certificates from absent Boolean atoms

Source: [actual S15 broadcast](https://github.com/eliottcassidy2000/math/blob/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df/agents/broadcast/MSG-1202-from-mac-mini-2026-06-21-mac-mini-2026-06-21-s15-opus.md), session log and two output files at the same commit. The manifest SHA had a transposition; exact commit search recovered the pin above. The source separates the named marginal-matching LP from its symmetric moment LP and SoS lift. It reports named level4 saturation for k8..11 as a finite optimization. Its symmetric level4 value .358231 does not equal the actual .327211 coverage, so the two notions must remain separate.

## General exact criterion

Let q be a probability law on all subsets of [m], m≥2, and fix all named inclusion marginals E∏_{i∈A} X_i of orders |A|≤m−2. Let Z be the absent nonempty subsets, i.e. q(S)=0 for S∈Z. The LP maximizing q'(∅) among nonnegative probability laws with these marginals attains exactly q(∅) if and only if there are nonnegative weights w_S supported on Z with
```
Σ_odd w_S − Σ_even w_S = 1,
Σ_odd w_S 1_S = Σ_even w_S 1_S   (coordinatewise).
```
This is a much smaller certificate than a full 2^m-atom primal optimization.

**Proof.** The dual is a multilinear function P on the Boolean cube of degree ≤m−2, majorizing the empty-set indicator. Normalize P(∅)=1; if originally above 1, rescaling down preserves feasibility and does not increase the nonnegative objective. By LP strong duality, saturation occurs exactly when the excess P−1_empty is nonnegative and supported entirely on absent nonempty atoms. Write P=1_empty+Σ_{S∈Z}w_S 1_{exact S}. The coefficient of the degree-m monomial indexed by [m] is (-1)^m[1+Σ_even w−Σ_odd w]. The coefficient of each degree-(m−1) monomial indexed by [m]∖{i} is (-1)^(m−1)[1+Σ_{even:i∉S}w−Σ_{odd:i∉S}w]. Their vanishing is equivalent to the two displayed balances, by subtracting the first balance. There are no other degrees >m−2. Thus the weighted balance is both necessary and sufficient, and reconstructs an explicit dual exactly. In particular any such weight bank, even if its support is not absent in another law q, gives the explicit valid upper bound q(∅)+Σ w_S q(S).

Equivalently the null directions of the primal are h(S)=(-1)^|S|(c+Σ_{i∈S}a_i). These are obtained by high-degree Möbius inversion with just m+1 free inclusion moments. To improve the empty atom requires c>0; it is possible iff an affine function can take the appropriate weak signs on absent odd/even atoms while positive at the origin. The displayed absent-atom balance is the obstruction to this strict increase. The result holds for arbitrary marked distributions, not only physical sector laws.

## The consecutive-sector explicit integer dual

For the anchored seven-sector orbit of E={0,1,...,k−1}, encode a missed set by mask S∈{0,...,63}, bit i−1 for missed sector i (1≤i≤6). Use the four odd absent occurrences with masks
```
11,11,22,52
```
and the three even absent occurrences
```
23,30,43.
```
Their incidence sums on six coordinates are both (2,3,2,2,2,1). Odd total four minus even total three is one. Hence
```
P = 1_empty + 2·1_11 + 1_22 + 1_52 + 1_23 + 1_30 + 1_43
```
is literally a degree≤4 nonnegative majorant. This is independent of k and does not require solving an LP. Whenever those six masks are absent, full named level4 saturates.

Every consecutive anchored k-set for k=5,...,80 passes the six-absence test by exact breakpoint sweep. In particular this gives a direct integer certificate for ALL the source's k8..11 and also its other k12,13 (and beyond). For k=7,...,80 the entire support has exactly 32 possible masks. The proof does not assume this support count remains stable indefinitely, and the all-k absence theorem is not claimed.

## Replay

```js
const odd=[11,11,22,52],even=[23,30,43],bank=[...new Set([...odd,...even])];
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
const row=A=>Array.from({length:6},(_,i)=>A.reduce((s,m)=>s+(m>>i&1),0));
if(odd.some(x=>pop(x)%2!==1)||even.some(x=>pop(x)%2!==0)||
 odd.length-even.length!==1||row(odd).join(",")!==row(even).join(","))throw Error("balance");
function support(k){
 let E=Array.from({length:k},(_,i)=>i),bp=[];
 for(let e of E)if(e)for(let j=0;j<=7*e;j++)bp.push([j,7*e]);
 bp.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
 let seen=new Set;
 for(let i=1;i<bp.length;i++){
  let [a,b]=bp[i-1],[c,d]=bp[i],mid=a*d+c*b,den=2*b*d;
  if(a*d===c*b)continue;let mask=0;
  for(let e of E)mask|=1<<Math.floor((mid*e%den)*7/den);
  seen.add((127^mask)>>1);
 }
 return seen;
}
for(let k=5;k<=80;k++){
 let seen=support(k);
 if(bank.some(s=>seen.has(s))||(k>=7&&seen.size!==32))throw Error("absence/support");
}
console.log("76 consecutive banks, exact level-four dual");
```

All rational breakpoint numerators and cross products fit well within 2^53 in this checked range. The effective count is 76 banks. The source's general bounded-window optimization ranking is not replaced by this certificate; it concerns exact marginal saturation on a named absence face.

**Connections.** [Exact vs noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) keeps the named erased supports, here the exact zero atoms rather than the marginal spectrum. [One-unit cap defect and sector scissors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44119-L44125) separates scalar cap from actual endpoint ownership. [Scoped decorrelated limit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L20341-L20347) asks for a physical finite-verification boundary. [Oblong fugacity / Walsh reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61588-L61594) is a distinct signed projection in which the highest coefficient vanishes through paired occurrences. Here the balance is stronger: it cancels every highest and next-highest Boolean coefficient exactly. No theorem about raw Hamilton counts or full Lonely Runner follows.
