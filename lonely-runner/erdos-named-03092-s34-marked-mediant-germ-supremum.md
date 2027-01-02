# Transfer 810: the marked mediant germ does not determine the global lonely-runner maximum

Named source kind-pasteur 2026-07-06 S34, logical 3092, [receipt](https://github.com/eliottcassidy2000/math/commit/b2166125367453b2eb265f2ba26994eeac934f0b). Read the [reflection](https://github.com/eliottcassidy2000/math/blob/b2166125367453b2eb265f2ba26994eeac934f0b/07-reflections/small-statements-on-the-gap-members-mediant-wall-and-boundary-defects-kps-S34.md) and actual realized-value output. The denominator wall is the Farey mediant since 2(k+1)−(2k+1)=1. But the source's boundary seating is an observation at a chosen maximum, not a proof that this local maximum stays global after arbitrary height lifts. The next statement makes that distinction exact even if one marks every binding speed and both signed slopes.

## A general exact supremum theorem

For positive distinct integer speeds V=(v_i), write F_V(t)=min_i ||v_i t||, M(V)=max_t F_V(t). Mark any nonempty finite set T of rational times. Mark B, the union of all labels attaining F_V at some t∈T, and fix their actual speeds. Let L be the lcm of the reduced denominators in T. Allow every other speed w_i to vary through positive integers congruent to v_i mod L, preserving distinctness. Then

sup_W M(W)=M(B).

In *every* allowed bank, all named phases at every t∈T agree exactly, and the entire function germ of F_W at every such t is identical to that of F_V. Indeed all nonbinding values have a strict gap at those finitely many points; by continuity, after choosing W there is some neighborhood on which none can affect the marked minimum. The neighborhood need not be uniform in W. Fixing B gives the upper bound M(W)≤M(B). For the lower bound choose a rational a/Q close to any maximizer t* of B, with Q arbitrarily large prime not dividing L, a nonzero mod Q. CRT gives each free label a positive value w_i≡v_i mod L and a w_i≡floor(Q/2) mod Q. Choose distinct representatives in the resulting congruence classes. Then F_W(a/Q)≥min(M(B)−max(B)/Q,(Q−1)/(2Q)), tending to M(B). This construction is possible even when some free labels share residues, because infinitely many distinct representatives exist.

There is also an exact attainment criterion. At a maximizer a/q of B (reduced), let g=gcd(q,L). For each free label i the reachable phase numerators mod q are exactly the integers r≡a v_i mod g. The supremum M(B) is attained iff there is a B-maximizer at which every such coset intersects the safe band [qM(B),q(1−M(B))]. There are finitely many maximizers for a nonempty speed bank: the triangular waves are piecewise linear with nonzero slopes, and the lower envelope also has nonzero slopes between events. Each maximum is rational (denominator divides 2v_i or v_i+v_j). The criterion follows by the same CRT, now with a possibly noncoprime modulus, and gives a finite exact decision.

If one instead marks a genuine positive-width interval around a rational point t0, the height becomes visible. If ||w_i t||≥b>0 for all |t−t0|≤r, the whole phase interval lies in a single safe tooth [k+b,k+1−b]. Therefore w_i r≤||w_i t0||−b≤1/2−b. This is a literal height cap. A positive-width physical mark is stronger than even all derivatives of the germ at finitely many peak points.

## Source examples: fixed signed peaks with a much larger global maximum

Exact rational replay of the source's three gap witnesses (all reduced a/q, q≤2max(V)) gives:
- V=(1,2,3,4,5,7,18) and (1,3,4,5,7,13,18): M=3/23, sole antipodal peaks t=4/23,19/23. The binding speeds are **both** 5 and 18, with incoming +18 and outgoing −5 at 4/23; source mentioned the speed18 mark but speed5 is equally binding. B={5,18} has M=11/23 at 7/23,16/23. Every lift of the other labels modulo 23 keeps those two exact peak germs and the complete named phase vector. Their global supremum is 11/23 but NOT attained: the retained label originally speed1 has phase distance 7/23 at either B-maximum. 
- V=(1,5,6,11,16,17): M=5/33, sole antipodal peaks 10/33,23/33; B={16,17} has M=16/33 at 1/33,32/33. The source's gap maximum is another proper local germ; preserving all lifts mod33 gives supremum 16/33, again not attained because speed1's residue is compulsory.

For an explicit positive distinct primitive first lift, in the original label order use W=(43885,46186,48487,50788,5,4768,18). All phases at 4/23 remain (4,8,12,16,20,5,3)/23 and both signed binding slopes agree exactly. At t=700/2301 the phase distances have numerators (1150,1150,1150,1150,1102,1150,1095), so M(W)≥1095/2301=365/767>0.475. It is impossible to infer the global gap from even a complete boundary residue chart plus its exact local jets. This is stronger than a finite witness spoof that changes the active speeds.

## Replay
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,dist=(x,q)=>{x=(x%q+q)%q;return Math.min(x,q-x)};
function peaks(v){let bn=0,bd=1,R=[];for(let q=2;q<=2*Math.max(...v);q++)for(let a=1;a<q;a++)if(gcd(a,q)===1){let p=Math.min(...v.map(w=>dist(w*a,q)));if(p*bd>bn*q){bn=p;bd=q;R=[]}if(p*bd===bn*q)R.push([a,q,p,v.filter(w=>dist(w*a,q)===p)])}return R}
let cases=[[1,2,3,4,5,7,18],[1,3,4,5,7,13,18],[1,5,6,11,16,17],[5,18],[16,17]];
let expected=[[[4,23,3,[5,18]],[19,23,3,[5,18]]],[[4,23,3,[5,18]],[19,23,3,[5,18]]],[[10,33,5,[16,17]],[23,33,5,[16,17]]],[[7,23,11,[5,18]],[16,23,11,[5,18]]],[[1,33,16,[16,17]],[32,33,16,[16,17]]]];
for(let i=0;i<cases.length;i++)if(JSON.stringify(peaks(cases[i]))!==JSON.stringify(expected[i]))throw Error("peak");
let W=[43885,46186,48487,50788,5,4768,18],V=cases[0];
if(W.some((w,i)=>w%23!==V[i])||W.reduce(gcd)!==1||Math.min(...W.map(w=>dist(w*700,2301)))!==1095)throw Error("CRT");
```

Three distinct archive lenses: [metagraph adjacency versus aggregate features](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [radial-degree detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), and [two-evaluation Vandermonde failure at a new degree](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) each separate a complete read on one restricted family from a certificate after a new height/degree is admitted. Here the exact supremum is the binding subbank's true maximum, and a positive-width mark restores a height bound. This complements the team's recently proven near-perturbation menus and signed peak jets; no unrestricted lonely-runner theorem is asserted.
