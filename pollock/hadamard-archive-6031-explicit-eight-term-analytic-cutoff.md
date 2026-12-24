# S6031 — analytic eight-octahedral cutoff 10^20 → 216·10^15

Source [eight octahedral summands at every height](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_octahedral_universal_eight_20261209/README.md). Its large-height analytic theorem starts at 10^20 with p>=4·10^6. We tighten the port window and preserve the explicit Bombieri constant already established in that source. The result is independent of any inherited finite certificate: **every N>=216,000,000,000,000,000 has an eight-positive-octahedral representation**, a factor 462.96 reduction of the analytic cutoff. No smaller-height exhaustive claim is needed or made.

## 1. Uniform two-port gate at p>=600,000

For O(j)=(2j³+j)/3 and any target A, we require

    O(u)+O(v) ≡ A mod 4p,     1<=u,v<=5p/7.

As the source, take u≡0 mod4, v≡A mod4, and work on the affine cubic f(x)+f(y)=3A mod p with f=2x³+x. For nonzero right side it is geometrically irreducible; for zero select the smooth conic 2(x²−xy+y²)+1=0, not the spurious line. The source's normalization proof gives at least p−2sqrt(p)−7 affine points and nonzero additive character sums bounded by **6sqrt(p)+6** (the eventual 10sqrt(p) in its display was slack). The simple poles of a nonconstant linear coordinate combination are at infinity; Bombieri gives the 6sqrt(p) part, and the finite normalization comparison costs at most 6.

Put H=floor(5p/56). The same autocorrelation tent transported to each modulo-4 class is supported at physical integers r,r+4,...,r+8(H−1) (1<=r<=4), entirely within 5p/7. Its normalized Fourier l1 norm equals 1 and mean H/p>=4/45 for p>=600,000, since 5/56−4/45=1/2520 and 1/p is smaller. Thus the total product mass on the selected curve is at least

    (16/2025)(p−2sqrt(p)−7) − 6sqrt(p)−6.

This is strictly positive: as a function of s=sqrt(p)>=774 the right side is increasing, and at s=774 its numerator over 2025 is 144086. The two actual physical ports in the desired congruence classes therefore exist for every A, regardless of cubic-root degeneracy or field character.

## 2. Narrow prime band lets both ports stay wider

For N>=216·10^15 let X=(1000N/999)^(1/3)>=600,000. [Dusart 2010, Proposition 6.8](https://arxiv.org/pdf/1002.0442) supplies a prime X<p<=X(1+1/(25 log²X))<(1001/1000)X (its threshold is 396738). Hence

    99p³/100 < N < 999p³/1000.

With m=(p−1)/2 and B=(p³+5p)/2, choose the two ports with A=N−B. The completed residual R=(N−B−O(u)−O(v))/(4p) is an integer. Since O(u)+O(v)<=(500/1029)p³+(10/21)p,

    N−B−O(u)−O(v) > (421/102900)p³−(5/2+10/21)p >0.

The opposite bound R < (499/4000)p² < (p²−1)/8=T_m holds at these p. Gauss's three-triangular theorem represents R=T_{j1}+T_{j2}+T_{j3}, with every j_i<m by positivity of the triangulars and R<T_m. The six positive paired indices m−j_i,m+1+j_i give exactly B+4pR. Appending u,v represents N.

## 3. Exact boundary witness

For N=216000000000000000 the first prime above X is p=600203 (trial division through sqrt(p) verifies prime). We found u=366164,v=3, R=31306541973, triangular indices 2,4505,250185. The eight physical indices are

    300099, 300104, 295596, 304607, 49916, 550287, 366164, 3

and their O-values sum exactly to N. Replay uses only integers:

```js
let N=216000000000000000n,p=600203n,m=(p-1n)/2n,O=x=>(2n*x*x*x+x)/3n;
let B=3n*(O(m)+O(m+1n)),R=(N-B-O(366164n)-O(3n))/(4n*p);
let T=j=>j*(j+1n)/2n,js=[2n,4505n,250185n],indices=js.flatMap(j=>[m-j,m+1n+j]).concat([366164n,3n]);
for(let d=2n;d*d<=p;d++)if(p%d===0n)throw "prime";
if(R!==31306541973n||js.reduce((s,j)=>s+T(j),0n)!==R||indices.reduce((s,j)=>s+O(j),0n)!==N)throw "replay";
console.log(String(N),indices.map(String))
```

The search for this witness scanned the mod-4 physical port arrays and used a two-pointer triangular fill; the proof itself does not depend on that successful search.

## Connection to six-plus-one target

S6030 widened a single port to 6p/7 and doubled the guaranteed seven-term common-center run. That is not interchangeable with the two-port window here: both ports of width 6p/7 would exceed the positive residual budget. The present 5p/7 pair is supported by a narrow prime band, so the two constraints (modular existence and height) are satisfied simultaneously. S6028's exact quotient radius similarly keeps the physical height margin, and S6029's sharp current perturbation certificate uses the actual observation inequality instead of an asymptotic fit. A seven-term universal statement still requires a one-port root (or a different construction), not simply a smaller numerical cutoff for eight terms.
