# Two-ended logarithmic ballot packing: critical reciprocal summability

2026-12-24. This extends [Lagrange's fixed-lag bound](https://github.com/eliottcassidy2000/math/blob/e919f3da58fdbe76cd89f4acfea801c4e0b59686/research/lagrange-collatz-critical-entropy-orbit-packing.md), whose full proof was read. It is an unconditional bound on literal **nonrepeating** positive shortcut Collatz paths, not universal descent or exclusion of cycles.

Let T(x)=x/2 for even x, (3x+1)/2 for odd x. Put a=log_3 2, b=H_2(a)=0.9499555271883305..., and let N(Y) count distinct input states <=Y on any finite path with no repeated input states, or any infinite nonrepeating orbit. Uniformly over paths,
```
N(Y) = O(Y^b/(log Y)^(3/2)).
sum_{visited x>=Y} x^(-b) = O(1/sqrt(log Y)).
```
The logarithmic improvement is a full power, and establishes convergence at the previously missing **critical exponent** b. In particular prod_{visited x}(1+x^(-b)) is uniformly bounded and uniformly Cauchy in the height cutoff. The ordinary reciprocal tail is O(Y^(b-1)/(log Y)^(3/2)).

## 1. Charge each possible lag at its own height

Let L=floor(log_2 Y), fix K sufficiently large and A=2, and set k_j=K(1+min(j,L-j))^A for 1<=j<=L. Let s_j be the number of odd bits in the first j steps out of x. The exact affine formula gives, for x<=Y,
```
T^j(x) <= Y 3^(s_j-a*j) + (3/2)^j - 1.
```
For all sufficiently large Y the last term is <Y/(2 max_j k_j), since max k_j=O(L^2) and (3/2)^L/Y <=(3/4)^L. Thus any word with s_j-a*j <= -log_3(2k_j) has T^j(x)<=Y/k_j. For each *fixed* lag j, the distinct input times give distinct target times. Restrict to starts whose next L steps remain within the distinct input list (lose at most L inputs). Classifying a good source by its first qualifying lag gives the rigorous union charge
```
N(Y) <= L + sum_{j=1}^L N(Y/k_j) + B(Y),
```
where B(Y) counts integers <=Y whose parity word clears **every** boundary. No stopping-time independence or injectivity of variable-length maps is asserted.

## 2. A two-ended ballot estimate under the entropy tilt

The parity word map is a bijection mod 2^L, so each word is represented at most twice. Count the exceptional words by changing measure to iid Bernoulli(a) bits. Write S_j=s_j-a*j; the increments are centered, bounded, and have positive variance. Exceptional words satisfy
```
S_j > -c - d log(1+min(j,L-j)),
c=log_3(2K), d=A/log 3.
```
In particular S_L > -c. Partition possible S_L into unit bins [u,u+1), u=-c,-c+1,... . (The first partially overlapping bin can equivalently be closed.) For a given bin split the L increments into three independent consecutive blocks, lengths differing by at most one. On the first block the path must stay above -c-d log(1+j), an event of probability O(L^-1/2). On the last block, reverse increments and negate them: R_t=S_{L-t}-S_L. Necessarily R_t > -(c+u+1)-d log(1+t), an event of probability O((2+c+u)L^-1/2). These are independent necessary restrictions. The centered bounded random-walk curved-boundary theorem gives both bounds: [B. Mallein, Maximal displacement in a branching random walk, corrected Lemma 3.6](https://www.math.univ-toulouse.fr/~bmallein/publications/brwi.pdf#page=14), applicable since log(1+t)=O(t^epsilon) for any fixed 0<epsilon<1/2, and y=c or y=c+u+1 is nonnegative. The theorem includes the linear dependence on the initial buffer. Given the first and last block words, the independent middle binomial sum must land in an interval of length one, with probability O(L^-1/2) by Stirling. Multiplying gives
```
P_a(exceptional and S_L in [u,u+1)) <= C (2+c+u)/L^(3/2).
```
This argument does not require the actual Collatz orbit to have random bits: the probability is only a counting device for the finite residue space.

The exact reciprocal product probability of any word of endpoint s is
```
a^(-s)(1-a)^(-(L-s))=2^(b L) exp[-theta*(s-aL)],
theta=log(a/(1-a))>0.
```
Multiply the estimate in each bin by this weight and sum the convergent geometric tail with linear factor. Hence B(Y)=O(2^(b L)L^(-3/2))=O(Y^b/(log Y)^(3/2)).

## 3. Close the multiscale induction, not merely the residue count

Let f(Y)=Y^b/(log Y)^(3/2) for sufficiently large Y. Uniformly over j, log(Y/k_j)>= (log Y)/2 for large Y. Thus
```
sum_j f(Y/k_j)/f(Y) <= 2^(3/2) * 2 K^(-b) sum_{r>=1} r^(-2b).
```
Since 2b>1, take fixed K large enough to make the right hand side <1/2. Extend f positively at small Y; choose a finite initial range absorbing all bounded thresholds and take a sufficiently large constant C. Induct on floor Y, using the union charge and L=o(f(Y)), to obtain N(Y)<=C f(Y) on every finite nonrepeating path and infinite nonrepeating orbit. The constants do not depend on the path. Uniform tail follows by dyadic shells: at exponent b the j-th shell gives O((log Y+j)^(-3/2)), summing O((log Y)^(-1/2)). The ordinary reciprocal tail has an additional geometric factor. The infinite positive product assertion then follows by log(1+t)<=t. Neither this product nor the convergence of the more usual odd-state product rules out slope excess growing without bound.

## Exact finite controls (not a proof of the asymptotic)
The following dynamic program counts actual exceptional binary words, with no irrational comparisons. It tests lengths 16,32,...,1024, using K=128. The integer condition is 2*k_j*3^s > 2^j; at the tested lengths counts need not be close to asymptotic constants.
```js
function count(n,K=128){
 let d=[1n];
 for(let j=1;j<=n;j++){
  let e=Array(j+1).fill(0n), k=BigInt(2*K*(1+Math.min(j,n-j))**2),two=2n**BigInt(j),p=1n;
  for(let s=0;s<=j;s++,p*=3n) if(k*p>two)e[s]=(d[s]||0n)+(d[s-1]||0n);
  d=e;
 }
 return d.reduce((a,b)=>a+b,0n)
}
for(const n of [16,32,64,128,256,512,1024]) console.log(n,count(n).toString(2).length);
```
Observed bit lengths 16,32,62,123,244,487,972.

## Reading and historical connections
- Plasma exact [related-work lines 221–440](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/related_work.tex#L221-L440): correction support zero length, singular phase at a fixed arrival date, uniform start law after growing consecutive-date windows, target mixing and positive-density visitor distinctions. The present proof retains literal prefix and endpoint information without replacing orbit bits by an independent process. It neither assumes nor establishes Plasma's whole collection of theorems.
- [THM-3089](https://github.com/eliottcassidy2000/math/blob/87415c95c8b0cdc23844f8d09a13c3a83c68657b/01-canon/theorems/THM-3089-logarithmic-moving-gap-cluster-cone-and-condition-number-boundary.md#L1-L65): square-root moving gap cluster cone, a different problem whose normal map conditioning depends on the scale of the offsets. Here the logarithmic corridor stays strictly below diffusive scale.
- [September cube-distance sign-sheet engine](https://github.com/eliottcassidy2000/math/blob/87415c95c8b0cdc23844f8d09a13c3a83c68657b/04-computation/experiments/procgen_cubedist_20260925_lib.py#L1-L65): exact binary addresses and expanding cycle criterion m^odd>2^length. Our changing height charges use exactly that multiplicative slope, not just total endpoint parity.
- [Hadamard reciprocal minors](https://github.com/eliottcassidy2000/math/blob/87415c95c8b0cdc23844f8d09a13c3a83c68657b/research/hadamard-staircase-reciprocal-minors-cubic-tail.md): subtracting the common mode turns an inverse-linear tail into a cubic one; our second endpoint and first-passage corridor recover a different missing full power. This is a structural analogy, not a transfer of the determinant theorem.
