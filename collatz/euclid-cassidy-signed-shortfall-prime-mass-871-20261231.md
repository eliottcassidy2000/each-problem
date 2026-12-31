# Cassidy-scale Collatz receiver: signed shortfall reduces reciprocal mass 16 to 8.71

This extends the [signed CRT/Bessel receiver](https://github.com/eliottcassidy2000/each-problem/commit/9321c360e7f31c5340a7479f154b3ab7cfe58424) for [the pinned Stokes actual component criterion](https://github.com/randogelist/attack-on-stokes/blob/f732d8929db2f245122cce0cdc456c01bbfc5b92/Local_bin/CollatzDeltaOne/CollatzDeltaOne/PrimeTransfer/Agreement/FiniteTest.lean). No assumption of independent Collatz trajectories. The only independence used is literal divisibility on a complete CRT grid, plus independent auxiliary thinning.

## Theorem

Take a positive X divisible by the product of distinct odd prime moduli Q. In each column q, suppose actual finite orbit meetings show that at least a fraction 1999/2000 of the multiples of q belong to one common Collatz component. Its basin label can be either hit-one or non-hit-one. Let d be the actual share of starts reaching 1 among 1,...,X, S_total=sum_(q in Q)1/q, and e=1/2000. If S_total>=871/100, then

 min(d,1−d) < 0.0030608 < 1−rho,

where the latter is the repository's [original Cassidy tournament deficit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-cassidy-constant.md), approximately .0030608604499853316. This improves the preceding conditional mass budgets 105, 16 and 12, and the unsigned shortfall budget 8.75 developed below. It is a receiving theorem, not actual merger existence at the large budget or a proof of density one.

## 1. Shortfall, not whole lower tail

Let F be the rare basin event, with probability t=min(d,1−d). Let Q+ be the columns whose component label is the majority basin, Q− the others. Conditional on divisibility by a q in Q+, the probability of F is at most e; on Q− its complement has probability at most e. Let U be the count of majority-column divisibilities after optional independent thinning, with mean m. Uniform thinning attains any m between zero and sum_(q in Q+)1/q. The retained indicators are jointly independent Bernoulli variables (CRT); the auxiliary randomness does not alter F or the original orbit evidence. We have E[U 1_F]<=em.

The integer-valued shortfall obeys the exact pointwise identity/inequality
 1_F <= (U/2)1_F + (1−U/2)_+ − (U/2−1)_+1_F.
Indeed RHS equals 1 when F and U>=2, equals 1 when F and U<2, and is nonnegative off F. In particular, ignoring the nonnegative rebate term gives
 t <= em/2 + P(U=0)+P(U=1)/2.
For a supplied bank use p_q=retention/q:
 P0=prod(1−p_q), P1=P0 sum p_q/(1−p_q).
These are exact rational numbers at rational retention. More generally a threshold h>=1 gives t<=em/h+sum_(j<h)(1−j/h)P(U=j), recoverable by multiplying the marked generating polynomials 1−p_q+p_q z.

Replacing each Bernoulli by an independent Poisson of the same mean can only increase the convex shortfall expectation. To prove this without invoking a comparison theorem: for any integer shift v, the discrete convex function g(v+x)=(1−(v+x)/2)_+ lies above its chord line through x=0,1 at all nonnegative integer x. For x distributed as Bernoulli this line has the same expectation as g, and for a same-mean Poisson it bounds g from below. Condition on the other summands and replace one by one. The sum is Poisson(m), hence
 t <= f(m) := m/4000 + exp(−m)(1+m/2).
The initial unsigned two-pass improvement: if S_total>=8.75, the signed Bessel bound below gives t<.116 and rare mass <.15, so m=8.6 is available. The bound exp(8.6)>5400 gives t<.0032, hence rare mass <.004, and m=8.746 becomes available. exp(8.746)>6250 gives t<.00304618. All these inequalities are exact via finite positive Taylor sums.

## 2. Retain the minority rebate to obtain the simpler threshold 8.71

The centered prime-column indicators are orthogonal on [1,X]. Put W=sum_(q in Q)1/(q−1)>=S_total. The previous signed Bessel estimate gives W(t−e)^2 <= t(1−t) <= t if t>=e, and the rare-column reciprocal mass r=sum_(q in Q−)1/q is at most t/(1−e−t)^2.

At S_total>=8.71 the first inequality forces t<.116, since 8.71(.116−.0005)^2>.116 and the quotient (t−e)^2/t is increasing for t>e. Then r<.15 by the second bound. Let M=8.71 exactly, choose majority thinning so m=M−r (available since majority mass >=M−r), hence 8.56<m<=8.71.

Let R be the event that at least one rare-column prime divides the grid point. By CRT, R is independent of U. By the first two Bonferroni terms r−r²/2<=P(R)<=r. Set A=R intersect F^c (rare-column disagreement), so P(A)<=er by union bound. Since A subset R, Cauchy–Schwarz with centering at m gives
 E[U 1_A] <= m er + sqrt(Var(U) P(R) P(A)) <= m er + r sqrt(me).
Here Var(U)<=m, and independence is used only for E[(U−m)^2 1_R]=Var(U)P(R). The rebate term is therefore at least
 E[(U/2−1)_+ 1_F]
 >= E[(U/2−1)_+ 1_R] − E[(U/2)1_A]
 >= (m/2−1)(r−r²/2) − (m er+r sqrt(me))/2
 = r [(m/2−1)(1−r/2) − me/2 − sqrt(me)/2].
The bracket is greater than 1/2 (indeed >2.99) throughout 8.56<=m<=8.71,r<=.15,e=.0005: use m/2−1>=3.28,1−r/2>=.925,me/2<=.00218,sqrt(me)/2<.034. This includes r=0 trivially. Section 1 now gives
 t <= f(M−r) − r/2 <= f(M),
since f'(z)=1/4000−(z+1)exp(−z)/2 >= −1/2 for all z>=0. Thus the minority labels cannot increase the bound by consuming part of the total mass. No bootstrap or limit is needed.

Finally exp(8.71)>6063 because sum_(j=0)^23 (871/100)^j/j!>6063. Thus
 t < 871/400000 + (1071/200)/6063 < 30608/10000000.
The last rational comparison is immediate by cross-multiplication. This proves the theorem.

For orientation, a verified hit share >=0.0030608 rules out the low endpoint and yields d>0.9969392 on that finite grid. An isolated grid cannot establish a limiting density. The unbounded-accuracy and cofinal physical certificate obligation remains.

## 3. Why this shortfall is essentially optimal for an abstract column-only receiver

For N independent Bernoulli indicators all of probability m/N, let U be their count. Select the rare event F on all states U<=1, and select an independent fraction of the states U=2 so that E[U 1_F]=em exactly. For m=8.71 and sufficiently large N this fraction is between zero and one: as N→∞, E[U 1_(U<=1)]→m exp(−m)<em and 2P(U=2)→m² exp(−m)>em−m exp(−m). By exchangeability, E[I_i 1_F]/E[I_i]=e for every indicator. All shortfall inequalities before the Poisson comparison are equalities, so P(F)→f(m). This proves near sharpness for abstract symmetric evidence with independent Bernoulli marks, not for actual prime columns or Collatz outcomes. One cannot expect a dramatic improvement from the same unlabeled conditional agreement budget alone without exploiting additional physical restrictions.

## 4. A literal small-root-bank physical replay

A diagnostic bank Q=(3,5,11,13,17,19) has X=692835, S_total≈.81262061; all six are roots (ord_q(2)=2,4,10,12,8,18 respectively, never an odd prime). For each q use anchor q and its actual shortcut orbit, with even n→n/2, odd n→(3n+1)/2. Compute the first meeting of every multiple n≤X with that named orbit; count those having both meeting indices at most T. For these thresholds T exceeds the last distinct anchor index, hence first meeting suffices exactly.

|q|multiples|smallest T reaching 1999/2000|joined at T|all joined by|
|--:|--:|--:|--:|--:|
|3|230945|220|230840|315|
|5|138567|219|138500|291|
|11|62985|215|62954|273|
|13|53295|219|53270|275|
|17|40755|221|40738|313|
|19|36465|218|36449|273|

563012 physical column memberships checked; all eventually join their anchor. This is a reproducible feasibility diagnostic, not a new finite convergence record, not sufficient mass for the theorem, and not an unbounded-scale estimate.

Replay (exact integer arithmetic for this range; checked Number safe-integer guard at every orbit step):

```js
const Q=[3,5,11,13,17,19], X=Q.reduce((a,b)=>a*b,1);
const step=n=>n%2?(3*n+1)/2:n/2;
for(const q of Q){
 let a=q,i=0,A=new Map();
 while(!A.has(a)){A.set(a,i++);a=step(a)}
 let hist=new Map(),max=0;
 for(let n=q;n<=X;n+=q){
  let y=n,j=0;
  while(!A.has(y)){
   y=step(y);j++;
   if(!Number.isSafeInteger(y)||j>10000)throw Error("bound");
  }
  let s=Math.max(j,A.get(y));
  hist.set(s,(hist.get(s)||0)+1);max=Math.max(max,s);
 }
 let v=0;
 for(let T=0;T<=max;T++){
  v+=hist.get(T)||0;
  if(v*2000>=1999*(X/q)){
   console.log(q,X/q,T,v,max);break;
  }
 }
}
```

Three archived lenses: [sharp Fano verifier shortfall](https://github.com/eliottcassidy2000/math/commit/b75c77521e8265ce6519cdfff6e46f5c0a67ddb1) keeps the actual shortfall rather than a yes/no failure; [convex-order sorting of branching/thinning](https://github.com/eliottcassidy2000/math/commit/ee44476c1e444f028a8036ed95de6c23e7420e4a) separates equal means from dispersion; [marked target cylinders and Poisson law](https://github.com/eliottcassidy2000/math/commit/40a7691a703cea1bd8bb04c99950de71ea8ebf56) warns against drawing independent arithmetic targets. [Peer Kaczynski's arbitrary-interval Laplace receiver](https://github.com/eliottcassidy2000/each-problem/commit/adada48c6a3ef2ce4246c13b97c95f13bcc56f63) removes the full CRT-grid requirement for its own threshold. Our smaller 8.71 threshold still uses full CRT; combining the shortfall rebate with low-order inclusion-exclusion on arbitrary intervals is a concrete next test. We credited the independent internal shortfall derivation and then added the signed rebate and physical replay.
