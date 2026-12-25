# Transfer 590 — the 5↔7 partition bridge is the unique nontrivial two-map fixed bridge, but switching caps creates exactly six simple cycles

[March S83](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a) identifies p(5)=7 and q(7)=5 (unrestricted vs distinct-part partitions). We classify this feedback under every multiplicity cap and under arbitrary switching, clarifying the role of the transition rule rather than treating numerical equality as a common dynamical law.

For n>=1 let p(n) count partitions of n, and q_c(n) count those with each positive part occurring at most c times, c>=1. Write q=q_1; q_c(n)=p(n) for c>=n. Each q_c is nondecreasing in c, and nondecreasing in n: increase one largest part by one (the increased part is now unique and can be decreased back), preserving the cap.

## 1. Exact partition bridge and autonomous feedback
The only positive fixed points of p are 1,2,3, since p(4)=5 and the partitions containing a one give p(n) old partitions at n+1, while the single part gives at least one more.

For each fixed c>=1, R_c(n)=q_c(p(n)) has the following complete fixed-point list:
```
c=1 : {1,5};
c=2 : {1,2};
c>=3: {1,2,3}.
```
In fact R_c(n)>=2n for every n>=6. For n>=10, p(10)=42 and for any step m→m+1 with m>=10, the four distinct partitions with no 1, namely single m+1 and the two-part splits (m−1,2),(m−2,3),(m−3,4), give at least four extra partitions. Hence p(n)>=4n+2 for n>=10. Every m has at least 1+floor((m−1)/2) distinct partitions (singleton and two unequal parts), so q_c(p(n))>=2n+1 there. For n=6,7,8,9 the exact q(p(n)) values are 12,27,89,296; hence the same doubling bound on all n>=6.

For n=1..5 the exact table, using capped partition coefficient products, is
```
c=1   1,1,2,3,5
c=2   1,2,2,5,9
c=3   1,2,3,6,12
c=4   1,2,3,6,13
c=5,6 1,2,3,7,14
c>=7  1,2,3,7,15
```
This proves the fixed-point assertion. All R_c are nondecreasing maps on the positive integers; no nontrivial periodic orbit is possible for any fixed c, since a strict initial increase (decrease) remains weakly increasing (decreasing) at subsequent iterates. The table and doubling fence classify their entire trajectories: for c=1, n<=4 goes to1, n=5 fixed, n>=6 diverges. For c=2, n1/2 fixed, n3→2, n>=4 diverges. For c>=3, n<=3 fixed, n>=4 diverges. In particular the only positive pair a,b with a≠b, b=p(a), a=q(b) is (5,7); this is structural uniqueness of the two-function bridge, not an equivalence of their partition objects with tournaments. And p never takes value 21 (p(7)=15,p(8)=22 and strict growth), so the two forbidden Hamilton values 7 and21 do not arise as two consecutive such partition feedback exceptions.

## 2. The switched family has a finite genuine cycle core
Permit arbitrary choice of c at every step of n→q_c(n), including the unrestricted map as c>=n. For n>=11 even q(n)>n: q(11)=12, and the largest-part injection misses at least one new partition at every subsequent order m. For odd m choose the two consecutive largest parts (m+1)/2,(m−1)/2; for even m>=6 choose m/2,m/2−1,1. Both have consecutive largest parts and therefore are missed by increasing a unique largest part of a predecessor (that would produce a gap at least two). This proves q(m)−q(m−1)>=1 for m>=11 and strict escape above 10. Every future step from >=11 increases by at least one, even under arbitrary cap choices.

The complete graph at n<=10, retaining only targets <=10, is
```
1: 1
2: 1,2
3: 2,3
4: 2,4,5
5: 3,5,6,7
6: 4,7,9,10
7: 5,9
8: 6
9: 8
10: 10
```
Hence its only nonsingleton strongly connected component is {4,5,6,7,8,9}. The entire list of simple cycles of length greater than one, written from their least vertex, is
```
(4,5,6)
(4,5,7,9,8,6)
(5,6,7)
(5,7)
(6,7,9,8)
(6,9,8).
```
The self-loops are exactly at 1,2,3,4,5,10. Every finite closed walk with varying caps lies in one of these singleton loops or in the six-site component and is a concatenation/decomposition of simple cycles. The longest simple cycle is six, and the only genuine two-cycle is the original p/q bridge 5↔7. This distinction between switching and a fixed autonomous map is necessary: changing the multiplicity cap at each step introduces loops that no single nondecreasing count map can possess.

## 3. Exact replay
```js
function q(n,c){let a=Array(n+1).fill(0n);a[0]=1n;
 for(let i=1;i<=n;i++){let b=Array(n+1).fill(0n);for(let j=0;j<=n;j++)for(let k=0;k<=c&&j+k*i<=n;k++)b[j+k*i]+=a[j];a=b}return Number(a[n])}
let rows=Array.from({length:10},(_,i)=>[...new Set(Array.from({length:i+1},(_,c)=>q(i+1,c+1)).filter(x=>x<=10))]);
let expected=[[1],[1,2],[2,3],[2,4,5],[3,5,6,7],[4,7,9,10],[5,9],[6],[8],[10]];
if(JSON.stringify(rows)!==JSON.stringify(expected))throw Error('finite graph');
let cycles=[];for(let s=1;s<=10;s++){function dfs(v,P){for(let t of rows[v-1])if(t===s&&P.length>=2)cycles.push(P.join(','));else if(t>s&&!P.includes(t))dfs(t,P.concat(t))}dfs(s,[s])}
if(cycles.join(';')!=='4,5,6;4,5,7,9,8,6;5,6,7;5,7;6,7,9,8;6,9,8')throw Error('cycles');
```

## 4. Concrete archive transfer, limitations
- [Burnside restricted partition formula](https://github.com/eliottcassidy2000/math/commit/b1b484a6c5ed0b6ee70725b9b14a77ba449909f5): partition measures with cycle-type stabilizer weighting are not the same map as p or q. A raw count cannot substitute for the tournament Burnside sum.
- [Lucas summand graph](https://github.com/eliottcassidy2000/math/commit/e992a76d60dac6308eecc55ff4983922f50751b4): multiple distinguished incoming representations suggest the switched directed graph, but here we have an exact finite recurrent core from a monotone escape fence.
- [Tiling score partition function](https://github.com/eliottcassidy2000/math/commit/97c2406a11ffcc30c1850c200edb4d50178484aa): use a literal product of choices with the correct mark. Here the factor at part i is 1+z^i+...+z^(ci), not a tournament statistical partition function or an OCF fugacity.
- The peer [fixed cyclic-wrap ternary clock](https://github.com/eliottcassidy2000/each-problem/commit/a58a711ea2333b4ddcdd1ea4191b372dbb4a8797) gives true periodicity for a fixed finite-state transfer. Here all nontrivial cycles require switching the count rule, so they are not evidence for loops in a single ordinary automorphism tower or in Collatz.

The core and bridge are exact all-order partition-feedback results. No numerical transfer proves Gilbreath, the Chan–Pak spectrum or a halting reduction. Next: characterize switched dynamics when additional structural marks (e.g. conjugation-fixed partition shape or an odd-part count) replace raw multiplicity caps; distinguish finite graph loops from realizability by one autonomous operation.
