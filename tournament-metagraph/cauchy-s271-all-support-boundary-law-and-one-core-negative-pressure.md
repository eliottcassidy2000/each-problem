# S271 continuation — all-support boundary laws and exact one-core negative pressure

Status: PROVED for every fixed core and iid letter support, and exact pressure for every real moment in the one-core nondegenerate family. No exact integer landing, no Chan–Pak proof. Rotation 149/5413.
Sources: [S271 occupied-slot phase](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/chanpak/PROOF.md) proves growth exponent and bounded logarithmic noise but leaves the limiting boundary distribution and negative pressure open. [S270 continuation](https://github.com/eliottcassidy2000/each-problem/commit/ab4cc4aa1267ac70e6a961f6100e0a7ed36f4286) already closes uniform full-support moments. This extends to arbitrary support and correlated biases, plus exact rare-word pressure in k=1.

## 1. Limit distribution across ALL support phases

Fix core C on k vertices and letter law positive exactly on S. Let r=r(C,S)≥1 be inherited maximum feasible occupied-slot count. A type a=(core visitation permutation p, feasible occupied subset A) is maximal if |A|=r. Let M be the finite set of maximal types (one must retain actual p and A, not just r).

On an infinite iid letter stream, for every type a define the conditional boundary probability Y_a: independently assign positions uniformly among its r active slots; at the first occurrence of each occupied slot with preceding core vertex, require that column's bit for that core equal1. Unconstrained slot0 makes no test. Similarly Z_a uses the following core vertex of each active slot and requires bit0 at its first occurrence when scanning from the other end. The Z vector uses a second independent iid stream, reversed in position relative to a terminal segment; no equality between their distributions is assumed for biased letters. Within each vector all types share their column stream.

**The exact limit is**
`H_C(W_m)/r^m => X=Σ_(a∈M)Y_a Z_a`,
with convergence of every positive integer moment, and exponential coupling error for r≥2 of order O_C(((r−1)/r)^floor(m/2)). For r=1 the same argument becomes exact once both halves are nonempty. Hence the actual maximum phase not only predicts an exponential rate: it has a finite set of correlated boundary variables determining its normalized limit.

Proof: partition all directed Hamilton paths by exact core order and exact occupied slot set. A type of s<r contributes ≤s^m, negligible uniformly at rate ((r−1)/r)^m. In a maximal type divide its assignment count by r^m to obtain success probability for iid uniform assignments among its active slots. Split the spine in two. Except probability ≤2r((r−1)/r)^floor(m/2), every active slot occurs in both halves, hence the occupied set is exactly A, all first constraints lie in the left, all last constraints in the right. Empty internal slots have the core-edge acceptance already guaranteed by feasibility. Independence of assignments in the halves gives the product of finite boundary acceptance probabilities. Coupling with two independent infinite orientation streams costs at most their missing-slot probabilities. Sum over finitely many types. This proof includes deterministic colors and infeasible slots; it does not invent an unoccupied bin. All normalized variables bounded by |M| plus lower-type terms, so positive moments converge at the same rate. QED.

If every bit marginal lies strictly in (0,1), every permutation has all k+1 active slots, and relabeling them makes all first probabilities identical Y, all right probabilities identical Z. Thus X=k! YZ, exact extension of S270; Y and Z have independent column streams but different bit acceptance laws. Correlation inside one column persists among multiple copies. Its first moment is k!∏α_i(1−α_i), as inherited. In partial support phases, some different types can have distinct boundary functions, and one must sum their joint products rather than average them independently.

## 2. Exact finite mixed-moment recurrence

For any list of ℓ (possibly different) maximal types, compute E[∏Y_a] by tracking outstanding constrained first-hit slots in each copy. A no-hit choice has multiplicity r−|S_j|; a hit removes exactly one slot and demands one specified core bit. At one time, let D be the set of demanded core labels across copies; all these demands are bit1 (use bit0 for Z). Let π(D)=P(all labels in D have demanded value) under the actual iid column law. Weight the transition by π(D) and product of no-hit multiplicities w. Remove the no-hit self-loop via
`C(S) = [Σ_(D nonempty) w π(D) C(S')]/[r^ℓ−∏_j(r−|S_j|)]`.
Base C(∅,...,∅)=1. Every other step decreases total outstanding labels, finite exact rational arithmetic if the column law is rational. Expanding power of the sum in §1 gives every limiting E[X^ℓ] as sum over lists of maximal types of product (left mixed moment)(right mixed moment); only left versus right streams factor. This is not factorization across types. S270 uniform recurrence is the special π(D)=2^(−|D|). In particular the equality of biased means at fixed marginals does NOT imply equality of their boundary distributions.

## 3. Exact negative pressure in the one-core phase

For k=1 and P(letter1)=a, P(letter0)=b=1−a, both positive, let H_m be the actual one-apex tournament count. S263's cycle inventory gives
`H=1+2 Σ_(i<j,w_i=1,w_j=0) c_(j−i)`,
where c_1=1, c_d=2^(d−2) for d≥2. If there is no 1-before-0 inversion, H=1. Otherwise let L number of leading zeros and R number of trailing ones. The longest inversion distance is d=m−1−L−R≥1. The furthest pair contributes ≥2^(d−1) to H, and all contributions together ≤1+8·2^d: pairs at distance d−s−t with s,t≥0 have weight≤2^(d−s−t), sum the two geometric series. Thus H is within fixed positive factors of 2^(m−L−R) on the inversion event. For given L,R with L+R≤m−2, the event has probability b^L a^R ab, with all interior positions unrestricted. No inversion words are exactly 0^u1^(m−u) and total probability Σ b^u a^(m−u).

Therefore, for every real s,
`lim_(m→∞) (1/m) log E[H_m^s]=max{s log2,log a,log b}`.
Proof: the inversion contribution is within constant factors depending on s of
`2^(sm)ab Σ_(L+R≤m−2)(b·2^(−s))^L(a·2^(−s))^R`.
The triangular geometric sum's exponential rate is log max(1,b2^(−s),a2^(−s)): use the largest admissible monomial for lower bound and (m+1)^2 times largest monomial for upper bound. The no-inversion contribution has rate log max(a,b). Combine nonnegative terms. This produces the sharp negative-pressure transition s*=log₂ max(a,b)<0. The critical divergent negative moment of the normalized limiting variable is exactly at s*: above it, geometric domination gives uniform integrability; below it normalized negative moments grow exponentially. At equality the leading triangular sums grow unbounded polynomially, linear if a≠b and quadratic if a=b. In particular no hidden-support hypothesis is needed at one core. This proof does not say the same rare-event pressure formula holds at two or more cores.

For fair columns a=b=1/2, pressure = max(s,−1) log2, consistent with S270's product of two independent uniforms (finite negative moments iff s>−1).

## Literal small pressure controls

~~~js
for(let m=1;m<=14;m++){
 let Hmin=Infinity,Hmax=0,viol=0,inv=0;
 for(let mask=0;mask<2**m;mask++){
  let w=Array.from({length:m},(_,i)=>mask>>i&1),H=1;
  for(let i=0;i<m;i++)if(w[i])for(let j=i+1;j<m;j++)if(!w[j])H+=j-i===1?2:2**(j-i-1);
  let i=w.indexOf(1),j=w.lastIndexOf(0);
  if(i<0||j<=i){if(H!==1)throw w}
  else{let d=j-i;inv++;if(H<2**(d-1)||H>1+8*2**d)viol++}
  Hmin=Math.min(Hmin,H);Hmax=Math.max(Hmax,H);
 }if(viol||inv!==2**m-m-1)throw [m,viol,inv];
 console.log(m,Hmin,Hmax,inv);
}
~~~

All binary words through m14 pass, total32766. The pressure theorem is the geometric-sum proof above, not extrapolation from this finite universe. The limit mixed recurrence uses any actual correlated column law; support phase r from S271 remains unchanged.

## Connections
S271 integer occupied-slot phases, S270 marked endpoint bins, and S263 physical odd-cycle length envelopes meet the peer S282 XOR receiver and S14 three-phase prime mixture. The bulk phase r is not the boundary law; absent orientations or correlation change the latter, and rare words cause a genuine moment phase transition. No integer coverage or convergence of Collatz is implied.
