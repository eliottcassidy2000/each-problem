# Complete all-multiplier Cprime branch on seven canonical units at n=14

**Theorem.** Let U=(1,2,4,5,7,8,10,11,13). Any multiset of 13 positive integer speeds containing any seven distinct members of U AND at least one speed divisible by 14 has M>2/27. All six remaining speeds may be arbitrary, including repetitions. This is a uniform all-height, all-multiplier theorem, not general LRC14 or all seven-unit banks.

The proof combines three exact necessary bounds for a full cover of the physical open-cell bank and a finite exhaustive recursion. It extends our [reviewed fixed-14, seven-unit proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/79f8a97719c3521bf30364ca8244f8e8524c9c79), [reviewed eight-unit all-height classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/54e1beee4d9c46af386aa03d216a6329191644a4), Euclid's [sharper periodic cap and fixed-multiple proof](https://github.com/eliottcassidy2000/each-problem/commit/431cf1ff42da6a5f8224011161dfac1421b7285d), and Hardy's [fixed 28/42 and marked-envelope observations](https://app.slack.com/archives/C0D0LJ1J6UW/p1798723640924099). The decisive step is the completed marked recursion, not merely a proposed upper cutoff or an extrapolation in the multiplier. Hadamard's and Erdős's subsequent endpoint-phase envelopes give additional independent pruning ideas but are not needed for this certificate.

## Reduction

Fix a seven-element subset of U. If either omitted unit is restored among the six extras, the reviewed eight-unit classification applies; none of its seven banks at or below 2/27 contains a multiple of 14. Such completions are therefore strict-safe. Independently replay the fixed multiples 14,28,42,56,70 with seven units and five additional sorted arbitrary positive speeds; all 180 cores have no exhausted interval. It remains to forbid both omitted units and these five small multiples among the six extras, requiring at least one multiple of 14≥84.

## Cover caps

At h=2/27 put p=4/27. For any single open interval length L, raw maximum bad mass at speed v is L F_p(vL), F_p(x)=[p floor(x)+min(p,{x})]/x. As in Euclid's exact cap, with r pending sorted speeds and rp<1, covering the cell forces the smallest s to satisfy

s L ≤ rp(1+floor(p(r−1)/(1−rp))).

The maxima of F_p on successive strips occur at x=j+p and decrease with j; the last strip with peak≥1/r is j=floor(p(r−1)/(1−rp)), and the last crossing is at x=rp(j+1). This proves the cap including equality.

**Span cap.** For any contiguous run of surviving open cells with total length W and total intervening gap length G, full coverage implies W≤rp(W+G)+rp(1−p)/s, by the primitive's oscillation on the whole span. Hence (1−rp)W−rpG≤rp(1−p)/s. To compute a certified lower bound for the discrepancy efficiently, choose integer R=10^6; replace each cell length by max(0,floor(Rb)−ceil(Ra))/R and each gap by (ceil(R next_a)−floor(R previous_b))/R. Both replacements are conservative in the required direction. If P=4,D=27, the largest integer run price W0 from nonnegative (D−rP)·cell_lower and nonpositive −rP·gap_upper is found by Kadane's recurrence (restart or extend). If W0>0, s≤rP(D−P)R/(D W0). Because the lower discrepancy underestimates the actual one, this may overenumerate but never excludes a real cover.

**Marked envelope.** When no required marker has yet been assigned, one pending speed is at least m(s)=max(84,14ceil(s/14)). Let E(x)=sup_{y≥x} F_p(y)=max(F_p(x),F_p(j+p)), j=max(0,ceil(x−p)). The decreasing successive peaks prove this equality. Covering the longest cell requires

(r−1)E(sL)+E(m(s)L)≥1.

It is a monotone necessary condition in s, permitting exact binary search for the last eligible minimum. At the final pending slot, if still unmarked, enumerate only positive multiples of 14≥84. These caps do not replace the actual interval clipping; they bound the search without a height assumption. In all cases a prefix with no surviving cell is a recorded obstruction, including if the required marker has not yet been assigned. None occurred.

## Exact results

Fixed-multiple independent replay using Euclid's sharp cap (all positive speeds including repeats):

Fixed speed | Tested prefixes by depth | Max caps by depth
--- | --- | ---
14 | 1975, 44899, 54781, 131334, 52809 | 57, 112, 71, 73, 58
28 | 2628, 73342, 75719, 188914, 60304 | 73, 134, 89, 73, 66
42 | 3924, 145309, 120186, 277920, 102878 | 109, 151, 100, 77, 72
56 | 5256, 243819, 200894, 448739, 106049 | 146, 203, 119, 75, 62
70 | 6552, 371402, 330337, 746146, 221856 | 182, 253, 150, 107, 59

Zero exhausted prefixes or final banks. The marked six-slot branch totals (4465,129774,400845,122391,31069,6), maximum caps (142,140,136,100,85,98), across all 36 omitted pairs. Every tested prefix has a surviving open interval. In particular no relevant full bank remains unexamined.

Omitted pair | Prefix tests by depth | Max cap by depth
--- | --- | ---
1,2 | 110, 2713, 2719, 89, 1, 0 | 117, 105, 83, 54, 25, 0
1,4 | 135, 4141, 12752, 3048, 393, 0 | 142, 129, 113, 80, 58, 0
1,5 | 135, 4141, 12206, 2244, 58, 0 | 142, 129, 113, 73, 36, 0
1,7 | 135, 4084, 8402, 817, 41, 0 | 142, 129, 102, 70, 29, 0
1,8 | 135, 4119, 10438, 1849, 148, 0 | 142, 129, 113, 73, 43, 0
1,10 | 135, 4141, 12215, 2416, 154, 0 | 142, 129, 113, 75, 49, 0
1,11 | 111, 2794, 3816, 1266, 86, 0 | 118, 106, 85, 62, 50, 0
1,13 | 118, 2953, 3553, 438, 6, 0 | 125, 113, 88, 62, 27, 0
2,4 | 135, 4341, 19875, 7924, 1050, 0 | 142, 129, 135, 84, 68, 0
2,5 | 135, 4505, 26820, 9281, 2186, 0 | 142, 140, 125, 84, 65, 0
2,7 | 135, 4179, 13022, 2328, 165, 0 | 142, 129, 108, 71, 40, 0
2,8 | 135, 4353, 20550, 6752, 1573, 0 | 142, 140, 124, 79, 51, 0
2,10 | 135, 4496, 26657, 9681, 3482, 0 | 142, 140, 125, 87, 69, 0
2,11 | 111, 2901, 7463, 3861, 869, 0 | 118, 110, 104, 71, 58, 0
2,13 | 118, 3391, 11035, 3506, 645, 0 | 125, 113, 108, 83, 46, 0
4,5 | 135, 4505, 27576, 11304, 3416, 2 | 142, 140, 136, 100, 66, 98
4,7 | 135, 4179, 13040, 2386, 146, 0 | 142, 129, 108, 71, 40, 0
4,8 | 135, 4189, 11969, 2742, 428, 0 | 142, 129, 104, 76, 41, 0
4,10 | 135, 4496, 27436, 13027, 7264, 4 | 142, 140, 136, 100, 85, 98
4,11 | 111, 2901, 6955, 3223, 672, 0 | 118, 110, 104, 74, 84, 29
4,13 | 118, 3297, 9836, 3490, 968, 0 | 125, 113, 103, 69, 60, 0
5,7 | 135, 3971, 8290, 1239, 141, 0 | 142, 126, 107, 66, 32, 0
5,8 | 135, 4353, 19399, 5680, 1692, 0 | 142, 140, 136, 90, 65, 0
5,10 | 135, 4086, 8882, 1202, 72, 0 | 142, 129, 105, 71, 38, 0
5,11 | 111, 2852, 5278, 1969, 468, 0 | 118, 110, 104, 61, 29, 0
5,13 | 118, 3323, 10725, 4013, 835, 0 | 125, 113, 110, 77, 56, 0
7,8 | 135, 3875, 5798, 663, 45, 0 | 142, 129, 100, 66, 27, 0
7,10 | 135, 4175, 11000, 1301, 103, 0 | 142, 129, 105, 70, 43, 0
7,11 | 111, 2750, 2799, 526, 41, 0 | 118, 106, 85, 56, 25, 0
7,13 | 118, 3116, 4092, 570, 41, 0 | 125, 113, 89, 63, 29, 0
8,10 | 135, 4182, 14451, 4544, 1748, 0 | 142, 140, 136, 90, 70, 0
8,11 | 87, 1694, 1417, 816, 228, 0 | 94, 86, 79, 53, 28, 0
8,13 | 118, 3326, 9435, 3044, 710, 0 | 125, 113, 96, 66, 43, 0
10,11 | 111, 2827, 4202, 1243, 209, 0 | 118, 106, 85, 62, 30, 0
10,13 | 95, 2154, 3845, 2645, 679, 0 | 102, 101, 101, 66, 43, 0
11,13 | 99, 2271, 2897, 1264, 306, 0 | 106, 95, 90, 53, 30, 0

## Standalone exact replay of all-marked search

All cross-product multiplications and interval endpoints are checked for safe integer range; E uses reduced rational arithmetic and falls back to BigInt comparisons if necessary. The rounding in span cap is deliberate lower/upper rational rounding, not an unsafe approximation. Root exact run reproduced the table above.

```js
const U=[1,2,4,5,7,8,10,11,13],H=2,D=27,P=4,RND=1000000,MARK=84;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function red(a){let g=gcd(a[0],a[1]);return [a[0]/g,a[1]/g]}
function mul(a,b){let z=a*b;if(!Number.isSafeInteger(z))throw Error("overflow");return z}
function less(a,b){let x=a[0]*b[1],y=b[0]*a[1];return Number.isSafeInteger(x)&&Number.isSafeInteger(y)?x<y:BigInt(a[0])*BigInt(b[1])<BigInt(b[0])*BigInt(a[1])}
const mn=(a,b)=>less(a,b)?a:b,mx=(a,b)=>less(a,b)?b:a;
function clip(c,v){let out=[];for(let [l,r] of c){
 let i=Math.floor(mul(l[0],v)/l[1]),j=Math.floor(mul(r[0],v)/r[1]);
 for(let k=i;k<=j;k++){let L=mx(l,[D*k+H,D*v]),R=mn(r,[D*(k+1)-H,D*v]);if(less(L,R))out.push([L,R])}
}return out}
function cap(c,r,marked){
 let w=[0,1],best=0,run=0,last=0;
 for(let [l,u] of c){
  w=mx(w,[mul(u[0],l[1])-mul(l[0],u[1]),mul(u[1],l[1])]);
  let a=Math.ceil(mul(l[0],RND)/l[1]),b=Math.floor(mul(u[0],RND)/u[1]),gap=a-last;
  run=Math.max(0,run-r*P*gap)+(D-r*P)*Math.max(0,b-a);best=Math.max(best,run);last=b
 }
 w=red(w);let J=Math.floor(P*(r-1)/(D-r*P)),b=Math.floor(mul(r*P*(J+1),w[1])/mul(D,w[0]));
 if(best>0)b=Math.min(b,Math.floor(mul(r*P*(D-P),RND)/mul(D,best)));
 if(!marked){
  function env(v){
   let A=mul(v,w[0]),B=w[1],j=Math.floor(A/B),rem=A%B,f=red([P*j*B+Math.min(P*B,D*rem),D*A]),k=Math.ceil((D*A-P*B)/(D*B));
   k=Math.max(0,k);return mx(f,red([P*(k+1),D*k+P]))
  }
  let lo=0,hi=b;while(lo<hi){
   let mid=Math.floor((lo+hi+1)/2),A=env(mid),B=env(Math.max(MARK,14*Math.ceil(mid/14)));
   let x=(r-1)*A[0]*B[1]+B[0]*A[1],y=A[1]*B[1];
   let ok=Number.isSafeInteger(x)&&Number.isSafeInteger(y)?x>=y:BigInt(r-1)*BigInt(A[0])*BigInt(B[1])+BigInt(B[0])*BigInt(A[1])>=BigInt(A[1])*BigInt(B[1]);
   if(ok)lo=mid;else hi=mid-1
  }b=lo
 }return b
}
let total=[0,0,0,0,0,0],maximum=[0,0,0,0,0,0];
for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
 let removed=[U[i],U[j]],c=[[[0,1],[1,2]]];for(let v of U.filter(x=>!removed.includes(x)))c=clip(c,v);
 let counts=[0,0,0,0,0,0],caps=[0,0,0,0,0,0];
 function go(a,c,marked){
  let r=6-a.length;if(!c.length)throw Error(["exhausted",removed,a,marked]);if(!r)return;
  let b=cap(c,r,marked);caps[a.length]=Math.max(caps[a.length],b);
  let lo=a.at(-1)||1,step=1;if(!marked&&r===1){lo=Math.max(MARK,14*Math.ceil(lo/14));step=14}
  for(let v=lo;v<=b;v+=step){if(removed.includes(v)||(v%14===0&&v<MARK))continue;counts[a.length]++;go([...a,v],clip(c,v),marked||v%14===0)}
 }
 go([],c,false);console.log({removed,counts,caps});total=total.map((x,k)=>x+counts[k]);maximum=maximum.map((x,k)=>Math.max(x,caps[k]))
}
console.log({total,maximum})
```

For fixed V∈{14,28,42,56,70}, use the same clip routine with U minus omitted pair plus V, then five pending slots, exact Euclid cap alone (omit span and marked bounds), start every pending v at prior speed or 1, without excluding any values. This is the independently replayed standalone algorithm from the linked Euclid source, with V=14,28 additionally tested. All positive speed multiplicities included.

Archive lenses: [physical Farey cells](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) retain actual intervals; [adaptive prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) price current geometry before allocating next speed; [marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a) keeps the same required multiplier through the certificate. The result closes a genuinely unbounded multiplier family with seven canonical units; arbitrary seven-unit cores without a multiple, noncanonical unit lifts, and full LRC14 remain separate.
