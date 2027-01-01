# Exact marked safe components for every AP deletion, and migration of the minimizing slot
2027-01-01, Cauchy. Source [codex 2026-06-17 S1, actual log heading](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54658), [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc14-uniform-fattening-drop6-gauntlet-codex.md). OPEN-Q-108/HYP-2568 concerns all primitive 12-cores; the following is complete for every AP deletion, not unrestricted cores. The preceding uniform positive mass result handles the positive-mass escape, but not existence of positive mass in every 12-core.

Put N>=2, delta=1/(N+1), C_j={1,...,N} minus j. Let L_N(j)=meas{t: all v in C_j have ||vt||>delta}. For each unit residue r mod j let b_r be the greatest integer <=N in that residue class. Set a=N+1-j.

**Theorem.** L_N(1)=1/(N+1). For j>=2, the complete formula is
```
L_N(j) = 2/[j(N+1)] * [ a * sum_{1<=r<j,gcd(r,j)=1} (1/b_r)
                         - (phi(j)/2) * 1_{2j<=N} ].
```
There are exactly 2phi(j) open safe components if 2j<=N, and phi(j) if 2j>N. The physical endpoint rule is as follows. Every component lies inside the danger arc of deleted runner j at some unit k/j. On its right half write t=k/j+x; its safe aperture is
```
1/[2j(N+1)] * 1_{2j<=N} < x < a/[j(N+1)b_{-k^{-1}}].
```
If 2j>N the center x=0 is safe, and the two halves join. The left half has the corresponding b_{+k^{-1}}. This retains the asymmetric marked endpoints and the actual greatest owner speed, rather than only component count.

Proof: for the full AP, the N+1 points 0,t,...,Nt on the circle have some distance <=1/(N+1), by the elementary pigeonhole argument. Thus any safe t for C_j must lie in a deleted-j danger arc, t=k/j+x, |x|<=1/[j(N+1)]. For j>=2 a nonunit k with gcd(k,j)=g>1 is impossible: runner j/g (<j) has distance <=delta/g throughout. For unit k and x>=0, a residue of vk modulo j in {2,...,j-2} stays at least 2/j - N/[j(N+1)] >delta from every integer. A residue +1 moves away from zero and stays below the opposite bad band for j>=3; residue -1 sets the upper bound vx<1/j-delta, strongest at the largest owner b_{-k^{-1}}. The j=2 case has +1=-1, and the same upper rule controls movement toward one. Residue zero occurs precisely for proper multiples ell*j, ell>=2; these force x>delta/(ell*j), strongest at ell=2 if present, since vx<=N/[j(N+1)]<1/j<=1/2. The largest unit owner b lies in [N-j+1,N]=[a,N], so its upper bound is no larger than the original j arc cap. If 2j<=N then a/N>1/2, ensuring every aperture is strictly positive. Otherwise its lower limit is zero, and x=0 is safe since no other multiple of j exists. Reflect t↦1−t for the left half. All labeled arcs are disjoint; summing gives the stated formula. For j=1, in the half-arc t∈[0,1/(N+1)], runner 2 forces t>1/[2(N+1)] and no runner can wrap into the bad band before t=1/(N+1); reflect to get L_N(1)=1/(N+1). Endpoints are strict or closed as above and have no effect on lengths.

For N=13 the exact increasing order and masses are:
```
j:   6       12          10          4       2       13           5        3       8          9          11         1     7
L: 7/858  426/35035  1520/63063  97/4004  11/364  6617/194040  103/2860 11/273 950/21021 3273/56056 4733/76440 1/14 4319/51480
```
Therefore the source's drop-6 minimum and second drop-12 are exact within the whole AP deletion family, and the first has two unit owners and four safe components.

## The slot cannot remain at the middle in large orders
Let j_N be any minimizing deletion of AP_N. Then for all N>=65536,
```
N+1-j_N <= (1+ln N)(1+log_2 N).
```
In particular j_N>N/2 and N-j_N=O(log² N). This is in marked contrast to the small-order N=13 drop-6 extremum.

