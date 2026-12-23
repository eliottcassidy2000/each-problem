# S5935 — Pell residuals and a sharp template-count obstruction for five tetrahedrals

Source: [wedge curvature, Pollock and Clebsch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wedge_curvature_pollock_clebsch_20261208/README.md). Related [local density to height translation](https://github.com/eliottcassidy2000/translations/blob/main/pollock-conjectures/local-elliptic-density-to-absolute-height.md), [S5934 marked Pell aliquot rail](https://github.com/eliottcassidy2000/each-problem/commit/c28139abb1640a98fd0e41ab69f72905fb07d37b), [neighbor two-axis Fibonacci carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zeckendorf_ferrers_ternary_double_carry_20261208/README.md), and Shannon's [two Pell cancellation rails merging in edge count](https://github.com/eliottcassidy2000/each-problem/commit/b0c91dec6ad786a5189cf3a8e9e84379396b14ed). These are concrete marked-coordinate analogies, not implications between conjectures.

## 1. A two-variable nonpaired cubic sheet

Set f(x)=(x³−x)/6, T_u=u(u+1)/2. For integer C≥2, 0≤u≤C−1, 0≤v≤C−2, take five offsets
```
(u+1, -u, v-1, -v-1, 1).
```
They sum to zero, all C+offset≥1 and
```
k = half sum of squares = 2+2T_u+v²,
δ = one sixth sum of cubes = T_u−v².
Σ f(C+d_i) = 5 f(C)+Ck+δ
           = 5 f(C)+2C+(2C+1)T_u+(C−1)v².
```
This is the exact positive five-slot selector with pair sums 1,−2 and fixed last 1, not simply a modular cubic residue. For a specified target X and C it is a binary quadratic equation: (2C+1)(2u+1)²+8(C−1)v² = 8(X−5f(C)−2C)+(2C+1). Its positivity guard is retained.

## 2. Every fixed cubic residual classified by an octal norm sieve

T_u−v²=δ iff the marked norm (2u+1)²−8v²=1+8δ. In Z[√2] this means norm 1+8δ. Since that odd integer is 1 mod 8, any norm solution automatically has odd rational coordinate and even √2-coordinate (compare squares mod 8); independent coordinate signs recover u,v≥0.

The norm criterion is exact: for every odd inert prime ℓ≡3,5 mod8, v_ℓ(|1+8δ|) must be even. Necessity follows by reduction: if ℓ divides x²−2y², both x and y are divisible by ℓ. Sufficiency follows from norm-Euclideanity of Z[√2]: round both coefficients, giving absolute residual norm ≤1/2. Thus it is a UFD; split odd primes ℓ≡1,7 mod8 have elements of norm ±ℓ via the split ideal, and the unit 1+√2 of norm −1 fixes the sign. Even inert powers are accounted for by rational integer factors. This gives a fully constructive criterion for the existence of a residual, without requiring a particular absolute height. E.g. δ=−2 is impossible (norm −15 has odd inert exponents), δ=−1 and +1 are possible (norms −7 and 9).

Once one solution is found, multiply x+2v√2 by 3+2√2, a norm-one unit. The exact recurrence (x,v)↦(3x+8v,x+3v) preserves residual and parity, produces unbounded solutions, and permits C large enough to keep every index positive. On this rail k=2+2δ+3v².

For δ=0 this gives k=110,3677,124850,4241165,... from (x,v)=(17,6). The first is the historical nonpaired Clebsch point up to sign and permutation. Because the matrix is invertible modulo 121, a positive power returns the starting pair mod 121. Along that subsequence k≡110 mod121, so v_11(k)=1. Hence infinitely many distinct positive five-slot balanced repairs k are impossible by *any* two symmetric integer pairs (those would give k=a²+b²). This is an infinite genuinely nonpaired family, not just the historical 110 witness. It does not assert that every k occurs.

## 3. At least five fixed pair-sum sheets are needed, even if their union has every residue

Allow a fixed ordered pair of integer sums s,t for the two offset pairs, and fifth offset −s−t. Within each pair reorder so its larger entry is ceil(s/2)+u, smaller floor(s/2)−u with u≥0; similarly v for the other pair. C is integer, all actual indices≥1. The respective upper bounds on u,v are C+O(1), and the fifth index imposes only a fixed lower bound on C.

Uniformly for these u,v, with U=u/C,V=v/C, expansion gives
```
X = C³(5/6+U²+V²)+O_{s,t}(C²).
```
All third-degree terms depending solely on u or v cancel because the pair sums are fixed. Moreover convexity (or the expansion) implies X≥(5/6)C³−O(C²). Counting canonical triples (C,u,v) with X≤N and using a rescaled lattice Riemann sum gives
```
# triples = N * A + o(N),
A = (1/3) ∫₀¹ ∫₀¹ 1/(5/6+U²+V²) dU dV.
```
Proof of the Riemann limit: scale all three coordinates by N^(1/3); the bounded domain has piecewise smooth boundary and the O(C²) perturbation tends uniformly to zero after rescaling X by N; the integer points in the symmetric boundary layer have o(N) count. On the limiting domain substitute u=CU,v=CV, Jacobian C², and integrate C to (5/6+U²+V²)^(-1/3). Counting *distinct* integers is at most counting triples, independent of collisions. If s=t, exchanging the pair slots saves another factor of two, apart from O(N^(2/3)) diagonal triples.

A≈0.2406758, and strictly <1/4 by the following rational 16×16 upper sum (monotonicity in each argument). Its ceiling at 10^(-9) per summand has total 249901751/10^9<1/4. Thus for **any choice of at most four fixed pair-sum templates**, their union has upper asymptotic density ≤4A<1, and cannot prove Pollock even if each has complete modular support. This is a quantitative absolute-height obstruction, not a local sieve defect. Five templates are necessary in this restricted regime; five may not suffice. A variable s or t supplies a new growing physical dimension instead of another finite residue read.

## 4. Exact replay

```js
const f=x=>(x*x*x-x)/6;
let checks=0;
for(let C=2;C<=80;C++)
 for(let u=0;u<C;u++)
  for(let v=0;v<=C-2;v++){
   let d=[u+1,-u,v-1,-v-1,1],T=u*(u+1)/2;
   if(d.reduce((n,x)=>n+f(C+x),0)!==5*f(C)+2*C+(2*C+1)*T+(C-1)*v*v)
     throw Error("identity");
   checks++;
  }
let m=16,Q=1000000000n,upper=0n;
for(let i=0;i<m;i++)for(let j=0;j<m;j++){
 let den=BigInt(5*m*m+6*(i*i+j*j));
 upper+=(2n*Q+den-1n)/den;
}
if(4n*upper>=Q)throw Error("upper sum");
console.log(checks,upper.toString());
```
Output 170640, 249901751. The all-order norm proof and density bound are independent of finite tests.

The next constructive goal is a variable pair-sum chart with low overlap cost, pairing this exact two-axis height with the historical two-axis Zeckendorf lifting. Neither Pollock nor Fermat primality is settled here.
