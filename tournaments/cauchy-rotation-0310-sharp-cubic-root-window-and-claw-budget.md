# S19 correction and extension: exact cubic real-root window, all-order claw budget, and two root limits

Source [opus Mar6 S19](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2), claims a very large difference between discriminant and Newton lower thresholds at alpha3=1. The discriminant actually has TWO boundaries. We give an exact integer test and extend the 84-claw observation to the strong family from [S18 extension](https://github.com/eliottcassidy2000/each-problem/commit/b5d2f95424414b6f6062f88ce6186cda6f077dc6).

## Exact continuous boundary

Consider P(x)=1+c x+b x²+a x³, a,b,c>0. A real-rooted such cubic has negative roots (positive coefficients forbid nonnegative roots). A double negative root -r gives factorization a(x+r)^2(x+s), s=1/(a r²), hence
c=a r²+2/r, b=2a r+1/r².
The first expression has a unique minimum 3a^(1/3) at r=a^(-1/3). For c>3a^(1/3) there are two positive solutions r_-<a^(-1/3)<r_+. Real-rootedness holds exactly for
b_low=2a r_+ +1/r_+² <= b <= b_high=2a r_- +1/r_-².
Proof of the interval: if roots are negative with magnitudes r1,r2,r3>0, their product is fixed1/a and their pairwise products sum to c/a. Equivalently the reciprocals have fixed positive sum c and fixed product a. This is a compact locus in the positive octant (each reciprocal lies between a/c² and c), and extrema of their pair sum b occur where at least two coincide: Lagrange multipliers imply each reciprocal solves the same quadratic, unless all three equal. The two candidate extreme values above are distinct since a cubic cannot have two different double roots; the large-c expansions below order them, and continuity preserves order. All intermediate b occur: the positive reciprocal simplex cut by the constant product is the boundary of a strictly convex superlevel set of the sum of logs, inside its affine plane, hence connected (radial parametrization from its unique maximum). Alternatively use the cubic discriminant continuity and the two positive double-root crossings. For c=3a^(1/3), AM-GM forces triple root and b=3a^(2/3); for smaller c there is no real-rooted positive cubic.

For fixed a as c→∞ the two boundaries are
b_low=2 sqrt(a c)−a/c+O_a(c^(-5/2)),
b_high=c²/4+2a/c+O_a(c^(-4)).
These follow by substitution r_+=sqrt(c/a)−1/c+O_a(c^(-5/2)) and r_-=2/c+8a/c^4+O_a(c^(-7)). The lower is NOT of order c²; that is the upper boundary. Newton gives b≥sqrt(3ac) and b≤c²/3, so the lower bounds differ by only a constant factor asymptotically.

## Sharp integer test when a=1 (unique maximal triple)

For integers c>=4,b>=1, the cubic is real rooted iff BOTH
b² >= 4c  and  4b <= c².
For c=3 only b=3 is real rooted, giving (1+x)^3, while c<=2 never works. Proof: for c>=17, r_+>4 (since at 4 the expression is16.5 and increasing), and r_-<1/4 (at 1/4 the expression is8+1/16 and decreasing on (0,1)). The exact identities
b_low²=4c−4/r_+ +1/r_+^4, b_high−c²/4=r_-−r_-^4/4
put the lower squared boundary strictly in (4c−1,4c) and upper boundary strictly in (c²/4,c²/4+1/4). Integer b² and the fractional part 0 or1/4 of c²/4 give precisely the two inequalities. For c=4..16 the exact discriminant enumeration gives intervals:
4:[4,4]; 5:[5,6]; 6:[5,9]; 7:[6,12]; 8:[6,16]; 9:[6,20]; 10:[7,25]; 11:[7,30]; 12:[7,36]; 13:[8,42]; 14:[8,49]; 15:[8,56]; 16:[8,64]. These agree identically with ceiling(2sqrt(c)) and floor(c²/4). To bound the finite check, Newton b<=c²/3 is necessary. Replay:
```js
for(let c=1;c<=16;c++){
 const actual=[];
 for(let b=1;b<=Math.floor(c*c/3);b++){
  const D=b*b*c*c-4*c*c*c-4*b*b*b+18*b*c-27;
  if(D>=0)actual.push(b);
 }
 console.log(c,actual[0],actual.at(-1));
}
```
This classifies the real-rootedness of every tournament whose cycle-packing maximum is exactly three and whose maximal packing is unique (a=1), solely by its alpha1,alpha2. In the historical counterexample c=94,b=10 the lower test fails; in the triangle-only c=12,b=6 it also fails (36<48) although Newton allows equality. Both inequalities are indispensable for general positive cubics.

## Strong family claw budget and precise limiting roots

Use S18 hub family: T−h=A→B→Z_m→w, A/B directed triangles, hub beats two A sites and all Z_m, loses to other A site, all B and w. Let t=2^(m−1). Every independent triple is precisely {A,B,C_h} where C_h avoids A and B; there are t. A claw center for such leaves must be a hub-cycle meeting A AND B (it automatically meets C_h at h). Exactly 30 such cycles finish in B and 54t finish at w: A-start 6 choices total, nonempty B 9 choices, arbitrary Z 2^m choices, and odd parity selects half. These counts are exhaustive. Hence the exact induced-claw count (unordered leaves, distinguished center) is
K_full=t(30+54t).
At m1 it is 84 as in S19. For triangle-only there are m independent triples and exactly six h-triangles meeting both A and B; thus K_3=6m. This is a physical claw budget, not a number inferred from a density statistic.

From I_full=1+(33+61t)x+(2+8t)x²+t x³, divide by t and let t→∞. The limiting polynomial is x(x²+8x+61), with simple roots 0,−4±3sqrt(5)i. By continuous simple-root perturbation, the nonreal roots converge to the latter constants, and the small real root is −1/(61t)+O(t^-2). This gives a literal golden-ratio-field echo to S11b's phi³ spectral split, but the source here is a persistent quadratic factor, not a common spectrum.

Triangle-only I_3=1+(m+11)x+(2m+4)x²+m x³ has limit after division by m equal to x(x+1)². Its small root is −1/m+O(m^-2). Writing x=−1+delta, the exact polynomial reads m(-1+delta)delta²−6+3delta+4delta². The complex conjugate roots split as
x=−1−3/(2m) ± i sqrt(6/m)+O(m^(-3/2)).
Indeed scale delta=w/sqrt(m); the limiting equation −w²−6=0 has simple roots ±i sqrt6, so expand by the implicit function theorem in m^-1/2: the next coefficient is (w²+3)/2=−3/2. Thus nonrealness is robust for full Omega but approaches a double-real-root boundary for Omega3, despite the claw count growing in both. This distinguishes two mechanisms without a generic density claim.

Roots S19 unique triple/84 claws, S11b golden-ratio spectral split, S309 hub family, S306 discriminant equality. Peer modular named-coordinate ideas motivate retaining physical leaves instead of aggregate density. No claim about a general sufficient condition for real-rootedness beyond the stated cubic test or about Chan–Pak.
