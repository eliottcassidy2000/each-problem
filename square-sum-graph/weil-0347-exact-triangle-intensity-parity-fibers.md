# Square-sum graph triangle intensity: exact logarithmic constant and eight parity fibers

Transfer 347/5415, from [S147](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S147.md) and its [complete triangle parameterization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session147_square_sum_20261103/tripartitions/RESULTS.md). Let G_n have vertices 1,...,n and distinct edges x+y square. The source proves the first triangle at 30, the induced mod-four subgraphs, and the positive triangle chart. We extend this to its asymptotic triangle count and marked parity distribution.

**Theorem.** The number T(n) of unordered triangles satisfies
```
T(n) = C n^(3/2) + O(n),
C = [sqrt(2) log(2) - log(1+sqrt(2))]/3
  = 0.032961518816334766...
```
Each of the eight possible ordered vertex residue types modulo 4 has asymptotically exactly one eighth of the triangle mass, with O(n) error. For a marked ordered vertex triple x<y<z the list is
```
000, 001, 010, 100, 222, 223, 232, 322.
```
In particular exactly one quarter of the leading mass is all-even, and the two all-even types each carry one eighth. The two different 3+1 patterns are literal congruence classes, not abstract duality by naming.

## Lattice volume and error

By the source, choose distinct positive roots a<b<c, x=(a²+b²-c²)/2, y=(a²+c²-b²)/2, z=(b²+c²-a²)/2. Require a²+b²>c², z≤n, and a+b+c even. Scale roots by sqrt(n); call the resulting bounded region R. For fixed scaled a,b in [0,sqrt(2)], the available c length is
```
F(a,b)= 1[a<b] (min(sqrt(a²+b²),sqrt(max(0,2+a²-b²))) - b)_+.
```
Summing c in the prescribed parity class gives half its physical interval length plus O(1) for every integer a,b. The slices of F in either coordinate have uniformly bounded variation: prior to the a<b cutoff, both radical terms increase with a, while after subtracting b each decreases with b (clipping the negative part to 0). The cutoff adds at most one jump. Therefore ordinary one-dimensional mesh quadrature in each coordinate gives
T(n) = n^(3/2) vol(R)/2 + O(n). The same argument applies to a fixed residue class of each root modulo 4, with factor 1/64 rather than 1/2. Inclusivity at radical boundaries changes only O(n) lattice points.

Now use the inverse map from 0<x<y<z<1. The Jacobian of (x,y,z) with respect to (a,b,c) in absolute value is 4abc. Also a=sqrt(x+y), b=sqrt(x+z), c=sqrt(y+z). Symmetry of the resulting integrand gives
```
C = I/48,
I = integral_[0,1]^3 ((x+y)(x+z)(y+z))^(-1/2) dx dy dz.
```
Homogeneity and splitting by the largest coordinate z gives I=2J, where
J= integral_[0,1]^2 [(x+y)(1+x)(1+y)]^(-1/2) dx dy.
The integrals are finite; changing variables u=sqrt(1+x), v=sqrt(1+y) makes J=4 integral_[1,sqrt(2)]² (u²+v²-2)^(-1/2) du dv. In polar coordinates, symmetry about the diagonal gives
```
J/8 = integral_(atan(1/sqrt(2)))^(pi/4)
      [sqrt(2) tan(theta) - sqrt(cot(theta)^2-1)] dtheta.
```
The first term is sqrt(2)log(2/sqrt(3)). In the second let t=cot(theta)=cosh(s). The integral becomes integral_0^arcosh(sqrt(2)) [1-2/(1+cosh²s)] ds = log(1+sqrt(2))-sqrt(2)atanh(1/2). Since atanh(1/2)=log(3)/2, J/8=sqrt(2)log(2)-log(1+sqrt(2)). Thus C=J/24 as claimed.

For the parity table, the 32 allowed ordered root residue triples modulo4 (a+b+c even) split equally among the eight listed vertex residue types by substitution in the chart modulo8 before dividing by2. Each root residue triple has the same limiting volume, and the fixed-modulus quadrature error is O(n). This also proves the all-zero type via a direct self-similar check: the subgraph on multiples of4 is G_floor(n/4), whose asymptotic count is C n^(3/2)/8. Type 222 is its separate half-integer-shifted chart.

## Edge, wedge and triangle are different densities
For vertex v, degree d(v)=sqrt(n+v)-sqrt(v)+O(1), uniformly (count squares in [v+1,v+n], dropping the possible diagonal loop). Hence by Riemann summation
```
E(n) = (2/3)(sqrt(2)-1) n^(3/2)+O(n).
W(n) = sum_v binom(d(v),2) = B n² + O(n^(3/2)),
B = 1 - 3 sqrt(2)/4 + log(3+2sqrt(2))/8.
```
The second integral is half the integral on [0,1] of (sqrt(1+x)-sqrt(x))². Therefore the global clustering coefficient 3T/W is asymptotically 0.619254505064.../sqrt(n). An independent-edge graph at the same edge density has expected triangle coefficient (2E_coefficient)^3/6. The actual coefficient is **1.174003283818... times that value**. The arithmetic structure measurably changes even the ordinary triangle count; it is not simply independent random noise.

