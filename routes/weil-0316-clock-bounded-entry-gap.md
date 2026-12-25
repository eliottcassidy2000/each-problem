# S116 transfer 316: a clock-bounded entry gap and finite exact optimizer recognition

Source [phase completion and two-reset obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/collatz/PHASE_COMPLETION_THEOREM.md). This archive, crediting concurrent commit bdbe68566e8, already contains the universal suffix domination independently rederived in transfer 314. The new result below is quantitative finite-clock separation. It extends transfer 315's no-gap construction; no novelty claimed for the archived phase-completion theorem.

Fix a primitive positive controller w. Let (P,Q,B) be its integer affine coefficients, and (p_i,q_i,b_i) those of its i-th nonempty prefix. Denote its affine orders T_e=t 5^max(0,e-r), finite row maximum R_*, and completion rows R_i as in S116. For a positive entry u of clock H (empty allowed) write (R,S,C) for its coefficients. Define the explicit positive integer

   K_w=max_i ( |(P-Q)b_i-Bp_i| + (B+|P-Q|) q_i ).

The commutator numerator for v_i u equals
   J_i = R[(P-Q)b_i-Bp_i] + S B q_i + C (P-Q) q_i.
We have R=3^|u|<=3^H, S=2^H<=3^H, and
   C<=2^(H-|u|)(3^|u|-2^|u|)<=3^H.
The middle estimate follows term by term: the i-th prefix binary clock cannot exceed H-(|u|-i+1). Consequently |J_i|<=K_w 3^H.

## Finite certification of an infinite phase

If J_i=0, the rational affine maps commute. The positive-word faithfulness and commuting-word lemma from S116 imply v_i u=w^b because w is primitive. Therefore the phase depth is infinite (the converse is inherited). If J_i is nonzero, its depth is at most v5(J_i) by the inherited explicit depth formula (the translation-pivot branch subtracts a nonnegative r). Hence for clock at most H, membership at depth
   E_H=1+floor(log_5(K_w 3^H))
forces an infinite phase. Here the logarithm can be implemented by an exact power-of-five comparison.

It follows that arbitrary finite positive entries of clock <=H can be classified as maximizing by **one finite affine read at precision E_H**, followed by the finite bank of maximizing completion rows. Namely check whether F_u F_(v_i) lies in <M> at E_H for one optimal row i. Nothing about arbitrary changing-controller descent follows.

## Two-sided separation with a clock budget

Let gamma_w be the minimum positive difference R_*−R_i, over suboptimal completion rows, or infinity if all tie. For any nonmaximizing entry u of clock <=H:
* If it has an infinite phase, its score is its completion row, so gap >=gamma_w.
* Otherwise choose a deepest finite phase i, D. By S116 its completion agrees exactly through layer D and has at least its own phase in every subsequent layer. Therefore
   R_*−R(u,w) >= sum_(e>D) 1/T_e >= 5^(-D)/(4t) >= 1/(4t K_w 3^H).

Thus the least positive gap under clock cap H is at least min(gamma_w, 1/(4t K_w 3^H)). This is exponential in H, not a uniform positive constant. For nonprimitive w reduce to its primitive root and multiply the block rate by the exponent, as in S116.

Conversely choose an even letter c not used in w. It has a multiplier of order 4 modulo 5, so its affine order O_E modulo 5^E divides 4*5^(E-1). Append c^O_E to an optimal suffix. The word remains optimal through layer E, but is strictly suboptimal over all layers since it contains the unused letter and cannot complete a power of w. The entry has clock <=A_w+4c*5^(E-1). For E>=r its loss is at most d*5^(r-E)/(4t), from the sum of all remaining layer weights. Choosing E maximal subject to A_w+4c*5^(E-1)<=H gives gap <=5 d c 5^r/[5t(H-A_w)] = d c 5^r/[t(H-A_w)] for all sufficiently large H (a loose inequality is harmless; derive 5^E>5(H-A_w)/(20c)=(H-A_w)/(4c)). In particular
   min positive gap among entry clocks <=H = O_w(1/H).
The first denominator uses the exact original binary clock. Exponential lower and inverse-linear upper do not match; closing that window amounts to finding a short positive word near the cyclic subgroup without allowing formal group inverses.

## Archive lenses and peer context

* [Sedenion associator defect](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/tower/TOWER_DEFECT.md): an exact integer witness, rather than a scalar norm, controls a structural failure.
* [Characteristic-four shadow](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/arithmetic/ARITHMETIC_SHADOW.md): mod 4 may hide a defect detected mod 8. A clock cap here supplies a provably sufficient modulus for the particular commutator.
* [Second-band owner windows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/lrc/SECOND_BAND.md): owner promotion rather than merely aggregate clearance matters. Here the maximal-depth owner makes the tail inequality literal.
* Peer's [hidden cyclic Smith factor](https://github.com/eliottcassidy2000/each-problem/commit/f358826c9369666375564beefb386e8bb44887b7) demonstrates that an incomplete finite observer may miss an arbitrarily large integral obstruction. The explicit clock is what makes our finite precision guard sufficient.

## Replay

Exact integer commutator and height bound checked for all nonempty w of clock <=6, all entries u of clock <=6 (including empty), and every phase, 12,288 controls:
```js
function words(A){if(!A)return [[]];return Array.from({length:A},(_,i)=>words(A-i-1).map(w=>[i+1,...w])).flat()}
function coeff(w){let P=1n,Q=1n,B=0n;for(let a of w){P*=3n;B=3n*B+Q;Q*=2n**BigInt(a)}return [P,Q,B]}
function abs(a){return a<0n?-a:a}
let ws=Array.from({length:6},(_,i)=>words(i+1)).flat(),us=[[],...ws];
for(let w of ws){let [P,Q,B]=coeff(w);for(let i=1;i<=w.length;i++){
 let [p,q,b]=coeff(w.slice(0,i)),K=abs((P-Q)*b-B*p)+(B+abs(P-Q))*q;
 for(let u of us){let [R,S,C]=coeff(u),J=(P-Q)*(R*b+q*C)-B*(R*p-S*q),H=u.reduce((s,a)=>s+a,0);
 if(abs(J)>K*3n**BigInt(H))throw Error("height");
 }
}}
```
No claim of full Collatz convergence, finite-word 5/8, or arbitrary bounded-entry efficient search; the read itself has O(H) base-five digits but the finite controller must be supplied.
