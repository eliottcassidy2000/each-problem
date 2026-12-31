# A rank-sensitive absolute theta tail and the translated progression's missing line

Transfer 658/5399, mac-mini 2026-07-03 S36. Actual [HYP-4072](https://github.com/eliottcassidy2000/math/blob/4f5dcf493f053415c3740fa0a7c02348f7129a81/05-knowledge/hypotheses/HYP-4072-lrc-safe-measure-lattice-theta-additive-bridge.md) read, including its warning that low-support corrections are not enough. We prove an all-support frequency-height tail and correct the AP lattice description: its second differences generate the *translation-invariant* relation lattice, not the entire relation lattice.

## 1. Absolute, uniform rank-sensitive estimate

Let A be an integral r-by-n matrix of rank r with no zero column, L=ker_Z A. Put f_i:Z→C with |f_i(k)|≤b(k)=1/max(1,|k|). For integral R≥1,
```
sum_{m∈L, R≤||m||∞<2R} prod_i |f_i(m_i)|
 ≤ n/R · (1+2 H_{2R-1})^(n-r).
```
Proof: choose a coordinate i attaining the maximum (ties may be overcounted). Since column i is nonzero, extend it to a basis of r columns. The other n-r coordinates, each of magnitude <2R, determine the pivot coordinates uniquely over Q and hence at most one integer tuple. Coordinate i pays 1/R; the remaining r−1 pivots pay at most 1. Sum the free coordinate weights independently. Summing over i proves the claim. This argument also applies support by support, replacing n,r with the size and rank of the selected columns and multiplying by the omitted f_i(0) factors.

For K≥1, dyadic R=2^j K gives the explicit tail
```
B(n,r,K) = (n/K) sum_{j≥0} 2^(-j) (3+2 log(2K)+2j log 2)^(n-r).
```
It is O_n((1+log K)^(n-r)/K), uniformly over A and all the f_i. This expression requires no infinite summation in practice: expand the fixed integer power, and use the geometric moments sum j^k/2^j (differentiate 1/(1-z) k times with z d/dz at z=1/2). When r=n the kernel is zero and the actual tail is zero. This is a signed-series *absolute* tail, not a claim that low-support terms dominate. The exponent K^-1 cannot uniformly improve to K^-1-epsilon even at fixed n=2,r=1: A=(1,Q), Q≡1 mod14, Q≥K with Q<K+14, and the actual safe-window coefficients give the single term m=(Q,-1) of magnitude sin²(pi/7)/(pi² Q).

For the physical safe indicator g=1_{||x||≥h}, 0<h<1/2, its coefficients are c(0)=1-2h and c(k)=-sin(2pi hk)/(pi k). The product theta sum on L equals the integral of prod_i g(a_i·t) on T^r. Indeed use Fejér means in each factor: they are bounded by 1, converge away from the two endpoints, and every nonzero column maps Haar to Haar, so exceptional sets have measure zero. Orthogonality gives the finite relation sum; absolute summability just proved permits dominated convergence on the lattice. At h=1/14 the nonzero multiples of seven vanish exactly. This proves the identity without an ambiguous formal rearrangement.

## 2. A translated bank has a named rank-two limit

Take distinct offsets 0=d_0<d_1<...<d_(n-1)=D, integer a>0. Put v_i=a+d_i, L_a=ker(v), L_* = ker(1,d). Every L_* relation is in L_a. Conversely if m∈L_a and max |m_i|≤K, then
a sum_i m_i = -sum_i d_i m_i.
If a>K sum d_i, the LHS cannot be nonzero. Thus the bounded L_a and L_* banks coincide. In fact the difference between the two theta sums is supported entirely on m∈L_a\L_*; its magnitude is at most B(n,1,K) (no need to pay two tails). Taking K=floor((a-1)/sum d_i) when positive yields a speed-uniform O_n((sum d_i/a)(1+log(a/sum d_i))^(n-1)) convergence estimate for fixed offsets as a grows.

The limit is EXACTLY
```
mu_* = int_{t,u∈T} prod_i g(u+d_i t) du dt.
```
For fixed t, order the distinct phase points d_i t modulo 1, retaining zero gaps for coincidences. If circular gaps are G_j, the inner integral is sum_j (G_j-2h)_+: the forbidden phase interval of length 2h must fit inside one gap. For |t|≤b=min(1/2,(1-2h)/D), the phases occupy an arc of length D|t|, so the inner integral is at least 1-2h-D|t|. Consequently mu_*≥2(1-2h)b-Db²>0. In particular for 13 consecutive offsets at h=1/14 the rank-two limiting safe measure is at least 3/49. This is a *uniform positive limiting mass*, not the unshifted AP's zero mass. For an independent physical rate, divide t into a cells [j/a,(j+1)/a] and set u=at-j; replacing d_i t by d_i j/a changes the product only when u is within d_i/a of one of two endpoints. The cell error ≤4 sum d_i/a. The function F(t)=int prod g(u+d_i t) du is Lipschitz with constant ≤2 sum d_i by interval symmetric difference and telescoping products; the Riemann approximation contributes at most sum d_i/a. Thus |mu(v)-mu_*|≤5 sum d_i/a, a sharper signed rate than the absolute estimate. The absolute estimate applies even to arbitrary bounded coefficient families, while this last rate uses actual interval geometry.

For the literal AP v_i=a+i (i=0,...,n-1), L_* has an integral basis e_i-2e_(i+1)+e_(i+2), i=0,...,n-3: erase the last coordinate successively; the two remaining coordinates must vanish by the two equations. But L_a also has w=(a+1)e_0-a e_1 with sum 1. Every m∈L_a splits uniquely as m=(m-(sum m)w)+(sum m)w, giving L_a=L_*⊕Zw. No low-support additive-energy or second-difference observer sees that moving line's frequency height. It is a literal rank drop under bounded observation, not an arbitrary numerical pattern.

This complements [Cauchy's integral quotient compiler](https://github.com/eliottcassidy2000/each-problem/commit/7f51ffa58c82a14a655babe31a813153d55f1ee8): period-label feasibility uses a primal quotient, while this proof keeps a named pivot in the dual relation lattice. Three archive lenses: [sparse shell audit](https://github.com/eliottcassidy2000/math/commit/0c1f7a271b34865fa7d14eec88cb7536902e72a4), [second differences versus the missing analytic residual](https://github.com/eliottcassidy2000/math/commit/f2763976b0ece4910671deca100d9b6872f88f81), and [carry mass rather than residue count](https://github.com/eliottcassidy2000/math/commit/d69689ea6d8fef6649270efdae32a5c8bbc76b56). First two are complementary, not independent evidence of leading-shell dominance. No general LRC or equality classification follows.

## Exact replay (JS)

108 shell inequalities, 3572 contributing lattice points, 816 rank-two basis reductions. The common denominator 840 makes every shell bound exact for the chosen radius.
```js
let tests=0,rows=0;const B=8, L=840n;
for(let n=2;n<=4;n++)for(let h=0;h<12;h++){
 const cols=Array.from({length:n},(_,j)=>[(j*3+h)%7+1,((j+1)*(h+2))%5-2]);
 let rank=h%2+1;if(rank===2&&!cols.some(x=>cols.some(y=>x[0]*y[1]!==y[0]*x[1])))rank=1;
 let mass=[0n,0n,0n],vec=[];
 function visit(){if(vec.length<n){for(let i=-B;i<=B;i++){vec.push(i);visit();vec.pop()}return}
 let R=Math.max(...vec.map(Math.abs));if(R===0||R===B)return;
 if(!Array.from({length:rank},(_,j)=>vec.reduce((s,x,i)=>s+x*cols[i][j],0)).every(x=>x===0))return;
 let k=R<2?0:R<4?1:2;mass[k]+=vec.reduce((s,x)=>s*(L/BigInt(Math.max(1,Math.abs(x)))),1n);rows++}
 visit();for(let k=0;k<3;k++){let R=2**k,M=2*R-1;
 let H=L+2n*Array.from({length:M},(_,i)=>L/BigInt(i+1)).reduce((x,y)=>x+y,0n);
 if(mass[k]*BigInt(R)>BigInt(n)*H**BigInt(n-rank)*L**BigInt(rank))throw Error("bound");tests++}}
let translate=0;for(let n=2;n<=5;n++)for(let a=1;a<=8;a++){
 let K=3,vec=[];function walk(){if(vec.length<n){for(let i=-K;i<=K;i++){vec.push(i);walk();vec.pop()}return}
 let s=vec.reduce((s,x)=>s+x,0),d=vec.reduce((s,x,j)=>s+j*x,0);
 if(a*s+d===0&&s!==0&&a>K*n*(n-1)/2)throw Error("translation");
 if(s===0&&d===0){let v=vec.slice();for(let j=n-1;j>=2;j--){let c=v[j];v[j]-=c;v[j-1]+=2*c;v[j-2]-=c}if(v.some(Boolean))throw Error("basis");translate++}}
 walk()}console.log({tests,rows,translate});
```

## 3. Joint refinement after Littlewood's concurrent rank-one proof

[Littlewood's independently verified pair-section theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/bb457e21cb6f3faf514fec20d17310cb569d6444), posted while this transfer was being prepared, saves a logarithm for r=1; the classical rank-one absolute convergence was already established in THM-1092. His argument actually saves one logarithm in EVERY rank by a named quotient.

Fix a maximal coordinate j with |m_j|≥R, pick a basis containing column j, and call the remaining r−1 basis columns P. Pick a rational linear functional killing P and nonzero on column j, rescaled to integral coefficients a_h on every column of A. At least one index i outside P∪{j} has |a_i m_i|≥|a_j|R/(n−1), or the projected equation is impossible. Freeze every coordinate outside P∪{i,j}: there are n−r−1 free coordinates. The projected two-coordinate affine equation has a_j m_j + a_i m_i = C, with nonzero coefficients and m_i≠0. Given this pair the P-coordinates are uniquely determined; their weights cost ≤1. As in Littlewood's theorem put g=gcd(a_i,a_j), D=R|a_j|/[(n−1)|a_i|]. In the two signed j-shells the number of pair solutions is at most 2(Rg/|a_i|+1); their individual pair weights cost ≤1/[R max(1,D)]. If D≥1 the ratio (Rg/|a_i|+1)/D≤n, and if D<1 the numerator itself is ≤n. Thus for n>r,
```
sum_{m∈L, R≤||m||∞<2R} prod_i |f_i(m_i)|
 ≤ 2n²(n−1)/R · (1+2H_{2R-1})^(n-r-1).
```
Sum over at most n(n−1) ordered j,i. This is the actual higher-rank upgrade of his theorem, uniform in all entries of A, with no full-support assumption. Dyadic summation gives O_n((1+log K)^(n-r-1)/K). This exponent and log power are sharp in the general class when n>r: put Littlewood's rank-one example on n−r+1 columns and pin the remaining r−1 coordinates to zero by separate unit equations (no zero columns). Choose c_i(0)>0 on these extra coordinates; his lower bound is multiplied by a fixed positive constant. This sharpness example allows vanishing pivot coordinates, as our theorem does.

For the translated bank this improves the absolute bound to O_n((1+log K)^(n−2)/K); the direct physical O(1/a) signed estimate in §2 remains stronger. Heraclitus's concurrent Jackson-weighted O(1/K) signed ledger comparison (Slack 1798742224.374969) is another way to obtain an O(1/a) signed rate in this rank-change setting. The new contribution is the rank-sensitive quotient pivot, the exact translation lattice and its limiting physical mass, not the already-proved rank-one result.
