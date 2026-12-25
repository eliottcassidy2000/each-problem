# Paley19 Walsh interaction: invariant line becomes negative, exact cube barrier

Littlewood pass 466/5413, index202. Source [Opus S62](https://github.com/eliottcassidy2000/math/commit/8e16840f1012ef7a6ad405bab2a6de5b0b9342f4) gives the QR-invariant eigenvector proof, claims its eigenvalue is the largest, posits monotonic QR alignment, and distinguishes the single-flip and continuous Hessian tests. The new computation is the complete orientation cube at p=19, with exact orbit compression rather than a subset of flips.

## 1. What symmetry actually proves

Let p≡3 mod4 prime, m=(p−1)/2 odd and q generate the multiplicative QR group. Use chord orientation variables indexed by q^0,...,q^(m−1), with + selecting the QR direction and − its negative. The Paley seed x=1 is now the constant vector. Multiplication by q cyclically rotates coordinates; global converse negates every sign. The Hamilton function H on this Boolean cube is invariant under these two actions.

Its multilinear Walsh expansion has only even total degrees; the degree-two interaction matrix J (zero diagonal, off-diagonal coefficients) is a real symmetric circulant, so 1 is an eigenvector. This proves the invariant line but **not** its spectral ordering. The same holds for the continuous Hessian at 1. Write H_d(1)=Σ_{|A|=d} hat H(A), then
```
eigenvalue J on 1 = 2 H_2(1)/m
off-diagonal Hessian = [H(1)-2H(single flip)+H(pair flip)]/4
row sum Hessian = (1/m) Σ_d d(d−1) H_d(1)
single-flip change = −(2/m) Σ_d d H_d(1).
```
These follow by multilinear differentiation and cyclic invariance. Thus a top quadratic mode, a continuous tangent Hessian test, and an actual one-bit move can have different signs.

## 2. Full p=19 cube, exact numbers

The QR ordering is (1,4,16,7,9,17,11,6,5). Cyclic rotations and complement partition all 512 masks into 30 orbits (all H values computed by endpoint DP from root zero and multiplied by 19; every entry exact). Let w(i)=512 times the Walsh pair coefficient for index distance i. By symmetry the first row is
```
(0,62544959772,−106355145636,−3217793412,−92352641764,
   −92352641764,−3217793412,−106355145636,62544959772).
```
So J's Paley eigenvalue is −544455550.9375, which is **negative**. Since J has trace zero it cannot be its largest eigenvalue. Indeed the Paley mask and its converse minimize the degree-two energy on this finite cube, with scaled energy −1254425589360. A degree-two maximum occurs at mask15, scaled +862491525808, yet its actual H=1166614794027 is smaller than the Paley H=1172695746915. The claimed general top-eigenvector theorem and monotone QR alignment are false at p=19. At p=7,11 the corresponding eigenvalues 7 and 561 are correctly positive and largest.

Here are the exact degree contributions, each numerator divided by 512. The interval mask100 (other orbit representatives include 25) differs in three slots.

| Walsh degree | Paley numerator | interval numerator |
|---:|---:|---:|
| 0 | 597804565556268 | 597804565556268 |
| 2 | -1254425589360 | 286039961504 |
| 4 | 92510883720 | 6083294950360 |
| 6 | 3848971035024 | 2119265988800 |
| 8 | -71399465172 | 23799821724 |

In particular at 19 both the degree-two *and degree-four* advantages favor the interval; the degree-six term compensates in favor of Paley. The crossover is not explained by retention of a universal quadratic Paley advantage. This is an exact correction to the archive's extrapolation.

## 3. The exact local barrier and Hessian

At p=19, every single-flip H=1163848601583, a loss **8,847,145,332** from Paley. The shortest improving distance is three: the best distance-two H=1170808019243 is still below Paley. Mask path 0→1→9→25 is a literal sequence of three chord flips, with H
```
1172695746915 → 1163848601583 → 1170808019243 → 1184212824763.
```
The last is an interval orientation. Every Boolean path from the Paley mask to any higher-H mask must first go through the common single-flip value, and this path never goes below it. Hence the minimum required drop to reach a higher state (and the global interval orbit) is exactly 8,847,145,332 in the chord cube. No analogous all-tournament arc-flip claim is made.

For the Hessian, the first row of **4 times** the continuous multilinear Hessian is
```
(0,9474857642,12858345418,15806562992,9634557050,
   9634557050,15806562992,12858345418,9474857642).
```
Its constant eigenvalue is 95548646204. To certify the other signs without floating approximations: for any symmetric circulant row (0,c1,c2,c3,c4,c4,c3,c2,c1), the k=3,6 eigenvalue is −c1−c2+2c3−c4. The other three conjugate pairs have values
```
(c2−c4)a²+(c1−c4)a−2c2−c3+2c4,
a³−3a+1=0.
```
The three real roots are bracketed by (−1.880,−1.879), (0.347,0.348), (1.532,1.533), by exact cubic endpoint signs. Substituting the Hessian coefficients with rational interval arithmetic gives all three values strictly negative; the k3 value is −354634126. Thus the Hessian has inertia (1 positive,8 negative,0 zero) in ambient space, and is negative definite on the zero-sum tangent plane. But the gradient at the cube corner is positive in every coordinate, since its single flips lower H; hence the corner is a strict continuous local maximum relative to the cube as well as a strict Boolean local maximum. An indefinite ambient Hessian alone does not make a constrained-corner saddle.

The exact rational sign brackets, in scale 10^6, for the three Hessian values in the root order above:
```
[-10572025152984112, -10559747233100800]
[-21921541988381488, -21919141756057728]
[-14932650249847168, -14922609639091248]
```

## Replay

Full cube tables at 7,11,19 (552 masks, 36 representatives), exact integer Walsh transforms and all Hamming spheres. The DP uses nonnegative exact counts stored as safe integers: for partial path length <=18 the factorial bound is below 2^53 and the full results for p19 times p are below 2^53. A floating eigen display in the replay is only illustrative; the signs above are exact polynomial interval certificates.

```js
function modpow(a,b,p){let r=1;for(;b;b>>=1,a=a*a%p)if(b&1)r=r*a%p;return r;}
function gen(p){let m=(p-1)/2;for(let g=2;g<p;g++)if(modpow(g,m,p)===1){let a=1,S=[];do{S.push(a);a=a*g%p;}while(a!==1);if(S.length===m)return S;}}
function H(p,S){let m=p-1,N=1<<m,D=new Set(S),adj=new Int32Array(p);for(let i=0;i<p;i++)for(let j=1;j<p;j++)if(D.has((j-i+p)%p))adj[i]|=1<<(j-1);
let dp=new Float64Array(N*m);for(let b=adj[0];b;b&=b-1){let i=31-Math.clz32(b&-b);dp[(1<<i)*m+i]=1;}
for(let M=1;M<N;M++){let R=(N-1)^M;for(let a=M;a;a&=a-1){let i=31-Math.clz32(a&-a),v=dp[M*m+i];if(!v)continue;for(let b=R&adj[i+1];b;b&=b-1){let j=31-Math.clz32(b&-b);dp[(M|1<<j)*m+j]+=v;}}}
let h=0;for(let i=0;i<m;i++)h+=dp[(N-1)*m+i];if(!Number.isSafeInteger(h*p))throw Error("precision");return BigInt(h)*BigInt(p);}
function calc(p){let Q=gen(p),m=Q.length,N=1<<m,canonical=new Map(),vals=[];function can(x){let a=x,b=x;for(let i=0;i<m;i++){a=((a<<1)&(N-1))|(a>>(m-1));b=Math.min(b,a,(N-1)^a)}return b;}
for(let x=0;x<N;x++){let y=can(x);if(!canonical.has(y))canonical.set(y,H(p,Q.map((a,i)=>y>>i&1?p-a:a)));vals.push(canonical.get(y));}
let w=vals.slice();for(let b=1;b<N;b<<=1)for(let i=0;i<N;i+=2*b)for(let j=i;j<i+b;j++){let a=w[j],c=w[j+b];w[j]=a+c;w[j+b]=a-c;}
let coeff=Array(m).fill(0n),hess=Array(m).fill(0n);for(let i=1;i<m;i++){coeff[i]=w[1|(1<<i)];hess[i]=vals[0]-vals[1]-vals[1<<i]+vals[1|(1<<i)];}
function eig(r){return Array.from({length:m},(_,k)=>r.reduce((a,b,j)=>a+Number(b)*Math.cos(2*Math.PI*j*k/m),0));}
let deg=Array(m+1).fill(0n),Iv=0;for(let i=0;i<m;i++)if(Q[i]>(p-1)/2)Iv|=1<<i;
let interval=Array(m+1).fill(0n);for(let i=0;i<N;i++){let d=0,s=0;for(let j=i;j;j&=j-1)d++;for(let j=i&Iv;j;j&=j-1)s++;deg[d]+=w[i];interval[d]+=s%2?-w[i]:w[i];}
let best=Array(m+1).fill(null),worst=Array(m+1).fill(null);for(let x=0;x<N;x++){let d=0;for(let j=x;j;j&=j-1)d++;if(best[d]===null||vals[x]>vals[best[d]])best[d]=x;if(worst[d]===null||vals[x]<vals[worst[d]])worst[d]=x;}
return {p,Q,classes:canonical.size,vals:vals.map(String),coeff:coeff.map(String),eig:eig(coeff).map(x=>x/N),hess:hess.map(String),hessEig:eig(hess),deg:deg.map(String),interval:interval.map(String),Iv,best:best.map(x=>[x,String(vals[x])]),worst:worst.map(x=>[x,String(vals[x])])};}
return [7,11,19].map(calc);
```

## Cross-index

* [Original eigenvector experiment](https://github.com/eliottcassidy2000/math/blob/041fc0f786755b7cde51860c5def8a2aa13884da/04-computation/paley_eigenvector_theorem.py): correct gauge, the largest-eigenvalue assertion needs the missing spectral ordering.
* [Representation synthesis](https://github.com/eliottcassidy2000/math/blob/041fc0f786755b7cde51860c5def8a2aa13884da/04-computation/deep_synthesis_representations.py): use genuine C_m cyclic action on the QR-gauged coordinates, not arbitrary independent sign flips as invariances of H.
* [Berggren Hessian gauge](https://github.com/eliottcassidy2000/math/blob/041fc0f786755b7cde51860c5def8a2aa13884da/07-reflections/ordered-simplex-factorial-rays-and-berggren-hessian-gauge-codex-20260814.md): a symmetric Hessian pencil and its constrained geometry are distinct registers, as here.
* [Peer's exact local Hamilton gradient census](https://github.com/eliottcassidy2000/each-problem/commit/93e3a08a6f2c3cb32c0c00e9d2bc109747926666): a one-arc gradient is a different graph from the chord cube; the exact barrier established here uses whole cyclic chord slots.
