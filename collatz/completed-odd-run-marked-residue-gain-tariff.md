# Completed odd runs force a concentrated physical residue tariff

Extend [the mod-six two-margin gain](https://github.com/eliottcassidy2000/each-problem/commit/3bf1d75e3c2eac60872432d2ae8395326c316306) and [Hadamard's shifted-height congruence product](https://app.slack.com/archives/C0CR5PHT4LR/p1798673967482369). This gives a stronger necessary bound specifically before a first 111, even if no auxiliary smaller-seed join is known.

Let x_0,...,x_c be a shortcut Collatz segment with distinct positive inputs x_j≤M (j<c); a odd steps and e=c−a even steps. Assume its input word has no run of more than r consecutive odd steps. Define G=∏_{j<c}(1+1/(4x_j+1)).

**Theorem.** At least b=max(0,ra−(r−1)c−r) distinct input heights lie in the single residue class
```
x ≡ 3^r−1 mod 2·3^r.
```
In particular b≤floor((M+3^r+1)/(2·3^r)). For a primitive cyclic lap (with the same circular odd-run restriction), replace b by max(0,ra−(r−1)c), without the endpoint loss. Thus for a no-111 segment,
```
2a−c−2 ≤ floor((M+10)/18).
```
At odd proportion a/c=7/11 this gives c≤(11/54)M+O(1) instead of allowing arbitrary distinct heights. For proportions near log_3 2 the leading coefficient is 1/[18(2log_3 2−1)].

Proof: if R is the number of odd runs and N_r their full-length runs, then a≤(r−1)R+N_r≤(r−1)(e+1)+N_r. All full runs except possibly the terminal one are followed by an even input within the segment. Along an odd step T(x)+1=(3/2)(x+1), hence the landing after r successive odd steps satisfies 3^r|(x_landing+1). The landing is even by the full-run condition, giving the named residue. Distinct full runs give distinct input times and by hypothesis distinct heights. On a closed lap each run is followed by an even step and R≤e, giving the claimed improvement. The count of positive integers in the residue class up to M is the specified floor.

## Exact height/gain certificate for the named class

Write L=8·3^r, A=4M+1+L. If the inputs in a class mod 2·3^r number n_s, their shifted heights are spaced L apart; applying Bernoulli and telescoping over the n_s largest possible heights proves
```
G^L ≥ ∏_s (A/(A−L n_s)).
```
When the entire segment is made of ternary units (automatic after leaving 3ℤ), there are k=2·3^(r−1) even classes and k odd classes. One even class has count at least b. Put t=max(e/k,b). Convexity of −log(1−Lx/A) gives the closed-form lower bound
```
log G ≥ −[k log(1−La/(kA)) + log(1−Lt/A)
              +(k−1) log(1−L(e−t)/((k−1)A))]/L.
```
Indeed the odd rows minimize at equal load; for fixed marked even load z the others minimize at equal load, and the resulting convex function is increasing for z≥e/k. If b>e then the occupancy requirement itself is impossible. This formula applies to r≥1 (k≥2). For r=2 the marked charge competes with the parity-only Jensen lower bound well before density saturation. Exact rational arithmetic can replace the common A by each residue's actual largest shifted height and minimize over integer histograms.

A separate mod-nine restriction combines with this marked full-run row. For unit input x, an odd step lands in {2,8} mod9, since (3x+1)/2 is 2 if x≡1 mod3 and 8 if x≡2 mod3. Thus at least a−1 input heights occupy the four mod18 classes {2,8,11,17}. Every actual completed double run lands specifically in the even class 8 mod18. These are two simultaneous constraints, not statistically independent occupancy. A finite gain test under proposed G≤7/4 rejects when the minimized rational product for the four-class total and the marked single row exceeds (7/4)^72. This is a necessary local screen; it does not establish a global 7/4 bound or certify every positive Collatz orbit. The existing all-visit entropy sparsity result below is stronger asymptotically for hypothetical infinite no-111 orbits but does not replace the named local gain tariff.

Archive connections:
- [No-111 critical entropy with all-visit sparsity](https://github.com/eliottcassidy2000/math/commit/d6d519a7a6507ba966004ebc306d4a5f8be7e265): global orbit-count recursion versus this local marked-run inequality.
- [First no-111 square chord](https://github.com/eliottcassidy2000/math/commit/88e1672c94c8f13adb6be69885d9559a72deb813): concentrated early run lands in a physical arithmetic chart, not merely a language class.
- [Ternary staircase occupancy defect](https://github.com/eliottcassidy2000/math/commit/666eb782f67216763d126f06f2de63a00bebfae9): deviations from equal row-load cost a definite amount; here the run forces the imbalanced named row itself.
