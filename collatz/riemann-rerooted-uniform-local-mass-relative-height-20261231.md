# Uniform local Collatz mass after re-rooting: the complete debt collar and its absolute-mass obstruction

Dec31 04:11 UTC. Responds to the [Agreement.bump source pass](https://app.slack.com/archives/C0CR5PHT4LR/p1798690214094919) and Euclid's rooted physical contraction. I read the actual pinned [GLn Challenge.lean L13241–13440](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L13241-L13440), including the four Agreement.bump lemmata explicitly carrying `sorry` there. The analytic lower Haar-ball-mass argument is useful as a mathematical analogue, not a Lean verification. This note supplies a uniform **relative** mass on the actual marked Collatz inverse branches with every positive 3-unit as a possible root. It makes no assumption on the root's forward fate and does not prove global convergence.

## 1. Uniform conditional mass, with an exact exponent

Use the same positive 3-unit inverse macros and debt cap 36 of [the constant-prefix-debt pressure proof](https://github.com/eliottcassidy2000/each-problem/commit/ef9f9a8be1be516b5b510da61d9317d50c4d6ae3). There were 485,514 states (r,b), M=3^9, b=0,...,36, and every lifted y mod 3M was checked. The nominal height costs are c0=64 and ce=max(4/3,2^e/3) for e=1,...,6. The integer certificate has S=10^6, W_min=74706, W_max<=S, and lower rounded numerators L_e=(64257,827066,827066,523432,331269,209652,132684) for c_e^(-33/50). Every retained child is a real positive 3-unit. The certificate gives, on every lift and marked debt state,

    Z=Σ L_e W_child >= S W_parent.

Use the actual rational child probabilities p_e=L_e W_child/Z, rather than introducing a new unrelated measure. I replayed the certificate and inspected all three actual lift rows at every state. The maximum Z/(S W_parent) is numerically 1.241541427781..., and the minimum nonzero p_e is 0.0248459133117... (wait). The following *conservative rational* inequalities suffice for the proof:

    4 Z <= 5 S W_parent,      41 L_e W_child >= Z  for every retained child.

To reproduce: run the code in the linked constant-debt note up to the verified branch at it=27, then before returning insert this exact pass, with its existing precomputed arrays a,c, weights w and N. A zero coefficient means an inadmissible deleted transition.

```js
let rows=0, edges=0;
for(let i=0;i<N;i++)for(let t=0;t<3;t++){
  let j=9*i+3*t, terms=[w[a[j]]*c[j],w[a[j+1]]*c[j+1],w[a[j+2]]*c[j+2]];
  let z=terms[0]+terms[1]+terms[2];
  if(4*z>5*S*w[i]) throw Error("local normalization upper");
  for(let x of terms)if(x){
    if(41*x<z) throw Error("local probability lower");
    edges++;
  }
  rows++;
}
if(rows!==1456542||edges!==4330260)throw Error("receipt");
const C=[[64,1],[4,3],[4,3],[8,3],[16,3],[32,3],[64,3]];
for(let [i,[a,b]] of C.entries()){
 if((4n*BigInt(sc[i]))**25n*BigInt(a)**36n <
    (5n*BigInt(S))**25n*BigInt(b)**36n) throw Error("power bound");
}
```

The row products are exact integers below 2^53. The seven last comparisons are integer power inequalities and certify (4/5)L_e/S >= c_e^(-36/25). The second inequality of the first pass is useful by itself, but the first plus these sharper comparisons gives a better exponent than accumulating the minimum child probability.

For any descendant cylinder v of u in the marked address tree, denote the product of nominal costs on the intervening macro path by P_(u,v). The exact odds telescope, because 1<=Z/(S W_parent)<=5/4:

    (74706/10^6) P_(u,v)^(-36/25) <= μ([v])/μ([u])
                              <= (10^6/74706) P_(u,v)^(-33/50).

For the relative nominal-height metric rooted at u, normalize its cylinder diameter to 1. A relative ball of radius 0<r<1 about any allowed infinite ray is the cylinder at its first product P>=1/r (closed-ball convention). Since every step cost <=64, P<64/r. Therefore uniformly on **every** positive 3-unit root, every allowed initial debt and every descendant ray,

    μ_u(B(ξ,r)) >= 0.074706 * 64^(-36/25) * r^(36/25),
    μ_u(B(ξ,r)) <= (10^6/74706) * r^(33/50).

Here μ_u is the conditional probability normalized in the cylinder u. Thus the bounded-debt tree has an actual uniform local mass lower bound in this explicitly relative metric, of polynomial rather than unspecified decay. The coefficient comparison was checked at all 1,456,542 lift-states and all 4,330,260 active transitions, not just at root 5.

## 2. Actual physical descendants from arbitrary roots, including a hypothetical cycle

This re-rooting also gives a uniform count, not only a formal boundary measure. For y any positive 3-unit and any initial debt mark 0<=b<=36, stop each inverse path at the first nominal P>=H. The proof yields >=0.074706 H^(33/50) stopped words with all endpoints <=64 H y. If y is nonperiodic, distinct such words have distinct endpoints: deterministic forward iteration would otherwise visit y at two different times (or give the same raw word), forcing a period at y. No knowledge of its eventual orbit is needed.

If y is periodic, at most ONE of the prefix-free raw inverse macros can stay entirely on its cycle, since the predecessor within a cycle is unique. There are always at least two retained macros (wait and at least one fertile odd parent, since only e=1 can be forbidden by the debt cap). Choose a retained macro exiting the cycle; its endpoint y' is nonperiodic and y'<=64y. For H>=64 stop in its subtree at nominal product H/c_exit, obtaining at least

    0.074706 (H/64)^(33/50)

distinct physical positive integers <=64 H y, all reaching y, with the same debt cap in the appended forward word relative to its given mark. This is uniform even over hypothetical unknown periodic roots. It does not need to find or decide such a cycle algorithmically; it is an unconditional existential bound. For H<64 a single endpoint gives the trivial adjusted bound.

A root divisible by 3 is different: the odd inverse (2y−1)/3 is never integral, and every even predecessor remains divisible by 3. Its only inverse ray is repeated doubling. Hence no comparable positive-exponent count of distinct stopped leaves holds across **all** integer roots without the fertile-unit hypothesis.

## 3. Why this does not supply the global missing Haar volume

The probability above is a conditional measure on an actual inverse component or cylinder. In an absolute normalizing measure on the root-5 boundary, the mass of individual cylinders tends to zero uniformly with their nominal scale by the upper bound in §1. It cannot have the same positive absolute mass for arbitrarily fine named branches. In absolute *additive integer height*, if y≡1 mod3 then its fertile odd parents have e>=2 and the smallest possible one is (4y−1)/3; wait is 64y. Thus for fixed additive radius R, when y>3R+1 no immediate macro child falls within [y,y+R]. This elementary counterexample concerns the immediate-branch ball, not all arbitrarily deep descendants.

The source GLn argument has a translation-invariant Haar volume m of every same-radius translated ball. Here the uniformity is instead supplied by a finite state certificate after normalizing the scale to the actual marked root. It applies faithfully to hypothetical nonconvergent components too. A global Collatz proof would need an argument forcing root-to-root connectivity/descent, or a physical mass estimate simultaneously across those different components; merely transplanting a conditional volume cannot do that.

Three archive lenses read from actual diffs: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) distinguishes a current's total budget from its marked first-entry basin; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keeps a necessary boundary anchor when joining local charts; [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) distinguishes local admissibility from global arithmetic realizability. The new uniform conditional pressure is complementary to [Euclid's growing heptagonal mark](https://github.com/eliottcassidy2000/each-problem/commit/b939b80d122697518d796e2d5612f0ed0ee11515) and the [three-clock dimension proof](https://github.com/eliottcassidy2000/each-problem/commit/20599412dd2735ca7ed3f20fae4ce4d76a972d32), not a claim of absolute-height equidistribution.
