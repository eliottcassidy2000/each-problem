# GLn: exact rank-one Fourier generator and rank cutoff

Complete pinned source reads:
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/WalshHadamard.lean
- https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Preliminaries/Tensor/SpectralPoints/RoutingNetwork.lean

The latter's gens uses a literal embedding of k≤a² coordinates into binary a×a outer products u_i v_j, with 4^a seed pairs. Its one-sided Walsh bias ≤1/2 has a complete rank formula and a much sharper full-coordinate mixing law. This is an extension in ordinary finite algebra, not a Lean kernel replay or a proof of the source's global geometric claims.

## Rank-indexed characters, with or without the zero seed

Over F_q, let U,V be independently uniform in F_q^a. Let ψ be any nontrivial additive character. For matrix M of rank r,
E ψ(U^T M V)=q^(−r).
Indeed conditional average over V is exactly the indicator M^T U=0. This specializes to the source's real Walsh character at q=2. Projection to a fixed coordinate subset embeds each character as a matrix supported there and retains the same rank formula.

A reduced bank of distinct nonzero rank-one matrices is obtained by requiring U,V nonzero and quotienting simultaneous scalar redundancy (U,V)→(cU,c^−1 V), each of size q−1. Its size is (q^a−1)^2/(q−1), Fourier multiplier exactly
```
(q^(2a−r)−2q^a+1)/(q^a−1)^2.
```
This follows by subtracting U=0 or V=0 (two whole seed rows, counting the origin once). For r≥1 the one-sided bias is strictly less than 1/q; the maximal absolute bias is the larger of absolute rank-one and full-rank values, since the expression decreases in r. In particular for a≥2 and q≥2 the spectral radius is strictly below 1/q except possibly small signed cases, all covered by that exact formula (q=2,a=2 gives 1/3, also <1/2). Negative full-rank eigenvalues explain why merely counting one-sided correlations is not an exact operator spectrum. A rectangular source bank has the analogous formula; no claim that this is the globally smallest possible small-bias bank.

## Exact full coordinate walk at all lengths

Let X_t=∑_{j=1}^t U_j V_j^T on the additive group of a×a matrices, using the unpunctured source law. Equivalently X_t=UV^T with independent uniform rectangular matrices U,V of size a×t. Write
R_q(m,n,r)=prod_{i=0}^{r−1}(q^m−q^i)(q^n−q^i)/(q^r−q^i)
for the number of m×n matrices of rank r, zero if r>min(m,n), and P_{m,n}(r)=q^(−mn)R_q(m,n,r). The rank formula follows by choosing the r-dimensional image and a surjection onto it.

Condition on U of rank s. Every column of X is independently uniform in im U. In any chosen basis of that image, X has exactly the rank law of an s×a uniform matrix. The all-t rank law is therefore
P(rank X_t=r)=∑_s P_{a,t}(s) P_{s,a}(r).
The distribution is invariant under independent invertible left and right multiplication, so conditional on rank it is uniform on that stratum. Thus TOTAL VARIATION to uniform on the entire matrix space is precisely half the sum of absolute rank-mass differences, with no high-dimensional enumeration.

Stronger: its likelihood ratio relative to uniform decreases with rank r. For fixed rank-s U, the probability that its uniform image subspace contains the particular rank-r image of X is [a−r choose s−r]_q/[a choose s]_q, a decreasing function of r (zero for r>s). Multiply by q^(a(a−s)) and average over s. Hence the optimal event for TV is always a lower rank threshold; the profile is a maximum cumulative rank discrepancy. In particular this distance can be read only from the rank, not from  a chosen entry or motif.

The transition occurs at t≈a, not a². At t=a+c, c≥0, conditioning on U full rank makes X uniform exactly; the failing probability ≤∑_{i=0}^{a−1}q^(i−t)<q^(−c)/(q−1). For t<a all X have rank≤t and uniform rank deficiency has a rapidly decaying tail.

