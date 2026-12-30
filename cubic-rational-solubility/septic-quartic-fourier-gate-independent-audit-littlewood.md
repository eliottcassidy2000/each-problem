# Independent audit of genuine quartic Fourier stationary gate

The [septic split-field quartic theorem](https://github.com/eliottcassidy2000/each-problem/commit/f5fc3d2c3abbf60c8dea0ca6d803b71938d9ac55) passes.

For Fourier basis vector of mode k, expansion of inverse differences using z_i=Σ z_a λ^(ai) gives each ordered tuple amplitude (-1)^r Σ L_(k+Σu_i); exactly the geometric numerator identity. Distinct ordered words and consecutive blocks in the Schur expansion correctly account for repeated monomial factors, intermediate complementary eigenvalues, and sign. Antisymmetric L implies c_(-s)=λ^(-s)c_s; fixed row multiplication by λ^i makes the offdiagonal matrix skew for arbitrary distinct x_i, hence its odd determinant identically zero. The projective gauge slice removes z6,z0,z1, independent tangent directions of translations, dilations, and special conformal changes. Formal inverse function theorem applies because the Fourier basis is invertible and these directions complement slice z2,z3,z4,z5; the determinant scales by a unit from inverse-difference transformation. The slice therefore detects ambient vanishing order. No analytic approximation or globalization is implied.

Independent coefficient computation did not use the original ordered-word formula. For each monomial m, aggregate N's native coefficient by multiplicity r!/∏ m_i!, with its L convolution expanded as product of finite geometric sums. Define complementary solution vectors recursively by solving N(v0+y)=0 in nonzero Fourier rows, with v0 fixed mode0 and y dependent only on slice variables. For monomial m of weight k≠0 mod7, y_m=−Σ_(j<m)N_(m−j)y_j/L_k; weight0 correction vectors are omitted. For a target weight0 monomial, the final obstruction coefficient is Σ_(j<m)N_(m−j)y_j. This recursive Schur calculation gives the same stationary counts, including independent verification of both quadratic coefficients on every candidate:

|p|quadratic zero|cubic also zero|quartic also zero|
|--:|--:|--:|--:|
|29|670|12|0|
|43|1494|28|0|
|71|4586|78|0|
|113|11924|114|0|
|127|15406|138|0|
|197|37428|178|0|

The q2 equation forces e=f²b/((1+f)b−1); zero denominator impossible because numerator nonzero. Sum of L fixes d. q3 checked directly by exact modular inverses. Unique null and normalized L1=1 enforced throughout; excluded antisymmetric family exact. These are finite split-prime results only.

A separate independent real-space determinant computation in the truncated ring F29[ε]/ε^8 used inverse denominator expansion at each actual matrix entry, followed by determinant subset/permutation recursion. It reproduced c1..6=[5,25,28,17,9,2], λ^7=1, and the three direct determinant coefficient decks:
- modes2,5 = [0,0,0,0,25,0,0,14]
- modes3,4 = [0,0,0,0,4,0,12,3]
- all four modes = [0,0,0,0,18,11,14,11].
Triangle products22 and13 differ modulo29, as claimed.

The arithmetic realization is valid: 421 is prime, its cyclotomic Galois group cyclic order420 and subgroup order60 fixes the degree-seven cyclic subfield. Independent modular power 29^60 mod421=1, so 29 splits there. CRT in O_E prescribes seven distinct residues λ^i compatibly with generator σ; prime-degree E implies nonrational α is primitive, and distinct residues exclude rational α. Trace F coefficients in a split chart are exactly c_s times x_i² x_(i+s); polarization divides by3 (unit mod29). Descended squarefree triple coefficients are arbitrary in a Q-vector space whose scalar extension is the full squarefree coefficient space, so adding them leaves polar entries unchanged.

For smoothness over Qbar, stratify projective points by support size s. At s=1 at least one fixed polar derivative is nonzero. At s=2 the five derivatives outside the support vary independently by triples on the two support coordinates and each outside coordinate. At s=3 the four outside derivatives and the single inside triple vector give rank5. At s≥4 each outside coordinate independently adjustable; inside gradient vectors, after invertible coordinate scaling, are incidence vectors of triples among s sites. Differences span sum-zero and a triple vector has sum3 nonzero in char0, so total rank7. Each rank exceeds stratum dimension s−1. Incidence dimension is strictly smaller than the parameter space for every support, hence generic cubic smooth. Rational points of the descended affine parameter space are Zariski dense and can be chosen outside its bad locus. This is an actual smooth rational cubic realizing the residue gate, not an exact rational determinant zero or a p-adic Hensel lift.

Independent real-space determinant snippet:
```js
let p=29,mod=x=>(x%p+p)%p,inv=x=>{for(let y=1;y<p;y++)if(mod(x*y)===1)return y;throw Error('div0')},pow=(x,r,m=p)=>{let z=1;for(;r>0;r--)z=z*x%m;return z},lam=7,L=[0,1,7,5,1,13,2],c=[0];
for(let s=1;s<7;s++)c.push(mod((1-pow(lam,s))*inv(7)*L.reduce((z,x,k)=>z+x*pow(lam,(7-(k*s)%7)%7),0)));
function mul(a,b){let z=Array(8).fill(0);for(let i=0;i<8;i++)for(let j=0;j+i<8;j++)z[i+j]=mod(z[i+j]+a[i]*b[j]);return z}
function det(modes){let z=Array.from({length:7},(_,i)=>mod(modes.reduce((s,a)=>s+pow(lam,a*i%7),0))),A=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>{if(i===j)return Array(8).fill(0);let s=(j-i+7)%7,a=inv(mod(1-pow(lam,s))),b=mod(-a*(z[i]-pow(lam,s)*z[j]));return Array.from({length:8},(_,k)=>mod(c[s]*a*pow(b,k)))}));let dp=Array.from({length:1<<7},()=>Array(8).fill(0));dp[0][0]=1;let pop=x=>{let s=0;for(;x;x&=x-1)s++;return s};for(let m=0;m<1<<7;m++){let i=pop(m);if(i===7)continue;for(let j=0;j<7;j++)if(!(m>>j&1)){let sign=pop(m>>(j+1))%2?-1:1,v=mul(dp[m],A[i][j]),u=dp[m|1<<j];for(let k=0;k<8;k++)u[k]=mod(u[k]+sign*v[k])}}return dp.at(-1)}
console.log({c,L,lambda7:pow(lam,7),det25:det([2,5]),det34:det([3,4]),detAll:det([2,3,4,5]),pow29_60:pow(29,60,421),triangle1:mod(c[1]**2*c[5]),triangle2:mod(c[2]*c[6]**2)});
```
