# Ordinary Collatz: physical growing-depth no-smaller-ancestor fence and exact forward–reverse join

The user asks to take counterexample possibilities seriously, not merely forward-average descent. This extends [the all-length Haar inverse-contraction obstruction](https://github.com/eliottcassidy2000/each-problem/commit/64e515755f1e2f92494e7d5599224f9ea9d84ac1), which gives >0.19 of all 3-adic targets that are units without any multiplicatively contracting inverse word. That result deliberately does not exclude a negative affine intercept producing a smaller physical ancestor, or assert a growing-cutoff integer density. Both separations can be quantified on a logarithmic physical horizon.

Write shortcut inverse steps E(y)=2y and O(y)=(2y−1)/3, O legal iff y=2 mod3. A legal inverse path on positive integers starts at y and has h steps, J odd-inverses, ending at z. Its affine multiplier is λ=2^h/3^J.

## Actual first hit cannot use the intercept on a short enough horizon

Suppose z<y for the first time at h. Then all preceding states y_i≥y. Every even inverse has exact multiplier 2; each odd inverse has factor (2/3)(1−1/(2y_i)). Therefore
 z/y = λ ∏_{odd inverse times i}(1−1/(2y_i)) ≥ λ(1−J/(2y)).
If λ≥1 and h>0, its numerator gap 2^h−3^J is a strictly positive integer (powers of 2 and 3 are unequal, since h>0). If z<y then
 1≤2^h−3^J < 2^h J/(2y) ≤ 2^h h/(2y).
Thus an intercept-assisted first smaller ancestor with noncontracting slope is impossible whenever h·2^h≤2y. This uses the initial height mark and the actual first-hit property; it does not treat the intercept as a fixed absolute perturbation for arbitrarily long words.

Let H(X) be the largest integer with H 2^H≤2X. Then H=log₂X−log₂log₂X+O(1), and every y in [X,2X] which has no legal contracting prefix through depth H also has no smaller positive ancestor at any depth ≤H.

## A genuine physical density statement at a growing horizon

Use the peer's >.19 all-length Haar set of unit targets with no contracting inverse prefix. At depth H the set of bad (contracting) targets is a finite union of ternary cylinders, at most 2^H from the prefix-free first-crossing list. Any two ternary cylinders are disjoint or nested; retain only maximal cylinders. Their normalized count in an interval of X consecutive integers differs from Haar measure by at most 2^H/X. The excluded multiples of 3 cost at most another 1/X error.

Consequently, in [X,2X] at least (.19−O(1/log X))X positive unit targets have **no strictly smaller positive ancestor at all through H(X)**, regardless of multiplier sign or affine intercept. Equivalently this is >28.5% minus vanishing error among the units. This is a growing-cutoff density, not all lengths. It shows why fixed-shortcut or logarithmic local inverse certificates cannot cover everything. Even an eventual least counterexample would pass this test; the many passing integers are not counterexamples.

The same lower bound divided by 2^t holds for the subset also following a prescribed t-step ordinary forward parity word, for any fixed t: each surviving ternary cylinder and the parity congruence have exactly one joint class by CRT, and the counting error remains O(2^H/X). In particular the three-odd ascending word 111 has y≡7 mod8; at least (.19/8−o(1))X positive integers in [X,2X] have no smaller inverse ancestor up to H and still ascend for the next three shortcut steps. This does not say they have no smaller rival at a later forward point.

## Exact marked forward–reverse first-hit chart

For any fixed forward word of length t with j odd steps, there is exactly one starting residue x0 mod2^t, 0≤x0<2^t, and for x=x0+2^t u, the endpoint is y=y0+3^j u. This follows by parity-cylinder induction.

A fixed reverse word of length h with k odd steps names one ternary residue r mod3^k; its terminal ancestor is z=(2^h y−C)/3^k for an explicitly computed nonnegative integer C. Reverse legality is exactly
 y0+3^j u≡r mod3^k.
There is no solution unless y0≡r mod3^min(j,k); otherwise u is unrestricted if k≤j, or one residue mod3^(k−j) if k>j. Thus the joint chart is not a product of independent target marginals: each forward odd step fixes one newly relevant ternary digit at the exit. Keeping the forward label and reverse mark makes the lost compatibility explicit.

For a smaller rival than the **initial** seed, compare z<x, not z<y. On this progression the strict inequality is
 (2^h 3^j−2^t 3^k)u < 3^k x0 − 2^h y0 + C.
The same form at every intermediate forward or reverse vertex gives exact first-hit constraints by intersecting integer half-lines; positivity likewise is linear. Thus for a finite word bank and finite physical interval, every marked first-hit cell is an actual arithmetic progression truncated to an interval, with exact endpoint rounding. Union or exclusion of charts must preserve overlaps; no independence assumption follows. Joint fresh meeting can be enforced by unequal named incoming arcs (a condition on tape labels and actual node coincidence).

This provides a compiler for physical first hits, and a logarithmically growing obstruction to root-based inverse certificates. It does **not** establish an infinite positive trajectory, a nontrivial cycle, the existence of a positive integer in the Haar-exceptional set at infinite cutoff, or Turing completeness.

## Independent checks of the elementary height fence
For y=2,...,200, enumerate legal positive inverse words up to h=8, stopping at the first smaller state; every observed noncontracting first hit must satisfy h2^h>2y. For a second exact chart check use t,h≤4 on x≤100: independently replay all forward and legal reverse tapes, comparing integer congruences and root-relative inequality. These finite tests illustrate the general proof. Exact observations: 5354 inverse tree states, 95 smaller first hits, 0 noncontracting first hits, 15500 forward/reverse word checks.

Replay (JavaScript):
```js
let hits=0,noncontract=0,visits=0;
for(let y=2;y<=200;y++){
 function go(x,h,k){visits++;if(x<y){hits++;if(2**h>=3**k){noncontract++;if(h*2**h<=2*y)throw Error("fence")}return}if(h===8)return;go(2*x,h+1,k);if(x%3===2)go((2*x-1)/3,h+1,k+1)}
 go(y,0,0)
}
let checks=0;
for(let x=1;x<=100;x++)for(let t=0;t<=4;t++){
 let y=x,j=0;for(let i=0;i<t;i++)if(y%2){y=(3*y+1)/2;j++}else y/=2;
 let u=Math.floor(x/2**t),x0=x%2**t,y0=y-3**j*u;
 for(let h=0;h<=4;h++)for(let word=0;word<1<<h;word++){
  let z=y,C=0,k=0,legal=true;
  for(let i=0;i<h;i++){if(word>>i&1){C=2*C+3**k;k++;if(z%3!==2)legal=false;z=(2*z-1)/3}else{C*=2;z*=2}}
  if(((2**h*y-C)%3**k===0)!==legal)throw Error("legality");
  if(legal&&((2**h*3**j-2**t*3**k)*u<3**k*x0-2**h*y0+C)!==(z<x))throw Error("inequality");checks++
 }
}
console.log({visits,hits,noncontract,checks})
```

Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [marked Collatz scaffolding](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md). The recent [all-length 3-adic obstruction](https://github.com/eliottcassidy2000/each-problem/commit/64e515755f1e2f92494e7d5599224f9ea9d84ac1) is the supplied density input; the new argument converts it into an actual growing physical window and retains the root height for later forward/reverse joins.
