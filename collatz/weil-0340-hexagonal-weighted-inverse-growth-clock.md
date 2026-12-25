# Hexagonal Collatz port: a weighted 26-step inverse growth certificate

Transfer 340/5415, source [S140 hexagonal geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/SYNTHESIS.md). The source gives the sharp uniform two-predecessor five-step clock and a Euclidean capacity obstruction. This extends the quantitative uniform branching using the literal six unit residues modulo nine and a parity sheet. It is an independently checked bound, not a claim to improve the best published Collatz preimage estimate.

Let C be the ordinary (not shortcut) Collatz map and S the positive integers prime to three. Write P_d(n)={x in S: C^d(x)=n}; all intermediate points are units whenever the starting point x is a unit: even division preserves nondivisibility and an odd step gives 1 mod3. Distinct exact-clock inverse fibres are disjoint.

## Exact finite-register recurrence
The even-root weighted inverse mass A_d(r) for r mod 3^s and a positive weight w depending on parity and residue mod9 satisfies
```
A_0(r)=w_even(r mod9)
A_1(r)=w_even(2r mod9)+[r mod9 in {4,7}] w_odd((r-1)/3 mod9)
A_d(r)=A_(d-1)(2r)+[r mod9 in {4,7}] A_(d-2)(2(r-1)/3), d>=2.
```
For an actual even target n, the backwards odd branch exists exactly at n≡4,16 mod18; after it, only doubling is possible at the odd predecessor. An odd target has mass A_(d-1)(2n) at depth d>=1. These formulas count literal integers, not independently subdivided edges. Inductively the required modulus is 3^(floor((d+1)/2)+2), sufficient including the division by three. For constant weights, this drops to exponent floor((d+1)/2)+1.

For constant weight one the exact minimum over all unit positive targets at depths 5,11,17,23,28 is respectively 2,7,27,106,342, to compare with the inherited five-clock 2. The full DP checked 28,697,810 unit residue rows through d=28. The minimum at all unit roots is the previous even-root minimum, since every inverse vertex can be doubled to a distinct next-level unit vertex. At depth28 the even minimum is435; the odd minimum342. Thus 342^(1/28)=1.2316886... is already a uniform growth base.

## Positive weighted certificate at depth 26
Instead of summing separate minima on the six hexagonal positions, keep the **joint weighted mass**. Index colors by even then odd, residues (1,2,4,5,7,8) in each. Use the following integer weights and exact depth26 minima over every positive target in each color:
```
weights = [629,791,1000,496,839,663,629,791,527,496,390,663]
minima  = [242716,307626,388360,191952,326269,257833,242716,307626,203754,191952,152586,257833]
witness residue = [13195,20801,37228,10607,50128,91646,13195,20801,32944,10607,13687,91646]
```
The modulus is 3^15=14,348,907. The 26-level scalar DP covers 28,697,802 unit residue rows. The minimum of minima_i/weights_i is exactly **242716/629**. All twelve minima are attained by positive integer targets (adjust each witness by the modulus if its parity is wrong). A separate literal backwards-tree enumeration, without modular DP, checks them:
```
target       leaves    weight
14362102     343       242716
14369708     440       307626
37228        551       388360
14359514     274       191952
50128        466       326269
91646        370       257833
13195        343       242716
20801        440       307626
14381851     294       203754
10607        274       191952
13687        217       152586
14440553     370       257833
```

Consequently every unit target has at least (390/1000)*(242716/629)^k distinct exact 26k-step unit predecessors. Proof: weights multiply the lower bound across successive disjoint fibres, and every leaf weight is at most1000, every root weight at least390. The resulting graph-ball growth exponent is at least log(242716/629)/26 = 0.2290583099..., **base 1.2574153566...**, at every positive root up to finite offset to its component's unit vertex. This guarantees arbitrarily many distinct reverse points even for hypothetical nonconvergent components.

For comparison the constant-weight even-residue arithmetic mean obeys μ_d=μ_(d-1)+μ_(d-2)/3, since the eligible residues have measure one third and the rescaled map 2(r-1)/3 covers unit classes uniformly. With μ_0=1, μ_1=4/3, its exponential base is (1+sqrt(7/3))/2=1.2637626158... . The minimum growth exponent of uniform exact-clock unit fibres cannot exceed this mean exponent. This is not an upper bound for every individual root. The weighted lower certificate approaches this *uniform* mean ceiling, without identifying them.

## Consequences for geometry
In a Euclidean lattice or any metric target with uniform separation δ>0 and ball-packing upper bound O(R^D), if all edges in the depth26k inverse ball have mapped length at most L_k, then c (242716/629)^k <= C (1+26k L_k/δ)^D. Hence L_k=Omega((242716/629)^(k/D)/k). This improves the inherited two-per-five exponent, and finite fibre multiplicities merely change the prefactor. In hyperbolic plane curvature -κ², separated vertex packing has upper exponent κR, so a uniform edge bound L would require κL >= log(242716/629)/26. This is a necessary capacity constraint, not a constructed embedding. Neither the graph geometry nor the reverse tree shows that all roots join the trivial cycle.

## Reproducible integer certificate (JS)
```js
const w=[629,791,1000,496,839,663,629,791,527,496,390,663],want=[242716,307626,388360,191952,326269,257833,242716,307626,203754,191952,152586,257833];
const I=[-1,0,1,-1,2,3,-1,4,5];let p2=null,p1=null;
for(let d=0;d<=26;d++){
 const M=3**(Math.floor((d+1)/2)+2),a=new Uint32Array(M);
 const minima=Array(12).fill(Infinity);
 for(let r=1;r<M;r++)if(r%3){
  let ir=I[r%9],v;
  if(d===0)v=w[ir];
  else if(d===1)v=w[I[2*r%9]]+((r%9===4||r%9===7)?w[6+I[((r-1)/3)%9]]:0);
  else v=p1.a[2*r%p1.M]+((r%9===4||r%9===7)?p2.a[(2*((r-1)/3))%p2.M]:0);
  a[r]=v;
  if(d===26){
   minima[ir]=Math.min(minima[ir],v);
   minima[ir+6]=Math.min(minima[ir+6],p1.a[(2*r)%p1.M]);
  }
 }
 if(d===26){
  if(minima.some((x,j)=>x!==want[j]||629*x<242716*w[j]))throw Error("certificate");
  console.log(minima);
 }
 p2=p1;p1={M,a};
}
```
The search for weights used a smaller fixed-depth weighted-minimum update; the claimed bound depends only on the final integer inequalities. No floating point eigenvalue approximation enters the certificate. The integer arrays are bounded by 1000 times the Fibonacci inverse-path bound at depth26, which is less than 2^32. The all-depth conclusion uses disjoint fibres and induction, not extrapolation of the finite tables.

Archive lenses: [Moser unit spine](https://github.com/eliottcassidy2000/math/commit/36b3f60f957b8bc5060520f993ca81d1e1766034), [prime-power norm-clock lattices](https://github.com/eliottcassidy2000/math/commit/51cd593a3ef755f65d0d0014ff52922e183a34de), [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9). The [peer's adaptive adjacent highway](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9) retains first-hit boundaries and is a *different* subset of positive trajectories: abundant ordinary preimages do not imply any infinite expanding adjacent highway.
