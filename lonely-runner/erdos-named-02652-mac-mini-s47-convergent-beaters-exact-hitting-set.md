# S47 transfer: two new convergent beaters and exact finite-speed exclusion

Source [mac-mini S47 / MISTAKE-087 / HYP-3725](https://github.com/eliottcassidy2000/math/commit/f41af37b21ba02f3bc28e442ecaeef98365bd655). The source correctly refutes global minimality of the elegant dense-core construction at n=7,8,9. The [previous dense-core theorem](https://github.com/eliottcassidy2000/each-problem/commit/5bb9cd603bc9e0a30a655ea27b9fa563fb3e66c1) was explicitly restricted to that family. Here we advance the hostile search with exact hitting-set certificates rather than near-construction perturbations.

Define covering to mean that each q=2,...,n divides at least one of the n−1 distinct speeds; require gcd 1. Put c=n/(n²−n+1).

## New witnesses

| n | primitive covering S | M(S) | maximizing times mod reflection | c |
|---|---|---|---|---|
| 7 | 1,2,5,6,7,8 | 2/13 | 3/13,4/13 | 7/43 |
| 8 | 1,4,5,6,7,11,16 | 2/15 | 7/15 | 8/57 |
| 9 | 1,3,4,5,7,11,18,32 | 4/33 | 4/33 | 9/73 |
| **10** | **1,2,3,5,6,7,8,9,30** | **4/37** | 10/37 | 10/91 |
| **11** | **2,6,8,9,10,11,13,14,17,19** | **3/31** | 2/31 | 11/111 |

The first three reproduce the archive. The last two beat the construction too, and note that the n=11 witness does **not contain speed 1**. All five are strictly above 1/n; no counterexample to Lonely Runner.

Exact evaluation: a maximum of min_s||st|| occurs at an opposite-slope intersection of two active affine pieces or a single tent's apex. The slopes are ±s; all such points have denominator s+u for s,u speeds (allow s=u). A same-slope crossing cannot create a local maximum, and a lower envelope of finitely many nonconstant affine pieces has no flat interval. Thus testing a/d, 0<=a<=d/2, d drawn from all pairwise sums, suffices. The exact integer comparison uses min_s min(as mod d,d−as mod d). No numerical optimization is used.

## Exact bounded reduction to a named Boolean covering

For a speed cap B and a fixed threshold c, use a subset of [1,B] with at most n−1 members; it may be padded to exactly n−1 by adding unused speeds, and then M can only decrease while divisibility and primitivity persist. Assume B>=n−1. Build the following family of required hit sets:
1. multiples of each q=2,...,n;
2. nonmultiples of each prime p<=B (ensures gcd=1);
3. for every reduced a/d in (0,1/2], 2<=d<=2B, speeds s with min(as mod d,d−as mod d)*(n²−n+1)<nd.

Every valid beater M<c is a hitting set of these rows; conversely a hitting set yields a valid beater by the exact maximum rule. More rows than pairwise sums cause no error since a genuine beater is safe nowhere at that threshold. Use strict inequalities because equality is not a beater. Remove duplicate rows and all supersets of retained smaller rows. At a search node, remove satisfied rows, and for each remaining row subtract already excluded speeds. A collection of disjoint such rows needs at least its cardinality further speeds; greedily finding any such collection is a valid lower bound. Branch on the smallest remaining row: choose its first available member, then its second with the first prohibited, etc. These branches partition solutions without imposing a false fixed ordering.

The exact BigInt replay below yields:

| n | B | retained rows | visited nodes | outcome |
|---|---:|---:|---:|---|
| 10 | 29 | 113 | 2012 | infeasible |
| 10 | 30 | 128 | 561 | witness above |
| 11 | 18 | 28 | 25 | infeasible |
| 11 | 19 | 36 | 69 | witness above |
| 12 | 45 | 291 | 66499 | infeasible |
| 13 | 49 | 343 | 151130 | infeasible |
| 14 | 56 | 456 | 428546 | infeasible |

Thus 30 and 19 are respectively the **least possible largest speed of a strict convergent beater** for n=10 and n=11, not claimed global clearance minima. Any n=14 beater must have a speed >=57. The last three exclusions are bounded, not an unbounded search result. They are stronger than failure to find a point by hill climbing.

## All-height necessary unit-pair walls

For n<=q<=2n−2 we have 1<cq<2 (n>=3). If no speed is a multiple of q, then to rule out all unit witnesses t=a/q at threshold c, each antipodal unit residue class in U(q)/{±1} must be represented by a speed. Indeed only residues ±1 after multiplication by the unit a are bad. This gives exactly phi(q)/2 necessary occupied unit classes, independent of height. For n=14, q=23 demands 11 classes out of 13 speeds unless there is a multiple of 23.

For odd q=2n−1, 2<cq<3. Again assume no multiple of q. At every unit a, a bad contact requires as≡±1 or ±2, so nonunit speed residues are useless. Label the antipodal unit phase classes by U(q)/±. Each speed contributes the two sites [s^-1], [2s^-1], an edge in the cycles of multiplication by 2. If ell is the order of [2] then all cycles have length ell. Each cycle needs at least ceil(ell/2) selected edges to cover all its sites; equality is achievable and has precisely 2 choices for an even ell cycle and ell choices for an odd ell cycle (including a one-site loop). Hence the minimum number of occupied antipodal speed residues for this witness bank is

(phi(q)/(2ell))*ceil(ell/2).

This exact local budget applies to arbitrarily large speeds and makes the odd-prime guard a literal cycle cover, not a projective-plane analogy. Combining the unit-cover constraints for several q requires compatible CRT lifts, so this is a necessary filter, not yet an all-height global bound.

## Reproducible exact search (JavaScript, no dependencies)

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function pop(x){let c=0;while(x){x&=x-1n;c++}return c}
function solve(n,B,limit){let D=n*n-n+1,arr=[],vs=Array.from({length:B},(_,i)=>1n<<BigInt(i));for(let q=2;q<=n;q++){let b=0n;for(let s=q;s<=B;s+=q)b|=vs[s-1];arr.push(b)}for(let p=2;p<=B;p++){let prime=true;for(let j=2;j*j<=p;j++)if(p%j===0)prime=false;if(prime){let b=0n;for(let j=1;j<=B;j++)if(j%p)b|=vs[j-1];arr.push(b)}}for(let q=2;q<=2*B;q++)for(let a=1;a*2<=q;a++)if(gcd(a,q)===1){let b=0n;for(let s=1;s<=B;s++){let r=s*a%q;if(Math.min(r,q-r)*D<n*q)b|=vs[s-1]}arr.push(b)}
let uniq=[...new Set(arr)].sort((a,b)=>pop(a)-pop(b)),rows=[];for(let b of uniq)if(!rows.some(a=>(a&b)===a))rows.push(b);
let nodes=0,sol=null,stopped=false,maxdepth=0;
function dfs(chosen,forbid,rem,left){if(++nodes>limit){stopped=true;return false}maxdepth=Math.max(maxdepth,n-1-left);if(rem.length===0){sol=chosen;return true}if(!left)return false;let opts=null,min=1e9,dis=0n,lb=0;for(let r of rem){let p=r&~forbid;if(!p)return false;let c=pop(p);if(c<min){min=c;opts=p}if(!(p&dis)){dis|=p;if(++lb>left)return false}}
let bits=[];for(let x=opts;x;x&=x-1n){let bit=x&-x,count=0;for(let r of rem)if(r&bit)count++;bits.push([bit,count])}bits.sort((a,b)=>b[1]-a[1]);let f=forbid;for(let [b] of bits){if(dfs(chosen|b,f,rem.filter(r=>!(r&b)),left-1))return true;if(stopped)return false;f|=b}return false}
dfs(0n,0n,rows,n-1);let S=sol===null?null:vs.map((v,i)=>sol&v?i+1:0).filter(Boolean);return {n,B,raw:arr.length,rows:rows.length,nodes,maxdepth,stopped,S}}
for (const [n,B] of [[10,29],[10,30],[11,18],[11,19],[12,45],[13,49],[14,56]]) console.log(solve(n,B,600000));
```

Run to completion; stopped=true is explicitly inconclusive.

Three fresh context lenses:
- [Interval additive geometry versus Paley multiplication](https://github.com/eliottcassidy2000/math/commit/a11b0e5802dd13a27304c7e1e3d004211bd9760d): the multiplicative unit cycles here act on witness addresses, not on the additive circular geometry itself.
- [Large-sieve energy versus anti-concentration](https://github.com/eliottcassidy2000/math/commit/c7b83ec8407635002ee5db209d5fe6920ef87aac): a tighter aggregate does not automatically enforce the worst physical constraints. The subset-minimal exact hit rows preserve them.
- [G–K pinned boundary and gridmax](https://github.com/eliottcassidy2000/math/commit/53333fb5bf1d4ad65f1714002eaa8cc1464919b7): the finite-grid statement is not the missing unrestricted compactness theorem.
- Peer's [translated Fejér bandwidth](https://github.com/eliottcassidy2000/each-problem/commit/e6b2f3036223b89d4ea01316e3cffc973f1984db) supplies a separate speed-dependent read. The present bounded hitting-set reduction is exact at a hard speed cap and needs no mollification.

The actual global covering-minimum trajectory beyond these examples remains open. No general LRC proof is claimed.
