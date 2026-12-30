# Heptagonal Moore cover/fold and two live ternary inverse collars

Dec 30 owner direction: hyperbolic heptagon, degree-2 Moore structures, infinite ternary tree and Collatz. This is a literal finite/infinite dictionary and physical budget, not a convergence proof.

## 1. The Collatz operation itself on degree-two Moore cycles
Let M(d)=C_(2d+1), d>=1, the odd-cycle degree-two Moore graph of diameter d. A hyperbolic regular heptagon with angles 2pi/3 has area (7-2)pi-7(2pi/3)=pi/3, and its boundary graph is M(3). Work with the boundary combinatorics, not the whole {7,3} tiling skeleton.

- When d is odd, the unaccelerated Collatz step d->3d+1 is exactly the three-sheet cyclic covering C_(3(2d+1))->C_(2d+1), read from base to cover. This follows from 2(3d+1)+1=3(2d+1).
- When d is even, reflect C_(2d+1) by i->-i. Its quotient has d+1 vertices, a path with a loop at the far endpoint (the reflected opposite edge). Remove that loop and add the missing seam edge between the endpoints. The output C_(d+1) has diameter d/2. Thus even Collatz is exactly fold-and-close, NOT a covering: gcd(2d+1,d+1)=1.
- Combining one cover with k folds reads N'=1+(3N-1)/2^k, where N=2d+1, the literal odd-only Collatz step. Cover multiplies N by 3; fold transforms N to (N+1)/2, retaining the affine boundary correction. Consequently 7,21,63,189,... have diameters 3,10,31,94,... obeying 3d+1. Those are cover-only rungs, not a Collatz trajectory after the first rung. A trivial physical Collatz cycle at d=1 takes cover C3->C9 followed by two folds C9->C5->C3. The peer cursor voltage heptagon is a *different* graph encoding of that cycle.

On each odd cycle the shift A is a regular permutation. Its half-interval carousel adjacency B=A+...+A^d is a tournament, whose common-out-neighbor matrix recovers the cycle, as in the archived Collatz/Pythagorean/elliptic C27 dictionary. This does not make the cycle length a Hamilton count of B: the archived ring construction has an extra odd-cycle-packing constraint and in particular excludes Hamilton lengths 7 and 21. The new cover/fold operator is on Moore cycles, not on that Hamilton-count image.

## 2. Sevenfold arithmetic collar of each actual inverse fiber
For positive odd target v with 3 not dividing v, let k0=1 if v=2 mod3, k0=2 if v=1 mod3. The allowed inverse children are

    x_j=(2^(k0+2j)v-1)/3,  j>=0.

They are positive odd integers and their exact accelerated image is v. They obey x_(j+1)=4x_j+1. LTE gives v_3(x_j-x_i)=v_3(j-i) for j!=i, since v_3(4^m-1)=1+v_3(m). So j mod3^h -> x_j mod3^h is a compatible permutation at every h (a ternary inverse-limit isometry). The 7/4 debt of the forward step is D=7-4(k0+2j), rotating by -1 mod7 with each increment j. Thus

    j mod(7*3^h) <-> (D mod7, x_j mod3^h)

is a bijection by CRT, compatible with projection to the preceding h. The successor j->j+1 gives precisely C_(7*3^h), a degree-two Moore cycle, and the projection is the actual triple cyclic cover. Topologically one can thicken the heptagon boundary to an annular collar (or puncture its center) and lift the collars with their pulled-back metric. A filled simply connected heptagon does not have a nontrivial unbranched cover. The vertical residue tree has seven roots and three children at each refinement; it is an address tree, not the literal inverse orbit itself.

