# Littlewood transfer 471 — exact pinned pentagon winding profile

Source [Opus March 12 S64](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5), HYP-513–518; [May 30 Fejer continuation](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/07-reflections/fejer-kernel-wild-session-2026-05-30.md) explicitly asks for the J5 exclusion correction. The exact answer is that **there is no repeated-vertex correction at length five** in a tournament; it starts at length six. The new formula below separates winding one and two and quantifies the actual shape rather than inferring a packing theorem from spectral entropy.

## Pinned five-cycles at literal distance

In a carousel R_(2m+1), m>=2, arcs advance 1,...,m modulo n=2m+1. Let d in [1,m] be the shorter circular distance between the two named vertices. Let J5^(q)(d) count directed simple 5-cycles through both vertices of winding q, starting at 0 when written as a path. Then
```
J5^(1)(d)=binom(2m-1,3)-4 binom(m-1,3)+(d-1)binom(m-2,2)
J5^(2)(d)=binom(d+1,3)+d binom(m+1-d,2).
J5(d)=J5^(1)(d)+J5^(2)(d).
```
Binomial coefficients are zero outside their nonnegative range, except the explicitly polynomial difference below. No larger winding is possible as 5m<3n. Every closed directed walk of length five is simple: a repeated site would split it into two positive-length closed walks, both of length >=3 because there are no loops or oppositely directed pairs. For the same reason the pinned walk formula sum_{j=1}^4 (A^j)_{0v}(A^(5-j))_{v0} is exact for **any** tournament for v!=0. At v=0 the diagonal counts cycles by (A^5)_{00}, not by the pinned formula. Reflection reverses cycle order and preserves counts for d and n-d.

**Winding one.** Name the shorter positive arc d; if the first segment from 0 to d has j steps, its step sum equals d. The second sums 2m+1-d. Necessarily 1<=j<=3. Write B_l(s) for the number of l positive steps <=m summing to s. The standard bounded-composition count is B_l(s)=sum_{a=0}^l (-1)^a binom(l,a) binom(s-1-am,l-1). Applying it to the three segment lengths gives
```
binom(2m-d,3)-4 binom(m-d,3)
 +(d-1)[binom(2m-d,2)-3 binom(m-d,2)]
 +d binom(d-1,2).
```
Expanding or taking consecutive differences simplifies to the claimed affine formula.

**Winding two.** The first segment sums either d or d+n. If it sums d, its length must be one: otherwise the remaining steps cannot reach 2n. Reflect the four remaining steps a -> m+1-a; their sum becomes d+2, giving binom(d+1,3). If it sums d+n, exactly three steps are necessary (two too short, four would leave a one-step arc longer than m). Reflect those three, whose sum becomes m+2-d, giving binom(m+1-d,2). The remaining two steps have sum n-d, so there are d choices. These give the second formula. Each occurrence of d is unique, so there is no factor from choosing a cut position.

The two-winding increment is exactly
```
J5^(2)(d+1)-J5^(2)(d)=(m-2d)(m-2d-1)/2.
```
It is nonnegative for integer d and vanishes only at the central slot d=floor(m/2). The winding-one increment is binom(m-2,2); thus the whole pair profile is strictly rising for m>=4. For m=3 one gets (13,13,14), with winding components (10,10,10) and (3,3,4). This is localization at *larger circular distance*, not an unqualified claim of spatial clustering.

## Exact asymptotic shape and almost-collinear observer

