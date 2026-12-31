# S558o transfer: the exact even-fold conflict register and a finite-sheet escape theorem

Read the [actual source and program](https://github.com/eliottcassidy2000/math/commit/852754bfb065f9a6263dd1b6054e857771885257). The even-good set G at floor h=1/n is invariant under t->t+1/2. The source's positive-measure condition is equivalent to STRICT loneliness M>h, not to closed loneliness M>=h; its AP and V* rows are tight, not counterexamples. We retain the actual paired sheets rather than merely the odd-danger union mass.

## Exact two-sheet predicate
Assume 0<h<1/4. Work in folded time x=2t mod1. Each odd speed v has phases vx/2 and vx/2+1/2 on the two sheets. Thus it can block at most one sheet. It blocks one precisely when ||vx||<2h, and which sheet is blocked is the parity of the nearest integer to vx. Outside endpoint equalities, both sheets are blocked iff there are two named odd speeds with ||ax||,||bx||<2h and opposite nearest-integer parities. This is an exact pair-conflict criterion, not a heuristic anti-correlation.

Let D_v={t:||vt||<h}. For each distinct odd a,b, the two possible conflicts D_a intersect (D_b+1/2) and D_b intersect (D_a+1/2) are disjoint (the same odd runner cannot block both sheets). Let A=a/g, B=b/g, g=gcd(a,b), so A,B are coprime and odd. Their combined measure is

    C_h(a,b) = (2/(AB)) sum_{k in Z} max(0,min(2hA,2hB,h(A+B)-|k+1/2|)).

Proof: after the common scaling by odd g, reduce to A,B. The centers i/A and (j+1/2)/B have pairwise distinct differences modulo one, precisely (k+1/2)/(AB), since A,B are coprime odd. In units 1/(AB), the two intervals have radii hB,hA; their overlap is the displayed clipped tent. Periodization gives the finite sum and the second sheet doubles it. Endpoints have zero measure. In particular C_h=0 iff h(A+B)<=1/2. This is a sharp reduced-sum threshold; it is not a test on the unreduced sum. For n=14, A+B<=7 gives no positive-measure conflict, while (A,B)=(3,5) gives C=2/105 and (1,7) gives C=2/49.

## A strict-safe mass lower bound
Let G denote even-good time and O the odd speed set. Reject any pair of sheets for which BOTH sheets are blocked. By the exact predicate its rejected subset inside G has measure at most sum_{a<b in O} C_h(a,b). Each remaining pair has at least one safe time, giving

    mu(strict-safe full bank) >= (mu(G)-sum_{a<b} C_h(a,b))/2

whenever the right side is positive (boundary endpoints ignored). Thus under an independently known positive even-good window, any odd bank all of whose reduced pair sums satisfy A+B<=n/2 is strictly lonely. In particular with n=14, two odd speeds in ratio 1:3 or 1:5 cannot close the fold; this does not require the global odd-danger measure to be small. For one odd speed the bound is mu(G)/2. With the preceding LRC rung as premise, the even-good window is positive whenever there is at least one odd mover. No unrestricted LRC claim follows.

## General q-sheet sufficient escape (all heights)
Let F be the speeds divisible by q>=2, R the remaining speeds, and assume an actual strict-safe point x for the folded list {v/q:v in F} at level h. The q lifts t=(x+j)/q have F safe simultaneously. A speed v in R has g=gcd(v,q), and q/g distinct equally spaced phases, each repeated g times. The number of lifts blocked by the CLOSED bad arc ||vt||<=h is at most g(floor(2h q/g)+1). Consequently if the sum of these costs over R is <q, at least one lift is strictly safe. This statement holds for every base point x and does not require independence. For n=14, q=8, three residual speeds with gcd(v,8)<=2 cost at most six slots, leaving two. At q=16, five odd residual speeds cost at most fifteen slots, leaving one. More generally if q is a large power of 2, residual valuations are bounded and |R|<n/2, eventually the slot inequality holds. This is an exact finite-sheet sufficiency, not a claim every speed list has this structure.

## Exact independent replay
```js
let checks=0;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n=4;n<=16;n++)for(let a=1;a<=21;a+=2)for(let b=a+2;b<=23;b+=2){
 let g=gcd(a,b),A=a/g,B=b/g,sum=0;
 for(let k=-A-B;k<=A+B;k++){
  let x=Math.min(4*A,4*B,2*(A+B)-n*Math.abs(2*k+1));if(x>0)sum+=x
 }
 let denom=2*n*A*B,D=2*n*a*b/g,good=0;
 for(let j=0;j<D;j++){
  let aa=(a*(2*j+1))%(2*D),bb=(b*(2*j+1)+D)%(2*D);
  if(n*Math.min(aa,2*D-aa)<2*D&&n*Math.min(bb,2*D-bb)<2*D)good++;
 }
 if(good*denom!==sum*D)throw Error("tent");checks++;
}
console.log(checks);
```
All 858 comparisons pass, using exact midpoint interval lengths, not a numerical sample. At n=4 h=1/4 the open arcs still give disjoint conflicts; the theorem above was stated with strict inequality to avoid exceptional endpoints.

Crosswalk: [guarded allocations and named sidecar](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md); [conditional pair clock load](https://github.com/eliottcassidy2000/each-problem/commit/c100f619faaa21411310ecfe2ce19ce1c8e6ff56); [first-cell lift](https://github.com/eliottcassidy2000/each-problem/commit/efd7affa6d479f7900835cd1fa63725d4993b572). The controlling mark is the parity of the nearest integer of each actual odd phase; averaged odd density loses it.
