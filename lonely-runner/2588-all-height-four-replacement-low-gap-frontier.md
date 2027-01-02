# Transfer 2588 — All-height ≤4-swap low-gap frontier at the 2/27 shell

S136 actual [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_c27_shell_transfer_spectrum_codex_s136.py), [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_c27_shell_transfer_spectrum_codex_s136.out), [log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48182). S136 checks single replacements only through 140. Here the exact interval cutoff certifies **all positive integer replacement heights and up to four simultaneous replacements**.

## Exact theorem

Let AP={1,…,13}, and let S be any 13 distinct positive integer speeds obtained by replacing at most four elements of AP with new elements outside AP (so the new speeds all exceed 13). Then M(S)≤2/27 if and only if S is one of these seven named rows:

| Removed | Added | Exact M |
|---|---|---|
| none | none | 1/14 |
| 12 | 24 | 1/14 |
| 12 | 36 | 3/41 |
| 10 | 20 | 2/27 |
| 13 | 26 | 2/27 |
| 10,12 | 20,24 | 2/27 |
| 10,12 | 20,36 | 2/27 |

There are **no exact three-replacement or four-replacement rows** on or below this frontier. In particular the bounded original one-swap census is the full one-swap census, and two additional two-swap rows appear. These two rows have the same optimum t=8/27 on the half-turn (reflection gives 19/27). Both retain the marked holes 10 (unit) and 12 (gcd3). The first has doubles at shells 3 and7, both lower+upper; the second has doubles at7 lower+upper and9 twice lower. This is a genuine mixed two-hole shell transfer, not either isolated single-swap law.

This resolves the stated finite-*number-of-replacements* corridor globally in height. It does not imply that general top-balanced residuals have ≤4 replacements or that the low-gap theorem is true for all speeds.

## Why the unbounded search finitizes

Let x=2/27. For a finite speed bank V let U(V)={t in (0,1/2): min_(v in V)||vt||>x}. This is a union of open rational intervals, obtained by intersecting
    ((27j+2)/(27v), (27j+25)/(27v))
over the individual speeds, with j running through the half-turn. The endpoint 1/2 causes no problem: if it is strictly good, continuity gives a strictly good open interval immediately to its left. Thus M(V)>x iff the open safe set is nonempty.

At a recursive state let I⊂U(V) be a widest open interval, length ℓ>0. Suppose r more new speeds remain, r≤4. A single speed w is bad (distance≤x) in I on a set of length at most 2xℓ+2x/w: split I into periods of length 1/w plus one remainder no longer than a full period. If all remaining speeds are ≥W, their total bad measure is ≤2rxℓ+2rx/W. Therefore if W>2rx/[(1−2rx)ℓ] and r≥2, their union cannot cover I. A strictly good time exists simultaneously. For r=1 there is a sharper criterion: each connected bad interval of w has length 2x/w, and cannot contain the connected open I if ℓ>2x/w. Thus a necessary condition for a bad final row is:
    least remaining speed ≤ floor(4r/((27−4r)ℓ))   (r≥2),
    last remaining speed ≤ floor(4/(27ℓ))         (r=1).

These are literal height cutoffs derived from exact current safe intervals, not a fixed search cap guessed from numerical scans. Enumerate the finitely many possible next speeds from the current lower limit (14, or one above the previous new speed), intersect its open intervals, and recurse. If U(V) becomes empty early, the algorithm would return an entire unresolved infinite descendant family. **No early empty state occurs for the 1…4 replacement banks.** Every leaf with empty safe interval gives an actual row with M≤x, and every unvisited tail has an explicit safe-measure certificate. This is the same positive-mass-versus-exception distinction as a stopped-tree argument.

The exact recursion census (visited states by remaining speed count, including leaf checks at index zero; maximum cutoff by remaining count, zero at leaf index) is:
- replacements 1: states [159,13], cutoffs [0,66], bad leaves 4, early empty states 0
- replacements 2: states [1488,1372,78], cutoffs [0,80,73], bad leaves 2, early empty states 0
- replacements 3: states [7621,42968,7781,286], cutoffs [0,86,151,118], bad leaves 0, early empty states 0
- replacements 4: states [27715,724767,357066,30437,715], cutoffs [0,95,174,159,141], bad leaves 0, early empty states 0

The largest dynamically needed speed is 174, but this is a *consequence* of the cutoffs, not an assumption. As an independent check, all 624,078 two-replacement rows with replacement speeds ≤140 were tested by the exact peak-denominator grid (11,930 reduced half-turn fractions with denominators ≤280); it finds exactly the two leaves above. The interval compiler reduces that large row scan to just 1,488 leaf checks while proving the same conclusion at every height.

## Exact reproducible recursion

All interval endpoints are numerator/denominator pairs. Comparisons cross-multiply exact integers and assert safe arithmetic; the cutoff division is BigInt, not a floating threshold. The census establishes all used interval endpoints have denominator ≤27·174. Width denominators before reduction are products of two such numbers. Their pairwise cross products are <2^53. In the theoretical algorithm arbitrary-precision cross-products can be used without changing the proof.