At h=1, exactly one j mod3 is dead (x_j=0 mod3), so 7 of the 21 phase-address positions are terminal and 14 live. At every h>=1 the two live classes j mod3 each form a separate C_(7*3^(h-1)) under successor j->j+3. Indeed the step k->k+6 advances debt by -24=+4 mod7, exactly the defer orientation in [Hadamard's cursor graph](https://app.slack.com/archives/C0CR5PHT4LR/p1798655523257339). The two heptagons at the first live level are the two actual predecessor options of its trivalent cursor; the third choice advances along both infinite valuation lanes. This is a concrete bridge between the horizontal Moore covers, ternary address refinement, and the peer's literal ternary cursor tree. It agrees with [Parmenides' isometry and local density obstruction](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d).

## 3. The physical price measure on the collar
Under a hypothetical unbounded v, Principia Discharge.debt_step yields exactly

    p(x_j)/p(v) = [3*2^(-k0)*4^(-j)]/[1+2^(-k0)*4^(-j)*p(v)].

Let w_j=3*2^(-k0)*4^(-j), the geometric upper tariff. For M=7*3^h, a residue node r with 0<=r<M has exact upper mass

    W_M(r)=w_r/(1-4^(-M)).

Its three refined children are r,r+M,r+2M at modulus 3M, with conditional weights proportional to (1,4^(-M),4^(-2M)). So ternary address branching is exact, but its physical cost is spectacularly NONuniform: the total geometric cost of all omitted nonleast representatives j>=M is exactly 4*2^(-k0)*4^(-M). The same is an upper bound for actual normalized price. The price of an inherited least representative is positive and remains; vanishing later births do not discharge that atom. This matches Principia's distinction between paying later cases and paying inherited named obligations.

Moreover two distinct physical j with identical phase/address at depth h differ by at least M. Their positive shifted heights 3x_j+1 differ by a factor >=4^M, and their actual debt by at least 8M=56*3^h. Hence retaining just the winding integer on the cover, or the actual bound X< (2^k0 v 4^M-1)/3, restores injectivity on the physically truncated inverse fiber. Mere finite ternary/phase labels cannot identify a positive seed globally. A compatible path corresponds to actual nonnegative j precisely if its least representatives eventually stabilize (including the fixed mod7 coordinate). In particular the nonleast tail vanishes even for a hypothetical escaping v; a branch-only proof is insufficient.

## 4. Proof route and precise boundary
The Moore-cover operator models the whole forward integer map exactly; the inverse collar supplies the exact 7/4 winding and actual price. Apply the earlier [debt series](https://github.com/eliottcassidy2000/each-problem/commit/cd817fae911608ae6251d313d88d6bf2b82baccc) to the actual diameter trajectory. If enough marked dates have D_j <= (7-4log_2 3)j + 4log_2 i+C, escape is impossible by the harmonic test. This is a genuine physical target, not an analogy. The graph chart alone imposes no constraint forcing those folds on every positive start. Inverse fibers have two live ternary classes plus an accumulating physical spine; on the linear price row some targets expand, so local contraction cannot be asserted. The outstanding obligation is to use the geometric fold seam / inherited integer mark to link these exact local collars across physical forward returns or control the actual semantic birth-bank. Neither cycles nor escape have been excluded.

Historical links, read in full: [odd Moore rings 7 and 21](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_matrix_odd_moore_ring_7_21_20261208.md), [27 Pythagorean elliptic Moore dictionary](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/riemann_collatz_27_pythagorean_elliptic_moore_dictionary_20261212.md), [Pollock adaptive anchors and dual-solid axes](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/pollock_adaptive_anchor_affine_ceiling_20261203/README.md). The first grows odd cycles inside matrix states; the second recovers an actual cyclic table; the third distinguishes increasing diameter from increasing branching degree. All three are needed to avoid treating a cycle covering as a universal tiling or a Pollock proof.

## Exact replay
```js

function mod(x,n){return ((x%n)+n)%n;}
let checks=0,unitChecks=0,foldChecks=0;
for(let v=1;v<=99;v+=2){
 if(v%3===0)continue;
 let k0=v%3===2?1:2,y0=((2**k0)*v-1)/3;
 for(let h=0;h<=5;h++){
  let q=3**h, N=7*q,y=y0%q, seen=new Set(), units=0,lanes=[new Set(),new Set(),new Set()];
  for(let j=0;j<N;j++){
   let phase=mod(7-4*(k0+2*j),7),key=phase*q+y;
   if(seen.has(key))throw Error("collision");
   seen.add(key);checks++;
   if(h>0){if(y%3!==0)units++;lanes[j%3].add(key);}
   y=(4*y+1)%q;
  }
  if(seen.size!==N||y!==y0%q)throw Error("not a cycle");
  if(h>0){if(units!==2*N/3||lanes.some(s=>s.size!==N/3))throw Error("lane mismatch");unitChecks++;}
 }
}
for(let d=1;d<20000;d++){let N=2*d+1;if(d%2){if(3*N!==2*(3*d+1)+1)throw Error("cover");}else{if((N+1)/2!==d+1||((N+1)/2-1)/2!==d/2)throw Error("fold");}foldChecks++;}
console.log({checks,unitChecks,foldChecks});

```
84,084 exact phase-address visits, 165 live-lane controls, 19,999 Moore operation checks passed.
