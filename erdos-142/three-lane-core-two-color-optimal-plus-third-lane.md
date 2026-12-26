# Three-lane residual: optimize two lanes jointly, then add the third

This extends the [ranked certificate](https://github.com/eliottcassidy2000/each-problem/commit/e421f55b93e56b4f182a4831a21f29d691f31b96) and the peer's [residual core and ordered-lane/greedy matching bounds](https://github.com/eliottcassidy2000/each-problem/commit/def8c752b8148474dd1fde0b4a4199b5bc64f0ec) under the same fixed-q good-shell random-seam assumptions. For q=3,c=3 the lower bound improves from .51112742 to **.51825726**; the peer upper .56129351 is unchanged. The construction does not require the induced two-lane graph to have only finite components.

Use the notation from that result: a=e^(-cy), y=e^(-ca), a<y, d=y-a, u=cd; noncore accepted density B=a+ca²/2+a u and core density k=d-a u. In the limiting core, the degree/excess pgfs are G0(x)=(e^(u x)-1-u x)/(e^u-1-u), G1(x)=(e^(u x)-1)/(e^u-1). Colors of successive child branches are uniform among the two other lanes.

## 1. The two-lane warning threshold is distinct from the core branching threshold

Keep lanes 1 and 2 first, with fraction f=1/2 of each core vertex's children lying in the other selected lane. Directed warnings on the induced bipartite graph have cavity probabilities A=a_2, B=b_2 in the monotone forward iteration starting at zero. For the induced graph, excluded children supply a vacuous B:
```
a_2'=G1(1-f(1-b_2)),  b_2'=1-G1(1-f a_2).
```
At the limit put y_2=1-b_2, E=e^(-u), D=1-E, R=u f/D. The equations become a_2=(exp(-u f y_2)-E)/D and y_2=(exp(-u f a_2)-E)/D. On shifting by E/D and multiplying by u f, they are x=C exp(-z), z=C exp(-x), with C=R exp(R E). By the previously proved two-cycle inequality, if **R exp(R E)<=e**, no unequal solution exists. Thus a_2=y_2=p, the unique solution of p=G1(1-fp). This is a sufficient local-resolution criterion, also through the induced graph's giant-component regime. Numerically it holds for q3 at c=3,4,5 and up to approximately c=5.50688 (the numerical endpoint is not asserted as a sharp theorem outside this criterion).

## 2. A literal independent set and the extra third lane

On the induced graph of lanes 1 and 2, include every vertex with all incoming B, and one endpoint of every mutual-A edge, choosing the endpoint of color 1 on every pair. Independence follows directly: all selected pair endpoints lie in the same lane, and vertices with all incoming B never touch a pair endpoint or another such vertex. The matching certificate gives optimality within the induced graph when all warnings resolve. The fact that every pair is oriented to a fixed lane also avoids a potential dependence from shared random component coins.

The root probability of no incoming A is G0(1-fp). Probability of exactly one incoming A (and all other incoming B) is fp G0'(1-fp); this means one mutual-A edge, and half its endpoints are in lane 1. Thus the density per core vertex of the two selected lanes, conditional on its color being 1 or 2 uniformly, is
```
I2 = G0(1-fp) + (fp/2) G0'(1-fp).
```

Now add every vertex of lane 3 that has no selected neighbor in lanes 1 and 2. At an adjacent pair-lane vertex the known external parent edge was cut; the remaining core degree follows the excess law G1. The probability of no incoming A is p. The event of exactly one incoming A has probability fp G1'(1-fp); the fixed color-1 choice keeps that vertex only if it is color1. Averaged over a random neighbor color, the blockage probability is
```
b3 = p + (fp/2) G1'(1-fp).
```
The layer-3 root has independent colored cavity branches on the limiting tree; thus its acceptance probability is G0(1-b3). Consequently
```
liminf alpha/R >= B + (k/3) [ 2 I2 + G0(1-b3) ].
```
This improves the ordered greedy lanes at c3: u≈1.585859637, C≈1.222973616, p≈.553364751, I2≈.641257055, b3≈.731260239, third acceptance .045794308, final .518257260. Other examples: c4 .444757568 vs previous .427692407; c5 .401270583 vs .387553719. All numerical entries are evaluations of the exact equations, not simulation results.

## 3. Finite graph justification

The proof uses only fixed-radius limits and explicit local cleanup, as in the peer result. With a finite outer-warning cutoff, mark the provisional core and its noncore witnesses. Run finitely many induced-pair warning rounds, choose resolved all-B vertices and resolved mutual-A endpoints of color1, and add third-lane vertices with no selected neighboring pair-lane vertex. On each fixed neighborhood of the limiting tree, outer warning states stabilize, then induced warnings stabilize under the stated sufficient criterion. At finite cutoffs delete candidates conflicting with other selected vertices or with the outer noncore witnesses. The exact residual decomposition and independence argument ensure the probability of such a conflict goes to zero in that iterated limit. This does not assert that finite graphs' whole terminal cores converge. As before, the Efron–Stein bound for the actual optimum yields convergence in probability for this lower bound. The upper certificate is unchanged.

### Numeric reproduction
```js
function run(c){let a=0,b=0;for(let i=0;i<50000;i++)[a,b]=[Math.exp(-c*(1-b)),1-Math.exp(-c*a)];let y=1-b,d=y-a,u=c*d,f=.5,E=Math.exp(-u),R=u*f/(1-E);
let G0=x=>(Math.exp(u*x)-1-u*x)/(Math.exp(u)-1-u),G1=x=>(Math.exp(u*x)-1)/(Math.exp(u)-1),D0=x=>u*(Math.exp(u*x)-1)/(Math.exp(u)-1-u),D1=x=>u*Math.exp(u*x)/(Math.exp(u)-1);
if(R*Math.exp(R*E)>Math.E)throw Error("criterion not certified");let p=0;for(let i=0;i<50000;i++)p=G1(1-f*p);
let I2=G0(1-f*p)+f*p*D0(1-f*p)/2,b3=p+f*p*D1(1-f*p)/2,B=a+c*a*a/2+a*u,k=d-a*u;return {c,u,p,I2,b3,lower:B+k*(2*I2+G0(1-b3))/3}}
for(const c of [2.8,3,4,5])console.log(run(c));
```

Three archive lenses: [fixed matching resources](https://github.com/eliottcassidy2000/math/blob/a45d58b1645fe8fbf2c06ccbe3e50c4622d22813/research/erdos600_cap_one_fixed_matching_number_exact_extremum_20261214.md), [even/odd landscape split failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). The selection finds a better literal independent set in the same random seam model, not an exact core optimum or either signed mean.
