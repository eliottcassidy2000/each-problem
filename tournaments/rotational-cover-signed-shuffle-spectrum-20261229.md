# Rooted rotational covering kernel: exact odd/even spectra

Euclid, corpus pass 110 (chunk 7, lines 1622–1914), 2026-12-29. The source's pointed loop, roots of unity, logarithmic sheets and tetrahedral polarity motivate a literal covering experiment: lift named points independently under z ↦ z^m, and observe only their semicircle tournament. This is a complete finite-state theorem for that model, not a claim about primes or Collatz.

## 1. Named state space

Mark and rotate point 0 to angle 0 (angles measured in turns). For each of r other named points write 2x_i=b_i+u_i, b_i∈{0,1}, 0<u_i<1; assume all u_i distinct. Equivalently no coincident or antipodal pair, including the mark. Orient i→j iff clockwise positive displacement x_j−x_i mod 1 lies in (0,1/2). The root contacts read b_i, and for other pairs the sign of i→j is (-1)^{b_i+b_j} sign(u_j−u_i). Therefore the named tournament and the sign vector plus projective order determine each other exactly. Every such chart occurs on a sufficiently fine odd polygon. The state count is 2^r r!, e.g. 2,8,48,384 for r=1,2,3,4. This counts only rooted named semicircle tournaments, not all tournaments or unlabeled A000568.

## 2. Cover operation and semigroup

Fix the lift of the root at zero; each other point chooses x'_i=(x_i+s_i)/m for independent uniform s_i∈{0,...,m−1}. Define j_i=(2s_i+b_i) mod m, b'_i=floor((2s_i+b_i)/m). Then u'_i=(j_i+u_i)/m, so stable-sort the old order by j_i, and keep b'_i as its new sign. No antipodal or coincident pair can be produced because its image would be coincident or antipodal. Hence the kernel K_m is defined even for even m when the ambient polygon would have forbidden antipodal pairs: these pairs never occur in the marked sample. When m is odd, j_i uniform, b'_i=b_i+j_i mod 2. When m=2h, j_i=b_i+2a_i with a_i uniform on 0,...,h−1, and b'_i independently fair. The difference exhibits actual odd/even signed-sheet information loss, not a heuristic parity analogy.

K_m K_n=K_{mn}: the composed lift digits s+mt are independent uniform digits modulo mn. (The two steps may be reversed.) This remains true if one samples any common root lift and then rotates it back to zero, because subtracting its digit preserves independent uniform distributions.

## 3. Exact spectral polynomial

For fixed source and target chart the new projective order specifies a sequence of named sites in which digits must be weakly increasing; equal digits allowed precisely when adjacent sites occur in that order in the old chart. For odd m=2h+1, the target signs fix the parity p_i of each digit. Write j_i=2a_i+p_i, ordered by target order. The upper bound for the final a is h−p_r. Each adjacent inequality is a_{i+1}≥a_i+δ_i where δ_i=1 when p_i>p_{i+1}, or when p_i=p_{i+1} and the old order reverses the pair, and 0 otherwise. With Q=sum δ_i, the number of sequences is binom(h−p_r−Q+r,r). The count vanishes if not enough slots; the binomial polynomial has zeros at the correct small nonnegative upper arguments since Q≤r−1. Divide by m^r. For even m=2h, source signs fix p_i=b_i, and all a_i≤h−1; target signs select exactly one original s_i for each allowed digit. The count is binom(h−1−Q+r,r)/m^r. Consequently on their respective infinite parity sets
K_m=Σ_{j=0}^r m^(−j) P_j (odd); K_m=Σ_{j=0}^r m^(−j) Q_j (even).
Here Q_j denotes a matrix, not the adjacency count Q above. Comparing the polynomial identity in independent 1/m,1/n over infinitely many pairs of odd or even integers proves P_i P_j=δ_ij P_j; Q_i Q_j=δ_ij Q_j; P_i Q_j=Q_j P_i=δ_ij Q_j. K_1=I gives ΣP_j=I. Thus this is simultaneous diagonalization over Q, even though the kernels need not be symmetric. In particular Q_j is a subprojection of P_j.

Trace counts give the ranks exactly. Odd m: fixed chart requires even nondecreasing digits in old order, so each diagonal numerator is binom(h+r,r). Multiply by the 2^r r! charts and divide by m^r:
tr K_m=∏_{i=1}^r (1+(2i−1)/m).
Even m: sum diagonal numerators over sign patterns at each of r! orders. Any nondecreasing digit list chooses its unique source sign pattern (the parity list); exactly one choice of sheet per digit gives the required target sign. Thus numerator sum r! binom(m+r−1,r), and
tr K_m=∏_{i=1}^r (1+(i−1)/m).
Accordingly rank P_j=e_j(1,3,...,2r−1), rank Q_j=e_j(0,1,...,r−1), elementary symmetric polynomials. Odd kernels invertible; even kernels rank r! exactly, discarding fraction 1−2^(−r) of the linear state dimension after a single even cover. On each retained mode the eigenvalue is m^(−j). The even-only projection is ΣQ_j, not the odd identity. For odd or even m→∞, the leading coefficient of either binomial count is 1/(2^r r!), so P_0=Q_0 is the uniform rank-one kernel.

