# S21 extension means: integral tomography on the odd-cycle deficit registers

Source: [KPS S21](https://github.com/eliottcassidy2000/math/commit/e035e29e1e48316d403cc455b5fc6e4718609806), THM-5126(C). Credit the existing [half-exterior probe](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chan_pak_half_exterior_odd_cycle_profile_probe_20261210.md) for the odd-cycle polynomial and half-size rational recovery. This note adds the exact integral image of the RANDOM extension-mean bank.

## Theorem
Let n>=3, m=floor((n-1)/2), e=n-2m in {1,2}. Write the principal Redei-Berge specialization P(x)=x^n+2x^e Q(x^2), where deg Q<m and Q has integer coefficients (odd-cycle packing expansion; every nonempty packing has weight divisible by 2). Let E_k be the mean Hamilton path count on adding k new uniformly oriented vertices; E_0=H. Define the normalized defect reads
D_l=2^(2(l-1)) (E_(l-1)(T)-E_(l-1)(TT_n))/(2 (l-1)!), l=1,...,m.
Then D_l=sum_{x=1}^l binom(l,x)x^e Q(x^2). These are integers. The formal map from coefficients of Q to D has Smith factors
- odd n: (2j-1)!;
- even n: j(2j-1)!,
for j=1,...,m. The image is exactly the stated diagonal divisibility conditions after integral triangular row operations. It is a FORMAL lattice, not a characterization of realizable tournament profiles.

Proof: THM-5126 gives E_k=k!2^(1-k) sum_j binom(k+1,j)2^(-j) P_j, with P_j ordered path-cover counts. On expanding P(x)=sum_j binom(x,j)P_j and using binomial expectation, 2^(2k) E_k/k! = sum_{x=0}^{k+1} binom(k+1,x)P(x). Subtract the transitive baseline and divide by 2. The binomial matrix is integral unitriangular. For the next evaluation matrix use the monic Newton basis Q_j(z)=prod_{i=1}^{j-1}(z-i^2). At x positive, x*Q_j(x^2)=(2j-1)! binom(x+j-1,2j-1). For e=2 the corresponding formula is j(2j-1)! [binom(x+j,2j)+binom(x+j-1,2j)]. Both quotient matrices are lower unitriangular. Factors divide the next factors, giving Smith form. Invert the binomial transform and then the lower unitriangular Newton quotient matrix before testing divisibility.

At n=9 the factors are 1,6,120,5040; at n=10 they are 1,12,360,20160. This prices how many prime-power digits can be lost even though rational reconstruction is exact. Mod p rank is the number of j with p not dividing the listed factor. For odd p and either parity it is min(m,(p-1)/2). At p=2, only j=1 survives. For mod p^a the kernel size is product_j gcd(p^a,d_j). The difference reflects parity of the original tournament order, not only the number of registers.

## Replay
80850 exact Newton entry checks, n=3..100, every j,x=1..m:
```js
function f(n){let v=1n;for(let k=2;k<=n;k++)v*=BigInt(k);return v}
function C(n,k){return k<0||k>n?0n:f(n)/f(k)/f(n-k)}
for(let n=3;n<=100;n++){let m=Math.floor((n-1)/2),e=n-2*m;
for(let j=1;j<=m;j++)for(let x=1;x<=m;x++){
let v=BigInt(x)**BigInt(e);for(let i=1;i<j;i++)v*=BigInt(x*x-i*i);
let d=f(2*j-1)*BigInt(e===2?j:1);
let q=e===1?C(x+j-1,2*j-1):C(x+j,2*j)+C(x+j-1,2*j);
if(v!==d*q)throw Error("bad");
}}
```
## Dictionary
Klein's S296 divisor-grid inversion is a multiplicative analogue: invert the zeta receiver then test diagonal arithmetic divisibility. Here the receiver is a binomial Ferrers staircase. Historical S228 unary-collar factorial Smith factors and S235 reflected Lah polynomials supply adjacent examples of exact integral reads; the latter reflection is now x -> -x rather than x -> -1-x. The Gilbreath Rule90 parity shadow is the reduction of the normalized bank, not the complete integer image. None of these gives Chan-Pak coverage; S21's 65 dyadic lines remain a sparse constructive family.
