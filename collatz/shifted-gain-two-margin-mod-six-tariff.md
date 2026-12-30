# Shifted Collatz gain has a two-margin mod-six tariff

Build on [Hadamard's residue-refined distinct-height product](https://app.slack.com/archives/C0CR5PHT4LR/p1798673967482369). Use the shortcut map T(x)=x/2 for x even and (3x+1)/2 for x odd, with Y=4x+1. For a segment x_0,...,x_c, let a be the number of odd inputs, e=c−a, and set
```
G=∏_{j<c}(1+1/Y_j),   Y_c/Y_0=3^a 2^(-c) G.
```
Suppose the c inputs are distinct and at most M, and none is divisible by 3. The latter is automatic after an orbit first leaves 3ℤ, since the shortcut map preserves ternary units. Let A=4M+25, and d=max(0,a−1−c/2).

**Theorem.**
```
log G ≥ −(1/12) log[(1−12a/A)(1−12e/A)] + 12d²/A².
```
For a primitive cyclic lap the −1 inside d can be removed. The actual marked six-class histogram gives a still stronger exact rational screen, below. This is a necessary inequality for distinct actual trajectories under a height cap. It does not assert a universal 7/4 gain bound.

## Why the two margins are not independent

Let n_1,n_2,n_4,n_5 count inputs in the respective unit classes mod 6. Then n_1+n_5=a, n_2+n_4=e. Every odd input maps into class 2 mod3; since outputs are inputs shifted by one time, at least a−1 inputs lie in 2 mod3:
```
n_2+n_5 ≥ a−1.
```
For a closed lap all outputs are also inputs, giving a instead of a−1. This is an arithmetic restriction even though the parity word alone does not record ternary marks.

In residue class r mod6 the allowed Y values lie 24 apart. If P_r is the largest such shifted value ≤4M+1 and n_r inputs lie in that class, monotonicity and distinctness imply
```
G^24 ≥ ∏_r ∏_{j=0}^{n_r−1}(1+24/(P_r−24j))
     = ∏_r (P_r+24)/(P_r−24n_r+24)
     ≥ ∏_r A/(A−24n_r).
```
Here Bernoulli's inequality is applied separately to every actual factor, and a zero-count class contributes one even if no value exists there.

Define f(t)=−log(1−24t/A). Its second derivative is at least (24/A)^2 for t≥0 in its domain. Write x=n_5−a/2, y=n_2−e/2, so n_1=a/2−x and n_4=e/2−y. Strong convexity at each row midpoint gives Σ_r f(n_r)≥2f(a/2)+2f(e/2)+(24/A)^2(x²+y²). The ternary margin implies x+y≥a−1−c/2; hence x²+y²≥d²/2. Divide by 24. This proves the stated additional charge on top of parity-only Jensen. It is genuinely positive for the no-drop slope sector a>c/2+1. For a/c near log_3 2 and a long segment, the penalty is asymptotically at least 12(log_3 2−1/2)^2 c²/A².

## Exact integer refinement and 7/4 test

At each candidate t=n_5, set n_1=a−t. The class capacities and the inequalities n_2≥a−1−t, 0≤n_2≤e, n_4=e−n_2 give a contiguous interval of integer n_2. With the common A, the factor for classes 2 and 4 is minimized by taking n_2 closest to e/2 in the interval; with actual P_2,P_4 it is minimized by maximizing (P_2+24−24n_2)(P_4+24−24(e−n_2)), a concave quadratic. Therefore one finite loop over t with a nearest-integer choice gives the exact minimum of the rational marked product over every histogram compatible with these margins and height capacities. No enumeration of trajectories is needed for this necessary screen; it ignores other chronological constraints. If a proposed certificate needs G≤7/4, reject whenever the rational minimum exceeds (7/4)^24 (or the smooth lower bound on log G exceeds log(7/4)). For an actual primitive cycle G=2^c/3^a, use this exact rational target instead.

The same procedure works for any odd modulus q combined with parity: actual residue transitions track the number of times entering/leaving each class, and the product charge is separable and convex in occupancy. In every class mod 2q the spacing in Y is 8q; exact flow constraints on transitions can be added before minimizing. Modulus six is the first place the odd-count and ternary-entry margins compete and yield this explicit additional term.

Historical mechanisms:
- [Full reciprocal prefix bank](https://github.com/eliottcassidy2000/math/commit/06baf344cbc2de14e9af24fc895bc69c86621211): retain physical residue positions instead of charging all heights equally (different restricted scalar rail).
- [Mod-27 head histograms](https://github.com/eliottcassidy2000/math/commit/6f9273fb63ce2798ecf7d72b137204a298e5af8b): preserve the actual ternary occupancy before reduction.
- [Reciprocal face phase coupling](https://github.com/eliottcassidy2000/math/commit/45c5a01a2fed48cd149fc3ce08e77ec224508a3b): separate individually feasible marks from simultaneous ones.