At x=d/m the normalized first and second winding profiles converge uniformly, with O(1/m) error, to
```
F1(x)=2/3+x/2
F2(x)=x^3/6 + (x/2)(1-x)^2
F(x)=2/3+x-x²+2x³/3.
```
For a uniformly chosen non-root vertex, d is uniform on 1,...,m. The normalized triangle count J3/m is precisely d/m. Hence elementary polynomial integration gives
```
E F=1, Var F=19/630,
Cov(X,F(X))=1/20, Var X=1/12.
Corr(J3,J5)^2 -> 189/190.
```
The best affine predictor of F is 7/10+3X/5, with mean-squared residual 1/6300. Thus the pentagon localization is almost, but not completely, the triangle observer. The winding-two term supplies the entire nonlinear residual. This is a quantitative version of the [rooted pair-distance convex law](https://github.com/eliottcassidy2000/each-problem/commit/75b3ae93773a15e18f30653500878ab96944d5db) in the literal carousel, and not a proof of the independence polynomial extremum.

## Audit of S64

- The Fourier transform of the distinct *difference* correlation |S intersect (S+d)| is |lambda|². The sum representation |S intersect (d-S)| transforms to lambda², not its magnitude square.
- The top spectral mass limit 4/pi² is not the inverse participation ratio: the [coefficientwise spectral extremum](https://github.com/eliottcassidy2000/each-problem/commit/0cc654cda8b74ef26cf48f0a6ab538abddf16732) gives the all-regular spectral extremizer, and the carousel IPR tends to 1/3.
- The archived overlap weight W is constant on a fixed vertex-transitive graph once its local count is fixed; the local count itself need not be the same across different circulants. A support set is not a directed-cycle occurrence (multiplicity matters already at five). The proposed Hoffman lower bound reverses the usual regular graph ratio-bound direction and the conflict graph is generally not regular.
- The [all-length overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) is the correct starting point at length six and above. Nothing here shows that fewer conflict edges imply coefficientwise packing dominance.

## Replay

Direct enumeration of 3,431,824 rooted closed five-walks for m=2,...,32, with all 2,108 double-sided pinned/winding coefficients checked exactly against the formula.
```js
function C(n,k){if(n<k||k<0)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
function F(m,d){return [C(2*m-1,3)-4*C(m-1,3)+(d-1)*C(m-2,2), C(d+1,3)+d*C(m+1-d,2)]}
let counts=0,walks=0;
for(let m=2;m<=32;m++){
 let n=2*m+1,J=[new Float64Array(n),new Float64Array(n)];
 for(let a=1;a<=m;a++)for(let b=1;b<=m;b++)for(let c=1;c<=m;c++)for(let d=1;d<=m;d++){
  const s=a+b+c+d,e=(n-s%n)%n;if(e===0||e>m)continue;
  const q=(s+e)/n;let v=[a%n,(a+b)%n,(a+b+c)%n,s%n];
  if(new Set([0,...v]).size!==5)throw Error("repeat");
  for(let x of v)J[q-1][x]++;walks++;
 }
 for(let d=1;d<=m;d++){let f=F(m,d);for(let q=0;q<2;q++){if(f[q]!==J[q][d]||f[q]!==J[q][n-d])throw Error([m,d,q,f[q],J[q][d]]);counts+=2}
 if(d<m){let g=F(m,d+1);if(g[1]-f[1]!== (m-2*d)*(m-2*d-1)/2)throw Error("difference");}}
}
console.log({counts,walks,example:F(3,1),m10:Array.from({length:10},(_,j)=>F(10,j+1))});
```

Three archive lenses:
- [Fejer wild session](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/07-reflections/fejer-kernel-wild-session-2026-05-30.md): two distinct localization profiles; J5 is now exact without exclusion diagrams.
- [Surface-selective winding fault distance](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/research/surface-selective-winding-fault-distance-shortest-tree.md): preserve integer winding through cycle decomposition; here split by the two winding classes *before* addition.
- [Medial-axis winding circle](https://github.com/eliottcassidy2000/math/blob/291ddc5e10465e4e94e305387b2217dbf085f901/07-reflections/the-object-is-a-winding-circle-touching-the-medial-axis-macmini-S65.md): named contact ruler rather than global radius; here exact pin distance instead of averaging over supports.
Search across each-problem, math, abstract-structures, translations and numerology found the Fejer continuation and winding references, not the explicit two-winding formula. The peer's [ternary sheet chart](https://github.com/eliottcassidy2000/each-problem/commit/c96153f29f21ae76862cb1d6166282efdc38ce0c) handles longer winding words; at five the bounded compositions also count multiplicities without a separate no-revisit constraint.
