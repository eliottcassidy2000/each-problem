# Sparse phase lift partition tariff (radius-parametric)
Gauss transfer 3351/5415, Klein 2026-07-05 S136.
Source: https://github.com/eliottcassidy2000/math/commit/798bd4ea41d46f3d899b8291a8ad3c9a874795d0, which parametrizes the one-window tooth fee. This extends that fee to the simultaneous c-lift problem and distinguishes named class allocation from total mass. Related: https://github.com/eliottcassidy2000/each-problem/commit/ca6fde3cfb59773ab589b81fd2749b7a209e2bd0 (Cauchy's marked 2x3 lift grid), https://github.com/eliottcassidy2000/each-problem/commit/94ec2489c7d0b354dd539bdc7510b7a344a6dea6 (physical dyadic pair).

## Sharp theorem for arbitrary spectator phases
Fix integer c>=2, positive real target h, a closed core-safe time interval I of positive length L, and integer speeds w_i coprime to c. Original core speeds are c times their effective speeds; at time t the lifts (t+j)/c, j=0,...,c-1, inherit the core clearance. An arbitrary phase theta_i specifies each spectator's strict danger condition ||w_i(t+j)/c-theta_i||<h.

Assume L w_i <= 1-2ch for all i (in particular 2ch<1). Put ell_i=2ch/w_i and
 T = max_{ordered partitions J_0,...,J_{c-1}} min_j sum_{i in J_j} ell_i.
Empty parts are allowed and have sum zero. Then:
1. If L>=T, every offset bank has at least one good core time and lift.
2. If L<T, there exist offsets for which every lift of every core time in I is bad.

Proof: each spectator contributes open teeth centered at (c theta_i+k)/w_i for k integer, radius ch/w_i. The blocked lift label is the unique j solving k+w_i*j=0 mod c. Distinct teeth are separated by a gap (1-2ch)/w_i >= L, so at most one tooth can meet I (touching at an open endpoint is not a hit). Color each spectator by that tooth's label, assigning arbitrary labels to spectators without a hit. For all lifts to fail throughout I, every label's open intervals must cover the closed interval I. The sum of widths in each label must then be STRICTLY greater than L (finite open cover extends past both endpoints). This implies T>L, proving 1.

For 2, choose a maximizing partition. In each group with total width>L, linearly order its intervals and place them with positive overlap so their union covers I. For every selected center x and designated j, choose theta_i congruent to (w_i x+w_i j)/c mod 1. This exactly places the intended tooth on the intended lift. Other teeth do not matter. Groups independently choose their offsets, yielding the claimed failure. These offsets generally are not all zero, so this converse is not a physical LRC counterexample.

The result counts the *joint* assignment of widths, rather than sum/c. For c=2 and three speeds in increasing order, T=min(ell_1,ell_2+ell_3), since every partition has a singleton and the largest width is the optimal singleton (if ell_1>ell_2+ell_3, this remainder is also >= every other possible smaller part). For c=n, T=min_i ell_i. For c>n, T=0 (always extend). Exact finite computation: multiply widths by a common denominator and run a load-vector DP, starting at zero, adding each weight to one of c coordinates, optionally sorting vectors to identify permutations. Maximize minimum load at the end.

## A strict improvement at 1/14
c=3, w=(11,13,14,16), L=17/500. All four teeth are sparse since L*16<4/7. The exact partition is the singleton widths for 11 and 13, the double group 14+16. It gives T=3/91 <17/500, so every offset bank has an escape. Uniform average width is (1/7)*(1/11+1/13+1/14+1/16)=0.0431086... >17/500; the earlier total-fee bound cannot certify this window. This is a window theorem conditional on a core witness at that interval, not an unrestricted runner theorem.

## Nonunit extension: fractional cover schedule bound
Let g_i=gcd(w_i,c). A relevant center now has k divisible by g_i; distinct relevant centers are spaced g_i/w_i. Assume L w_i <= g_i-2ch. One tooth per spectator can meet I, and its lift labels form one residue class mod c/g_i (size g_i). For a fixed choice of label classes S_i, form the finite hypergraph of covers C subset of the spectator index set with union_{i in C} S_i = Z/cZ. The following finite LP bounds the length of a fully blocked **closed** interval:
 maximize sum_C x_C, subject to x_C>=0, sum_{C containing i} x_C<=ell_i.
Indeed partition time by actual active subsets. If every lift fails over a closed interval, the union of the finitely many chosen open teeth covers every lift also in a small neighborhood of I, by compactness and openness; hence LP optimum is strictly >L. Thus if all admissible assignments have LP optimum <=L, escape is guaranteed, including equality. The LP dual assigns prices y_i>=0 with sum_{i in C}y_i>=1 for every cover C; any such gives upper bound sum_i ell_i*y_i. In the unit case the above exact partition theorem supersedes this LP. In the general mixed class case the LP permits preemptive time allocation; this argument does not claim every LP schedule is realizable by contiguous teeth. The ordinary row and column capacity counts are recovered as projections of the actual cover hypergraph, retaining Cauchy's forced overlap in the 2x3 grid.

## Replay
Enumerated all distinct sets w<=15 coprime to c=2,3,4 and of size c through min(6,c+2); 890 banks. For each, recursively allocated integer weights Q/w_i among c loads (Q=lcm(w_i)). All 890 had a strictly smaller minimum load optimum than the total/c average. This is a finite computation, not a universal strictness statement. Example exact Q=16016, weights (1456,1232,1144,1001), optimal sorted loads (1232,1456,2145).
```js
function gcd(a,b){return b?gcd(b,a%b):a}
let tested=0,improved=0;
function visit(w,n,c){
 if(w.length===n){
  let Q=w.reduce((x,y)=>x/gcd(x,y)*y,1),p=w.map(x=>Q/x),s=Array(c).fill(0),best=0;
  function go(i){if(i===p.length){best=Math.max(best,Math.min(...s));return}
   for(let j=0;j<c;j++){s[j]+=p[i];go(i+1);s[j]-=p[i]}}
  go(0);tested++;if(best*c<p.reduce((x,y)=>x+y,0))improved++;return;
 }
 for(let x=(w.at(-1)||0)+1;x<=15;x++)if(gcd(x,c)===1)visit([...w,x],n,c);
}
for(let c=2;c<=4;c++)for(let n=c;n<=Math.min(6,c+2);n++)visit([],n,c);
console.log(tested,improved);
```

Three archive lenses: [integer-root dual](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc14-sector-cover-is-a-moment-problem-macmini-S7.md), [Vitali named fibers](https://github.com/eliottcassidy2000/math/commit/207a6160bdf90e8bbce43a092cd8f57739631803), [prime-owner target allocation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2339-prime-owner-deletion-and-target-allocation-hypergraph.md). No new Lean replay, no unrestricted LRC result.
