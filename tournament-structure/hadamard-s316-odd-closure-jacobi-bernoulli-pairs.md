# S316 extension: exact Bernoulli-pair law for weighted odd-only seam closures

Source [squarefree port elimination, all exterior seam matchings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session316_hinge_and_signed_repairs_20261113/SQUAREFREE_PORTS.md) derives a weighted total 2p(k−1)! for a fixed disjoint k-path cover with p odd-size paths. Here the entire cycle-count distribution factors, with genuine independent binary pairs arising from a tridiagonal spectrum.

## Even paths are neutral insertions, not merely a total-count identity

Let q=k−p, and suppose every exterior matching is available. Compose the exterior matching with the fixed internal matching. The closure condition "all output cycles odd" is exactly that every permutation cycle contain an odd number of odd-size path sites. Define O_p(v) as the sum v^(number of cycles) over permutations of the p odd sites having all cycle lengths odd.

For p>=1 delete all q even sites from a valid permutation. Each cycle contains an odd site, so no cycle is lost; the result is a permutation of the p odd sites with odd cycles. Conversely insert the q named even sites in a predetermined order, each into any current cycle slot, with p,p+1,...,p+q−1 choices. Thus the exact closure polynomial is
```
Z_{p,q}(0,v) = (k−1)!/(p−1)! * O_p(v).
```
For p=0 and k>0 it is zero. In particular the distribution of the number of output cycles after normalizing by the weighted count is independent of q. This bijection preserves the parity of the composed permutation, not an unmarked arbitrary exterior-seam restriction.

## A Jacobi matrix reads every cycle-count coefficient

Odd-cycle enumeration gives the formal EGF
```
sum_p O_p(v)x^p/p! = exp(v atanh x).
```
Taking a derivative and multiplying by 1−x² gives
```
O_0=1, O_1=v, O_(p+1)=v O_p+p(p−1)O_(p−1).
```
This positive-sign recurrence has an exact real symmetric representation after the imaginary rotation Q_p(t)=i^(−p)O_p(it):
```
Q_(p+1)=t Q_p−p(p−1)Q_(p−1).
```
Since Q_1=t and Q_2=t², dividing by t shows Q_p(t)=t det(tI−J_(p−1)), where J_(p−1) is the real symmetric zero-diagonal path matrix on p−1 vertices with successive off-diagonal weights sqrt(j(j+1)), j=1,...,p−2. The determinant recurrence proves this identically; there is no approximation by the eigenvalues. The matrix is bipartite so its nonzero eigenvalues occur in ± pairs. Positive off-diagonal entries give simple eigenvalues by the recurrence for eigenvectors starting at the first coordinate. The zero multiplicity is one exactly when the order is odd. Therefore for p>=1
```
O_p(v)=v^r * product_j(v²+lambda_j²),
r=1 for odd p, 2 for even p,
```
where lambda_j are the positive eigenvalues of J_(p−1), and the empty product is allowed.

Now sample an exterior permutation satisfying the odd-only condition with probability proportional to 2^(number of cycles), as in the archived tournament odd-cycle packing identity. The pgf of its cycle count K is O_p(2s)/O_p(2), since the even-site insertion factor cancels. Hence
```
K =_law r + 2 sum_j B_j,
independent B_j ~ Bernoulli(4/(4+lambda_j²)).
```
This is a distribution identity, not a claim that physical seam switches are independent under arbitrary restrictions. It is an exact spectral origin for the pair-of-bits closure, and remains valid for every k>=p. For example p=3 has O_3=v³+2v and hence probabilities 1/3 at K=1, 2/3 at K=3. At p=4, O_4=v⁴+8v², so probabilities 2/3 at K=2, 1/3 at K=4.

## Exact mean and variance and a growing scale

At v=2 the EGF is (1+x)/(1−x), with O_p(2)=2p! for p>=1. The insertion factor recovers 2p(k−1)! from the source. Write A_p=sum_(odd j<p)1/j. Differentiating the EGF in v gives
```
E K = 2 A_p + 1[p odd]/p.
E[K(K−1)] = 4 sum_(i,j positive odd, i+j<p) 1/(ij)
              + 2 sum_(i,j positive odd, i+j=p) 1/(ij).
Var K = E[K(K−1)] + E K − (E K)^2.
```
Equivalently the variance is 4 sum_j b_j(1−b_j). The mean grows log p+gamma+log 2+o(1), using the odd harmonic partial sum. The second factorial moment differs from the square of the mean by O(1): the missing triangle of i+j>=p in the product harmonic sum has bounded reciprocal mass (split at p/2, and bound the short final j-tail by O(i/p) on the first half). Consequently Var K=log p+O(1). The independent bounded Bernoulli representation gives a normal limit under centering and scaling as p→infinity, even if q grows arbitrarily with p.

## Exact replay

```js
let A=[[1n],[0n,1n]];
for(let p=1;p<=10;p++){let r=Array(p+2).fill(0n);A[p].forEach((v,i)=>r[i+1]+=v);A[p-1].forEach((v,i)=>r[i]+=BigInt(p*(p-1))*v);A.push(r)}
for(let p=1;p<=11;p++){let f=1n;for(let j=1;j<=p;j++)f*=BigInt(j);
if(A[p].reduce((s,a,i)=>s+a*2n**BigInt(i),0n)!==2n*f)throw Error("weight");
if(A[p].some((a,i)=>a&&i%2!==p%2))throw Error("parity");
console.log(p,A[p].map(String).join(","))}
```
The recurrence and Jacobi proof are all-order; the replay merely checks integer coefficients.

## Archive lenses

- [S90eh binary/decimal/factorial twist](https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7): here the factorial closure multiplier and actual Bernoulli-pair register separate exactly, not by numerical analogy.
- [S75 blue/black parity checksum](https://github.com/eliottcassidy2000/math/commit/de86e4ea54d9bd8c4d7d641f97090709cf0729d6): parity is a true conserved condition for odd-only closures, but leaves a whole paired distribution.
- [S126 waggly filtration](https://github.com/eliottcassidy2000/math/commit/8ea052e9864f498d12a1e61ae0f2ea8c52f67a4c): saturation at one support level does not retain the weighted cycle polynomial; this work only uses the fully available exterior matching family.
- Euclid [joint resistance eigenvalue test](https://github.com/eliottcassidy2000/each-problem/commit/fab7aced37966d4587ba2862f6e0d6849f6595b3): spectral coordinates capture the coupling lost to marginal seam checks. Here a Jacobi spectrum gives the exact entire distribution rather than a stability threshold.