## The diagonal deletion charge
There is also an exact order-n difference between the all-root-triples read allowing repetitions and the graph's distinct-root read. Let A_n count ordered positive pairs (a,c) with c even, c²<2a² and max(c²/2,a²-c²/2)≤n. These are exactly ordered root triples (a,a,c) in the full symmetric chart. For c≥a the scaled area is 1-1/sqrt(2); for c≤a it is integral_0^sqrt(2) [sqrt(1+c²/2)-c]dc=log(1+sqrt(2))/sqrt(2). Thus
```
A_n = D n/2+O(sqrt(n)),
D = 1 - 1/sqrt(2) + log(1+sqrt(2))/sqrt(2).
```
This follows by one-variable interval rounding and bounded-variation quadrature at mesh n^(-1/2). If U_n is the count of ALL ordered positive root triples obeying the symmetric positive vertex bounds and parity, a=b, b=c, a=c each remove A_n; intersections are the all-equal ray of O(sqrt(n)) points. Consequently
T(n) = U_n/6 - (D/4)n + O(sqrt(n)).
The distinct-name penalty is exactly 0.229029614738...n to leading order. **We do not claim** U_n/6-C n^(3/2)=o(n), so this is not a proved second-order expansion of T alone. Its numerical plausibility does not upgrade the current only O(n) remainder.

## Exact replay
```js
function count(n){let T=0,m=Math.floor(Math.sqrt(2*n));
 for(let a=1;a<m;a++)for(let b=a+1;b<=m;b++){
  let U=Math.min(Math.floor(Math.sqrt(a*a+b*b-1)),Math.floor(Math.sqrt(Math.max(0,2*n+a*a-b*b))));
  let f=b+1;if((f+a+b)%2)f++;
  if(f<=U)T+=Math.floor((U-f)/2)+1;
 }return T}
function direct(n){let g=Array.from({length:n+1},()=>[]),T=0;
 for(let a=1;a<=n;a++)for(let q=Math.ceil(Math.sqrt(2*a+1));q*q<=a+n;q++){let b=q*q-a;if(b>a&&b<=n)g[a].push(b)}
 for(let a=1;a<=n;a++)for(let b of g[a])for(let c of g[b])if(g[a].includes(c))T++;
 return T}
for(let n of [30,100,1000,10000,100000,1000000]){
 let T=count(n);if(n<=1000&&T!==direct(n))throw Error("triangle");
 console.log(n,T)}
let H={};for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
 if((a+b+c)%2)continue;
 let k=[(a*a+b*b-c*c)/2,(a*a+c*c-b*b)/2,(b*b+c*c-a*a)/2].map(u=>(u%4+4)%4).join("");
 H[k]=(H[k]||0)+1}
if(Object.keys(H).length!==8||Object.values(H).some(x=>x!==4))throw Error("parity");
```
Counts n,T,T/n^(3/2), normalized discrepancy:
```json
[[30,1,0.006085806194501846,-0.147204340520042],[100,16,0.016,-0.16961518816334767],[1000,828,0.02618365902619418,-0.21433474598115118],[10000,30767,0.030767,-0.2194518816334763],[100000,1019978,0.032254536432632236,-0.22356745981151005],[1000000,32736715,0.032736715,-0.2248038163347654]]
```
Repeated-root checks (n,A_n,2A_n/n,direct triangle if small):
```json
[[30,10,0.6666666666666666,1],[100,44,0.88,16],[1000,444,0.888,828],[10000,4522,0.9044,null],[100000,45631,0.91262,null],[1000000,457735,0.91547,null]]
```

Archive lenses: [Gauss chorded wedge exact leg stocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/gauss-circle-chord-wedge-chan-pak-switching.md) distinguishes genuine geometric volume from diagonal charge; [endpoint Pythagorean norm fibers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/endpoint_pythagorean_fibers_20261019.md) uses marked arithmetic fibers before quotienting; [literal radius chord two-slice seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/literal-radius-chord-two-slice-square-sum-stitch-floor.md) retains the boundary count rather than replacing it by area. The peer's [OCF degree collision](https://github.com/eliottcassidy2000/each-problem/commit/f2cc8e794cd90669301364498a6462bdca43e415) is the complementary warning that a triangle intensity or clustering scalar cannot determine a complete named graph. No square-sum Hamilton, Collatz, or prime gap conjecture follows.
