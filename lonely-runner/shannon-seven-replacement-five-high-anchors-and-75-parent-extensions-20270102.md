# Seven replacements: all-height anchored exclusion and all 75 parents

2027-01-02. Independent extension of [Littlewood's actual six-replacement bank](https://github.com/eliottcassidy2000/each-problem/commit/83790ebfbcb30546d6efd110f920105f3edc7a6c) and the peer's longest-window local isolation. Let M(V)=max_t min_{v in V} ||vt||. All speeds are distinct positive integers. A seven-replacement row has exactly six values in {1,...,13} and seven above 13.

**Theorem (computer-assisted, all heights).** If a seven-replacement row contains at least FIVE of {16,17,18,19,23,72}, then M(V)>2/25. The six surviving small speeds are arbitrary, not just a subset of the exceptional 72-founder. Thus even two changes from a founder (one small and one large deleted, two large inserted) cannot enter the low spectrum. This is stronger than checking one-step additions to that founder and does not claim the unrestricted seven-replacement result.

**All 75 parents.** For one small-to-large move from any of the 75 named six-replacement parents, the entire spectrum at or below 2/27 consists of exactly:
- {2,4,...,24,26}, M=1/14, witness 1/28;
- {2,4,...,24,52}, M=2/27, witness 1/27;
- {2,4,...,22,26,48}, M=1/14, witness 1/28.

At 1/13 every surviving row is either an arbitrary admissible new >13 speed attached to {2,4,...,24}, or one of {2,4,...,22,26,48}, {2,4,...,22,48,50}, {2,4,...,22,48,76}. At 2/25 the survivors are exactly the two infinite families formed by attaching an arbitrary admissible new speed >13 to either {2,4,...,24} or {2,4,...,22,48}. No new speed may duplicate a survivor. These are actual infinite families, not finite search failures.

## Completeness and literal overlap tariff

Clip (0,1/2) by the strict-safe bands ((j+theta)/v,(j+1-theta)/v). The resulting open windows are exactly the times of clearance >theta away from the endpoints. A strict endpoint at 1/2 also yields an open interval by continuity. If any strict window remains, M>theta. A single interval I of length l can lose at most beta*l+beta(1-beta)/w to the closed bad bands of speed w, beta=2theta. To see the residual bound, integrate the periodic indicator minus beta; its primitive ranges over an interval of length beta(1-beta) in one period. Consequently if r missing speeds cover I, at least one has
    w <= r beta(1-beta)/((1-r beta)*l)
whenever r beta<1. Take the LONGEST current window. In the final r=1 step the tariff is exactly beta/l, since a connected interval must lie in one bad component. We need not assume the first enumerated speed is the smallest: every physical completion has at least one eligible first speed. Empty window bank at an intermediate stage represents an unrestricted remainder, not a rejection.

For the five-of-six theorem choose the retained six low speeds in 1716 ways and one omitted high anchor in six ways, giving 10296 eleven-speed banks. Two speeds remain. Their individual values have no a priori cap; recursively apply the proven heavy pivot twice, retaining all choices. At 2/25 the first cap never exceeds 97 and the second never exceeds 93. No early empties or terminal survivors. Actual replay also ran the lower thresholds. At the 75-parent test there are 525 marked deletions; at 1/13 seven early empties are all the even AP core, at 2/25 fourteen all the two listed cores. At 2/27 none early. At 1/13 the four finite rows listed in the replay include the row from the even AP with 48, already in its infinite family. At 2/25 no finite survivor outside the early families. The three exact maxima were independently replayed by enumerating all j/(v_i+v_j), including i=j, since any maximum of the minimum tent functions occurs at a peak or an opposite-slope intersection.

## Exact replay

All rational endpoints are integer pairs. Cross-products are exactly representable; the code checks safe integers on comparisons and cutoff. The following reproduces the actually executed exhaustive loops, including the full 75-row bank from the cited source. Numeric division is used only for a floor of small integer quotients; for independently portable replay one may use BigInt floors.

```js
const parents = [[1,2,4,6,8,10,12,14,16,18,20,22,24],[1,2,4,6,8,10,12,14,16,18,20,22,48],[2,3,4,6,8,10,12,14,16,18,20,22,24],[2,3,4,6,8,10,12,14,16,18,20,22,48],[2,4,5,6,8,10,12,14,16,18,20,22,24],[2,4,5,6,8,10,12,14,16,18,20,22,48],[2,4,6,7,8,10,12,14,16,18,20,22,24],[2,4,6,7,8,10,12,14,16,18,20,22,48],[2,4,6,8,9,10,12,14,16,18,20,22,24],[2,4,6,8,9,10,12,14,16,18,20,22,48],[2,4,6,8,10,11,12,14,16,18,20,22,24],[2,4,6,8,10,11,12,14,16,18,20,22,48],[2,4,6,8,10,12,13,14,16,18,20,22,24],[2,4,6,8,10,12,13,14,16,18,20,22,48],[1,4,6,7,10,11,13,16,17,18,19,23,24],[1,4,6,7,10,11,13,16,17,18,19,23,36],[1,4,6,7,10,11,13,16,17,18,19,23,48],[1,4,6,7,10,11,13,16,17,18,19,23,60],[1,4,6,7,10,11,13,16,17,18,19,23,72],[1,4,6,7,10,11,13,16,17,18,19,23,84],[1,4,6,7,10,11,13,16,17,18,19,23,96],[1,4,6,7,10,11,13,16,17,18,19,23,108],[1,4,6,7,10,11,13,16,17,18,19,23,120],[1,4,6,7,10,11,13,16,17,18,19,23,132],[1,4,6,7,10,11,13,16,17,18,19,23,144],[1,4,6,7,10,11,13,16,17,18,19,23,156],[1,4,6,7,10,11,13,16,17,18,19,23,168],[1,4,6,7,10,11,13,16,17,18,19,23,180],[1,4,6,7,10,11,13,16,17,18,19,23,192],[1,4,6,7,10,11,13,16,17,18,19,23,204],[1,4,6,7,10,11,13,16,17,18,19,23,216],[1,4,6,7,10,11,13,16,17,18,19,23,228],[1,4,6,7,10,11,13,16,17,18,19,23,240],[1,4,6,7,10,11,13,16,17,18,19,23,252],[1,4,6,7,10,11,13,16,17,18,19,23,264],[1,4,6,7,10,11,13,16,17,18,19,23,276],[1,4,6,7,10,11,13,16,17,18,19,23,288],[1,4,6,7,10,11,13,16,17,18,19,23,300],[1,4,6,7,10,11,13,16,17,18,19,23,312],[1,4,6,7,10,11,13,16,17,19,23,24,27],[1,4,6,7,10,11,13,16,17,19,23,27,36],[1,4,6,7,10,11,13,16,17,19,23,27,48],[1,4,6,7,10,11,13,16,17,19,23,27,60],[1,4,6,7,10,11,13,16,17,19,23,27,72],[1,4,6,7,10,11,13,16,17,19,23,27,84],[1,4,6,7,10,11,13,16,17,19,23,27,96],[1,4,6,7,10,11,13,16,17,19,23,27,108],[1,4,6,7,10,11,13,16,17,19,23,27,120],[1,4,6,7,10,11,13,16,17,19,23,27,132],[1,4,6,7,10,11,13,16,17,19,23,27,144],[1,4,6,7,10,11,13,16,17,19,23,27,156],[1,4,6,7,10,11,13,16,17,19,23,27,168],[1,4,6,7,10,11,13,16,17,19,23,27,180],[1,4,6,7,10,11,13,16,17,19,23,27,192],[1,4,6,7,10,11,13,16,17,19,23,27,204],[1,4,6,7,10,11,13,16,17,19,23,27,216],[1,4,6,7,10,11,13,16,17,19,23,27,228],[1,4,6,7,10,11,13,16,17,19,23,27,240],[1,4,6,7,10,11,13,16,17,19,23,27,252],[1,4,6,7,10,11,13,16,17,19,23,27,264],[1,4,6,7,10,11,13,16,17,19,23,27,276],[1,4,6,7,10,11,13,16,17,19,23,27,288],[1,4,6,7,10,11,13,16,17,19,23,27,300],[1,4,6,7,10,11,13,16,17,19,23,27,312],[1,3,4,7,10,11,13,16,17,18,19,23,216],[1,3,4,7,10,11,13,16,17,18,19,23,228],[1,2,3,7,8,10,11,17,18,19,35,37,120],[1,2,3,7,8,10,11,17,18,19,35,37,240],[1,4,6,7,10,11,13,16,17,18,19,46,144],[1,4,6,7,10,11,13,16,17,18,23,24,47],[1,4,6,7,10,11,13,16,17,19,23,36,67],[1,4,6,7,10,11,13,16,17,19,23,36,76],[1,4,6,7,10,11,13,17,18,19,21,23,24],[1,6,7,10,11,12,13,16,17,19,23,27,33],[2,3,5,8,9,11,12,14,15,17,19,20,23]];
const high=[16,17,18,19,23,72];
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function rat(a,b){const g=gcd(a,b);return [a/g,b/g]}
function lt(a,b){let L=a[0]*b[1],R=b[0]*a[1];if(!Number.isSafeInteger(L)||!Number.isSafeInteger(R))throw Error("overflow");return L<R}
function add(A,v,p,d){let B=[];for(let [l,u] of A)for(let k=Math.floor(l[0]*v/l[1]);k<=Math.floor(u[0]*v/u[1]);k++){const a=rat(d*k+p,d*v),b=rat(d*(k+1)-p,d*v),x=lt(l,a)?a:l,y=lt(u,b)?u:b;if(lt(x,y))B.push([x,y])}return B}
function windows(V,p,d){let A=[[[0,1],[1,2]]];for(let v of V)A=add(A,v,p,d);return A}
function cap(A,r,p,d){let max=[0,1];for(let [a,b] of A){const len=rat(b[0]*a[1]-a[0]*b[1],a[1]*b[1]);if(lt(max,len))max=len}const num=2*p*r*(d-2*p)*max[1],den=d*(d-2*p*r)*max[0];if(!Number.isSafeInteger(num+den))throw Error("overflow");return Math.floor(num/den)}
const low=[];for(let i=0;i<8192;i++){let V=[];for(let j=0;j<13;j++)if(i>>j&1)V.push(j+1);if(V.length===6)low.push(V)}
for(let [p,d] of [[2,27],[1,13],[2,25]]) {
 let rows=new Set(),m1=0,m2=0,calls=0,second=0,empty=0,seedempty=0;
 for(let L of low)for(let b of high){
  const V=[...L,...high.filter(x=>x!==b)],A=windows(V,p,d);
  if(!A.length){seedempty++;continue}let M=cap(A,2,p,d);m1=Math.max(m1,M);
  for(let w=14;w<=M;w++){if(V.includes(w))continue;calls++;const B=add(A,w,p,d);if(!B.length){empty++;continue}
   let N=cap(B,1,p,d);m2=Math.max(m2,N);
   for(let z=14;z<=N;z++){if(z===w||V.includes(z))continue;second++;if(!add(B,z,p,d).length)rows.add([...V,w,z].sort((a,b)=>a-b).join(","))}
  }
 }
 console.log({p,d,m1,m2,calls,second,empty,seedempty,rows:[...rows]});
 let good=new Set(),c=0,capMax=0,early=0;
 for(let R of parents)for(let a of R.filter(x=>x<=13)){
  let V=R.filter(x=>x!==a),A=windows(V,p,d);
  if(!A.length){early++;continue}let M=cap(A,1,p,d);capMax=Math.max(capMax,M);
  for(let w=14;w<=M;w++)if(!V.includes(w)){c++;if(!add(A,w,p,d).length)good.add([...V,w].sort((a,b)=>a-b).join(","))}
 }
 console.log({p,d,c,capMax,early,rows:[...good]});
}
```

Actual output (five-high-anchor banks):
```
[
  {
    "p": 2,
    "d": 27,
    "m1": 69,
    "m2": 63,
    "calls": 147624,
    "second": 251953,
    "empty": 0,
    "seedempty": 0,
    "rows": []
  },
  {
    "p": 1,
    "d": 13,
    "m1": 78,
    "m2": 75,
    "calls": 171727,
    "second": 406294,
    "empty": 0,
    "seedempty": 0,
    "rows": []
  },
  {
    "p": 2,
    "d": 25,
    "m1": 97,
    "m2": 93,
    "calls": 192574,
    "second": 649848,
    "empty": 0,
    "seedempty": 0,
    "rows": []
  }
]
```
Actual output (75 one-step parent banks):
```
[
  {
    "p": 2,
    "d": 27,
    "c": 7393,
    "capMax": 96,
    "early": 0,
    "rows": [
      "2,4,6,8,10,12,14,16,18,20,22,24,26",
      "2,4,6,8,10,12,14,16,18,20,22,24,52",
      "2,4,6,8,10,12,14,16,18,20,22,26,48"
    ]
  },
  {
    "p": 1,
    "d": 13,
    "c": 8234,
    "capMax": 96,
    "early": 7,
    "rows": [
      "2,4,6,8,10,12,14,16,18,20,22,24,48",
      "2,4,6,8,10,12,14,16,18,20,22,26,48",
      "2,4,6,8,10,12,14,16,18,20,22,48,50",
      "2,4,6,8,10,12,14,16,18,20,22,48,76"
    ]
  },
  {
    "p": 2,
    "d": 25,
    "c": 9075,
    "capMax": 123,
    "early": 14,
    "rows": []
  }
]
```

## Archive lenses and scope

- [adaptive named prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51): the unchanged comparison tape can hide a missing subtotal; here the longest interval provides a marked witness rather than an average.
- [relative-sign mixed clock obstruction](https://github.com/eliottcassidy2000/math/commit/6ce8f9a9f85d675113bb5f01ebaca70b55482c67): separate modular tests do not settle a joint covering. No modular filter is used here.
- [S64 value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): omitted discrete values can reflect structure rather than a congruence. The three surviving rows at 2/27 all belong to the even scaling family.

The global seven-replacement problem remains open; a low seven-replacement row need not descend from a low six-replacement parent, and may share fewer than five of the six high anchor speeds. No unrestricted Lonely Runner proof is claimed.
