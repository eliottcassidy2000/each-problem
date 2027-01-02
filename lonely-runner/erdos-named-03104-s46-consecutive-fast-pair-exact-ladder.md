# Transfer 822 — S46: synchronized double lifts have an exact all-height three-branch ladder

Source [S46 actual receipt](https://github.com/eliottcassidy2000/math/commit/c1385cabbfd7855f193e2004cd5326b764eb93ef), logical 3104, raw manifest 3130. Read the actual double-lift experiment: it samples 0<=a,b<60 for {1,...,10,11+13a,12+13b} using ten prescribed denominators through 23. It then extrapolates a uniform finite covering from that box. S43–S45 refuted related extrapolations. Here both lifts are positive and synchronized, and their true continuous optimum can be evaluated exactly at **every** height.

## General consecutive fast-pair theorem

Write M(V)=max_t min_(v in V)||v t||. For integers p>=5 and w>=2p, let
    V={1,...,p-1,w,w+1}.
Then
    M(V) = w/[p(w+2)]       if w=0 mod p,
           (w+1)/[p(w+2)]   if w=-1 mod p,
           1/p              otherwise.
No primality hypothesis on p.

First, the core f(t)=min_(1<=i<p)||i t|| is at most 1/p by the circle packing of p points 0,t,...,(p-1)t. Equality forces that the p points are equally spaced, so t=k/p with gcd(k,p)=1: if every distance is at least 1/p, every consecutive spacing is exactly 1/p. All other positive local maxima are <=1/(p+1). Indeed an interior maximum of the tent envelope lies at an individual peak or at a crossing of opposite slopes. Its value is a rational fraction with denominator <=2(p-1): the crossing denominator is the sum of the two speeds, and evaluating either active speed there gives this conclusion. No fraction strictly below 1/p with denominator <=2p-2 can exceed 1/(p+1) (its numerator must be 1). On the half-turn boundary the same bound holds or it is a tent endpoint.

On each zero-separated cell (between successive zeros of some core speed) every speed's tent is concave, so the lower envelope is concave and all local maxima are global maxima of that cell. If f(t)>1/(p+1), its cell therefore has the unique maximum at a unit time k/p. Write a=k^(-1) mod p as a number in {1,...,p-1}, b=p-a. The two active tents give the exact left and right supporting slopes a and -b, respectively. For distance delta from the peak, on the appropriate side
    f(t) <= 1/p - s delta,
where s is a or b. The bound follows from the globally supporting line of the appropriate concave tent on the cell.

**Nonexceptional residues.** At t=1/p both w,w+1 have nonzero residue and distance >=1/p. Thus the core maximum is attained.

**w=-1 mod p.** Put W=w+1, divisible by p. At every core peak Wt is integral. If f(t)>1/(p+1), its margin is bounded by min(1/p-delta,W delta)<=W/[p(W+1)]. This value exceeds 1/(p+1) for W>p. At t=W/[p(W+1)] on the cheap left flank of 1/p, core margin equals t, W-phase is -t mod1, and (W-1)-phase is -2t; since p>=5 these distances are respectively t and 2t. This attains exactly the bound.

**w=0 mod p.** Let h=w/[p(w+2)], which is >=1/(p+1) since w>=2p. To show no margin exceeds h, restrict to points with f>h, hence in peak cells. On every flank with s>=2, the bound min(1/p-2delta,w delta)<=h applies immediately. The only remaining flanks are the left of 1/p and the right of (p-1)/p, reflections of one another. Write t=1/p-delta. If f(t)>=h then delta<=2/[p(w+2)], and if ||w t||>=h then delta>=h/w=1/[p(w+2)]. Throughout this delta segment, the (w+1)-phase has signed representative 1/p-(w+1)delta, between -h and 1/[p(w+2)]<=h. Thus the cheap flank cannot exceed h either. At delta=2/[p(w+2)], the core margin equals t=h (since 0<t<=1/p and 1-(p-1)t>=t), the w-phase is -2h and (w+1)-phase is -h. Both are in the centered interval because p>=5. This realizes h.

This is a direct all-height result, not an empirical covering assertion.

## S46 synchronized pair and exact finite-bank impossibility

Set p=11,w=11+13a, a=b>=1. The hypotheses hold for all such lifts. At a=0 the AP has margin 1/13. For positive synchronized lifts the exact margin is
    (11+13a)/[11(13+13a)] when a=0 mod11;
    (12+13a)/[11(13+13a)] when a=5 mod11;
    1/11 otherwise.
All exceed 2/25. Both lifted speeds keep their mod13 names.

For any finite rational witness bank Q, choose L positive divisible by 13,25 and every q in Q. The double lift {1,...,10,11+L,12+L} is non-AP with both lifts positive, the full mod25 transversal and distinct mod13 residues unchanged from the AP. Yet every bank phase is IDENTICAL with that of {1,...,12} and therefore fails 2/25. The actual optimum, from the three-branch theorem, is near 1/11. In particular, no fixed finite set of denominators covers even the synchronized-double-lift subfamily of S46.

The same conclusion for any finite bank of real times follows by simultaneous pigeonhole approximation: choose L=325h as large as desired with all ||L t_i||<1/325. The 12-runner AP gives margin <=1/13 at every time, and perturbing both speeds by L changes the minimum by at most max_i||Lt_i||, strictly less than 2/25-1/13. Such arbitrarily large h exist by recurrence of a torus rotation (if a bounded sequence of approximating h occurs, one exact simultaneous period exists and can be repeated). The new theorem gives exact margins rather than only qualitative escape from the bank.

## Independent exact replay

All 1,300 rows p=5,...,17 (including composite p), w=2p+1,...,2p+100 were evaluated at all pair-sum and individual tent-peak denominators, totaling 1,055,600 grid checks on [0,1/2]. Separately the 121 synchronized S46 rows a=0,...,120 were computed with 833,327 grid checks. All matched.

```js
let checks=0;
function M(V){let p=0,q=1;const ds=new Set([2]);for(let i=0;i<V.length;i++){ds.add(2*V[i]);for(let j=i+1;j<V.length;j++)ds.add(V[i]+V[j])}for(const d of ds)for(let c=0;2*c<=d;c++){let m=d;for(const v of V){let x=v*c%d;m=Math.min(m,x,d-x);if(m*q<=p*d)break}if(m*q>p*d){p=m;q=d}checks++}return [p,q]}
for(let p=5;p<=17;p++)for(let w=2*p+1;w<=2*p+100;w++){
 let V=[...Array.from({length:p-1},(_,i)=>i+1),w,w+1],
 want=w%p===0?[w,p*(w+2)]:w%p===p-1?[w+1,p*(w+2)]:[1,p],r=M(V);
 if(r[0]*want[1]!==r[1]*want[0])throw Error("general ladder");
}
if(checks!==1055600)throw Error("check count");
checks=0;
for(let a=0;a<=120;a++){
 let w=11+13*a,V=[1,2,3,4,5,6,7,8,9,10,w,w+1],
 want=a===0?[1,13]:w%11===0?[w,11*(w+2)]:w%11===10?[w+1,11*(w+2)]:[1,11],r=M(V);
 if(r[0]*want[1]!==r[1]*want[0])throw Error("13 lift");
}
if(checks!==833327)throw Error("check count");
```

Three fresh archive mechanisms: [mixed peak repair on consecutive-prime tapes](https://github.com/eliottcassidy2000/math/commit/9599cdaffe7dbc7563f775c46af8ff53be50682b) (left and right marks may cost differently); [compact-core resonant peak law](https://github.com/eliottcassidy2000/math/commit/1f0971b9c8b8a2f0db5ddb0660111377921078d6) (finite-height flatness cannot be extrapolated); [two-phase lift and wheel obstruction](https://github.com/eliottcassidy2000/math/commit/8ff71dd707b72a385686785f4ac765c2a442454e) (literal phase coupling, not independent extrapolation). Littlewood's [all-height six-replacement census](https://github.com/eliottcassidy2000/each-problem/commit/83790ebfbcb30546d6efd110f920105f3edc7a6c) uses actual interval-width certificates rather than static rational grids. This theorem gives another height-free solution mechanism for a rigid two-speed shape; it does not address unrestricted seven replacements or solve the general Lonely Runner conjecture.
