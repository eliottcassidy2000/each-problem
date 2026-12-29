# S426: complete small-height strong-core enumeration and exact all-order graded counts

Archive [S39](https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498) tried to rule out H=21 by classifying odd-cycle conflict graphs. The proposed classification did not yet cover all orders, and restricting the middle P4 cycles to triangles needs justification. The numerical exclusions 7 and 21 themselves are established in the subsequent [repository write-up](https://github.com/eliottcassidy2000/math/blob/main/06-writeups/research-document-for-mathematicians.md) and were already discussed on [MathOverflow](https://mathoverflow.net/questions/232751/the-number-of-hamiltonian-paths-in-a-tournament). We do not claim novelty for those exclusions. Instead we transfer a stronger finite-height count, retaining strong-component sizes and number, giving the exact count of isomorphism classes at every order.

## 1. A complete recursive search, not an arbitrary vertex cutoff

H(T) is nondecreasing under adjoining a vertex: insert it into every old directed Hamilton path. If it beats the first vertex insert first; otherwise insert at the first transition from an old vertex beating it to a vertex it beats, or at the end if it loses to everyone. The resulting paths are distinct because deleting the new vertex recovers the old path. Hence H(U)<=H(T) for every induced subtournament.

Every strong tournament on n>=4 vertices has a strong induced subtournament on n-1 vertices. For completeness, start with a directed triangle. For a cycle of length l<n, a mixed outside vertex can be inserted at a transition. If none is mixed, the outside vertices split into A beating the cycle and B losing to it. Strong connectivity forces A,B nonempty and an arc b->a from B to A (otherwise B is terminal). Replace one cycle vertex with b,a to form a cycle of length l+1: keep the l-1 consecutive cycle vertices, append b,a, return to the first. Repeat to length n-1. This is the elementary vertex-subset consequence of Moon pancyclicity.

Thus enumerate strong cores only from the directed triangle, adjoining a new vertex with a nonempty proper set of wins (exactly the strong extensions of a strong parent); compute H by capped subset DP; retain H<=99 and deduplicate by exact isomorphism. Canonical code sorts vertices by score and minimizes the adjacency bitstring over all permutations within equal score classes, an exhaustive canonicalization, not a fingerprint. The DP counts paths starting at i with remaining mask m, recursively summing over outneighbors in m, with empty mask=1. Cap at 100 (only threshold decisions matter).

The resulting complete search has 85,810 extension tests, 435 strong classes total. No surviving core at order ten, so none at any larger order. This proves the bound without needing Busch's stronger asymptotic estimate. Every odd H=3..99 except 7,21 occurs in a strong tournament; at H=63 two strong classes both first occur at order eight. It is a scoped result, not a proof of arbitrary H coverage.

## 2. Exact number at any order, for these heights

Let c(m,h) be the strong nontrivial class count in the table below. Every tournament has a unique totally ordered sequence of strong components, all arcs forward. Deleting just singleton components gives a unique ordered core of k nontrivial strong components and total size m. The Hamilton count is the product of the component counts. Define F_1(u,v)=1 and for h>1
[
 F_h(u,v)=\sum_{d\mid h,\ d>1}\left(\sum_m c(m,d)u^mv\right)F_{h/d}(u,v).
]
This recursion counts ordered cores exactly, including equal consecutive components (no artificial permutations of equal components). If F_h=\sum a_{m,k}u^mv^k, the number of isomorphism classes at order n with H=h is
[
 N_{n,h}=\sum_{m\le n,k}a_{m,k}{n-m+k\choose k}.
]
There are k+1 slots in which to distribute n-m singleton components; the unique SCC order proves the formula and no further quotient is needed. For h=1 the only class is transitive. Thus the ordinary generating function in n is \sum a_{m,k}z^m/(1-z)^{k+1}. This polynomial-in-n phenomenon holds for every FIXED h, not only <=99: the strong cycle count grows without bound (pancyclicity at all odd lengths, with the odd-cycle packing identity), so a finite strong enumeration terminates; h fixes a finite ordered factorization stock.

Up through height 99 there are 573 singleton-stripped cores including the empty one. All N_{n,h} are polynomial in n for n>=12 (indeed the exact truncated formula works at every n). The largest core is at H=81 with size 12. H=81 and 99 have 47 cores each. Minimum vertex size is never improved by a product of strong components in this range. These stronger statements do not follow from merely closing the two holes.

Selected exact formulas, terms interpreted as zero when n<m:
- H35: 2(n-6), n>=7 (no product because factor7 is absent).
- H49: 7(n-6)+(n-7), using two supported core sizes 7 and8.
- H63: 2(n-7), n>=8 (neither 7 nor21 can occur as a factor).
- H39: 2(n-6)+2 binom(n-6,2), contributions from strong order7 and 3/13 ordered factors of total size8.
- H81: core polynomial u^12 v^4+6u^11v^3+(4u^9+10u^10)v^2+(11u^7+10u^8+5u^9)v. Leading polynomial coefficient 1/24.
- H99: core polynomial 3u^11v^3+(10u^9+10u^10)v^2+(4u^7+14u^8+6u^9)v. Leading coefficient 1/2.

The all-order argument for H21 and 7 follows again by component product. It excludes the archive's unresolved K6-minus-two-edges realization with I=21 without assuming cycle lengths.

## 3. Reproducible census
```json
[
  {
    "n": 3,
    "counts": {
      "3": 1
    }
  },
  {
    "n": 4,
    "tries": 6,
    "counts": {
      "5": 1
    }
  },
  {
    "n": 5,
    "tries": 14,
    "counts": {
      "9": 2,
      "11": 1,
      "13": 1,
      "15": 2
    }
  },
  {
    "n": 6,
    "tries": 180,
    "counts": {
      "15": 2,
      "17": 2,
      "19": 2,
      "23": 4,
      "25": 2,
      "27": 2,
      "29": 4,
      "31": 2,
      "33": 5,
      "37": 5,
      "41": 1,
      "43": 2,
      "45": 2
    }
  },
  {
    "n": 7,
    "tries": 2170,
    "counts": {
      "25": 1,
      "27": 3,
      "29": 2,
      "31": 2,
      "33": 3,
      "35": 2,
      "37": 2,
      "39": 2,
      "41": 5,
      "43": 2,
      "45": 5,
      "47": 2,
      "49": 7,
      "51": 8,
      "53": 4,
      "55": 4,
      "57": 4,
      "59": 8,
      "61": 1,
      "65": 11,
      "67": 6,
      "69": 12,
      "71": 7,
      "73": 8,
      "75": 7,
      "77": 10,
      "79": 5,
      "81": 11,
      "83": 7,
      "85": 1,
      "87": 1,
      "89": 14,
      "91": 15,
      "93": 7,
      "95": 5,
      "97": 6,
      "99": 4
    }
  },
  {
    "n": 8,
    "tries": 25704,
    "counts": {
      "45": 5,
      "49": 1,
      "51": 4,
      "53": 6,
      "57": 3,
      "59": 4,
      "61": 4,
      "63": 2,
      "65": 3,
      "69": 6,
      "71": 4,
      "73": 11,
      "75": 2,
      "77": 6,
      "79": 6,
      "81": 10,
      "83": 4,
      "85": 5,
      "87": 6,
      "89": 7,
      "91": 12,
      "93": 4,
      "95": 10,
      "97": 10,
      "99": 14
    }
  },
  {
    "n": 9,
    "tries": 37846,
    "counts": {
      "75": 3,
      "81": 5,
      "85": 4,
      "87": 4,
      "89": 2,
      "91": 2,
      "93": 4,
      "95": 2,
      "97": 7,
      "99": 6
    }
  },
  {
    "n": 10,
    "tries": 19890,
    "counts": {}
  }
]
```
Every core polynomial (keys "m,k"):
```json
{"1":{"0,0":1},"3":{"3,1":1},"5":{"4,1":1},"7":{},"9":{"6,2":1,"5,1":2},"11":{"5,1":1},"13":{"5,1":1},"15":{"7,2":2,"5,1":2,"6,1":2},"17":{"6,1":2},"19":{"6,1":2},"21":{},"23":{"6,1":4},"25":{"8,2":1,"6,1":2,"7,1":1},"27":{"9,3":1,"8,2":4,"6,1":2,"7,1":3},"29":{"6,1":4,"7,1":2},"31":{"6,1":2,"7,1":2},"33":{"8,2":2,"6,1":5,"7,1":3},"35":{"7,1":2},"37":{"6,1":5,"7,1":2},"39":{"8,2":2,"7,1":2},"41":{"6,1":1,"7,1":5},"43":{"6,1":2,"7,1":2},"45":{"10,3":3,"8,2":4,"9,2":8,"6,1":2,"7,1":5,"8,1":5},"47":{"7,1":2},"49":{"7,1":7,"8,1":1},"51":{"9,2":4,"7,1":8,"8,1":4},"53":{"7,1":4,"8,1":6},"55":{"9,2":2,"7,1":4},"57":{"9,2":4,"7,1":4,"8,1":3},"59":{"7,1":8,"8,1":4},"61":{"7,1":1,"8,1":4},"63":{"8,1":2},"65":{"9,2":2,"7,1":11,"8,1":3},"67":{"7,1":6},"69":{"9,2":8,"7,1":12,"8,1":6},"71":{"7,1":7,"8,1":4},"73":{"7,1":8,"8,1":11},"75":{"11,3":3,"9,2":8,"10,2":6,"7,1":7,"8,1":2,"9,1":3},"77":{"7,1":10,"8,1":6},"79":{"7,1":5,"8,1":6},"81":{"12,4":1,"11,3":6,"9,2":4,"10,2":10,"7,1":11,"8,1":10,"9,1":5},"83":{"7,1":7,"8,1":4},"85":{"10,2":4,"7,1":1,"8,1":5,"9,1":4},"87":{"9,2":8,"10,2":4,"7,1":1,"8,1":6,"9,1":4},"89":{"7,1":14,"8,1":7,"9,1":2},"91":{"7,1":15,"8,1":12,"9,1":2},"93":{"9,2":4,"10,2":4,"7,1":7,"8,1":4,"9,1":4},"95":{"10,2":4,"7,1":5,"8,1":10,"9,1":2},"97":{"7,1":6,"8,1":10,"9,1":7},"99":{"11,3":3,"9,2":10,"10,2":10,"7,1":4,"8,1":14,"9,1":6}}
```

```javascript
const cap=99;
function score(A){return A.map(x=>{let r=0;while(x){x&=x-1;r++}return r})}
function canon(A){let n=A.length,s=score(A),groups=[];for(let a of [...new Set(s)].sort((x,y)=>x-y))groups.push(s.map((x,i)=>x===a?i:-1).filter(i=>i>=0));let p=[],best=null;function go(g,remaining){if(g===groups.length){let b="";for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)b+=(A[p[i]]>>p[j])&1;if(best===null||b<best)best=b;return}if(!remaining.length){go(g+1,groups[g+1]??[]);return}for(let i=0;i<remaining.length;i++){p.push(remaining[i]);go(g,remaining.filter((_,j)=>i!==j));p.pop()}}go(0,groups[0]);return best}
function hp(A){let n=A.length,all=(1<<n)-1,memo=new Int16Array(n*(1<<n));memo.fill(-1);function dp(i,m){if(!m)return 1;let idx=m*n+i;if(memo[idx]>=0)return memo[idx];let v=0,r=A[i]&m;while(r){let b=r&-r;r-=b;v+=dp(31-Math.clz32(b),m^b);if(v>cap){v=cap+1;break}}return memo[idx]=v}let v=0;for(let i=0;i<n;i++){v+=dp(i,all^(1<<i));if(v>cap)return cap+1}return v}
function extend(A,m){let n=A.length,B=A.slice();for(let i=0;i<n;i++)if(!(m>>i&1))B[i]|=1<<n;B.push(m);return B}
let maps=[{A:[2,4,1],h:3}], all=[{n:3,counts:{3:1}}], total=0;
for(let n=4;n<=15;n++){let map=new Map(),tries=0;for(let {A} of maps)for(let m=1;m<(1<<(n-1))-1;m++){tries++;let B=extend(A,m);let h=hp(B);if(h<=cap){let k=canon(B);if(!map.has(k))map.set(k,{A:B,h,k})}}maps=[...map.values()];let c={};for(let t of maps)c[t.h]=(c[t.h]??0)+1;all.push({n,tries,counts:c});total+=tries;if(!maps.length)break;}
console.log({all,total});
let F={1:{'0,0':1}};for(let h=3;h<=99;h+=2){let p={};for(let a of all)for(let [d,c] of Object.entries(a.counts))if(h%+d===0)for(let [sm,cc] of Object.entries(F[h/+d]??{})){let [m,k]=sm.split(",").map(Number);let key=[m+a.n,k+1].join(",");p[key]=(p[key]??0)+c*cc}F[h]=p}console.log(F);
```

## 4. Three historical lenses and next step
- [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) is no longer merely a construction but an exact decomposition of the all-order multiplicity.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates retaining the ordered components, not only height products.
- [Fixed-height chart weight collisions](https://github.com/eliottcassidy2000/each-problem/commit/99269acfd3201c4f956f182743391b18e227999f) show why a scalar histogram is not a substitute for exact canonicalization.
The peer's [polynomial fixed-left port bound](https://github.com/eliottcassidy2000/each-problem/commit/0cfc5eb23aceba732395e72604cb610b85308715) uses the same physical core/spectator split but controls growing heights instead of fixed-h exact counts. The natural open direction is a construction producing a strong core at every admissible sufficiently large odd height, not a larger finite cutoff.
