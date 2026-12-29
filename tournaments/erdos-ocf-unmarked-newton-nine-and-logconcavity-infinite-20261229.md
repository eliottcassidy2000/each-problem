# Supplemental to Transfer 394: sharp first Newton failure and infinite log-concavity failure

This supplements the [marked Lorentzian criterion and low-order univariate proof](https://github.com/eliottcassidy2000/each-problem/commit/9bc4be1c4be9d70a7b1d6db45e585cb61e4f3b0a). The earlier random sample failed to find a counterexample; a sparse deterministic construction does so. This is a theorem about the *unmarked* odd-cycle collection polynomial, not about unrestricted Chan–Pak.

## The construction and exact generating polynomial

Take m+2 ordered directed 3-cycles, m≥0. Label the vertices of block i by 3i,3i+1,3i+2 with directed triangle in that order. Orient all cross arcs from earlier to later blocks except reverse the arc from 0 of block 0 to 3(m+1) of the last block. Let P_m(x) count vertex-disjoint collections of literal directed simple odd cycles modulo cyclic rotation by number of cycles.

A collection containing no mixed-block cycle packs any subset of the local triangles, yielding (1+x)^{m+2}. Any mixed cycle must use the unique reversed edge, hence at most one mixed cycle can occur. Cutting it there leaves a forward path from 0 to 3(m+1). In each end block, the path has 1,2,3 vertices with one possibility of each length (beginning or ending at the prescribed vertex); each middle block has 1 empty, 3 one-vertex, 3 two-vertex and 3 three-vertex paths. Independently, an unused middle block may instead carry a local triangle of weight x. End blocks always meet the mixed path and cannot carry extra triangles. The count at plus parity is 3²(10+x)^m, with parity on the number of mixed-cycle vertices; at minus parity the two end signs are (−1)² and the middle signed path count is 1−3+3−3+x=x−2. Selecting odd parity and adding the mixed cycle's weight x gives
\[
 P_m(x)=(1+x)^{m+2}+\frac{x}{2}\left[9(10+x)^m-(x-2)^m\right].
\]
All counts retain actual cycles, not just supports.

At m=1 the tournament has nine vertices:
\[
 P_1=1+49x+7x^2+x^3.
\]
Newton's necessary inequality is 7²≥3·49, which fails. All smaller tournaments have α≤2 and their independence polynomial is real-rooted by the Mantel argument in Transfer 394. Thus nine is the exact first order for Newton failure. At m=2 (twelve vertices),
\[
 P_2=1+452x+98x^2+8x^3+x^4.
\]
Even ordinary log-concavity fails, 8²<98. We do not assert that twelve is the smallest ordinary failure among all tournaments.

## Stronger all-rung theorem

For every m≥1 the Newton inequality fails, and for every m≥2 at least one ordinary log-concavity inequality fails.

For Newton, the top three coefficients descending from degree m+2 are 1, m+6, binom(m+2,2)+46m. After clearing the Newton denominator, the defect is
\[
 (m+1)(m+6)^2-2(m+2)\left[\binom{m+2}{2}+46m\right]
 =-84m^2-144m+32<0.
\]

For ordinary log-concavity, write N=m+2, A_k=[x^{N-k}]P_m, L_k=(9·10^{k-1}−(−2)^{k-1})/2. Then A_0=1 and
\[
 A_k=\binom Nk+\binom m{k-1}L_k\quad(k\ge1)
\]
with the second term zero out of range. For 2≤m≤69 the top defect is exactly (m−1)(m−70)/2<0.

For a compact all-height proof of the remaining range, first verify the finite intervals in the table. Put D_k=A_k²−A_{k-1}A_{k+1}, and form the integral polynomial T_k=((k+1)!)² D_k; coefficients in ascending m powers are:
| k | interval [a,b] | T_k coefficients |
|---|---|---|
|1|2..69|140, −142, 2|
|2|70..2129|36, 51732, 40821, −6408, 3|
|3|2130..43510|0, −864720, −10961600, 2905500, 9095644, −174252, 4|
|4|43511..299999|0, 0, −3773428540, 5410343540, 2626443145, −6339838300, 2080105390, −3625240, 5|

For each table row, every coefficient of the degree-2k polynomial
\[
 (1+t)^{2k}T_k((a+bt)/(1+t))
\]
is strictly negative. These signs are certified by the explicit binomial convolution below; therefore T_k<0 on the whole closed interval (the endpoints also follow from the constant and leading coefficients). This reduces the finite portion to four small polynomial sign tests, rather than 300,000 enumerated boards.

For m≥300000 let q_k denote the mixed/base coefficient ratio:
\[
 q_k=\frac{k(N-k)}{N(N-1)}L_k,\qquad A_k=\binom Nk(1+q_k).
\]
Select the first k with q_k≥1. Since q_5≤224960/(m+1)<1 and q_j increases for 1≤j≤floor(m/2), we have k≥6. Also q_{floor(m/2)}>1 (the prefactor is >1/5, and L is increasing exponentially), so k≤floor(m/2). For j≥5, 9.9<L_{j+1}/L_j<10.1 follows immediately from L_j's two powers. In the stated k range this yields q_k/q_{k-1}≤13 and q_{k+1}/q_k≥9 (the factor (N-j-1)/(N-j) is at least 1−2/m). Thus 1≤q=q_k≤13, q_{k-1}≥q/13 and q_{k+1}≥9q. Consequently
\[
 \frac{(1+q_{k-1})(1+q_{k+1})}{(1+q)^2}
 \ge 1+\frac{(92q-4q^2)/13}{(1+q)^2}
 \ge 1+\frac{40}{196}.
\]
The last inequality uses q≤13 and q/(1+q)^2≥13/196 on [1,13]. In contrast, the binomial base log-concavity ratio is
\[
 \frac{\binom Nk^2}{\binom N{k-1}\binom N{k+1}}
 =\frac{k+1}{k}\frac{N-k+1}{N-k}
 \le\frac76(1+2/m)<1+\frac{40}{196}.
\]
Coefficient curvature therefore reverses: A_k²<A_{k-1}A_{k+1}. This proves the ordinary claim at every rung m≥2.

## If cycle supports are merged

Even that alternative convention fails. In each middle triangle only the full support has three literal paths; counting once gives 8 choices with signed count zero. End supports remain unique. The support-packed polynomial becomes (1+x)^{m+2}+x[9(8+x)^m−x^m]/2. At nine/twelve vertices the coefficients are respectively (1,39,7,1) and (1,292,78,8,1), so the same two failures at these orders persist. The actual OCF counts literal cycles, so this is a robustness check, not a redefinition.

## Replay

Use the following exact finite sign certificate; coefficient lists in the table are T_k:
~~~js
const rows=[
 [1,2,69,[140,-142,2]],
 [2,70,2129,[36,51732,40821,-6408,3]],
 [3,2130,43510,[0,-864720,-10961600,2905500,9095644,-174252,4]],
 [4,43511,299999,[0,0,-3773428540,5410343540,2626443145,-6339838300,2080105390,-3625240,5]]
];
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
const mul=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c};
const pow=(a,d)=>{let r=[1n];while(d--)r=mul(r,a);return r};
const sc=(a,s)=>a.map(x=>x*s);
const fac=n=>{let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x};
const L=k=>(9n*10n**BigInt(k-1)-(-2n)**BigInt(k-1))/2n;
function poly(k,den){let a=[1n];for(let i=0;i<k;i++)a=mul(a,[BigInt(2-i),1n]);a=sc(a,den/fac(k));if(k){let b=[1n];for(let i=0;i<k-1;i++)b=mul(b,[-BigInt(i),1n]);a=add(a,sc(b,L(k)*den/fac(k-1)))}return a}
for(let [k,a,b,expected] of rows){
 let den=fac(k+1),P=add(mul(poly(k,den),poly(k,den)),sc(mul(poly(k-1,den),poly(k+1,den)),-1n));
 if(P.some((x,i)=>x!==BigInt(expected[i])))throw Error("polynomial");
 let Q=[0n],d=2*k;
 for(let i=0;i<P.length;i++)Q=add(Q,sc(mul(pow([BigInt(a),BigInt(b)],i),pow([1n,1n],d-i)),P[i]));
 if(Q.some(x=>x>=0n))throw Error("interval sign");
 console.log(k,Q.map(x=>x<0n?"-":"+").join(""));
}
~~~

The graph is strong for all m (every block can reach the last and the last can return to the first). The sparse single reversed edge creates exponentially many overlapping long cycles without sustaining corresponding top-degree disjoint collections. This gives the physical mechanism the marked criterion alone did not establish.
