# S96: exact Eulerian angle crossover and obstruction to Hamilton-max coincidence

Historical [S96 session close](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49) and [actual computation](https://github.com/eliottcassidy2000/math/commit/c536b29bc300fd599cf98b3c082ff612d4914f8f). The examples |A_3(omega)|=3 and |A_6(omega)|=189 are correct; the proposed general Paley-prime maximum connection is false. Here is the exact angle law including its near-antipodal crossover, and an independent infinite obstruction needing no Hamilton extremal theorem.

## 1. Pole expansion

Use A_n(t)=sum_{permutations} t^(number of ascents), n>=1, A_0=1. Its exponential generating series is (1−t)/(exp((t−1)z)−t). This follows either from the standard insertion recurrence A_(n+1)=(1+nt)A_n+t(1−t)A'_n or by summing the geometric series.

Put t=exp(i theta), 0<theta<=pi. The poles in z are z_j=i(theta+2pi j)/(t−1), j in Z, all simple with residue −1/t. The coefficient can be computed by integrating the generating function divided by z^(n+1) on expanding circles staying a fixed distance from all poles. Such circles exist because the pole radii form two separated arithmetic progressions (at theta=pi they coincide in pairs). The generating function stays bounded on these circles: sufficiently far to either side of the imaginary axis in the (t−1)z coordinate this is immediate from the exponential, and in its bounded real strip it follows from compactness modulo the imaginary period away from the zeros. The outer integral tends to zero for n>=1. Summing the absolutely convergent residues gives the exact identity
```
A_n(e^(i theta)) =
 n! e^(i(n−1)theta/2) (2 sin(theta/2)/theta)^(n+1)
 Z_n(theta),
Z_n(theta)=sum_{j in Z} (theta/(theta+2pi j))^(n+1).
```
The phase is independently required by Eulerian reciprocity. For fixed 0<theta<pi, j=0 is the unique dominant term; all others are geometrically suppressed. At theta=pi the j=0,−1 poles tie and cancel exactly when n is even. This corrects S96's claim that A_n(−1)=0 for all n>=2: at n odd the sum instead has nonzero tangent-number magnitude.

## 2. Exact near-antipodal crossover

For any fixed A>0 uniformly in 0<=a<=A, set theta_n=pi−a/n (for n large). The sum of the terms other than j=0,−1 is O_A(3^(-n)) (a slightly larger fixed base suffices; for theta<=pi, theta/(2pi+theta)<=1/3 and theta/(4pi−theta)<=1/3). The second term has sign (−1)^(n+1), and
```
[theta_n/(2pi−theta_n)]^(n+1)
  = exp(−2a/pi)(1+O_A(1/n)).
```
Thus
```
Z_n(pi−a/n)=1+(−1)^(n+1)exp(−2a/pi)+O_A(1/n).
```
This is a true two-pole boundary layer from a discrete parity invariant to the continuous angle variable, rather than a mere Wallis analogy. For an even n, a=0 gives the exact zero; for nearby a>0 the second pole suppresses the leading coefficient. No analogous claim about the pointwise H-maximizing tournament follows.

## 3. Cube-root value eventually exceeds EVERY Hamilton count

At theta=2pi/3, theta/(theta+2pi j)=1/(1+3j). Consequently
```
|A_n(omega)| ~ n! (3 sqrt(3)/(2pi))^(n+1).
```
The normalized pole factor is 1+(−1)^(n+1)2^(−n−1)+O(4^(−n−1)). Set p odd, n=p−1. The absolute tail of Z apart from j=0 is bounded by sum_{l>=2} l^(−p) <= 2^(−p)+2^(1−p)/(p−1); hence Z>0.99 for p>=23.

For any p-vertex tournament, partition permutation positions into the disjoint pairs (1,2),(3,4),... . Any Hamilton path must use the permitted orientation at each pair. Swapping these pairs independently gives orbits of size 2^floor(p/2) on permutations, with precisely one ordering per orbit respecting all named pair arcs. Therefore
```
H(T) <= p!/2^floor(p/2).
```
Combining,
```
|A_(p−1)(omega)| / (p!/2^((p−1)/2))
>= .99 (3 sqrt(6)/(2pi))^p / (sqrt(2) p)
> .99 (7/6)^p/(sqrt(2) p) >1   for p>=23.
```
For the middle comparison use pi<22/7 and sqrt(6)>22/9; the last expression is >1 at 23 by squaring rationally and strictly increases for p>=23. This disproves the coincidence at *every* Paley prime p>=23, and even every odd order p>=23, without any external maximum theorem or large tournament search.

At p=23 the exact magnitude is 14233537708408467549, exceeding the elementary upper bound 12623055048283680000. At p=11 the cube-root value |A_10(omega)|=448821 is distinct from the archived 95095, though the elementary pair bound does not prove the exact maximum there. Exact recurrence:
```js
let a=[1n],fact=1n;
for(let n=2;n<=22;n++){
 fact*=BigInt(n);let v=Array(n).fill(0n);
 for(let k=0;k<n;k++)v[k]=BigInt(k+1)*(a[k]??0n)+BigInt(n-k)*(a[k-1]??0n);
 a=v;
}
let s=[0n,0n,0n];a.forEach((v,k)=>s[k%3]+=v);
let x=s[0]-s[2],y=s[1]-s[2],norm=x*x-x*y+y*y;
let upper=23n*fact/2n**11n;
if(norm<=upper*upper)throw Error("cube root maximum");
```

## 4. Separate two distinct forward polynomials

S96 actually computes the label-ascending statistic G_T(z)=sum_{directed Hamilton paths P} z^asc(P), not the invariant F_T(z) that sums over ALL permutations by their number of tournament-forward arcs. The exact average identity sum_T G_T(z)=2^(binom(n,2)−n+1) A_n(z) follows by counting each named permutation's forced arcs. It extends the angle asymptotic to the *mean of this label-dependent statistic*, not to an individual unlabelled tournament invariant. In particular G_T(1)=H(T), and G_T(−1) is odd by parity of H. Neither fact makes G_T(i) a full tournament register.

Even its Gaussian norm is not isomorphism-invariant: at n=4 reverse just bit 2 in the lexicographic pair list (i.e. arc 0->3), starting from the transitive orientation. Then G_T(i)=−4−i, norm 17. Relabel by swapping 0,1, and G_T(i)=−3+2i, norm 13. These are isomorphic tournaments. Both follow by literal enumeration:
```js
function G(A){let n=A.length,s=[0,0,0,0];
 function rec(p,m,k){
  if(p.length===n){s[k%4]++;return}
  for(let j=0;j<n;j++)if(!(m>>j&1)&&(!p.length||A[p.at(-1)][j]))
    rec([...p,j],m|1<<j,k+(p.length&&p.at(-1)<j?1:0));
 }rec([],0,0);return [s[0]-s[2],s[1]-s[3]];
}
let A=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>+(i<j)));
A[0][3]=0;A[3][0]=1;
let p=[1,0,2,3],B=p.map(i=>p.map(j=>A[i][j]));
if(G(A).join()!= "-4,-1"||G(B).join()!="-3,2")throw Error("Gaussian relabel");
```
The mean identity remains exact. Keeping the naming convention is essential before transferring to cyclotomic, spectral or modular tournament registers.
