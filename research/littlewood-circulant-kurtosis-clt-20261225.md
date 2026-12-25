# Littlewood transfer 474 — a Gaussian fluctuation law for random circulant spectral kurtosis

Source [Opus March 12 S67](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5), HYP-527–532, the Walsh degree hierarchy and constant sine-spectrum second moment. Previous transfer [473](https://github.com/eliottcassidy2000/each-problem/commit/efdc3ff0d70f5fa469ee956ca693a2003784bf8d) gives exact fourth-moment Walsh support and variance, but not the fluctuation. This pass proves the fluctuation via signed linear constraints and reports the exact missing p=19 Walsh H variance. No inference from variance dominance to deterministic H maxima is made.

## Central limit theorem

Let p=2m+1 tend to infinity through odd primes, σ uniform independent chord signs, Q the orthogonal sine transform from pass 473, Y=Qσ, and M=(1/m)sum_t Y_t^4. Then
```
sqrt(m) (M - (3-6/p))  -->  N(0,24).
```
In fact for each fixed real t the characteristic function differs from that of N(0,24) by O_t(p^(-1/2)). This is the random signed circulant ensemble, not a law for the deterministic Paley distribution or the unrestricted random tournament.

The proof starts from the earlier exact Walsh statement: the constant is 3-6/p; the quadratic variance is 64/(mp²); and the quartic support consists of N=(p−1)(p−5)(p−7)/48 distinct four-subsets E of the m chord classes satisfying a signed zero-sum relation. Each E has one relation up to overall sign, and the coefficient of σ_E is 24 times its product sign divided by mp. Define
```
F(X) = N^(-1/2) sum_E sign(E) product_{i in E} X_i.
```
For p>=11, under either independent standard Gaussian or Rademacher X, EF=0 and EF²=1 by distinct-index orthogonality. The quadratic residual vanishes in L² after multiplying M by sqrt(m), with variance 64/p². The quartic coefficient scale after multiplying by sqrt(m) has square 576N/(mp²)→24 with error O(1/p). It suffices to prove F is asymptotically standard Gaussian.

## The rank-three contraction fence

Define the symmetric ordered kernel f(i1,i2,i3,i4)=sign(E)/(24 sqrt(N)) on permutations of legal E, zero elsewhere. For 1<=r<=3 its r-contraction is the tensor
```
(f tensor_r f)(I,J)=sum_K f(I,K)f(J,K),
   |I|=|J|=4-r, |K|=r.
```
The squared Frobenius norm is a sum of four products over I,J,K,L. There are eight *position* variables (2(4-r)+2r), and a nonzero contribution must satisfy four signed linear equations on the blocks (I,K),(J,K),(I,L),(J,L). Enumerate the at most 16^4 choices of signs. In any choice the first three equations have rank three over F_p: the second is the sole one among them containing the nonempty J block, the third the sole one containing nonempty L, leaving the first nonzero. This bound is on formal positions before restricting them to actual chord representatives; even if actual cross-block labels coincide, that can only restrict the same solution set. Thus there are at most p^5 configurations per sign choice. Each kernel product is O(p^-6). Hence all three contraction norms satisfy
```
||f tensor_r f||² = O(1/p),  r=1,2,3.
```
The estimate would be invalid if one merely multiplied marginal support counts; the rank proof keeps the shared blocks named.

## Gaussian input: direct integration-by-parts argument

For standard independent Gaussians G, write I_d(h) for the d-th Wick polynomial of symmetric tensor h. Then F(G)=I_4(f). The usual Hermite product calculation is included for clarity: multiplying the generating series exp(tx-t²/2) and exp(sx-s²/2) produces the extra factor exp(ts), so for one coordinate the product contracts r of the positions with coefficient r! binom(a,r)binom(b,r); multiplying over coordinates and symmetrizing gives
```
I_a(h)I_b(k) = sum_{r=0}^{min(a,b)}
 r! binom(a,r) binom(b,r) I_(a+b-2r)(sym(h tensor_r k)).
```
Orthogonal Hermite degrees have squared norm d!||h||². Since ∂_i F=4 I_3(f_i), expand ||gradient F||²/4=4 sum_i I_3(f_i)^2. The constant part is 1 (variance EF²=1). The positive-degree parts correspond to f tensor_1 f, f tensor_2 f, f tensor_3 f. Symmetrization does not increase norm. The rank-three fence gives variance O(1/p) for ||gradient F||²/4. Gaussian integration by parts gives E[F phi(F)]=(1/4)E[phi'(F)||gradient F||²]: each monomial has degree four and distinct factors, so the Gaussian Ornstein-Uhlenbeck operator Δ−G·gradient acts as −4. For phi(u)=exp(itu) this yields the characteristic-function ODE
```
varphi'(t) = -t varphi(t) + O(|t|/sqrt(p)), varphi(0)=1.
```
Solving on each fixed bounded t interval proves convergence to exp(−t²/2) with O_t(p^-1/2) error.

## Rademacher input: explicit replacement

Replace input coordinates one at a time. With the current variable removed, write F=A+X_i B independent of X_i. The two distributions match moments through third order, so Taylor's fourth-order bound for exp(itF) costs O_t(E B^4). For completeness, any degree-d multilinear polynomial V in independent symmetric mean-zero variables of variance one and fourth moment <=3 has
```
||V||_4² <= sum_S 3^|S| c_S² <= 3^d ||V||_2².
```
Proof by adding one coordinate: with V=A+XB, expansion gives E V⁴ <= E A⁴+6E A²B²+3E B⁴ <= (||A||_4²+3||B||_4²)² by Cauchy. Induct, starting with a constant. B has degree three. The number of supports containing any chord is exactly 4N/m by multiplicative symmetry of the signed zero-sum condition, so E B²=4/m, uniformly at every replacement step. Thus total replacement error is O_t(m(4/m)²)=O_t(1/p). This proves the stated CLT, including characteristic-function rate. Adding the negligible quadratic residual changes the characteristic function by O_t(1/p) using Cauchy; the deterministic rescaling changes it by O_t(1/p).

## Exact finite replay of the signed contractions

At each p the replay constructs the literal signed four-set incidence split matrices, then sums every squared Gram entry as integers. Rows and columns are unordered blocks of lengths 4-r and r; to turn integer energy into ordered contraction norm squared multiply by ((4-r)! r!)²/(24^4 N²). For r=3 the split matrix transposes the r=1 case. At p=97 the two raw energies are 91,597,152 and 177,658,944 for r=1,2 respectively; the scaled p-times-norm values stay small and bounded. The analytic rank estimate establishes the all-prime result, numerical data only illustrate it.
```js
function contracts(p){
 const m=(p-1)/2,E=[];for(let a=1;a<=m;a++)for(let b=a+1;b<=m;b++)for(let c=b+1;c<=m;c++)for(let d=c+1;d<=m;d++){for(let e of [-1,1])for(let f of [-1,1])for(let g of [-1,1])if((a+e*b+f*c+g*d)%p===0)E.push([[a,b,c,d],e*f*g])}
 const N=E.length;if(48*N!==(p-1)*(p-5)*(p-7))throw Error("N");
 let out=[];for(let r of [1,2]){
  const rows=new Map,cols=new Map;
  for(let [e,s] of E)for(let mask=1;mask<15;mask++){let I=[],K=[];for(let i=0;i<4;i++)((mask>>i)&1?K:I).push(e[i]);if(K.length!==r)continue;
   let a=I.join(),b=K.join();if(!cols.has(b))cols.set(b,cols.size);if(!rows.has(a))rows.set(a,[]);rows.get(a).push([cols.get(b),s]);}
  const C=cols.size,G=new Int32Array(C*C);for(let R of rows.values())for(let [k,s] of R)for(let [l,t] of R)G[k*C+l]+=s*t;
  let energy=0;for(let x of G)energy+=x*x;let factor=r===1?36:16;out.push([r,energy,p*factor*energy/(24**4*N*N)]);
 }
 return {p,N,contractions:out};
}
console.log([11,13,19,23,31,43,61,97].map(contracts));
```

## Audit of the archived H Walsh dominance

The [full p=19 cube](https://github.com/eliottcassidy2000/each-problem/commit/2c150445807a6915c83e21adbdcd979667c2acde) is now decomposed by exact squared Walsh coefficient mass. For degrees 2,4,6,8, in common numerator units 512²:
```
213863882682311061929280
3120051082588337380393440
1652130289829240689287744
566431514094182332176
```
Thus the degree-4/degree-2 ratio is 14.588957440855443..., and degree shares are 4.2888%,62.5686%,33.1313%,0.01136%. This continues the archive's finite monotonic ratio through order19 but does not prove all-order monotonicity or deterministic optimality. In particular at 19 the quadratic component *also* favors carousel over Paley. The exact one-flip barrier and multiple local maxima contradict a scalar interpretation of spectral variance.

Here is the exact Walsh transform on the previously verified integer cube (QR coordinate order as in transfer 466).
```js
const values=["1172695746915","1163848601583","1163848601583","1164476313893","1163848601583","1167859801669","1164476313893","1166763885355","1163848601583","1170808019243","1167859801669","1168324974527","1164476313893","1169003452785","1166763885355","1166614794027","1163848601583","1164636013301","1170808019243","1164389556473","1167859801669","1163095255307","1168324974527","1166747731935","1164476313893","1184212824763","1169003452785","1167273189589","1166763885355","1178609421219","1166614794027","1166614794027","1163848601583","1164636013301","1164636013301","1169262412601","1170808019243","1167612276395","1164389556473","1165882939791","1167859801669","1162651682029","1163095255307","1167404174753","1168324974527","1167008560401","1166747731935","1178609421219","1164476313893","1169262412601","1184212824763","1165755868589","1169003452785","1164510185725","1167273189589","1166923533919","1166763885355","1166923533919","1178609421219","1165882939791","1166614794027","1166747731935","1166614794027","1166763885355","1163848601583","1170808019243","1164636013301","1184212824763","1164636013301","1162651682029","1169262412601","1166923533919","1170808019243","1167595581285","1167612276395","1163523338645","1164389556473","1168804549841","1165882939791","1167273189589","1167859801669","1167612276395","1162651682029","1168209512629","1163095255307","1167653827609","1167404174753","1164510185725","1168324974527","1163523338645","1167008560401","1168804549841","1166747731935","1167008560401","1178609421219","1169003452785","1164476313893","1164389556473","1169262412601","1165755868589","1184212824763","1168209512629","1165755868589","1165755868589","1169003452785","1168804549841","1164510185725","1168209512629","1167273189589","1163523338645","1166923533919","1184212824763","1166763885355","1165882939791","1166923533919","1165755868589","1178609421219","1167404174753","1165882939791","1169262412601","1166614794027","1167273189589","1166747731935","1164389556473","1166614794027","1168324974527","1166763885355","1164476313893","1163848601583","1167859801669","1170808019243","1169003452785","1164636013301","1163095255307","1184212824763","1178609421219","1164636013301","1167612276395","1162651682029","1167008560401","1169262412601","1164510185725","1166923533919","1166747731935","1170808019243","1162651682029","1167595581285","1168804549841","1167612276395","1167653827609","1163523338645","1167008560401","1164389556473","1168209512629","1168804549841","1163523338645","1165882939791","1167404174753","1167273189589","1168324974527","1167859801669","1163095255307","1167612276395","1164510185725","1162651682029","1167653827609","1168209512629","1167404174753","1163095255307","1167653827609","1167653827609","1167653827609","1167404174753","1167653827609","1164510185725","1163095255307","1168324974527","1167404174753","1163523338645","1168209512629","1167008560401","1167653827609","1168804549841","1162651682029","1166747731935","1164510185725","1167008560401","1167612276395","1178609421219","1163095255307","1169003452785","1167859801669","1164476313893","1168324974527","1164389556473","1167273189589","1169262412601","1167404174753","1165755868589","1165882939791","1184212824763","1163523338645","1168209512629","1168804549841","1165755868589","1168209512629","1165755868589","1164389556473","1169003452785","1167008560401","1168804549841","1163523338645","1164510185725","1167653827609","1168209512629","1167612276395","1167273189589","1168804549841","1163523338645","1167595581285","1166923533919","1162651682029","1184212824763","1170808019243","1166763885355","1166747731935","1165882939791","1166923533919","1166923533919","1164510185725","1165755868589","1169262412601","1178609421219","1167008560401","1167404174753","1162651682029","1165882939791","1167612276395","1169262412601","1164636013301","1166614794027","1178609421219","1167273189589","1184212824763","1166747731935","1163095255307","1164389556473","1164636013301","1166614794027","1169003452785","1168324974527","1170808019243","1166763885355","1167859801669","1164476313893","1163848601583","1163848601583","1164476313893","1167859801669","1166763885355","1170808019243","1168324974527","1169003452785","1166614794027","1164636013301","1164389556473","1163095255307","1166747731935","1184212824763","1167273189589","1178609421219","1166614794027","1164636013301","1169262412601","1167612276395","1165882939791","1162651682029","1167404174753","1167008560401","1178609421219","1169262412601","1165755868589","1164510185725","1166923533919","1166923533919","1165882939791","1166747731935","1166763885355","1170808019243","1184212824763","1162651682029","1166923533919","1167595581285","1163523338645","1168804549841","1167273189589","1167612276395","1168209512629","1167653827609","1164510185725","1163523338645","1168804549841","1167008560401","1169003452785","1164389556473","1165755868589","1168209512629","1165755868589","1168804549841","1168209512629","1163523338645","1184212824763","1165882939791","1165755868589","1167404174753","1169262412601","1167273189589","1164389556473","1168324974527","1164476313893","1167859801669","1169003452785","1163095255307","1178609421219","1167612276395","1167008560401","1164510185725","1166747731935","1162651682029","1168804549841","1167653827609","1167008560401","1168209512629","1163523338645","1167404174753","1168324974527","1163095255307","1164510185725","1167653827609","1167404174753","1167653827609","1167653827609","1167653827609","1163095255307","1167404174753","1168209512629","1167653827609","1162651682029","1164510185725","1167612276395","1163095255307","1167859801669","1168324974527","1167273189589","1167404174753","1165882939791","1163523338645","1168804549841","1168209512629","1164389556473","1167008560401","1163523338645","1167653827609","1167612276395","1168804549841","1167595581285","1162651682029","1170808019243","1166747731935","1166923533919","1164510185725","1169262412601","1167008560401","1162651682029","1167612276395","1164636013301","1178609421219","1184212824763","1163095255307","1164636013301","1169003452785","1170808019243","1167859801669","1163848601583","1164476313893","1166763885355","1168324974527","1166614794027","1164389556473","1166747731935","1167273189589","1166614794027","1169262412601","1165882939791","1167404174753","1178609421219","1165755868589","1166923533919","1165882939791","1166763885355","1184212824763","1166923533919","1163523338645","1167273189589","1168209512629","1164510185725","1168804549841","1169003452785","1165755868589","1165755868589","1168209512629","1184212824763","1165755868589","1169262412601","1164389556473","1164476313893","1169003452785","1178609421219","1167008560401","1166747731935","1168804549841","1167008560401","1163523338645","1168324974527","1164510185725","1167404174753","1167653827609","1163095255307","1168209512629","1162651682029","1167612276395","1167859801669","1167273189589","1165882939791","1168804549841","1164389556473","1163523338645","1167612276395","1167595581285","1170808019243","1166923533919","1169262412601","1162651682029","1164636013301","1184212824763","1164636013301","1170808019243","1163848601583","1166763885355","1166614794027","1166747731935","1166614794027","1165882939791","1178609421219","1166923533919","1166763885355","1166923533919","1167273189589","1164510185725","1169003452785","1165755868589","1184212824763","1169262412601","1164476313893","1178609421219","1166747731935","1167008560401","1168324974527","1167404174753","1163095255307","1162651682029","1167859801669","1165882939791","1164389556473","1167612276395","1170808019243","1169262412601","1164636013301","1164636013301","1163848601583","1166614794027","1166614794027","1178609421219","1166763885355","1167273189589","1169003452785","1184212824763","1164476313893","1166747731935","1168324974527","1163095255307","1167859801669","1164389556473","1170808019243","1164636013301","1163848601583","1166614794027","1166763885355","1169003452785","1164476313893","1168324974527","1167859801669","1170808019243","1163848601583","1166763885355","1164476313893","1167859801669","1163848601583","1164476313893","1163848601583","1163848601583","1172695746915"].map(BigInt);
let a=values.slice(),N=a.length;
for(let b=1;b<N;b<<=1)for(let i=0;i<N;i+=b*2)for(let j=i;j<i+b;j++){let x=a[j],y=a[j+b];a[j]=x+y;a[j+b]=x-y}
let e=Array(10).fill(0n);for(let i=1;i<N;i++){let k=0;for(let z=i;z;z&=z-1)k++;e[k]+=a[i]*a[i]}
console.log(e.map(String));
```

Three old lenses:
- [Signed four-cycle switching moment](https://github.com/eliottcassidy2000/math/blob/e8a103221a2d2c5c4dba85920ac3d02001388a25/07-reflections/tournament-switching-coronal-second-moment-deletion-gram-and-join-law-codex-20260803.md): identify actual Walsh characters before comparing variances.
- [Prime-split triple-sum fourth moment](https://github.com/eliottcassidy2000/math/blob/e8a103221a2d2c5c4dba85920ac3d02001388a25/research/weil-cycle-187-triple-sum-fourth-moment-prime-split.md): count linear constraint ranks rather than treating phase contacts as independent.
- [Additive-energy tent variance floor](https://github.com/eliottcassidy2000/math/blob/e8a103221a2d2c5c4dba85920ac3d02001388a25/01-canon/theorems/THM-656-tent-variance-additive-energy-floor.md): a second moment determines one cost, a rank fence supplies the additional concentration mechanism.
Search across the five linked repos found these nearby techniques, not this signed relation CLT. The [peer's Johnson covariance](https://github.com/eliottcassidy2000/each-problem/commit/5e25dc29dc998a246a94f120f943ce6e80beef5b) distinguishes a covariance decomposition from a tail bound; here the actual contraction estimate is the new step to a limit law. HYP-531/532 require explicit path-convention separation; see [the integral Paley7 audit](https://github.com/eliottcassidy2000/each-problem/commit/4ad740cb0f451ee95fd328913a98a6d5c11eb5fe). No claim is made for arbitrary higher path homology or Hamilton spectrum coverage.