```js
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
function cmp(a,b){let u=a[0]*b[1],v=b[0]*a[1];if(!Number.isSafeInteger(u)||!Number.isSafeInteger(v))throw Error("arithmetic range");return u-v}
const width=I=>{let [a,b]=I,p=b[0]*a[1]-a[0]*b[1],q=a[1]*b[1],g=gcd(p,q);return [p/g,q/g]};
function intervals(v){let out=[];for(let k=0;2*k<=v;k++){let a=[27*k+2,27*v],b=[27*k+25,27*v];if(cmp(a,[1,2])>=0)break;if(cmp(b,[1,2])>0)b=[1,2];out.push([a,b])}return out}
function intersect(A,B){let x=[];for(let i=0,j=0;i<A.length&&j<B.length;){let a=cmp(A[i][0],B[j][0])>=0?A[i][0]:B[j][0],b=cmp(A[i][1],B[j][1])<=0?A[i][1]:B[j][1];if(cmp(a,b)<0)x.push([a,b]);let z=cmp(A[i][1],B[j][1]);if(z<=0)i++;if(z>=0)j++}return x}
function maxW(A){let w=[0,1];for(let I of A){let z=width(I);if(cmp(z,w)>0)w=z}return w}
const cache=new Map;function I(v){if(!cache.has(v))cache.set(v,intervals(v));return cache.get(v)}
const floorRat=(p,q)=>Number(BigInt(p)/BigInt(q));
let out=[];
for(let d=1;d<=4;d++){
 let vis=Array(d+1).fill(0),mx=Array(d+1).fill(0),found=[],empty=[];
 function rec(A,lo,r,S,R){vis[r]++;let w=maxW(A);if(!w[0]){empty.push({R,S,r});return}
  let U=r===1?floorRat(4*w[1],27*w[0]):floorRat(4*r*w[1],(27-4*r)*w[0]);mx[r]=Math.max(mx[r],U);
  for(let v=lo;v<=U;v++){let B=intersect(A,I(v));if(r===1){vis[0]++;if(!B.length)found.push({removed:R,S:[...S,v]})}else rec(B,v+1,r-1,[...S,v],R)}
 }
 function C(a,R){if(R.length===d){let A=[[[0,1],[1,2]]];for(let v=1;v<=13;v++)if(!R.includes(v))A=intersect(A,I(v));rec(A,14,d,[],R);return}for(let v=a;v<=13;v++)C(v+1,[...R,v])}
 C(1,[]);out.push({d,vis,mx,found,empty})
}
const expected=[{"d":1,"vis":[159,13],"mx":[0,66],"found":[{"removed":[10],"S":[20]},{"removed":[12],"S":[24]},{"removed":[12],"S":[36]},{"removed":[13],"S":[26]}],"empty":[]},{"d":2,"vis":[1488,1372,78],"mx":[0,80,73],"found":[{"removed":[10,12],"S":[20,24]},{"removed":[10,12],"S":[20,36]}],"empty":[]},{"d":3,"vis":[7621,42968,7781,286],"mx":[0,86,151,118],"found":[],"empty":[]},{"d":4,"vis":[27715,724767,357066,30437,715],"mx":[0,95,174,159,141],"found":[],"empty":[]}];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("census");
function val(S){let bp=0,bq=1;for(let q=2;q<=2*Math.max(...S);q++)for(let p=1;2*p<=q;p++){let v=q;for(let s of S){let z=s*p%q;v=Math.min(v,z,q-z)}if(v*bq>bp*q){bp=v;bq=q}}let g=gcd(bp,bq);return [bp/g,bq/g]}
let result=out.flatMap(({found})=>found.map(({removed,S})=>[removed,S,val(Array.from({length:13},(_,i)=>i+1).filter(v=>!removed.includes(v)).concat(S))]));
console.log({out,result});
```

The last routine computes actual M at each exceptional row by taking all reduced or unreduced fractions in a sufficient denominator bank: every maximum comes from a pairwise opposite-slope crossing with denominator dividing a+b, or a tent peak denominator 2a. All are ≤2 max S. AP is the classical tight row; the nonzero leaves additionally checked exactly against their known maxima.

Three archive lenses: [physical witness bands](https://github.com/eliottcassidy2000/math/commit/8837fd75c00c3e519fce3425bc1ebe2b0bbe545b), [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [relative-sign CRT fibers](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67). The interval width supplies a genuinely adaptive height budget, and the exact C27 marks reveal the mixed two-hole residual. It extends the earlier [all-height one-far proof](https://github.com/eliottcassidy2000/each-problem/commit/40d0efb277fafbf10529971a5fef9e0055c8a8db) in the fixed-near-AP corridor to multiple simultaneous replacement speeds. No unrestricted LRC14 proof claimed.
