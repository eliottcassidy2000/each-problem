# S174: every mirrored cyclic wrapper has the same mod-eight feedback receiver

**Status:** proved for arbitrary nonempty A,Z and every feedback size. Exact next-bit obstruction and all-size selected-seed 3-adic valuation. This extends the historical [S174 mirror obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/synthesis/NOTE.md) and [two fixed feedback clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md), not global spectrum completeness.

## 1. Positive single-index receiver for arbitrary feedback

Let T=A→A*→Z→A via uniform cyclic orientation. Put x_i=i!p_A(i), z_i=i!p_Z(i), x_0=z_0=0, with out-of-range indices zero. Reversal preserves the path-cover profile of A. The cyclic-run formula from [S172 extension](https://github.com/eliottcassidy2000/each-problem/commit/f32472622c6ca1fe68b8fd0889272f81af8a504a) condenses to a single sum:
```
H(T) = Σ_(l>=1) z_l [(x_(l-1)+x_l)^2+(x_l+x_(l+1))^2+x_l²].
```
Indeed for fixed l runs in Z, the old sides can have l−1,l or l+1 runs each; their counts must differ by at most one. All three equal gives three start positions, otherwise the counts determine the unique start. The expansion is precisely the displayed three squares. This uses the exact ordered-run counts and is valid for arbitrary feedback orientation, not just transitive feedback or particular seeds. At l=1 it reduces to the historical norm (F_A(2)−F_A(1))²+2F_A(1)².

## 2. A universal dyadic receiver, and the one bit it loses

**Theorem.** For every nonempty A and Z,
`H(A→A*→Z→A) ≡ H(Z)+F_Z(2) (mod 8).`
For transitive Z of size r this is 2^r+1 modulo 8, i.e. 3,5,1 for r=1,2,r>=3, independent of A.

The exact next-bit theorem is as follows. Write a=x1=H(A) odd, b=x2/2=p_A(2), c=x3/2=3p_A(3), B=z2/2, C=z3/2. Then
```
H(T) ≡ 3H(Z)+z2 +8 ( α(A)+Bc+C(b+c) ) mod16,
α(A) = (a²−1)/8 + b(b+a)/2 mod2.
```
Integer divisions in α are exact. For tournaments on a fixed number of vertices, b mod2 and c mod2 depend only on that order, because each path block has an odd number of Hamilton paths and hence p_A(j)≡S(|A|,j) mod2. Thus at fixed A order, **all** feedback contexts modulo16 preserve exactly one additional seed-dependent bit α(A) beyond the feedback-only modulo8 receiver. Changing that bit shifts H by 8 mod16 for every Z simultaneously.

Proof. Let S_l be the three-square coefficient. Terms l>=4 vanish modulo16: at l=4,5 the z_l are divisible by eight and all x_(l−1),x_l,x_(l+1) are even; at l>=6 z_l are divisible by16. For l=1,2,3 substitute x1=a, x2=2b, x3=2c and x4 divisible by8. Then
S1=3a²+4b(b+a),
S2=a²+12b²+4c²+4ab+8bc,
S3=4b²+12c²+8bc mod16.
Multiplying by respectively z1=H(Z) odd, z2=2B and z3=2C yields the stated formula, using a²=1 mod8 and b²+ab=0 mod2. Reducing mod8 cancels the seed bit and gives 3H(Z)+z2 = H(Z)+F_Z(2). At transitive Z every subset in a two-slot distribution gives a unique path pair, so F_Z(2)=2^r. QED.

The bit is genuinely independent of the old side's scalar H and order. At five vertices, under lexicographic unordered pair bit order (bit1 means lower→higher), masks 983 and 947 have respectively profile rows (15,39,33,10,1) and (15,45,35,10,1). Both have H=15 but α=1 and0 respectively. Thus EVERY choice of Z distinguishes these mirrored wrappers modulo16 while modulo8 they agree. The two profiles are finite exact controls, not an equality of full profiles.

## 3. All-feedback 3-adic law for the archived seed family

Now specialize A to m>=1 ordinal factors using historical equal-profile five-vertex seeds with f(u)=u^5+6u³+2u. Hence F_A(u)=f(u)^m. For every integer u, 3 divides f(u), by reduction at u=0,1,2. Let x'_i=x_i/3^m; these are integers by binomial inversion
x_i=Σ_(j=0)^i(-1)^(i-j)binom(i,j)f(j)^m.

It follows immediately that 9^m divides H for ANY feedback tournament Z. The normalized 3-residue is completely determined:
```
H/9^m ≡ H(Z)           mod3, if m even;
H/9^m ≡ −F_Z(2)        mod3, if m odd.
```
Proof: z_l divisible3 for l>=3. For x'_1,x'_2,x'_3 use f(1)/3=3, f(2)/3=28, f(3)/3=137. Mod3 these give x'_1=0, x'_2=1, x'_3=(-1)^m by binomial inversion. The normalized S1=1, S2=1+2(-1)^m modulo3. If m even the latter is0, otherwise2; substitute z2=F_Z(2)−2H(Z). QED.

Consequently for every transitive feedback group of **arbitrary size r>=1**,
```
v3(H)=2m,
H/9^m ≡ 2 mod3 exactly when m odd and r even; otherwise 1.
```
For nontransitive feedback this exactly classifies whether the valuation equals 2m or is strictly larger: use H(Z) for even m and F_Z(2) for odd m. No finite recurrence extrapolation or bound on feedback size is required. The simultaneous mod8 theorem shows r=1,2 and r>=3 distinguish three feedback phases; the 3-adic valuation nevertheless never changes on the transitive rail.

## 4. General finite precision bank

At any modulus p^e, only indices l with v_p(l!)<e can contribute to the unnormalized H, because z_l=l!p_Z(l). The largest needed old-side coordinate is therefore one more than the largest surviving l. For transitive Z_r, each z_l is the integer finite difference of j^r, j≤l. Thus for any fixed p^e, the feedback-size variable has an explicit eventually periodic response: unit bases give periods ord_(p^e)(j), nonunits vanish after bounded exponent r. This is an exact finite modular receiver at each precision, not a uniform integer-spectrum theorem. For the normalized 9^m bank the same truncation holds, with x'_i obtained by finite differences of (f(j)/3)^m.

## 5. Reproduction

Independent endpoint subset-DP and least-vertex partition DP enumerated 1099 labelled tournaments through order5 (1+2+8+64+1024) and yielded 15 distinct path-cover profiles across those orders. The mod16 identity was tested on every 225 pair of distinct profile records, including the two H15 hostiles. The all-feedback normalized 3-law was evaluated by independent finite differences for m=1..24 and r=1..48 (1152 controls). For reproducing the profile DP and congruences, use:
```js
function profile(A){
 let n=A.length,N=1<<n,h=Array(N).fill(0n),
 dp=Array.from({length:N},()=>Array(n).fill(0n));
 for(let i=0;i<n;i++)dp[1<<i][i]=1n;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){
  h[s]+=dp[s][i];
  for(let j=0;j<n;j++)if(!(s>>j&1)&&(A[i]>>j&1))dp[s|(1<<j)][j]+=dp[s][i]
 }
 let P=Array.from({length:N},()=>Array(n+1).fill(0n));P[0][0]=1n;
 for(let s=1;s<N;s++){let z=s&-s;
  for(let t=s;t;t=(t-1)&s)if(t&z)for(let j=1;j<=n;j++)P[s][j]+=h[t]*P[s^t][j-1]
 }return P[N-1]
}
const fac=k=>{let x=1n;for(let j=2;j<=k;j++)x*=BigInt(j);return x};
let U=new Map;
for(let n=1;n<=5;n++){
 let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 for(let m=0;m<1<<E.length;m++){
  let A=Array(n).fill(0);E.forEach(([i,j],k)=>{if(m>>k&1)A[i]|=1<<j;else A[j]|=1<<i});
  let p=profile(A);U.set(p.map(String).join(","),p)
 }}
if(U.size!==15)throw Error("profile count");
for(let A of U.values())for(let Z of U.values()){
 let x=Array(8).fill(0n),z=Array(8).fill(0n);
 for(let i=1;i<A.length;i++)x[i]=fac(i)*A[i];
 for(let i=1;i<Z.length;i++)z[i]=fac(i)*Z[i];
 let H=0n;for(let l=1;l<z.length-1;l++)H+=z[l]*((x[l-1]+x[l])**2n+(x[l]+x[l+1])**2n+x[l]**2n);
 let a=x[1],b=x[2]/2n,c=x[3]/2n,B=z[2]/2n,C=z[3]/2n;
 let alpha=(a*a-1n)/8n+b*(a+b)/2n;
 if((H-3n*z[1]-z[2]-8n*(alpha+B*c+C*(b+c)))%16n)throw Error("mod16")
}
```

## Three archive bridges

- [S174 7417 mirror trace clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/counts7417/README.md): local mirror coordinates versus entire-word collisions. Here one seed-dependent bit remains hidden at mod8 and is exposed by precisely one further dyadic digit.
- [S174 palindrome discriminant sieve](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/palindromes/REPORT.md): a quadratic identity can force a prime splitting restriction without establishing primality. Our 3-adic identity forces valuation at arbitrary feedback depth.
- [S174 balanced score-shell E7 reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/lattices/theorem.md): closure introduces additional directions outside the original score coset; here the next dyadic level exposes an extra direction not inferable from scalar H or body size.
- Germain S153 seven-orbit local/global charts lose physical H under overly coarse gluing. Our seed-dependent bit is an explicitly recoverable defect at the first higher precision, a different and much smaller exact arithmetic model.

No claim about a new prime realization lane, unrestricted 7 or21, asymptotic primality, or global absolute shtukas.
