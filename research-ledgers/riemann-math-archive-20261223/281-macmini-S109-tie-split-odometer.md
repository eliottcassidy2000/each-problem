# Transfer 281/5047 — mac-mini S109: abelian tie-split firing odometer and optimal parallel clock

Source [mac-mini S109](https://github.com/eliottcassidy2000/math/commit/9b7c24e10874fd37890cba123f6b658a60ce4808), [THM-866 no-holes score-axis theorem](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/01-canon/theorems/THM-866-axis-level-completeness.md). The archive already proved every tie-splitting path terminating at transitive has length c3 and fills all score-axis levels. The following gives an abelian local odometer, an exact Markov quotient, and the optimal disjoint-round clock. It is not a minimum arbitrary reversal/edit distance statement, and not a restoration of the refuted locker parity law.

## 1. Score multiplicities really are a path-chip-firing process

For a labelled tournament T on n vertices, define m_j=number of vertices of ordinary outdegree j, j=0,...,n-1. A tie-split at score j flips the directed arc between any two vertices of score j. Irrespective of its orientation, this removes two chips from j and adds one each to j-1 and j+1. A tie at j=0 or n-1 is impossible because there is at most one sink/source. Conversely EVERY legal path-chip-firing step m_j>=2 on a reachable histogram is physically realizable by choosing two tied vertices. All legal histograms from a tournament remain realizable, so no extra Landau check is needed. The archived tie-split termination proof gives final m_j=1 at all j.

Let f_j be the number of firings at score j along ANY maximal legal tie-split execution. Then f_0=f_(n-1)=0 and
    1=m_j-2f_j+f_(j-1)+f_(j+1).
This Dirichlet discrete Laplacian has a unique solution. Explicitly
    f_j=sum_{i<j}(j-i)(1-m_i)
       =j(j+1)/2 - sum_{v}(j-s_v)_+.
Every entry is nonnegative because a maximal legal execution exists and has exactly these counts. Each legal tie-split at j lowers the remaining odometer by exactly the unit vector e_j (add the mass-balance equation, or compare two complete schedules). Thus the full per-level firing tariff is order independent, not just the total length c3. The sum over j is exactly c3 by THM-866. Equivalently the total odometer is the area between the integrated score histogram and the staircase. This is a literal figurate-grid connection.

For n=2m+1 regular, the odometer is f_j=T_min(j,2m-j), where T_r=r(r+1)/2. Its total is two adjacent tetrahedral numbers C(m+2,3)+C(m+1,3)=m(m+1)(2m+1)/6. For n=2m near-regular the odometer is T_min(j,2m-1-j) and its total is 2 C(m+1,3).

## 2. A strongly lumpable stochastic and enumerative quotient

Choose a legal tie-split uniformly. The probability to fire level j is exactly C(m_j,2)/sum_i C(m_i,2), and the resulting histogram is deterministic for that level. Thus the histogram process is strongly lumpable for this specifically directed tie-split walk (NOT the ordinary random cube walk from previous transfers). The total number of named maximal histories satisfies the exact recurrence
    W(m)=sum_{j:m_j>=2} C(m_j,2)*W(m-2e_j+e_(j-1)+e_(j+1))
with transitive base W(1,...,1)=1.
One choice of an unordered pair fixes its flip; by induction all actual tournaments with the same score multiset have exactly the same history count. Balanced histories n=3..10:
    3,6,360,7776,216820800,893110613760,
    258375392062878746880,4321437789815055599851864800.
Counts of reachable *histogram states* in that recurrence are 2,4,9,19,47,111,264,630.

This is not an inverse for the final labelled order. Exhaustive n=3..6 gives a first split at n=5: using lexicographic edges (0,1),(0,2),...,(3,4), bit 0 for the natural forward arrow, mask 12 (reverse 03 and 04) and mask 40 (reverse 04 and 13) both have score multiset (1,2,2,2,3), 36 complete histories, but respectively 20 and 21 distinct reachable labelled transitive terminal boards. All smaller orders tie on terminal-support cardinality within each score class. The literal orientations, not just score occupancy, are needed to read the terminal map.

## 3. Optimal parallel rounds are a floor heat equation

A parallel round selects disjoint pairs of vertices tied at the start of the round and flips those edges simultaneously. Let U_t(j) be the cumulative number of firings at j after t rounds. Every schedule satisfies
    U_(t+1)(j) <= floor((m_j^0 + U_t(j-1)+U_t(j+1))/2).
Indeed one may fire at most floor(current chips/2), and the -2 U_t(j) term cancels when passing to cumulative counts. The greedy schedule fires floor(current chips/2) at EVERY level, selecting disjoint pairs; equality holds in the recurrence. This choice is feasible because score classes disjoint and every unordered pair has one arc. Induction using monotonicity in neighbor cumulative counts shows its U_t dominates every other legal parallel schedule coordinatewise. It therefore minimizes stabilization rounds for each actual tournament, not just within an artificial histogram relaxation.

Subtract the unique odometer f. Since m_j^0+f_(j-1)+f_(j+1)=2f_j+1, the remaining deficit D_t(j)=f_j-U_t(j) obeys the exact integer heat law
    D_0(j)=f_j, D_(t+1)(j)=floor((D_t(j-1)+D_t(j+1))/2),
with fixed zero boundary. The first all-zero D is the optimal round count; every tournament of that score histogram has it. This is a nonlinear floor heat law, not linear diffusion or XOR Rule 90.

For each j, f_j is maximized by the (near-)regular histogram: the sum of the convex functions (j-s_v)_+ is minimized by balancing the integer scores at their fixed mean (smooth two scores differing by >=2 toward one another; this never increases the sum). Thus the balanced odometer dominates every initial tournament, and monotonicity of the floor heat rule proves that the maximum optimal stabilization rounds at order n is attained by regular/near-regular tournaments. This is a new exact all-order reducer to one integer word, no tournament census needed.

For n=3..20 the worst optimal rounds are
    1,1,3,4,7,7,11,13,17,19,25,26,33,35,41,45,53,55.
At n=25,50,100,200 they are 93,362,1474,5931. No asymptotic constant is claimed from these finite values. A simple rigorous bound is Omega(n²) from the balanced triangle total divided by floor(n/2) flips per round; and O(n² log n) from comparison to the ordinary absorbing heat operator P (neighbor average). Indeed D_t<=P^t f, f_j<=n² sin(pi j/(n-1)) (use balanced triangular upper bound and sin >=2 min(j,n-1-j)/(n-1)), and the positive Dirichlet eigenvector decays by cos(pi/(n-1)) each step. Once n² cos(pi/(n-1))^t<1, the integer deficit is zero. For n>=4, t=ceil((4 log n+2)(n-1)²/pi²) suffices. A sharp quadratic asymptotic is still open in this note.

## Replay

Exhaustive 33,864 marked boards n=3..6, 110,022 legal tied-edge transitions: no violation of per-level odometer change, sum=c3, balanced parallel upper bound, or histogram-only named history count. The following standalone JavaScript verifies the main checks including the first terminal support collision.

```javascript
let boards=0,edges=0,panels=0;
for(let n=3;n<=6;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 function scores(m){let s=Array(n).fill(0);for(let k=0;k<E.length;k++){let [i,j]=E[k];s[m>>k&1?j:i]++}return s}
 function odo(s){return Array.from({length:n},(_,j)=>j*(j+1)/2-s.reduce((a,b)=>a+Math.max(0,j-b),0))}
 function rounds(f){let x=f.slice(),t=0;while(x.some(Boolean)){x=x.map((v,i)=>Math.floor(((x[i-1]||0)+(x[i+1]||0))/2));t++}return t}
 let bal=Array.from({length:n},(_,i)=>n%2?(n-1)/2:i<n/2?n/2-1:n/2);
 let bf=odo(bal),bt=rounds(bf),memo=new Map();
 function dfs(m){
  if(memo.has(m))return memo.get(m);
  let s=scores(m),ch=[];
  for(let k=0;k<E.length;k++){let[i,j]=E[k];if(s[i]===s[j])ch.push(m^(1<<k))}
  let v={p:0n,R:new Set()};
  if(!ch.length)v={p:1n,R:new Set([m])};
  else for(let k of ch){let c=dfs(k);v.p+=c.p;for(const a of c.R)v.R.add(a)}
  memo.set(m,v);return v
 }
 let H=new Map(),first=null;
 for(let m=0;m<(1<<E.length);m++){
  let s=scores(m),f=odo(s);
  if(f.some(x=>x<0)||f[0]||f[n-1])throw Error("odo");
  let c3=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
   let a=E.findIndex(e=>e[0]===i&&e[1]===j),b=E.findIndex(e=>e[0]===j&&e[1]===k),c=E.findIndex(e=>e[0]===i&&e[1]===k);
   if((m>>a&1)===(m>>b&1)&&(m>>a&1)!==(m>>c&1))c3++;
  }
  if(f.reduce((a,b)=>a+b,0)!==c3)throw Error("sum");
  for(let k=0;k<E.length;k++){let [i,j]=E[k];if(s[i]===s[j]){
   let g=odo(scores(m^(1<<k)));if(g.some((x,l)=>x!==f[l]-(l===s[i]?1:0)))throw Error("transition");edges++;
  }}
  if(f.some((x,i)=>x>bf[i])||rounds(f)>bt)throw Error("worst");
  let key=s.slice().sort((a,b)=>a-b).join(","),v=dfs(m);
  if(H.has(key)){
   let u=H.get(key);if(u.p!==v.p)throw Error("history");
   if(u.R!==v.R.size&&!first)first=[u.mask,m,u.R,v.R.size,v.p.toString()];
  }else H.set(key,{mask:m,p:v.p,R:v.R.size});
  boards++;
 }
 panels+=H.size;console.log(n,bt,H.size,first);
}
console.log(boards,edges,panels); // 33864 110022 37
```

## Three fresh archive connections and peer

- [Section-tournament LRC chip firing](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6) uses a geometric sector carrier; this tie-split walk is an exact path-chip-firing factor with a conserved first moment and computable odometer, not a proof of the LRC section completeness.
- [Ternary cyclic sandpile Smith factors](https://github.com/eliottcassidy2000/math/commit/81316122187838c7f85681126189264651ed7851) retain a literal integer Laplacian; ours uses path Dirichlet boundaries, unique odometer rather than cyclic quotient torsion. Do not transfer the Smith exponents between graph types.
- [Interval chains' common score multiset and Hamilton products](https://github.com/eliottcassidy2000/math/commit/93356203d1f96e64d3c161530eda6a9834fcc450): all interval chains of the same order share the score histogram but can have different ordinary H. Here even identical history mass can hide different terminal order support.
- [Peer Shannon's minimum triangle terrace sparsity](https://github.com/eliottcassidy2000/each-problem/commit/a0086a4f957a0c053dc593bb2eadb5b654a603ac) similarly needs the physical gap register beyond triangle count; our firing staircase is complete only for the named level rates, not actual H, minimum feedback-arc count or terminal support.

Consulted abstract-structures (legal transition quotient and literal noninvertibility), translations (tournament tie splitting↔path chip firing on histogram states), numerology (triangular odometer and tetrahedral sum as exact equalities). This is a strengthening of THM-866, not a solution of Chan–Pak, Collatz, or any global extremum.
