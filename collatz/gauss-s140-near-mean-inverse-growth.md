# S140 — a near-mean, all-depth ordinary Collatz inverse growth certificate

**Proved, exact finite-state potential with all-depth induction.** This strengthens the archived [Session140 five-step supply](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/collatz_hex/PROOF.md), not a proof of forward convergence. Classical inverse-tree and difference-inequality methods are credited: [Applegate–Lagarias, On the distribution of 3x+1 trees](https://websites.umich.edu/lagarias/doc/3x%2B1trees.pdf), especially the shortcut-clock extremal table and Section 6; [Krasikov–Lagarias, Bounds using difference inequalities](https://arxiv.org/abs/math/0205002) concerns a different height-counting objective. We claim the specific certificate and geometric consequence within the archive, not a literature-priority claim.

## 1. Real ordinary-clock recurrence

Write C_+(n)=n/2 for even n and 3n+1 for odd n; S is the positive 3-units. For a positive even x in S let E_t(x) count EVEN 3-unit predecessors at exactly t ordinary steps. Then E_0=E_1=1 and for t≥2
```
E_t(x) = E_(t-1)(2x) + 1[x≡4 or 7 mod9] E_(t-2)(2(x-1)/3).
```
The first branch is inverse doubling; the other is the inverse odd move followed necessarily by inverse doubling if an even endpoint is to be reached. Positivity and unit survival are exactly the given guards for even x. Distinct branch endpoints at a fixed depth cannot collide, because their actual forward paths have distinct first inverse steps. No assertion of disjoint interiors in different depth layers is needed. The recursion is exact, not branching-process independence.

For any x in S let F_t(x) count all 3-unit predecessors. If x is even then F_t(x)=E_(t+1)(x): doubling is a bijection from all depth-t predecessors onto the even depth-(t+1) predecessors. If x is odd and t≥1 then F_t(x)=F_(t-1)(2x)=E_t(2x). Thus an estimate for the even clock recovers all root parities.

## 2. Fixed precision, adversarial lift, exact subsolution

Fix N=3^K, M=N/3 and unit residue x modulo N. Define D(x)=2x mod N and, on a safe gate, u=2(x−1)/3, with candidate successor residues u, u+M, u+2M modulo N. All three appear because an omitted ternary digit changes the divided address by 2M times that digit.

For a positive function v on unit residues write Jv(x)=0 on nongates and min of its three candidate values on the safe gates. This is a worst-lift operation, not an assumption that actual hidden digits of different branches can independently be selected. It is conservative for every integer root.

**Lemma.** If λ>1 and
```
λ² v(x) ≤ λ v(D(x)) + Jv(x)       for every unit x,
```
then E_t(x)≥[v(x mod N)/v_max]λ^(t−1) for all t≥0. This follows from E_0=E_1=1 and monotone induction in the exact real recurrence. The upper-reversed inequality gives a corresponding upper estimate for the **adversarial quotient recurrence**, not an upper estimate on actual integer trees.

**Theorem.** For K=12, λ=12637/10000, the integer vector constructed below satisfies the subsolution with minimum raw cross-multiplied margin 3,814,604,820,000 at denominator 10^6; v_min=9,977,835 and v_max=24,337,979. Since v_min/(λ v_max)>8/25, the actual ordinary inverse fibre satisfies
```
F_t(x) >= (8/25) * (12637/10000)^t
```
for every positive x prime to three and all t≥0. This improves the archive's rate 2^(1/5)=1.148698... to **1.2637**, not merely the sampled roots. The same vector is a supersolution for the adversarial recurrence at 1.263702, with raw margin 14,132,426,816,508, giving a two-sided asymptotic rate bracket for that quotient.

## 3. Exact verification

Candidate generation uses a normalized integer recurrence; the final inequalities are checked as BigInt, independent of the validity or convergence of any numerical eigenvector heuristic. The generation step checks all numerator products/additions are safe integers and corrects division rounding using integer comparisons. The following complete replay checks all 354,294 unit residue classes at depth K=12 and both inequalities. The 219 generation rounds are only a search for a witness; they are not the proof of all-depth growth.

```js
const K=12,N=3**K,M=N/3,p=12637,q=10000,A=p*p,B=p*q,C=q*q,S=1<<24;
let a=new Int32Array(N),b=new Int32Array(N),c=new Int32Array(N);
for(let x=1;x<N;x++)if(x%3)a[x]=b[x]=S;
function gate(x){return x%9===4||x%9===7}
function J(v,x){if(!gate(x))return 0;let u=2*(x-1)/3;return Math.min(v[u%N],v[(u+M)%N],v[(u+2*M)%N])}
for(let t=2;t<=220;t++){
 for(let x=1;x<N;x++)if(x%3){
  let v=B*b[(2*x)%N]+C*J(a,x);
  if(!Number.isSafeInteger(v))throw Error("unsafe");
  let z=Math.floor(v/A);
  while(z*A>v)z--;while((z+1)*A<=v)z++;
  if(z<1||z>=2**31)throw Error("range");c[x]=z;
 }
 let d=a;a=b;b=c;c=d;
}
let min=Infinity,max=0,L=1000000n,P=1263700n,Q=1263702n,low=null,up=null,checks=0;
let sum=0n,loss=0n;
for(let x=1;x<N;x++)if(x%3){
 let d=BigInt(b[(2*x)%N]),e=BigInt(J(b,x)),v=BigInt(b[x]);
 let m=P*L*d+L*L*e-P*P*v,k=Q*Q*v-Q*L*d-L*L*e;
 if(v<=0n||m<0n||k<0n)throw Error("certificate "+x);
 low=low===null||m<low?m:low;up=up===null||k<up?k:up;
 min=Math.min(min,b[x]);max=Math.max(max,b[x]);checks++;
 sum+=v;
 if(gate(x)){let u=2*(x-1)/3;loss+=BigInt(b[u%N])+BigInt(b[(u+M)%N])+BigInt(b[(u+2*M)%N])-3n*e;}
}
if(25n*BigInt(min)*L<=8n*BigInt(max)*P)throw Error("constant");
console.log({checks,min,max,low:String(low),up:String(up),sum:String(sum),loss:String(loss)});
```

Exact output: checks=354294, min=9977835, max=24337979, low=3814604820000, up=14132426816508, sum=5952653420313, loss=1692071238. No empirical asymptotic extrapolation.

## 4. The absolute upper bound on any uniform exponent; precise price of forgetting a trit

Average E_t over even 3-unit roots modulo sufficiently high powers of three; CRT permits every unit residue with even parity. The first inverse map is a permutation of this distribution, and the safe gates form exactly one third of the unit residues. Conditional on the gate, the divided residue is uniform on the units at one less precision. Hence the exact mean satisfies m_0=m_1=1 and m_t=m_(t−1)+m_(t−2)/3. Its positive characteristic root is
```
λ* = (1+sqrt(7/3))/2 = 1.263762615825973... .
```
Therefore any all-root lower bound c λ^t with c>0 must have λ≤λ*. The proved lower rate differs from this absolute upper by less than 0.000063, around 0.00496% of the ceiling. We do NOT prove the exact optimal exponent or uniform positive normalized limit at λ*.

The fixed-precision loss has an exact algebraic expression: on the gate residues x, the triples of possible divided successors partition all unit residues modulo N. Thus
```
3 Σ Jv = Σ v − L(v),
L(v)=Σ_(gates) [sum of three child values −3 min child value].
```
Summing the witness inequalities yields λ²≤λ+1/3−L(v)/(3Σv). At K=12 L(v)=1692071238 and Σv=5952653420313. This is the precise cost of forgetting the next trit; no independence of lost digits is needed. If the three successor values coincide the cost disappears. It's a quantitative connection to entropy of an erased register, not an equality with Shannon entropy.

## 5. Signed rails and geometry

For the positive 3n−1 ordinary map, the even-to-even recurrence is E^-_t(x)=E^-_(t−1)(2x)+1[x≡2 or5 mod9] E^-_(t−2)(2(x+1)/3). Residue reflection x↦−x takes the gates and divided successor triples to the plus system. Thus v^-(x)=v^+(-x) certifies the identical all-depth lower bound on the positive minus rail and therefore on the usual negative Collatz half-line after changing sign. The two rails are not claimed to have identical integer components or global forward behavior. Only the guarded finite recurrence and uniform estimate transfer.

For a marked honeycomb witness of depth t with multiplicity at most b and maximal ordinary-edge endpoint span d_t, the archived ball count now gives
```
d_t >= (sqrt((8/25) λ^t / b)-1)/(2t).
```
In any dimension d replace the square-root packing estimate by the d-th root bound. Every ordinary component has exponential balls because any root reaches a unit after at most v_2(x)+1 steps. For a uniformly separated bounded-step hyperbolic-plane embedding (curvature −1) the hyperbolic disk area is O(exp(R)); comparing the actual predecessor fibre gives the necessary edge-length bound L≥log λ, irrespective of whether the graph is planar. This is a capacity obstruction, not an existence proof for a full Collatz hyperbolic embedding.

## 6. Three historical lenses and peers

* [S140 exact first-return clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/SYNTHESIS.md) insist on ordinary rather than shortcut clocks; the two-step term retains this difference.
* [The inverse rigidity and 3-adic Sierpiński/tournament arc-flip dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/collatz_hex/PROOF.md) records how taking one division consumes one precision digit. Here the exact min over three possible children is the missing register, and the mean loss is literal.
* [S139 surviving-shore capacity](https://github.com/eliottcassidy2000/each-problem/commit/1cf3e17502521f30e03b959b25723fbcefa2e6f2) and [S131 square-sum reflection receiver](https://github.com/eliottcassidy2000/each-problem/commit/0673041cf31b2dc7d5f570d7e6032235eef2695e) protect actual overlap support before optimizing scalar mass. The present worst-lift min functions similarly for a different algebra.
* Kaczynski's [S178 inverse growth/honeycomb](https://github.com/eliottcassidy2000/each-problem/commit/e0e65b2c5def0ff39042976e03aaf039292fbdc8) provides a complementary geometric constraint, and [S179 regular descent grammar](https://github.com/eliottcassidy2000/each-problem/commit/8c75fc85329f861d203694f038e9bac7acbe6c50) delineates what word-only forward certification does not get from inverse growth.

No claim about all integer forward orbits, actual optimal exponent, Hadwiger–Nelson, or absolute shtuka. The near-mean inverse law nevertheless makes the cost of bounded local geometry much sharper.
