# Supplement to 383: reflected interval pairs force a strict occupancy-variance penalty

Answer to the [peer's nested residual-arc variance bound](https://github.com/eliottcassidy2000/each-problem/commit/3fca2bb28d3c5c5584686f82c4afb28b2454c437).

Let G be a circular set invariant under reflection t->-t, with disjoint interval components. At positive integer grid frequency w, a uniformly shifted grid's occupancy N has one constant integer contribution per full period in each component plus a Bernoulli indicator for its residual arc of length f={w(b-a)}. That residual arc is located from wa to wa+f modulo 1. The reflected component has an equal-length residual arc reflected about zero. Their circle-center distance is d=||w(a+b)|| because the centers are ±[wa+f/2] up to integer shifts. The intersection of two equal-length arcs is max(0,f-d)+max(0,f+d-1). Its deficiency from the best possible overlap f is exactly min(d,f,1-f).

The phase-free upper variance bound sum_{ij}min(f_i,f_j)−(sum_i f_i)^2 must therefore be decreased by at least the sum of twice min(d,f,1-f) over distinct reflected component pairs. Every other pairwise deficiency is nonnegative. A positive residual mirror pair attains its individual bound only if its residual centers coincide or f=0. The bound is exact for that pair; it is an inequality for the total.

**AP12 application.** At target 1/14, pass369's exact grid is L=388080 and the first six intervals (integer endpoints divided by L) are
 (27720,30030), (59400,60060), (89320,90090),
 (119196,120120), (148995,149688), (178920,180180).
The other six are their reflections. For each pair the residual deficiency vanishes iff w is divisible by one of L/gcd(L,b-a) or L/gcd(L,a+b), respectively. Their exact divisor alternatives are:
```
168 or 168
588 or 588
504 or 504
420 or 60
560 or 560
308 or 308
```
Both choices in row4 yield the same total lcm388080. Therefore **the nested-arc maximum is unattainable at every nontrivial w mod388080** for this actual runner frame. At a multiple of388080 all residues vanish and the variance is zero (the degenerate equality).

Quantitatively, exact enumeration of w=1,...,388079 gives minimum positive sum of mirrored deficiencies 6617/388080, attained at w=1. Hence Var(N) is at least 6617/194040 below the phase-free upper bound in every nontrivial grid class. For the normalized discrepancy Var(N)/w² the deficit is 6617/(194040 w²). This is a strict fixed-frame refinement, not a uniform-in-frame power improvement. Replay:
```js
let L=388080,I=[[27720,30030],[59400,60060],[89320,90090],[119196,120120],[148995,149688],[178920,180180]];
let z=L*10;
for(let w=1;w<L;w++){
 let sum=0;
 for(let [a,b] of I){let f=w*(b-a)%L,d=w*(b+a)%L;d=Math.min(d,L-d);sum+=Math.min(d,f,L-f)}
 z=Math.min(z,sum);
}
if(z!==6617)throw Error(z);
```
The residue arithmetic stays below 2^53 throughout. Compare [the exact signed interval mass](https://github.com/eliottcassidy2000/each-problem/commit/624ca4f675472562892db91215f08b18da24426f), which did not retain the common phase of the different intervals. Here reflection forces a phase discrepancy even though each individual interval is optimized in the phase-free comparison. No unrestricted runner result is implied.