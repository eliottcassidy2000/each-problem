# Graphic budget25: K7+K6 disconnected carrier excluded by rectangle coverage and marked intersections

Continuing [budget25 nine-site and triangle-component exclusions](https://github.com/eliottcassidy2000/each-problem/commit/bf7f038f904d5dd59784e528d946f668b3817ce4). The remaining disconnected rank (6,5) carrier has 36 edges, so it must be K7 and K6 (maximum 21+15 edges). We exclude every bank of twelve disjoint 3-edge forest menus on this carrier. Neither the other disconnected cases nor connected rank11 are covered here.

Let p,q count pure menus in K7,K6; r menus split 1 edge in K7 and 2 in K6; s menus split 2 edges in K7 and 1 in K6. Then
 p+q+r+s=12, 3p+r+2s=21, 3q+2r+s=15.
Use 35 three-shores of K7, and 10 complementary pairs of three-shores of K6. Each menu failure is a product rectangle. In K7 one edge fails on 15 shores; two separate edges on7, two incident edges on5; a matching222 or triple-pair32 menu on3, four-tree on1. In K6 a single edge fails on4 complement pairs; a pair of separate edges on2 and incident edges on1; three-edge pure menu fails on at most1 complement pair (only shape32). These counts come by selecting unions of entire forced monochromatic components.

For a fixed K6 column with no pure K6 failure, at least 35 total residual K7 failure-mask incidences are necessary to cover its whole row. There are at most q columns with pure failure. Even on those columns the pure K7 masks have their own incidences; for an upper-bound pruning first consider p matching/32 (max3 each), except if any pure K7 tree gives fewer. To avoid applying an unjustified lower bound 3p when trees occur, let P be exact sum of pure K7 mask sizes (P≤3p). With b columns having a pure K6 failure, summed row coverage charge ≥35(10−b)+P b ≥350−(35−P)q. Its upper bound is 10P+30r+28s. The necessary margin
  10P+30r+28s−350+(35−P)q
 is increasing in P since q≤5; taking P=3p gives 10+5q−3pq−2s. Enumerating the integer solutions of the edge equations leaves precisely four nonnegative-margin cases:
```
p q r s  margin
2 0 5 5   0
3 0 6 3   4
4 0 7 1   8
5 1 6 0   0
```
Every other quadruple has negative margin and is excluded. In these four cases P must be 3p, since losing a tree's two mask incidences costs 2(10−q)>8. Every r menu must have two disjoint K6 edges, since an adjacent pair reduces its summed count by15>margin. In cases q=0 all pure K7 masks are pairwise disjoint: their intersection on one shore would consume at least10 overcounts across all columns, more than available margin. At q=1,p=5 exact equality likewise forces exactly one bad column and pure mask disjointness on the remaining nine.

## Marked intersections on K7
A pure matching's three bad shores each consist of one pair and the unused singleton. Every edge (other than internal pairs, which fail on all three) fails on at least one of these shores. A pure triple-pair support A (three), B (two), with two unused sites, has bad shores A and B plus one of the unused sites. The only edges whose failure masks miss all these shores are exactly the 6 cross edges A×B. Thus if a mixed one-edge menu in K7 must never overlap any pure mask, it must lie in the common cross set of all pure 32 menus (empty if any pure matching). Among p pure32 supports with pairwise disjoint bad-shore masks, the maximum common cross edge count is ≤4 for p=2 and ≤2 for p=3,4. This small combinatorial statement is verified by the full 210-support census below; it does not assume actual edge disjointness or center orientation. For p≥2 the bound4 applies.

Take the union U of the pure K7 failure masks. Every mixed r edge outside that common cross set overlaps U on at least one K7 shore. For each K6 column where its two-edge part fails, this contributes at least one excess incidence beyond the number of distinct covered cells. Distinct r menus add their charges even if they overlap the same physical cell, because at least one pure failure is already present. For q=0, each such mixed menu contributes at least2 excess incidences across its two bad columns. In the p=2 case, r=5>4 therefore positive excess contradicts margin0. In p=3, r=6 and common cross ≤2 gives ≥8 excess >4. In p=4, r=7 and common cross≤2 gives ≥10 excess >8. In the q=1,p=5 case, each mixed menu fails at two K6 columns, and at most one is bad with pure K6 failure; at least one good column remains. Since r=6>4, at least one good-column excess contradicts margin0. This closes the K7+K6 split.

## Exact census (standalone JS)
```js
function pop(m){let c=0;while(m){m&=m-1;c++}return c}
const cuts=Array.from({length:128},(_,i)=>i).filter(m=>pop(m)===3);
let rows=[],pairs=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)pairs.push((1<<i)|(1<<j));
for(let a of cuts)for(let b of pairs)if(!(a&b)){let f=0n;for(let i=0;i<35;i++)if(((cuts[i]&a)===a||(cuts[i]&a)===0)&&((cuts[i]&b)===b||(cuts[i]&b)===0))f|=1n<<BigInt(i);let cross=0;for(let k=0;k<21;k++)if((pairs[k]&a)&&(pairs[k]&b))cross|=1<<k;rows.push({a,b,f,cross})}
if(rows.length!==210)throw Error("row count");let max=[0,0,0,0,0];const first=rows.find(x=>x.a===7&&x.b===24);
function dfs(f,cross,l){if(l>=2)max[l]=Math.max(max[l],pop(cross));if(l===4)return;
 for(let r of rows)if(!(r.f&f)&&(r.cross&cross))dfs(f|r.f,cross&r.cross,l+1)}
dfs(first.f,first.cross,1);
if(max.slice(2).join(",")!=="4,2,2")throw Error("intersection mismatch");
let combos=[];
for(let p=0;p<=7;p++)for(let q=0;q<=5;q++)for(let r=0;r<=12;r++)for(let s=0;s<=12;s++)if(p+q+r+s===12&&3*p+r+2*s===21&&3*q+2*r+s===15&&10+5*q-3*p*q-2*s>=0)combos.push([p,q,r,s]);
if(combos.length!==4)throw Error("case count");
console.log(max,combos)
```
Fixing first support A={0,1,2}, B={3,4} loses no possibilities by relabeling. Pruning branches with common cross set empty cannot change a positive maximum. The maximum 4,2,2 was attained in the relaxation; no physical placement assumption is used to exclude larger overlap. Proof thus leaves only disconnected rank(8,3),(7,4) or connected rank11 twelve-menu carrier. General Erdős #151 and entire budget25 unresolved.
