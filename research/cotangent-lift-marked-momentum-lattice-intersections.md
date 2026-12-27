# Cotangent fiber weights are intersections of named momentum lattices

2026-12-27. Extend the [scaled cotangent census](https://github.com/eliottcassidy2000/each-problem/commit/4cd349de38b1a3b15c733fd01033e477709f4542) and [adaptive position charts](https://github.com/eliottcassidy2000/each-problem/commit/d73dcabde2f7ff01da4b080fce79296f941efce0).

Let \(F\) be an integral polynomial map in \(d\) variables over \(\mathbb Z_p\), with determinant not identically zero, and consider \(L(x,\xi)=(F(x),\operatorname{adj}(J_x)^T\xi)\). Write the Smith exponents of \(J_x\) at a regular point as \(s_1\le\cdots\le s_d\), \(\nu=\sum s_i\). On a positional Smith chart of depth \(s_d+1\), the full output flag is the positional image coset times the **fixed** momentum lattice \(\Lambda_x=\operatorname{adj}(J_x)^T\mathbb Z_p^d\). The exact local stabilization depth for recognizing this flag is bounded by
\[
 \max(2s_d+1,\ \nu-s_1),
\]
rather than the bound using the full \(2d\)-dimensional derivative of the lift. The weighted limiting joint fiber function is
\[
 W_L(y,\eta)=\sum_{F(x)=y,\ \det J_x\ne0}p^{d\nu(x)}\mathbf1_{\eta\in\Lambda_x}.
\]

To see constancy on the chart, \(J_{x'}=J_x U\) with \(U\) unimodular, by Taylor and the chosen radius. Consequently \(\operatorname{adj}(J_{x'})^T=(\det U)\operatorname{adj}(J_x)^T U^{-T}\) has the same image lattice. A uniform \(\xi\) gives Haar measure on this lattice, independent of which \(x'\) in the chart is used; multiply the positional density \(p^\nu\) by its momentum density \(p^{(d-1)\nu}\). Its largest momentum Smith exponent is \(\nu-s_1\). Both parts of the flag are therefore determined at the stated level. Summing charts proves the formula and gives an exact finite histogram whenever the listed depths are bounded. With unbounded depths the \(L^1\) error at precision \(k\) is at most twice the mass of sources whose flag depth exceeds \(k\), by conditional expectation as in the adaptive position theorem.

Two consequences retain data absent from the positional histogram:
\[
 \int W_L(y,\eta)\,d\eta=W_F(y),\qquad
 \int W_L(y,\eta)^2\,d\eta=
 \sum_{x,x'\,:\,F(x)=F(x')=y}p^{d(\nu(x)+\nu(x'))}
             \mu(\Lambda_x\cap\Lambda_{x'}).
\]
The second identity is nonnegative term-by-term and allows infinite values. For constant valuation \(e\), just knowing each momentum index fixes the marginal but not the intersections that govern the second moment.

## The dyadic three-variable example: duplicate lines only at double fibers

For the [literal determinant \(-2\) map](https://github.com/eliottcassidy2000/each-problem/commit/2428fba63fdee945c302fccdc17462bbbc2b4501), each momentum lattice is the inverse image of the one-dimensional left kernel of \(J_x\bmod2\). The 64 position charts give the following strictly finer table, with counts of position residues mod 8:

| Root count | Distinct momentum lines | Position residues |
|---:|---:|---:|
|1|1|112|
|2|1|48|
|3|3|16|

Thus **every double fiber has the same momentum line twice, and every triple has all three lines distinct**. Derive the lift histogram without scanning source-momentum pairs: over a single fiber, two momentum residues have one compatible line; over a double, two residues have two compatible lines; over a triple, zero momentum has all three and three nonzero momenta have one. Multiplicities are 8 per compatible root. This recovers the \(0,8,16,24\) counts and explains the difference in terms of actual overlap.

### Small exact replay
~~~javascript
const F=(x,y,z)=>{
 let t=1+x*y;
 return [t**3*z+y*y*t*(4+3*x*y),
         y+3*x*t*t*z+3*x*y*y*(4+3*x*y),
         2*x-3*x*x*y-x*x*x*z].map(v=>(v%8+8)%8).join(",");
};
const chart=new Map();
for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++){
 let t=(1+x*y)%2;
 let J=[[y*t*t*z+y**3,x*t*t*z+x*y*y,t**3],
        [t*t*z,1+x*x*y*y,x*t*t],
        [x*x*z,x*x,x**3]];
 let w=[1,2,3,4,5,6,7].filter(k=>[0,1,2].every(j=>
    [0,1,2].reduce((s,i)=>s+((k>>i&1)*J[i][j]),0)%2===0));
 if(w.length!==1)throw Error("not a line");
 const S=new Set(Array.from({length:8},(_,b)=>
       F(x+4*(b&1),y+4*(b>>1&1),z+4*(b>>2&1))));
 if(S.size!==4)throw Error("not a chart image");
 for(const y of S){let a=chart.get(y)||[];a.push(w[0]);chart.set(y,a);}
}
let h={};
for(const a of chart.values()){
 let k=a.length+","+new Set(a).size;
 h[k]=(h[k]||0)+1;
}
console.log(h);  // {"1,1":112,"2,1":48,"3,3":16}
~~~

## Archive comparisons

- [Named cycle co-occurrence](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00) keeps two named objects before summing overlaps. Here it is the pair of momentum lattices that controls the second moment.
- [Single cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) distinguishes equal scalar degrees from different concrete overlap supports. Equal Smith indices likewise permit different intersections.
- [Divisor protection](https://github.com/eliottcassidy2000/math/commit/312e59fcc2c4d28226a6d89deb09506e44e1567b) retains a forced local owner across a cut. Here the largest momentum Smith exponent determines the depth for identifying that particular admissibility flag.

This is a local fiber calculation and does not assert a global inverse.
