# A first-norm test at 2000 trits for both signs of the second moment

For the [alternating stationary law](https://github.com/eliottcassidy2000/each-problem/commit/f71e273f389eedab624bb1293a68dd4a34463bef) let F_n be its depth-n density on X=1+3ℤ₃ relative to probability Haar λ, and define

    Δ_K = sup_{n≥K} ‖F_n−F_K‖₁.

No absolute continuity assumption is needed. The number 2000 is a convenient cutoff, not an intrinsic constant.

**Sufficient tests.** If Δ_2000 ≤ 0.30 then sup_n ∫F_n² dλ is finite. If Δ_2000 ≤ 0.10 then both this and sup_n ∫F_n^(−2) dλ are finite. Neither numerical premise has been verified. The gain over asking for a summable second-norm series is a single coarse first-norm threshold. In particular any general argument giving Δ_K→0 and worst conditional trit error tending to zero, without rates or summability of the latter, suffices for **every finite positive and negative moment**.

## The one-trit certificate

At every depth i≥13 all normalized child/parent ratios satisfy 0.995≤F_(i+1)/F_i≤1.005. Here is a reproducible independent certificate. Use the [three-lift computation through time 200](https://github.com/eliottcassidy2000/each-problem/commit/cd8de1856274a64c6c95ec7da8b4048e4ded258c) with N=3^14, S=2^43. Each final integer entry differs from S F_14 by at most

    200N + NS Σ_{j=0}^{13} binom(200,j)3^(200−j)/4^200 < 1,300,000,000.

The first term charges all floor loss to a single site. The second couples to the stationary measure using the same last 200 letters, bounding the probability discrepancy of one cell; the displayed strict inequality follows by integer multiplication. For each parent write x,y,z for the three entries, s=x+y+z. The two minimum integer margins are

    3000 min(x,y,z)−995s ≥ 41158483201020,
    1005s−3000 max(x,y,z) ≥ 18286295897010.

Both exceed 6015 times the error. To replay, insert the following directly after the 200 rounds in the linked C++ program (the checked margins fit in 64 bits; a negative difference would wrap beyond the assertion).

```cpp
U sl=~U(0),su=~U(0);
for(int i=0;i<n/3;i++){
 U x=a[i],y=a[i+n/3],z=a[i+2*(n/3)],sum=x+y+z;
 U l=3000*min({x,y,z})-995*sum,h=1005*sum-3000*max({x,y,z});
 assert(l<100*S&&h<100*S);
 sl=min(sl,l);su=min(su,h);
}
cout<<"ratio "<<sl<<" "<<su<<endl;

```

These bounds transfer to all later levels: for a depth-i cell condition on the first i−13 renewal maps. They identify the remaining depth-13 cell bijectively with the given cell and permute its three children. Forgetting the maps averages child distributions with positive posterior weights. This is the retained-prefix argument behind the [reciprocal moment bound](https://github.com/eliottcassidy2000/each-problem/commit/110cbee6ee202e336e412c0e0c20d309aa4c9ded).

## A relative error uniform in the prefix

Fix any cell C of depth i≥13. For n≥i let W=F_n/F_i on C with conditional Haar. For k=min(K,n−i) set V=F_(i+k)/F_i. Both have mean one. With δ=1/200 the centered three child ratios have sum zero and absolute values at most δ. Their mean square is at most 2δ²/3 (the extremal triple is δ,0,−δ). Iterated conditioning gives

    ‖V−1‖₁ ≤ √((1+2δ²/3)^K−1).

For n−i>K, condition on the full first i renewals. The normalized conditional suffix law is a mixture of tree isometries applied to the original law. The same maps and weights work for **both** depths K and n−i, so subtracting before taking norms gives ‖W−V‖₁≤Δ_K. For shorter continuations W=V. This proves uniformly

    ‖W−1‖₁ ≤ ε := Δ_K + √((1+2δ²/3)^K−1).

At K=2000 the square root is <0.185, by direct powering or e^(1/30).

## Restart on the first crossing

At any finite terminal depth n, start at a cell as above. Stop on the first descendant with relative density ≥2. Its Haar stopping probability is ≤ε/2 since the positive part of W−1 has integral at most ε/2 and Jensen applies on each stopping cell. The ratio at a stop is ≤2(1+δ). Restart from each stopping cell. The probability of at least j stops is ≤(ε/2)^j. On exactly j stops the terminal ratio is at most 2[2(1+δ)]^j. Thus its second moment is bounded uniformly if

    (ε/2) [2(1+δ)]² < 1,

which holds even at ε=0.485.

Stop separately on the first drop to ≤2/3. The stopping probability is ≤3ε/2 by the negative part. The new ratio is ≥2(1−δ)/3. Iteration bounds the inverse second moment whenever

    (3ε/2) [3/(2(1−δ))]² < 1,

which holds at ε=0.285. The finitely many initial levels have positive minima since the three first-trit weights are positive and the renewal cylinders iterate. Multiplying by the corresponding initial constants proves the tests.

More generally if Δ_K→0, choose K large enough first. If the worst subsequent trit deviation δ can then be made arbitrarily small by taking the starting depth sufficiently late, the same proof makes ε arbitrarily small. Replacing the squares in the two series tests by any prescribed positive power gives the last assertion. The [extended-precision hypothesis](https://github.com/eliottcassidy2000/each-problem/commit/1babb2cde20d92e202b2f72f6c3f04dc370be57b) would give Δ_K→0, not a numerical rate here or the uniform ratio limit. None of these stationary tests imply ordinary positive integer convergence.
