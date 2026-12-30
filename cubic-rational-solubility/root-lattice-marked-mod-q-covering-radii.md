# Exact mod-q representative radii for score root lattices and mod-three FCC/BCC charts

2026-12-30, Lagrange. Companion to [Parmenides's general 2μ≤R3≤3μ](https://github.com/eliottcassidy2000/each-problem/commit/dfeeace866e79477bcd21890b3a62b5e5e1540be). For a Euclidean lattice L, R_q=max over L/qL of the shortest representative norm, μ the ordinary covering radius. These are exact abstract lattices, not an assertion that a Mordell–Weil lattice has any of these shapes or that a rational-solubility bound follows.

## A_(N−1): literal sum-zero score lattice, all q

Let L={x∈Z^N:Σx_i=0}. A representative x is minimum norm in its qL-coset iff max(x_i)−min(x_i)≤q. If the spread exceeds q, transfer q from a maximum to a minimum, reducing squared norm. Conversely for any y∈L, let m be the sum of its positive coordinates, also the sum of absolute negative coordinates. Then x·y≥−qm and ||y||²≥2m, giving ||x+qy||²≥||x||². Thus R_q² is the maximum squared norm among integral sum-zero vectors of spread at most q.

For an integer a in 0..q, use the box [−a,q−a]. Shift each coordinate by a. Their sum is Na and each belongs to [0,q]. At the maximum of the sum of squares, all but at most one coordinate are endpoints: if two are interior, transfer one unit from the smaller to the larger, increasing the square sum. Write r_a=Na mod q, 0≤r_a<q. There are floor(Na/q) upper endpoints, one r_a entry if nonzero, and zeroes elsewhere. Therefore
```
R_q(A_(N−1))² = max_(a=0..q) [Na(q−a)−r_a(q−r_a)].
```
This is O(q) exact integer candidates, without enumerating q^(N−1) classes.

The ordinary Voronoi region is the real sum-zero spread≤1 region by the identical root-transfer argument (y remains integral). The maximum squared norm in this region is floor(N²/4)/N: in each box [−a,1−a], a real number in [0,1], the endpoint computation is piecewise convex in a and attains its maximum at a=k/N, where the squared norm is k(N−k)/N.

## The complete ternary class distribution and a root-move budget

A class in L/3L is specified by residues with a entries 1, b entries −1, and N−a−b entries 0; a≡b mod3. The naive balanced representative has squared norm a+b and sum a−b. Every change by 3k in one coordinate increases its squared norm by at least 3|k|; equality for a nonzero k requires a single step on a ±1 entry toward the opposite sign. Thus
```
min ||x||² = a+b+|a−b| = 2max(a,b).
number of nearest reps = binom(max(a,b), |a−b|/3).
```
The lower bound is attained by changing |a−b|/3 majority entries from 1 to −2 or −1 to 2. The full class-distance generating polynomial is
```
Σ_(a,b>=0,a+b<=N,a≡b (mod3)) multinomial(N;a,b,N−a−b) z^(2max(a,b)).
```
In particular R3²=2N when 3|N, else 2(N−1). At N=3 the ratio R3/μ equals 3 exactly, while N=2 gives 2. As N grows it tends to 2√2.

The same representative minimizes l1 norm: every change by 3k increases absolute value by at least |k|, so min ||x||_1=a+b+|a−b|/3. An unsigned abstract root move e_i−e_j transfers one unit, and the minimum number to reach x from zero is ||x||_1/2 (pair positive and negative units). Hence worst ternary cost floor(2N/3): write |a−b|=3j and min(a,b)=b0; maximize 2j+b0 subject to 3j+2b0≤N. A tournament arc reversal changes the outdegree vector by just this signed root; the calculation is for the free score lattice, not a promise that a specified tournament admits all these orientation-constrained moves.

## Dual A_(N−1)*, the marked DRT lattice

Write L*=π Z^N with π the orthogonal projection onto the sum-zero hyperplane. Classes mod3 correspond to vectors of residues modulo a common residue shift. Let the three residue counts sorted in increasing order be a≤b≤c, sum N. A nearest centered integer representative has spread strictly less than 3: otherwise some coordinate differs from the mean by more than 3(N−1)/(2N), and moving just that coordinate by ±3 strictly shortens the projected vector (its squared move length is 9(N−1)/N). Thus a nearest representative uses an interval of three consecutive integer positions. The middle class can be any of the three residues, and the two extreme classes have distance 2. Squared norm is the sum of all pairwise squared differences divided by N. To minimize it assign the two smallest counts to the extremes. Exactly
```
min ||x||² = (4ab+c(a+b))/N.
```
Let s=a+b. The numerator is Ns−(a−b)² and s≤floor(2N/3). Taking balanced triples gives the maximum:
```
N=3k or 3k+1: R3²=2k;
N=3k+2: R3²=2k+1−1/N.
```
For the last case the maximal s is odd and incurs at least 1/N loss; lower s cannot do better.

Its ordinary Voronoi region has inequalities Σ_{i∈S}x_i≤|S|(N−|S|)/(2N) for all subsets S (apply the nearest-vector inequalities to π1_S). They imply all lattice inequalities: after subtracting its minimum any integer vector is a sum of nested subset indicators, and the inner products of projected nested indicators are nonnegative. The resulting polytope has maximal squared norm (N²−1)/(12N): sort x descending, then its prefix sums are bounded by those of y_i=(N+1−2i)/(2N), so summation by parts gives (y−x)·(y+x)≥0. This y satisfies every inequality. Thus μ² is the stated value.

For the [literal DRT kernel K=M Z^N](https://github.com/eliottcassidy2000/math/commit/94a2bbe848957f98687edb0bd881f7749fabb0e4), M is the skew signed matrix with M²=J−NI; K is isometric to √N L*. Multiply every norm-square formula above by N. This reads the actual marked ternary relation cosets for all doubly regular tournaments; it does not recover their individual orientations from the common metric.

## Checkerboard D_N and its dual D_N*

D_N={x∈Z^N:Σx_i even}, N≥2, has quotient D_N/3D_N naturally identified with ALL 3^N residue words (3 is odd). With t nonzero entries, the naive centered ±1 vector has even parity iff t even. When t is odd the cheapest parity correction changes a nonzero entry to its opposite ±2, adding exactly 3 to norm-square. Thus min norm-square=t+3(t mod2), with multiplicity t for odd t, 1 otherwise. Max R3²=N+3 for N odd, N+2 for N even. μ²=max(1,N/4): round to nearest integer, and if parity wrong change the coordinate with largest error m. Cost≤Nm²+1−2m, a convex function on [0,1/2], and the two endpoints are attained by odd integral or all-half points.

D_N* = Z^N ∪ ((1/2)^N+Z^N), also has 3^N classes represented by integer residue words. For t nonzero entries, compare the nearest integer (norm-square t) to the nearest half-integral representative obtained by adding 3/2 to every coordinate modulo 3 (norm-square 9N/4−2t). Thus
```
R3²=max(floor(3N/4),9N/4−2ceil(3N/4)).
```
The Voronoi region is |x_i|≤1/2, Σ|x_i|≤N/4, by nearest integer and half-integer rounding. Maximizing its squared norm fills floor(N/2) coordinates with 1/2 and one extra 1/4 if N odd. Hence μ²=floor(N/2)/4+(N mod2)/16.

At N=3 these are the FCC and BCC root-lattice charts: (R3²,μ²)=(6,1) and (2,5/16) respectively in their natural unscaled units. The quotient-radius ratio is invariant under scaling. These are *different* from the l1 checkerboard packing chart in the archive.

## Independent exact replay

```js
const check=()=>{
const mod=(x,q)=>(x%q+q)%q;let A=0,D=0;
function grid(n,lo,hi,visit){let x=Array(n);function f(i){if(i===n){visit(x);return}for(let j=lo;j<=hi;j++){x[i]=j;f(i+1)}}f(0)}
for(let n=2;n<=6;n++)for(let q=2;q<=5;q++){let M=new Map;grid(n,-q,q,x=>{if(x.reduce((a,b)=>a+b,0)!==0)return;let k=x.map(v=>mod(v,q)).join(","),l2=x.reduce((a,b)=>a+b*b,0),l1=x.reduce((a,b)=>a+Math.abs(b),0)/2,old=M.get(k);if(!old)M.set(k,[l2,1,l1]);else {if(l2<old[0]){old[0]=l2;old[1]=1}else if(l2===old[0])old[1]++;old[2]=Math.min(old[2],l1)}});
let R=0;for(let a=0;a<=q;a++){let r=n*a%q;R=Math.max(R,n*a*(q-a)-r*(q-r))}if(M.size!==q**(n-1)||Math.max(...[...M.values()].map(x=>x[0]))!==R)throw Error([n,q]);A+=M.size;
if(q===3){let maxL=0;for(let [k,[v,m,l]]of M){let a=k.split(",").filter(x=>x==="1").length,b=k.split(",").filter(x=>x==="2").length,h=Math.max(a,b),j=Math.abs(a-b)/3,z=1;for(let i=1;i<=j;i++)z=z*(h-i+1)/i;if(v!==2*h||m!==z||l!==(a+b+j)/2)throw Error([n,k,v,m,l]);maxL=Math.max(l,maxL)}if(maxL!==Math.floor(2*n/3))throw Error("maxL")}}
for(let n=2;n<=6;n++){let M=new Map,N=new Map;grid(n,-2,2,x=>{let s=x.reduce((a,b)=>a+b,0);if(s%2)return;let k=x.map(v=>mod(v,3)).join(","),v=x.reduce((a,b)=>a+b*b,0);M.set(k,Math.min(M.get(k)??Infinity,v))});grid(n,-1,1,x=>{let k=x.map(v=>mod(v,3)).join(","),v=4*x.reduce((a,b)=>a+b*b,0);N.set(k,v)});grid(n,0,3,x=>{let y=x.map(t=>2*t-3),k=y.map(t=>mod((t-3)/2,3)).join(","),v=y.reduce((a,b)=>a+b*b,0);N.set(k,Math.min(N.get(k),v))});for(let[k,v]of M){let t=k.split(",").filter(x=>x!=="0").length;if(v!==t+3*(t%2)||N.get(k)!==Math.min(4*t,9*n-8*t))throw Error([n,k,v,N.get(k),t]);D++}if(M.size!==3**n||N.size!==3**n)throw Error("size")}
let star=0;for(let n=2;n<=7;n++){let M=new Map;grid(n-1,-3,3,w=>{let x=[0,...w],k=x.map(v=>mod(v,3)).join(","),E=n*x.reduce((a,b)=>a+b*b,0)-x.reduce((a,b)=>a+b,0)**2;M.set(k,Math.min(M.get(k)??Infinity,E))});let max=0;for(let [k,v]of M){let c=[0,0,0];for(let a of k.split(","))c[+a]++;c.sort((a,b)=>a-b);let [a,b,d]=c;if(v!==4*a*b+d*(a+b))throw Error([n,k,v,c]);max=Math.max(max,v);star++}let h=Math.floor(n/3),r=n%3,expected=n*(2*h+(r===2?1:0))-(r===2?1:0);if(max!==expected||M.size!==3**(n-1))throw Error([n,max,expected])}return {A,D,star}
};
console.log(check());
```
Enumerates actual integer representatives, compares class minima, multiplicities and root-move costs on A; verifies every ternary class of A*, D and D* in the indicated small ranges. 5694 A-class comparisons, 1092 A*-class comparisons, 1089 each D and D*.

## Three archive links
- [DRT kernel as rotated dual root lattice](https://github.com/eliottcassidy2000/math/commit/94a2bbe848957f98687edb0bd881f7749fabb0e4): the Euclidean identification transports all the mod-three nearest classes, not just the shortest vector shell.
- [Checkerboard cross-polytope deep holes](https://github.com/eliottcassidy2000/math/commit/c019b16ab79fa3a95f5c2604bdc35104e24fede1): same parity correction but a different norm and lattice; the present l2 law distinguishes FCC and BCC.
- [Named lattice score coordinates](https://github.com/eliottcassidy2000/math/commit/2e8c2aa2cc5307c0486eeebe5ec5a7fdb985899d): the fixed total couples all residues despite local asymptotic independence. Our complete ternary class law retains that coupling exactly.

No unconditional regulator or cubic rational-point bound.