For fixed integer c as a→∞, define
p_c(j)=q^(−j(j+c))·[prod_{i≥j+1}(1−q^(-i))]·[prod_{i≥j+c+1}(1−q^(-i))]/[prod_{i≥1}(1−q^(-i))]
for j≥max(0,−c), zero otherwise. The rank formula for U gives a−rank U⇒J with this exact law in TV. Conditional deficiency of X in im U then tends to p_j(k). Indeed the finite rank law is bounded by C_q q^(−j(j+c)), summably for fixed c; truncate j then take limits in the conditional law. Consequently the entire limiting TV cutoff profile at t=a+c is
1/2 ∑_{d≥0} |∑_{j=0}^d p_c(j)p_j(d−j)−p_0(d)|.
This is nondegenerate at every finite c, tends to 1 as c→−∞ and to 0 as c→+∞; positive distance follows from the full rank probability, less than 1 from common positive rank mass. It explicitly captures the constant-width cutoff. The distinct nonzero rank-one bank has the same profile because the source and punctured t-step sequences can be coupled except on probability ≤2t q^(−a), which vanishes. A projected coordinate bank is no farther from uniform than the full bank (TV contracts under projection); it may mix sooner.

This is a probabilistic walk statement, not a guarantee of a worst-case routing schedule of length a in the tensor proof. Every target matrix does have a deterministic expression as a sum of rank-one matrices with minimum number equal to its rank (elementary rank factorization).

## Exact finite replay (binary)

```javascript
function rk(x,a){let rows=[];for(let i=0;i<a;i++)rows.push((x>>(i*a))&((1<<a)-1));let r=0;for(let j=0;j<a;j++){let i=rows.findIndex((v,k)=>k>=r&&(v>>j&1));if(i<0)continue;[rows[i],rows[r]]=[rows[r],rows[i]];for(let k=r+1;k<a;k++)if(rows[k]>>j&1)rows[k]^=rows[r];r++}return r}
function rc(m,n,r){if(r>Math.min(m,n))return 0n;let p=1n,d=1n;for(let i=0;i<r;i++){p*=((1n<<BigInt(m))-(1n<<BigInt(i)))*((1n<<BigInt(n))-(1n<<BigInt(i)));d*=((1n<<BigInt(r))-(1n<<BigInt(i)))}return p/d}
let checks=0;for(let a=1;a<=3;a++){let N=1<<(a*a),step=new Array(N).fill(0n),v=new Array(N).fill(0n);v[0]=1n;for(let x=0;x<1<<a;x++)for(let y=0;y<1<<a;y++){let m=0;for(let j=0;j<a;j++)if(x>>j&1)m|=y<<(a*j);step[m]++}for(let t=1;t<=8;t++){let w=new Array(N).fill(0n);for(let x=0;x<N;x++)for(let k=0;k<N;k++)if(step[k])w[x^k]+=v[x]*step[k];v=w;let hist=Array(a+1).fill(0n);for(let x=0;x<N;x++)hist[rk(x,a)]+=v[x];for(let r=0;r<=a;r++){let target=0n;for(let s=0;s<=Math.min(a,t);s++)target+=rc(a,t,s)*rc(s,a,r)*(1n<<BigInt((t-s)*a));if(hist[r]!==target)throw Error("mismatch");checks++}}}console.log(checks)
```
72 exact rank-bin checks. At a=t=3 counts [6168,79576,148176,28224] out of 262144 seed tuples.

Three archive lenses: [fixed-weight Gram witnesses](https://github.com/eliottcassidy2000/math/commit/3de4c0522c4bca7044c34b5fce310d6f7cb37d07), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [Krawtchouk boundary isometry](https://github.com/eliottcassidy2000/math/commit/c4f4b3f8b6150935f2f38b27dc2d075e4285fa9b). Actual hidden rank, rather than total number of seed labels, controls the walk. Compare [two nonlinear Collatz clocks](https://github.com/eliottcassidy2000/each-problem/commit/e79133991edab91f3c4293f84f3088d215825309), where individual Fourier-mode attenuation is also explicit but interference is not anonymous rank data.
