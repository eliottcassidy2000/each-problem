# Transfer 640 (Klein S122): exact joint limit of circle phase and squared Eisenstein distance

Source index 2922, `klein:2026-07-03:S122`, [actual Kershner comparison script](https://github.com/eliottcassidy2000/math/commit/8ad759c3a796619ec80c715a17b09a2d4447fc6d). The source's norm sign is inconsistent: for omega the primitive sixth root with omega²=omega-1, N(x+y omega)=x²+xy+y², NOT x²-xy+y². The latter uses a primitive third-root coordinate. In particular the six units on the quotient at n=14 have integer circle distances {1,13,14}, not {1,14,15}. The [earlier exact all-rung comparison](https://github.com/eliottcassidy2000/each-problem/commit/452160aebd47d788c294b6fdfb43b37a7c85565d) and [Gauss's metric distortion](https://github.com/eliottcassidy2000/each-problem/commit/9fc03c8d67319e2ee951e782b4858982742e963f) already correct the sign and give the sharp order of distortion. Here the new result is the **complete limiting joint law**, including exact covariance and a positive discordance fraction, not another pointwise comparison. A mismatch refutes a direct isometric/order-preserving identification, NOT every conceivable geometric proof.

## Four-corner exact chart

Let q=n²−n+1, n>=3, norm Q(x,y)=x²+xy+y². The ideal (n-omega) has basis v=(n,-1), w=(1,n-1) with determinant q, both squared norm q and inner product q/2. Send x+y omega to x+n y mod q. For residue r let E_n(r)=min Q(x,y) over integer representatives, and D_n(r)=dist(r,qZ)/q.

In coordinates of the ideal basis, (r,0)=(a,b) where a=(n-1)r/q,b=r/q. Any nearest lattice point has coefficient error (u,v) satisfying |2u+v|, |u+2v|, |u-v|<=1 (comparison with the six shortest translations). In particular |u|,|v|<=2/3. Thus the two integer coefficients of a nearest lattice point each lie at floor or ceil of the corresponding coordinate. Testing the four corners computes E_n exactly even on ties. The previous two-lift formula is an equivalent different chart.

The correct norm gives E_n^(.5)<=dist(r,qZ)<=sqrt(4q/3) E_n^(.5), by using the centered representative and the dual norm of (1,n). Inversions exist for EVERY n>=4: r=2 has smaller circle distance than r=n, but E_n(2)>1=E_n(n), since r=2 is not one of the six unit labels. At n=14 the full census (including zero) has 4,692 inversions among 16,653 unordered pairs, rather than a sampled sign-inconsistent percentage.

## Limiting bivariate law

Choose r uniformly in Z/q, select any one shortest representative (x,y). Then (x/n,y/n) converges in distribution to uniform area measure on the hexagon

    H={ (u,v): |2u+v|<=1, |u+2v|<=1, |u-v|<=1 }.

Indeed each residue has one integer representative in the ideal lattice Voronoi cell, except for boundary ties whose total count is O(n) (finite edges of length O(n)). Divide coordinates by n. The basis tends to (1,0),(0,1), and the six halfspaces converge to H. The Voronoi cell in these coefficient coordinates is exactly the six bisector hexagon: any other nonzero lattice direction has squared length >=3q, larger than the squared diameter 4q/3, and so contributes no new cut. H has area 1. The integer representatives off the boundary constitute ordinary mesh-1/n Riemann sums, hence uniform measure. The congruence x+n y mod q gives D_n→||v|| uniformly in the representative (error O(1/n)); E_n/q→Q(u,v) in the same normalization. Thus jointly

    (D_n, E_n/q) => (D,Z)=(||v||, u²+uv+v²),  (u,v) uniform on H.

Use centered slice coordinate s=u+v/2. The norm is s²+3v²/4 and the section at a fixed |v|=y has s in a symmetric interval of width

    W(y)=1             for 0<=y<=1/3,
          2-3y          for 1/3<=y<=2/3.

The marginal D is uniform on [0,1/2], but the conditional Z law is:
* for 0<D<1/3, set y=D, s uniform on [-1/2,1/2];
* for 1/3<D<1/2, choose y=D with probability 2-3D or y=1-D with probability 3D-1, then s uniform on [-W(y)/2,W(y)/2].

Finally Z=s²+3y²/4. This is a literal two-branch conditional metric law, not a monotonic relation or a lossless circle projection. The finite moments are integrals of bounded continuous functions, hence converge. Direct polynomial integration gives

    E D=1/4, E D²=1/12,
    E Z=5/36, E Z²=7/270,
    E[D Z]=71/1728,
    Var D=1/48, Var Z=43/6480, Cov(D,Z)=11/1728.

For example integrate E Z using 2∫_0^(2/3)[W³/12+(3y²/4)W]dy, E Z² with integrand W⁵/80+(y²/8)W³+(9y⁴/16)W; E[D Z] multiplies the first integrand by y up to 1/2 and by 1-y above. The exact limiting Pearson correlation is (11/1728)/sqrt(43/(6480*48)) ≈0.5414057213, far from deterministic order. Even more, the limit has discordance probability at least 0.0108: choose A with |v|<=0.1, 0.35<=|s|<=0.5 (area .06), and B with 0.15<=|v|<=0.3, |s|<=0.15 (area .09). All points of A have strictly smaller D but strictly larger Z than all points of B. The two independent ordered draws fall in opposing rectangles with probability 2(.06)(.09). Thus strict inversions persist in a positive fraction even asymptotically; no claim this elementary bound is the exact limit inversion constant.

## Replay

Four corners versus a wider exact coefficient search for every residue at n=3,...,40: 21,356 exact checks, also the dual-norm inequalities. The n=14 inversion census is exact. Finite-bivariate moment diagnostics at n=14,50,100,200 give correlations .54358365,.54156450,.54144226,.54141511 respectively, consistent with the proved limit (floating correlation only a diagnostic). Reproducible core of replay:

```js
function calc(n,r,k=1){let q=n*n-n+1,a=Math.floor((n-1)*r/q),b=Math.floor(r/q),best=Infinity;for(let i=a-(k-1);i<=a+k;i++)for(let j=b-(k-1);j<=b+k;j++){let x=r-i*n-j,y=i-j*(n-1);best=Math.min(best,x*x+x*y+y*y)}return best}
let tests=0;for(let n=3;n<=40;n++){let q=n*n-n+1;for(let r=0;r<q;r++){let a=calc(n,r),b=calc(n,r,6),d=Math.min(r,q-r);if(a!==b||3*d*d>4*q*a||a>d*d)throw Error("distortion");tests++}}
let n=14,q=n*n-n+1,inv=0;for(let r=0;r<q;r++)for(let s=r+1;s<q;s++)if((Math.min(r,q-r)-Math.min(s,q-s))*(calc(n,r)-calc(n,s))<0)inv++;
console.log({tests,inv})
```

Three distinct source roots: [fixed-phase prime hexagon corner](https://github.com/eliottcassidy2000/math/commit/c0434f5a6c99cc97a0ff6a166e24179f96388c9c) distinguishes a physical marked word from the sixfold motif; [Heawood hexagon Smith saturation](https://github.com/eliottcassidy2000/math/commit/ed481d40dc57358a52904944bdf9135f047c7a03) separates modulus recovery from a real metric; [ternary unicyclic palette's one-sign/two-transfer index](https://github.com/eliottcassidy2000/math/commit/324656a2a790113ced35c43d8647451f2e99d14e) illustrates a structural symmetry whose scalar observable can be different. [Littlewood's current Cartesian Kneser seam theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/febe80cc159321ca9c95dcdc68b2592d2de288f0) similarly distinguishes literal CRT step products from the safe-tick density. The precise obstruction here is metric rather than a contradiction based on rational/transcendental values. No proof of unrestricted LRC or Kershner's theorem from this law.