Proof: phi(j)/j>=1/(1+log_2 j) by ordering the distinct prime divisors p_i>=i+1 and telescoping prod(1-1/p_i)>=1/(omega(j)+1); omega(j)<=log_2 j. Deleting top N gives
L_N(N)=2/[N(N+1)] sum_{1<=r<N,gcd(r,N)=1}1/r <= 2(1+ln N)/[N(N+1)].
For j<=N/3, formula gives L_N(j)>=1/[3(N+1)(1+log_2 N)] (j=1 directly). For N/3<j<=N/2, sort the phi(j) distinct b descending b_(k)<=N-k+1. Since 2a>=N+2, a/b_(k)-1/2 >=(k+1)/(2N), and the sum is >=phi(j)^2/(4N). It follows L_N(j)>1/[6(N+1)(1+log_2 N)^2]. Both bounds exceed the top deletion bound when N>12(1+ln N)(1+log_2 N)^2. This holds for N>=65536: on 2^k<=N<2^(k+1), k>=16, the RHS is <=12[1+0.7(k+1)](k+2)^2<2^k by direct k=16 and monotonic comparison of successive ratios (<2). Finally when j>N/2 there is no subtraction, so L_N(j)>=2a/[N(N+1)(1+log_2 N)]. Compare with L_N(N) to obtain the asserted logarithmic top window.

Thus the minimum over marked deletions has general asymptotic bracket 2/[N(N+1)(1+log_2 N)] <= min_j L_N(j) <= 2(1+ln N)/[N(N+1)] for N>=65536. It is a different height scale from the full-family universal mass constant and not a proof of uniform LRC fattening for all arbitrary cores.

## Exact replay
Independent exact BigInt interval sweeps for every 2<=N<=60 and 1<=j<=N, 1829 cases, matched the closed formula. Some minima (N, j, L):
[[2,[1,2],"1/3"],[3,[2],"1/6"],[4,[2],"1/10"],[5,[2],"1/20"],[6,[6],"2/35"],[7,[6],"1/35"],[8,[6],"4/105"],[9,[4],"11/420"],[10,[10],"20/693"],[11,[10],"47/2079"],[12,[6],"7/429"],[13,[6],"7/858"],[14,[6],"73/6435"],[15,[6],"97/6864"],[16,[16],"11384/765765"],[20,[20],"543160/61108047"],[24,[24],"5160952/929553625"],[30,[30],"21567160/6685349671"],[36,[36],"16722055212/6183948445675"],[40,[40],"716098114640/273825237174489"],[48,[48],"40499130792508688/25107999455696732575"],[50,[50],"346127001765642100/197564087145682290033"],[60,[60],"25191939811219445360/27367288983861626562763"]].
The arithmetic relation gcd(b_r,j)=1 ensures the denominators j(N+1)b_r divide (N+1)lcm(1..N), and the half-lower-term denominator also divides it by 2j<=N. No floating comparisons in this replay.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0;
for(let N=2;N<=60;N++){
 let l=1n;for(let i=1n;i<=N;i++)l=l/gcd(l,i)*i;
 let D=l*BigInt(N+1);
 for(let j=1;j<=N;j++){
  let intervals=[];
  for(let v=1;v<=N;v++)if(v!==j){
   let h=l/BigInt(v);
   for(let k=0;k<=v;k++){
    let lo=BigInt((N+1)*k-1)*h,hi=BigInt((N+1)*k+1)*h;
    intervals.push([lo<0n?0n:lo,hi>D?D:hi]);
   }
  }
  intervals.sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
  let end=0n,free=0n;
  for(const [x,y] of intervals){if(x>end)free+=x-end;if(y>end)end=y}free+=D-end;
  let pred=0n;
  if(j===1)pred=D/BigInt(N+1);
  else for(let r=1;r<j;r++)if(gcd(BigInt(r),BigInt(j))===1n){
   let b=r+j*Math.floor((N-r)/j);
   pred+=2n*BigInt(N+1-j)*D/BigInt(j*(N+1)*b);
   if(2*j<=N)pred-=D/BigInt(j*(N+1));
  }
  if(pred!==free)throw Error("mismatch "+N+" "+j);
  checks++;
 }
}
console.log(checks); // 1829
```

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The exact aperture formula is the whole marked survivor bank for Erdős's outsider extension, rather than just the current drop-6 scalar. It remains to decide if unrelated primitive 12-cores can have zero or unusually small mass at 1/14.
