# Nonunit peak shells: exact tariffs and a covering obstruction

Let V be a set of distinct positive integer speeds, F(t)=min_v ||vt||, and assume max F=1/n with n≥3. Extend the [unit-site opening law](https://github.com/eliottcassidy2000/proven-conjectures/commit/5f492b2c95eeeac840ccfb810fd263ca29e46442) to all denominators without finding the breakpoints.

At a maximum, an increasing and a decreasing runner are active, as 1/n<1/2. Both equations v t≡±1/n imply that the reduced denominator of t is nd and d divides both active speeds. Thus it suffices to consider divisors d of gcd(v,w) over distinct pairs (including d=1).

For such d put W_d={v/d : d|v, v in V}. For a unit u mod n, retain the shell only if W_d contains no multiple of n and has owners in both classes ±u^{-1} mod n. Write A_± for the largest original speeds in those two classes, among the d-divisible speeds. The lifts of u/n under multiplication by d are t_j=(u+nj)/(nd), j=0,...,d−1. For each exterior speed v with d ∤ v, mark j when ||v t_j||<1/n. At a primitive lift, equality for an exterior speed is impossible: v(u+nj)≡±d mod nd together with gcd(u+nj,d)=1 forces d|v. Accordingly, first discard all lifts with gcd(u+nj,d)>1. Then the number K_(d,u) of unmarked lifts equals the exact number of maxima on this shell, and its opening contribution is K_(d,u)(1/A_+ + 1/A_-). Different reduced-denominator shells are disjoint. The exterior speeds do not change either opening slope on an unmarked primitive lift.

## Obstruction from cyclic lifting of a strictly good time

Suppose the d-divisible subbank has strictly good clearance >1/n somewhere (e.g. by a lower-order Lonely Runner bound when it has fewer than n−1 speeds). For every exterior speed let D_v=d/gcd(v,d). Then necessarily
```
 Σ_(d ∤ v) ceil(2D_v/n)/D_v ≥ 1 .
```
Indeed choose an open good interval for the divided subbank and choose z in it off the finitely many phases where an endpoint of an exterior forbidden arc meets a lift. All d lifts (z+j)/d are good for the divisible runners. For an exterior v the d phases form a translated D_v-grid repeated d/D_v times. An arc of length 2/n contains at most ceil(2D_v/n) of its sites (with generic endpoints). A strict deficit in the displayed sum leaves a lift good for every runner, contradicting tightness. This argument intentionally uses ALL d lifts of a generic phase, not just the primitive lifts of a rational unit peak.

For prime d this requires at least ceil(d/ceil(2d/n)) exterior speeds. In particular a bank with exactly one exterior speed is excluded for every d≥2, since ceil(2D/n)<D for D≥2 and n≥3 except D=2,n=3, where ceil(4/3)=2. For n≥4, D=2 has ceil(4/n)=1, so the one-exterior exclusion holds uniformly. For larger composite d the obstruction depends on the actual gcd profile, not the number of exterior speeds alone.

Archive connections: [split/ramified/inert stratification](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1) motivates distinguishing each exterior orbit period; [length-three versus six-phase](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) separates a count by phase from a total tariff; [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342) motivates keeping the actual layers before testing a global bound.