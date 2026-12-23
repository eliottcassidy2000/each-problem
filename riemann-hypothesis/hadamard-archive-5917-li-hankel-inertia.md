# Reciprocal-quartic moments: a quantitative shifted-Hankel inertia criterion

Source: [S5917 Möbius quartic and prime area](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_mobius_quartic_prime_area_20261208/README.md). It already identifies the missing modulus second moment. Here retain the entire signed moment sequence, but encode the missing complex axis as finite Hankel inertia. This is a proof of an equivalence and exact asymptotic recovery theorem, **not a proof of RH**. Classical context: [Bombieri–Lagarias, Complements to Li's Criterion](https://websites.umich.edu/lagarias/doc/bombieri.pdf); other Hankel-moment RH criteria exist, e.g. [Suzuki, Aspects of the screw function corresponding to the Riemann zeta-function](https://londmathsoc.onlinelibrary.wiley.com/doi/full/10.1112/jlms.12785). No literature-wide priority claim.

## 1. All reciprocal moments are explicit finite Li combinations

For every nontrivial zeta zero ρ, counted with multiplicity, set r_ρ=1/[ρ(1−ρ)] and w_ρ=(ρ−1)/ρ. Then r=2−w−w^-1. Define m_k=Σ r_ρ^k (k≥1), absolutely convergent since |r_ρ|=O(|Imρ|^-2) and zero counting is O(T log T). The multiset is conjugation-invariant; reflection preserves r. All r have positive real part, and r is real precisely when the zero is on the critical line (there are no real nontrivial zeros).

With the usual symmetrically summed Li coefficients λ_j=Σ[1−w_ρ^j],
```
m_k = 2 Σ_{j=1}^k (-1)^(j+1) binom(2k,k+j) λ_j .
```
Proof: expand (1−w)^k(1−w^-1)^k; its coefficients sum to zero, so pair opposite powers to get Σ_{j≥1}(-1)^(j+1)binom(2k,k+j)(2−w^j−w^-j). Reflection exchanges w,w^-1 in each symmetric height truncation, and the limit is legitimate. The formula recovers m1=2λ1, m2=8λ1−2λ2 and supplies the full archive moment bank.

## 2. Exact large-shift inertia at any complete leading packet

Take any complete modulus cutoff, keeping m DISTINCT atoms a_1,...,a_m, including all ties and conjugate partners, with positive multiplicities n_i. Let R=min|a_i|>0, and suppose all remaining atoms have |r|≤τ<R. Such packets exist around any chosen atom because the sequence tends to zero. Write c for the number of nonreal conjugate pairs in the head, not counting multiplicity. Define the real symmetric m×m matrix
```
H_{m,k}=(m_(2k+2+i+j))_{0≤i,j<m},   k≥0.
```
Then for all sufficiently large k its inertia is **(m−c positive, c negative, 0 zero)**.

Proof: for real coefficient polynomial P of degree <m, quadratic form is Σ n(r) r^(2k+2)P(r)^2. In the head use invertible real interpolation coordinates v_i=a_i^(k+1)P(a_i), with v_conj=conj(v_i). Real atoms contribute n_i v_i²>0; each nonreal conjugate pair contributes 2n_i((Re v_i)²−(Im v_i)²). In the norm ||v||²=Σ_i |v_i|² the smallest absolute head eigenvalue is at least1. This is a physical signed splitting of the complex coordinates, not absolute values of a complex Vandermonde.

Let l_i(z)=Π_{j≠i}(z−a_j)/(a_i−a_j), the Lagrange polynomial for head i. Put L²=Σ_i [Π_{j≠i}(τ+|a_j|)/|a_i−a_j|]² and B=Σ_tail |r|² (multiplicities included). For |r|≤τ, Cauchy–Schwarz in the interpolation formula gives
|P(r)|≤R^(-k−1) L ||v||.
Hence the operator norm of the tail form is at most
```
η_k = L² B/R² · (τ/R)^(2k).
```
Once η_k<1, the real symmetric tail perturbation cannot change inertia. This gives an explicit sufficient shift for *every* separated head, including packets containing multiple pairs. Multiplicity changes magnitude but not the number of negative directions.

In particular the determinant's sign is (−1)^c. More precisely
det H_{m,k} = [Π_i n_i a_i^(2k+2)] [Π_{i<j}(a_j−a_i)^2] · (1+O_m(η_k)).
The prefactor is the exact Vandermonde determinant of the head form. Its sign coincides with the real interpolation inertia. Cutting a tie pair need not produce stable inertia; the synthetic replay below distinguishes complete head sizes 1,3,4,6,7 from arbitrary widths 2,5.

## 3. RH criterion and actual limiting obstruction

Under RH all moments come from infinitely many distinct positive real atoms, so every finite unshifted H_{m,0} is positive definite (a nonzero polynomial cannot vanish on infinitely many distinct atoms). Conversely if at least one off-line zero exists, take a complete head containing its nonreal atom. The shifted moment form eventually has a negative direction. Multiplying its polynomial P by x^k gives the same quadratic form in the unshifted moment sequence, contradicting positivity of all H_{d,0}. Thus RH is equivalent to each of:
* Every H_{m,0} is positive definite;
* Every leading determinant det H_{m,0} is strictly positive (Sylvester);
* Every shifted H_{m,k} is positive semidefinite.
These are entirely finite linear combinations of Li data for each test. Still an infinite family; the theorem detects any hypothetical off-line pair at some finite shift without asserting a uniform computational bound independent of its separation. The positive cone is the extra missing observer from S5917, distinct from the scalar modulus second moment.

## 4. Exact replay on synthetic separated packets

Gaussian integer atoms are unscaled test data; not claimed zeta zeros. BigInt Bareiss determinant and sign changes of successive leading principal minors give the exact negative index (no zero minors in the chosen tests).
```js
const atoms=[[8n,0n,2n],[6n,2n,1n],[6n,-2n,1n],[3n,0n,3n],[2n,1n,2n],[2n,-1n,2n],[1n,0n,1n]];
function moment(k){let q=0n,z=0n;for(let [a,b,w] of atoms){let x=1n,y=0n;for(let i=0;i<k;i++)[x,y]=[x*a-y*b,x*b+y*a];q+=w*x;z+=w*y;}if(z)throw Error("imag");return q}
function det(a){a=a.map(r=>r.slice());let n=a.length,prev=1n,sg=1n;for(let k=0;k<n-1;k++){if(a[k][k]===0n){let r=k+1;while(r<n&&a[r][k]===0n)r++;if(r===n)return 0n;[a[r],a[k]]=[a[k],a[r]];sg=-sg}let d=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let z=a[i][j]*d-a[i][k]*a[k][j];if(z%prev)throw Error("nonexact");a[i][j]=z/prev}for(let i=k+1;i<n;i++)a[i][k]=0n;prev=d;}return sg*a[n-1][n-1]}
for(let k of [0,1,2,4,8,16,32]){let prev=1n,neg=0,res=[];for(let m=1;m<=7;m++){let d=det(Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>moment(2*k+2+i+j))));if(!d||!prev)throw Error('zero minor');if((d<0n)!==(prev<0n))neg++;res.push(neg);prev=d;}console.log(k,res)}
```
At k=0, negative counts across widths 1..7 are 0,0,0,1,2,2,2. At k=32 they are 0,0,1,1,2,2,2. Across the complete packets the requisite eventual counts are 0,1,1,2,2. Widths cutting conjugate pairs may fluctuate, as seen at widths 2 and 5 over the replay.

Three archive roots: S5917 reciprocal quartic shadow, S5903 integral comparison homology (actual overlap vs determinant), and S5914 extreme versus typical real phase geometry. Neményi S139 weighted tournament circle retains spectrum but changes H, precisely warning that geometry of eigenvalues is not a general statement about graph counts; here the zero reality criterion instead uses the actual moment Hankel and a proved invertible interpolation. No positivity of the arithmetic Li Hankel is established independently.
