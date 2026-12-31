# Fixed common core: exact high-peak law for arbitrary large thirteenth speed

This is a direct extension of the independently checked late-grid pinch: [Ramanujan's actual clearance comparison](https://app.slack.com/archives/C0CR5PHT4LR/p1798712999504069), [Euclid's alternative clause certificate](https://github.com/eliottcassidy2000/each-problem/commit/bc66ed3a06b01b11135a6b450a19120119de0213), [Heraclitus's unbounded one-speed first-grid law](https://app.slack.com/archives/C0CR5PHT4LR/p1798713001262719), [Gauss's shape-preserving unbounded denominator construction](https://github.com/eliottcassidy2000/each-problem/commit/a85047f1faed783738ec847a35df30be53449600), and the [Cauchy finite exclusion](https://github.com/eliottcassidy2000/each-problem/commit/67a8898f8c0d0c76b51df99da800687a318916f3).

Keep the twelve physical speeds FIXED:

    C={1,5,7,9,10,11,13,14,19,23,24,25}.

Let f(t)=min_{v in C}||vt||. Exact opposed-contact evaluation (replay below) shows its global maximum M=1/7 occurs only at ±17/35. At t0=17/35 its ascending contact is speed 25, its descending contact is speed 10. Every other speed has clearance at least M+1/35 there. Thus locally f(t0+x)=M-10x for x>=0 and M+25x for x<=0.

## Complete formula for u>=1000

Adjoin arbitrary positive integer speed u>=1000, write alpha={17u/35}. If M<=alpha<=1-M then M(C union {u})=M and both old peaks survive. Otherwise put beta=1-alpha and compute the right and left first-contact lengths x,y:

    alpha < M:       x=(M-alpha)/(u+10), y=(M+alpha)/(u+25).
    alpha > 1-M:     x=(M+beta)/(u+10),  y=(M-beta)/(u+25).

Then the exact global maximum is

    M(C union {u}) = M - min(10x,25y).

The maximizing time(s) at the positive old peak are t0+x and/or t0-y, retaining precisely the smaller-loss direction (both if tied); their reflected copies give the full maximizing set. Both formulas are rational and depend only on u and its residue modulo 35.

Proof: any other local maximum of f has denominator <=50 by the opposing-slope pair-sum bank; if lower than M=1/7, its height differs by >=1/350. For the stated u, the right candidate has loss <=20/(7(u+10))<1/350. This local displacement is <=2/(7(u+10)), sufficiently small that all base tent branches remain affine and all inactive contacts remain slack: each changes by at most 25 times the displacement, less than 1/35. In fact the component of {f> M-1/350} containing t0 has exactly those two base affine branches all the way down to that level: at x=1/3500 or y=1/8750 the binding line reaches the level, and the same slack test validates the local formula throughout. Every component of that superlevel set contains a local maximum, so there are no other components except the reflected one. On the right and left components the base clearance strictly decreases away from t0. If the added speed is bad at t0, the first contact with the decreasing base threshold is given by the displayed x or y, including passage through an integer before reaching the opposite side of the tent if required. No later displacement in that direction can give a larger min-clearance because the base is then smaller. Reflection handles the other core peak.

In particular for u divisible by 35 the phase alpha=0, right repair wins strictly, and

    M(C union {u}) = u/[7(u+10)].

Choose u divisible by lcm(1,...,Q,35) and u>=1000. Then EVERY grid of reduced denominator <=Q is killed by u itself, yet the actual maximum is u/[7(u+10)] tending to 1/7, far above 1/14. This strengthens the first-grid obstruction for the particular common core: the other twelve speeds never change. There can be no fixed finite rational dispatch menu for this unbounded one-spectator family, even with a uniform strict clearance margin. This conclusion neither asserts pairwise coprimality of the fixed core nor replaces Gauss's stronger unrelated shape construction.

## Complete finite core replay

```js
let v=[1,5,7,9,10,11,13,14,19,23,24,25],good=new Set();
function gcd(a,b){return b?gcd(b,a%b):a}
for(let i=0;i<v.length;i++)for(let j=i;j<v.length;j++){
 let q=v[i]+v[j];
 for(let a=1;a<=q/2;a++){
   let d=Math.min(...v.map(s=>{let z=s*a%q;return Math.min(z,q-z)}));
   if(7*d>q)throw Error("higher core peak");
   if(7*d===q){let g=gcd(a,q);good.add(a/g+"/"+q/g)}
 }
}
if(good.size!==1||!good.has("17/35"))throw Error("core uniqueness");
```

The proof above also checked the two contacts by exact modular multiplication. Three fresh contextual lenses: [opposed-contact slot transfer](https://github.com/eliottcassidy2000/math/commit/e2b43b0c1661fb85a810ab569c5878e86430be37), [residue-witness ray transport](https://github.com/eliottcassidy2000/math/commit/27f7cd0fb92446121999b43221f10744b87ee058), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The abstract-structures [divisor-unit quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md) retains a marked residue rather than forgetting it; the actual two opposed slope registers are required here, not merely the cyclic residue magnitude. This is a fixed-core family law, not general LRC.
