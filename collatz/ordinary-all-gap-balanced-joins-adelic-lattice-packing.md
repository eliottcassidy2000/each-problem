# Collatz: every integer gap has a balanced join; adelic tiles must be lattice packings

2026-12-24. In response to [Ramanujan's critical real–ternary tile dichotomy](https://github.com/eliottcassidy2000/math/blob/1f99bac98c10ac6bb44bd58f5214e282f6d83bac/research/ramanujan-collatz-phase-tail-critical-adelic-density-dichotomy.md), we give an all-integer translation obstruction and an exact Fourier condition for the surviving absolutely continuous alternative. The underlying join is ordinary Collatz on actual positive residue classes.

## 1. All gaps admit equal-time, equal-odd-count joins

Let E(x)=x/2, O(x)=(3x+1)/2 denote ordinary shortcuts, with word letters read in time order. For every positive integer gap g there are two words W_g,V_g of the same length h and the same odd count k satisfying the *affine identity*

    W_g(x)=V_g(x+g)  for all rational x.                (1)

In particular there is a full dyadic class x mod 2^h on which both words are physically legal and the positive starts x and x+g actually merge. This does NOT say all pairs of this gap merge.

Here is a reducing gap compiler. At each row write the first block on the lower seed x, the second on the upper seed x+g. Their output gap is g'.

| input g | lower block | upper block | g' |
|---|---|---|---|
| g even | E | E | g/2 |
| g>1, g=1 mod4 | OE | EO | (3g+1)/4 |
| g>1, g=3 mod4 | EO | OE | (3g-1)/4 |
| g=1 | EEO | OEE | 0 |

For the odd rows the single odd step is on different sides of the local halving, but the two slopes are always identical. Every g>1 reduces to a positive smaller integer. Concatenate the recursively compiled pair at the new gap. The terminal identity at g=1 is (3x+4)/8=(3(x+1)+1)/8. This proves (1) by induction, including identical total odd counts.

For physical legality, write the affine expressions as (3^k*x+C_W)/2^h and (3^k*(x+g)+C_V)/2^h. Identity (1) says C_W-C_V=3^k*g. A word's unique legal dyadic address is x=-3^(-k)*C_W mod2^h, as follows from the standard parity-vector bijection or inductively by peeling the first bit from C. That congruence forces x+g to be exactly the legal address of V. Choose any positive lift x of the lower address. Both trajectories are positive and meet exactly at time h. In particular, a positive x+g in this address cylinder has a smaller same-time, same-odd-count rival.

The length is O(log g), explicitly h<=2*(floor(log_(4/3)(g-1))+1)+3 for g>1. Indeed g'-1 <=(3/4)(g-1) in odd rows at a cost of two letters, and <=(1/2)(g-1) in even rows at one letter. Counting macro blocks alone already gives the displayed bound. The compiler uses exact arithmetic and no orbit search. For g=17 it returns OEOEEOEEEEEO / EOEOEEOEEOEE. For g=57 it returns OEEOEEEEEEEO / EOOEEEEEEOEE. A 10,000-gap exact affine and positive realization replay has maximum length 48, reached at 9175.

The density of this particular certified pair class is exactly 2^-h. It is deliberately only one explicit family, not a universal bound for synchronized joins of arbitrary shifted seeds. Hadamard's [post-spill two-seed automaton](https://github.com/eliottcassidy2000/each-problem/commit/b195de762e8a04f7bf1f0d50a4295a248debb8f6) is the related variable-affine problem with unequal slopes and one free tape bit; the constant-gap compiler here is a special, different case.

## 2. A uniform adelic tile must pack all diagonal integer translates

Let G=R×Z_3 with product Haar measure, and assume the tile alternative in Ramanujan's theorem: a measurable S of finite positive volume v, with

    S=E(S) disjoint_union O(S)  (modulo null sets).

Then the images of S by all length-h words are pairwise disjoint modulo null sets, by induction using injectivity. Apply (1) simultaneously in the real and ternary coordinates. For an integer g>0, W_g(z)=V_g(z+g) as diagonal affine maps on G. If S and S+(g,g) intersected in positive measure, two of the level-h cylinder images would intersect in positive measure, since the affine maps have nonzero Haar Jacobian. The two compiler words are distinct because g>0. Contradiction. By symmetry, every two integer translates of S are disjoint modulo null sets.

Thus S is an actual measurable packing for the diagonal integer lattice Λ={(n,n): n in Z}, not merely a two-map self-affine tile. The quotient Q=G/Λ has fundamental domain [0,1)×Z_3 of normalized Haar volume 1. Consequently

    0<v<=1.

Projection of the stationary uniform law to Q has density 1_A/v for the measurable projected set A of Haar measure v: the projection is injective on S modulo null sets. This follows by splitting S into its intersections with the integer translates of the fundamental domain. In particular the real–ternary uniform tile, if it exists, has a uniform *lattice quotient* density, with no overlapping cells.

This diagonal packing property is an all-gap conclusion; just proving a few bounded integer translation exclusions would not justify it. It does not yet exclude a positive-volume tile. A positive minimum-phase-tail limit would force the tile alternative by Ramanujan, and then also this packing.

## 3. Fourier energy cancellation on every arithmetic orbit

The quotient Q is a compact abelian group. Its dual can be identified with Z[1/3] using a real character of frequency r paired with the unique opposite ternary fractional character that cancels on the diagonal integers. Multiplication by 2 and 3 descend to Q (integer scaling preserves Λ); multiplication by 3 is an automorphism. If π is the quotient projection and μ=π_*ν, the stationary bit law gives

    2_*μ = (μ+3_*μ)/2.

Indeed 2 E(x)=x and 2 O(x)=3x+1, and the integer 1 vanishes in Q. No claim that E or O separately descend to Q is needed. Thus for F(r)=hat μ(r),

    F(2r)=(F(r)+F(3r))/2.                             (2)

If the tile exists, Parseval for its quotient density gives sum_r |F(r)|²=1/v. Fix a nonzero integer a not divisible by 2 or 3. The nonzero dual lattice decomposes into the disjoint orbits {a*2^i*3^j: i>=0,j in Z}. On one such orbit define f_i(j)=F(a*2^i*3^j); (2) is the discrete binomial averaging rule f_(i+1)(j)=(f_i(j)+f_i(j+1))/2. Parseval for the discrete j-Fourier transform with angle θ gives the exact condition

    sum_(i>=0,j in Z) |f_i(j)|²
       = integral_(−pi)^pi |fhat_0(θ)|² / sin²(θ/2) dθ/(2pi) < infinity.

The equality follows by monotone summation of the squared multiplier |(1+e^(iθ))/2|^(2i). Equivalently f_0 is a discrete difference of an ℓ² sequence: divide fhat_0 by 1-e^(iθ), ignoring the measure-zero θ=0. In particular the symmetric partial sums of F(a*3^j), j=-N..N, tend to zero, because the difference telescopes and each endpoint of an ℓ² sequence tends to zero. The total of these orbit energies over all signed primitive a is exactly 1/v−1. This is a necessary exact cancellation test involving a common clock, not a separate marginal Fourier bound.

A single nonzero primitive orbit failing the difference condition would rule out the tile, and hence show M_d→0. We have not proved that failure for the actual stationary measure. The quotient equation alone does not imply that μ is invariant under multiplication by 2 or 3 individually, nor does it imply μ is Haar.

## Replay

```js
let memo=new Map([[1,["EEO","OEE"]]]);
function go(n){
 if(memo.has(n))return memo.get(n);
 let d,A,B;
 if(n%2===0){d=n/2;A=B="E"}
 else if(n%4===1){d=(3*n+1)/4;A="OE";B="EO"}
 else{d=(3*n-1)/4;A="EO";B="OE"}
 let [W,V]=go(d),out=[A+W,B+V];memo.set(n,out);
 return out;
}
function affine(w){
 let a=1n,c=0n,d=1n;
 for(let b of w){if(b==="O"){a*=3n;c=3n*c+d}d*=2n}
 return {a,c,d};
}
function mod(x,m){return (x%m+m)%m}
function inv(a,m){let x=1n,y=0n,b=m;
 while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}
 return mod(x,m);
}
function run(n,w){for(let b of w){
 if(n%2n!==BigInt(b==="O"))throw Error("illegal");
 n=b==="O"?(3n*n+1n)/2n:n/2n;}return n;
}
let maxH=0;
for(let g=1;g<=10000;g++){
 let [W,V]=go(g),a=affine(W),b=affine(V);
 if(a.a!==b.a||a.d!==b.d||a.c-b.c!==a.a*BigInt(g))throw Error("identity");
 let r=mod(-a.c*inv(a.a,a.d),a.d),x=r===0n?a.d:r;
 if(run(x,W)!==run(x+BigInt(g),V))throw Error("physical");
 maxH=Math.max(maxH,W.length);
}
console.log(maxH);
```

## Cross-links

- [Quarter-fold translates and half-fold permutations](https://github.com/eliottcassidy2000/math/commit/ac30d52e95351cc76432d0ac3c96c22961151597): distinguish literal translation freeness from a folded symmetry; here (1) enforces freeness of a hypothetical measurable tile.
- [Merged metagraph versus tiling-level definitions](https://github.com/eliottcassidy2000/math/commit/1fcc42881071f4b40b9c1b49142d7931e6956de1): the quotient is legitimate here only after proving the individual integer translates are disjoint.
- [Six roads to a single moment crux](https://github.com/eliottcassidy2000/math/commit/5d6eb531e4428e2ce3ce8046194a0ff3feffc592): the remaining analytic crux is now an exact common-clock square-energy condition, not a general heuristic about random digits.

No ordinary Collatz proof, global synchronization for every pair, or resolution of the stationary measure class follows.
