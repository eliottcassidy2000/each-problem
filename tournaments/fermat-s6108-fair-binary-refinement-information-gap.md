# S6108 — The full-depth continuation defect of planar binary refinements

Source: [one distinguished place and five exits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_six_five_boundary_atlas_20261123/README.md). The source proves a 1/12 TV obstruction at its two-hole tree. Extend it to full ternary levels and the middle-chain geometry. PROVED for fair planar refinements, not for arbitrary encoders.

Replace every ternary split by either planar binary bracketing ((L,M),R) or (L,(M,R)). At each binary node take a fair independent bit. Mix the bracketing choices arbitrarily, even with a correlated choice or adaptively according to preceding history, provided each local choice is made before the fair bits at that split. The middle child always has conditional probability 1/4, regardless of the choice. The uniform ternary tree chooses each child with probability 1/3.

## Exact optimum on complete depth d

Let Q be uniform on the 3^d leaves and P the output law of any such refinement. The complete sequence of middle-indicator bits has iid Bernoulli(1/4) law under P and iid Bernoulli(1/3) under Q, by iterated conditional probability. Therefore TV(P,Q) is at least TV of these two product Bernoulli laws, equivalently their binomial counts since each count fiber is uniform.

This lower bound is attained by choosing the two bracketings independently with probability 1/2 at each split. The resulting branch probabilities are (3/8,1/4,3/8). Conditional on the full middle-indicator word, the nonmiddle choices are iid fair left/right under each law. Consequently the optimum over *all* permitted mixtures is exactly
D_d = 1 - Σ_{k=0}^d C(d,k) min(3^(d-k)/4^d, 2^(d-k)/3^d).

In particular D_1=1/12, D_2=17/144, D_3=217/1728, D_8=30144839/143327232. This is not d times the one-step error: it is the overlap of sufficient-statistic distributions.

The likelihood ratio P_k/Q_k=(9/8)^(d-k)(3/4)^k crosses at k/d=θ=ln(9/8)/ln(3/2)=0.2904887086... . Hence 1-D_d is the sum of a lower-tail probability for Bin(d,1/3) and an upper-tail probability for Bin(d,1/4), with the threshold rounded to an integer. Standard binomial estimates (or Stirling followed by a bounded geometric tail ratio) give
1-D_d = Θ(d^(-1/2) exp(-d I)),
I = θ ln(θ/(1/4))+(1-θ)ln((1-θ)/(3/4))
  = D_KL(θ||1/3) = 0.00422785276056... .
Here θ is strictly between 1/4 and 1/3, so the adjacent term ratios in both tails are bounded away from one. Thus even optimal correlated mixtures become asymptotically singular relative to fair ternary sampling on the full tree. This does not preclude different encoders with extra bits, rejection, or biased coins.

## Exact contrast: the middle-hole chain of length d

If only the middle child continues at each of d consecutive ternary nodes (the two-hole source is d=2), there are 2d+1 exits. At the j-th node the total outer-exit mass is (3/4)(1/4)^(j-1) for every permitted mixture, versus (2/3)(1/3)^(j-1). Final middle exit has corresponding probabilities 4^-d and 3^-d. The ratio on an outer exit pair is (9/8)(3/4)^(j-1), greater than one only for j=1. Testing that first outer pair gives TV≥1/12. Symmetric independent bracketing selection divides each pair equally, so all later exits have negative differences, and the TV is exactly 1/12 for every d≥1. The shape, not number of internal vertices alone, thus controls amplification.

The proof explains the source's six-to-five refinement loss and the distinct behavior of a complete forest. A polygon triangulation count, group boundary cardinality, or genus-two Frobenius cycle alone cannot give the continuation law.

## Exact finite controls
Evaluate the integer overlap with denominator 12^d:
```js
function C(n,k){let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b}
for(let d=1;d<=12;d++){let M=12n**BigInt(d),s=0n;
 for(let k=0;k<=d;k++){let a=3n**BigInt(2*d-k),b=4n**BigInt(d)*2n**BigInt(d-k);s+=C(d,k)*(a<b?a:b)}
 console.log(d,String(M-s),String(M));}
```
The integer formula was evaluated for all 12 depths. For independent balanced bracketings it equals direct leaf overlap; the proof covers arbitrary correlated selections without enumerating them.

## Cross-archive synthesis
* Six-side polygon contraction versus Stasheff pentagon marked-fill multiplicity: equal cardinality does not match the branch measure.
* Cayley 4-regular exterior directions: distinction between a linear chain of deleted nodes and a fully branching hole complex.
* The genus-two P¹(F5) branch labels and five context ranks distinguish named places from scalar counts. The middle mask is a sufficient witness only in the specified symmetric model.
* Heraclitus' [stable terminal-mark inversion](https://github.com/eliottcassidy2000/each-problem/commit/aba25723567795c8b8b4f1371e073d4fa75e4026) similarly retains the distribution rather than its scalar mean; here a one-parameter binomial law determines exact TV of the optimal refinement but arbitrary marked observables retain more.
