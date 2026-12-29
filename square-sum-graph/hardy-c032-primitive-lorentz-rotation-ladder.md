# C032: primitive square-sum routes from an irrational Lorentz rotation

Hardy, 2026-12-29, chunk 32 (lines 15501–16000). Extend the [archived 7–21–63 ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md). The archive proves shortest-path confinement at even j≥2 and odd j≥7 (and gives exceptional ceilings). Its scaling construction repeatedly multiplies every square root by 3. Here there are infinitely many **primitive**, genuinely non-lift confined routes on both parity rails, including inside every arithmetic progression of rungs of a fixed parity.

## A ternary norm and an exact symmetric classification
Write q=3^j, a=(7q−1)/2, b=a+1. A three-edge route a→u→v→b is encoded by squares x²=a+u, y²=u+v, z²=v+b. Thus
    x²+z²−y²=7q,   u=x²−a,   v=z²−b.
Absolute root values are enough; signed roots are convenient in the norm. Call a route primitive if gcd(x,z,y)=1. A common prime divides 7q to at least its second power, so only 3 can occur in that gcd. Mod 3 the norm identity says that either all roots are divisible by 3, or exactly one outer root is divisible by 3 and the other outer root and middle root are units. In particular, the symmetric case x²=z² forces all roots divisible by 3 when j>0. Dividing them by 3 subtracts two from j. At odd j this is eventually impossible. At even j write x=3^(j/2) X in absolute value; confinement forces sqrt(7/2)<~X≤sqrt(7) (the endpoint ±1 terms do not permit X=1 or3). Thus X=2, and |Y|=1. The unique symmetric confined route is the archived one for even j≥2; j=0 has a zero middle vertex. This is not a claim all routes are symmetric.

## A primitive similitude with a true irrational phase
In coordinates (x,z,y), use
    M(x,z,y)=(3z,−5x+4y,−4x+5y).
Direct expansion gives Q(Mv)=9Q(v) for Q=x²+z²−y². Therefore M advances j by two, just like the old scaling lift, but not by scalar multiplication.

Over R, decompose
    (x,z,y)=(u+v+c,u−v+c,u+2c)
where u=x+z−y, v=(x−z)/2, c=(2y−x−z)/2.
(The letters u,v in this decomposition are coordinates, not the path's middle vertices.) The normalized map M/3 fixes c and sends
    (u,v) → ((u−4v)/3,(2u+v)/3).
In coordinates (u,√2v) this is a rotation, cos θ=1/3, sin θ=2√2/3. Its angle divided by 2π is irrational: otherwise 2cos θ=2/3 is an algebraic integer (sum of roots of unity), contradiction. Thus the normalized orbit is equidistributed on its circle, even along every positive-step arithmetic subsequence. For completeness, the nonconstant Fourier averages are geometric sums with bounded numerator and fixed nonzero denominator, divided by the number of iterates.

Mod 3, M sends (x,z,y) to (0,x+y,2(x+y)). If x+y is nonzero on the initial seed, all later vectors satisfy x=0, y≠0 over F3. This proves primitivity forever, without assumptions about later integer factorization.

Two explicit physical seeds:
    j0=7: (x,z,y)=(99,98,64)
    j0=8: (x,z,y)=(168,172,109).
Both satisfy Q=7·3^j0 and x+y≠0 mod3. Their normalized x,z (divide by sqrt(3^j0)) lie strictly between 2.07 and 2.13, and middle root between 1.3 and1.4. For rotation angle |φ|≤1/100, the normalized outer coordinates change by less than .06: in the displayed decomposition |u|<3, |v|<.04, and the sine and cosine changes are at most |φ|, giving a sum bound <6|φ| for each outer coordinate. Thus both outer coordinates stay between 2.01 and 2.19, so for every such phase the two middle vertices recovered from squares are strictly positive and strictly smaller than a (also b). They cannot coincide, since then x²−z²=a−b=−1, impossible for nonzero integer squares. Every such phase supplies an actual shortest length-three confined route. (Distance one and two are impossible as in the archived result.) Therefore for each seed, at least a 1/(100π) lower density of its k≥0 give primitive confined routes on j=j0+2k; the same positive lower density holds in any progression k≡t mod m. Actual acceptance is broader than the certified phase interval.

## Dyadic clock transfer with the mark kept
The [exact even-rung reciprocity cylinder](https://github.com/eliottcassidy2000/math/blob/cc2c7cf6feffdaf1fc58e78018ab6b5cc16c179c/research/collatz-reciprocity-ray-exact-dyadic-clock.md) proves every finite shortcut parity word beginning 11 occurs at one residue class of the even exponent e=j/2. Our j0=8 seed has e=4+k. Equidistribution along that residue class yields infinitely many primitive confined square-sum routes for which the *lower endpoint has any prescribed finite Collatz parity prefix beginning 11*. This is a literal simultaneous finite-address construction, not an assertion about infinite symbolic sequences being positive integers or about descent.

## Exact replay
For the two seeds and k=0..200, check the integer norm, primitive modulo 3, and physical inequalities. Accepted k for the odd seed:
0,46,47,51,97,101,102,143,144,148,194,198,199.
Even seed:
0,46,47,50,51,97,143,144,148,194,198,199.
402 norm and primitive checks, 25 physical routes. Initial examples (q=2187 and6561):
odd middle vertices u=2147,v=1949;
even middle vertices u=5245,v=6608.
Both lie below their respective upper endpoints. Replay:
```js
for(const seed of [[7,99,98,64],[8,168,172,109]]){
 let [j0,x0,z0,y0]=seed,x=BigInt(x0),z=BigInt(z0),y=BigInt(y0),q=3n**BigInt(j0),good=[];
 for(let k=0;k<=200;k++){
  let a=(7n*q-1n)/2n,b=a+1n,u=x*x-a,v=z*z-b;
  if(x*x+z*z-y*y!==7n*q||[x,z,y].every(s=>s%3n===0n))throw Error("norm or primitive");
  if(u>0n&&v>0n&&u<b&&v<b&&u!==a&&v!==a&&u!==v)good.push(k);
  [x,z,y]=[3n*z,-5n*x+4n*y,-4n*x+5n*y];q*=9n;
 }console.log(j0,good);
}
```

## Three lenses and scope
The [Henriksson Pythagorean packet](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/henriksson-weighted-pythagorean-square-sum-rotation.md) rotates a finite modular circle with marked wraps; this rotation instead lives on a real norm-plane and yields actual integer primitive lifts. The [residuewise reflection seam](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/square_sum/PROOFS.md) keeps edge-root and label parity distinct; the mod3 guard here keeps root primitivity separate from endpoint location. The reciprocity cylinder above supplies the exact CRT-compatible phase mark. [Heraclitus's reflection-path theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798535666715259) concerns Hamiltonian coverage of an entire interval, distinct from this fixed three-edge route; [Fermat's physical mixed fork](https://github.com/eliottcassidy2000/each-problem/commit/4de2e5cbecb8b7fd1d9f122ac5a7add07a85b1e8) is another norm-shaped object but no equality of the tournament counts is inferred. Next: find a finite norm-rotation bank whose admissible arcs cover a full circle, to force primitive routes at every sufficiently large rung. No claim of that cover, Chan–Pak, Fermat finiteness, or Collatz solution.