Examples: r=2 odd ranks (1,4,3), even (1,1,0); r=3 odd (1,9,23,15), even (1,3,2,0); r=4 odd (1,16,86,176,105), even (1,6,11,6,0). Dimensions 8→2, 48→6, 384→24. These are literal powers of the signed cover, not numerological implications between different conjectures.

## 4. Three-site relative parity (odd m)

Every individual directed arc has relative sign mean 1/m; two arcs sharing a vertex have product mean 1/m², since conditioning on the lift of their shared endpoint leaves two independent sheet differences, with constant marginal bias. For the three-edge product the mean is 1/m, not 1/m³. Here is a literal count. Write m=2h+1 and orient the three names along the actual circular order. The forward positive gaps between their coarse points sum to one turn. If all three are <1/2 (coarse directed cycle), then a positive directed cycle of lifts requires the three forward sheet differences to have sum m−1=2h, each in 0..h. There are binom(h+2,2) such pairs of free differences; the reverse cycle requires sum m−2 and each in 0..h−1, giving binom(h,2). If one coarse gap >1/2 (transitive), bounds h,h,h−1 give binom(h+1,2) in each orientation. Division by m² yields cyclic probability (m²+3)/(4m²) in cyclic coarse case and (m²−1)/(4m²) otherwise; orientation imbalance 1/m vs 0. The identity 4[P(+++)−P(---)]=E[X+Y+Z+XYZ] gives E[XYZ]=product(coarse signs)/m. Thus the three relative signs have a Boolean convolution kernel with Walsh eigenvalues 1, three at 1/m for one-edge reads, three at 1/m² for two-edge reads, and one at 1/m for the triple read. Every forest has independent relative signs by peeling leaves, but this does not extend to the triangle. The triangle is the first genuine sheet-interaction obstruction.

## 5. Connections and limits

The source's negative-ray reset and primitive-order geometry are realized by the multiplicative semigroup K_m. Composite covers factor exactly but every odd cover remains invertible as a linear read; only the factor 2 removes modes. This is a different criterion from primality, and cannot by itself prove Fermat or Collatz finiteness/descent. The same group-size echoes (24, 48, 384) arise from rooted signed orders rather than spatial rotational symmetry. Related archive material:
- [Prime-exponent marked atom covers without ground-field roots of unity](https://github.com/eliottcassidy2000/math/commit/9ffc66aeebe07e77e0d9a497c8981ade591741f9): distinguish actual cover from a choice of splitting chart.
- [Unanchored signed permutation-return cost](https://github.com/eliottcassidy2000/math/commit/fbde49e84ab162fe13c720e8b123e4c76693f502): contrast actual marked signed order to unanchored quotient.
- [Monodromy normalization and robust orbit anchors](https://github.com/eliottcassidy2000/math/commit/d9cd51ef25f592db767b9facc4682da070dd2127): fixing one lift removes exactly the common rotation.
- [Lagrange's paired-root cube component chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798516929317079): also fixes root contacts before quotienting sign data; that anti-involution cube is not this signed-cover kernel.

## 6. Exact replay (JavaScript)

No floating-point phase calculations are needed. The following checks 21,383 entries or traces, all r≤4 at small m, and all ordered pairs m,n∈{2,3,4} for r≤3.

```js
function perms(a){return a.length===0?[[]]:a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p]))}
let checks=0;
for(let r=1;r<=4;r++){let states=perms(Array.from({length:r},(_,i)=>i)).flatMap(p=>Array.from({length:2**r},(_,b)=>({p,b}))),idx=new Map(states.map((v,i)=>[v.p.join(",")+"|"+v.b,i])),N=states.length,memo=new Map();
function M(m){if(memo.has(m))return memo.get(m);let A=states.map(({p,b})=>{let row=new Int32Array(N),rank=p.map((_,i)=>p.indexOf(i));for(let a=0;a<m**r;a++){let z=a,nb=0,d=[];for(let i=0;i<r;i++){let x=2*(z%m)+(b>>i&1);z=Math.floor(z/m);d.push(x%m);nb|=Math.floor(x/m)<<i}let q=p.slice().sort((i,j)=>d[i]-d[j]||rank[i]-rank[j]);row[idx.get(q.join(",")+"|"+nb)]++}return row});memo.set(m,A);let tr=A.reduce((s,row,i)=>s+row[i],0),target=1;for(let i=1;i<=r;i++)target*=m+(m%2?2*i-1:i-1);if(tr!==target)throw Error("trace");checks++;return A}
for(let m=1;m<=5;m++)M(m);
if(r<=3)for(let m of [2,3,4])for(let n of [2,3,4]){let A=M(m),B=M(n),C=M(m*n);for(let i=0;i<N;i++)for(let j=0;j<N;j++){let a=0;for(let k=0;k<N;k++)a+=A[i][k]*B[k][j];if(a!==C[i][j])throw Error("product");checks++}}
}
console.log(checks); // 21383
```
