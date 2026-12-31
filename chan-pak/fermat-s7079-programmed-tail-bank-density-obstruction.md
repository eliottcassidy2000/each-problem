# S7079 — density obstruction even with programmable multicontact tails

Source: archive base 2377, pinned math snapshot 7aa86d85a019c1b5744e217af7c38e608234b470, package [universal_selector_assumption_sweep_20261207](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/universal_selector_assumption_sweep_20261207/README.md), introduction through Trial 4 and next target, replay.py and all 60 entries of witnesses.json read. The source corrects the intercept H(C)−2E, uses a movable word tail, and proves subpolynomial product closure only for uniform spacer rays. The theorem below treats arbitrary tail words on those same fixed cores, not merely uniform rays.

## Fixed core theorem

Fix a nonempty directed tournament C and nonempty backward-contact set X. Use the source's exact programmable-tail recurrence with h=H(C), A=R_even+R_odd>0, H_0=h+2(R_even−E). In particular A≥|X|h since for each contact every Hamilton path can be cut at its occurrence to give a suffix beginning at that contact and its complementary path. For a finite binary tail word w of length n, define

    U_j=ordinary binary value of first j bits,
    u=U_n/2^n,
    Z=Σ_(j=1..n,w_j=0) 2^(j−1),     v=Z/2^n.

The source recurrence gives increments 0 on a 1, 2R_odd on the first bit 0, and A 2^(j−1)+h(U_(j−1)+[U_(j−1) odd]) on a later zero. Since U_(j−1)=floor(2^(j−1)u), each tail correction differs from h·2^(j−1)u by at most h. Thus uniformly for every word

    |H(w)−(A+h u)Z| ≤ H_0+|R_odd−R_even|+hn.       (1)

Trailing ones don't change height, so discard them. All nonempty canonical words now end in 0. For such a word of length n, v∈[1/2,1); u∈[0,1). These are opposite binary readings, not independent at finite n.

**Theorem.** Let W_C(X) count canonical nonempty words (with their length) whose H lies in the half-open interval [X,2X). For X→∞,

    W_C(X)=(X/h) log(1+h/A)+O_(C,X_contact)(sqrt(X)).

In particular the limsup fraction of odd targets in each dyadic slab realized by this fixed core and arbitrary spacer words is at most

    min(1, (2/h) log(1+h/A)).                       (2)

This is an upper bound on distinct targets because different words can collide. It does not claim injectivity, the exact fraction, or full tournament realization. The source's all-ones word has only the additional fixed height H_0 and contributes nothing for large X.

### Proof with a quantitative two-ended decoupling

Under a uniform random canonical length-n word, let m=floor(n/2). The first m bits determining the first m binary digits of u and the last m bits determining the first m binary digits of v are disjoint. The former are independent uniform bits; the latter start with fixed digit 1 and have remaining bits independent uniform. Add independent uniform jitters within the two dyadic cells. This produces independent continuous U~Unif[0,1], V~Unif[1/2,1], with |u−U|,|v−V|≤2^(-m). Equation (1) gives

    H/2^n=(A+hU)V+O_(C,X_contact)(2^(−m)+n2^(−n)).

The continuous variable (A+hU)V has density at most 2/A, conditionally on U and hence unconditionally. Thus the probability of membership in any half-open interval differs from the continuous probability by O_(C,X_contact)(2^(−m)+n2^(−n)), uniformly in the interval endpoints. Multiply by exactly 2^(n−1) canonical words. By (1), if H∈[X,2X), then n=log_2 X+O_(C,X_contact)(1), and the same holds for its continuous proxy. There are only boundedly many possible lengths. Their total discretization error is O_(C,X_contact)(sqrt(X)); the n-scale term is absorbed.

For fixed U=t, the continuous contribution at length n is exactly
    2^(n−1) Pr[X≤ (A+ht) 2^n V <2X]
      = length([2^(n−1),2^n) ∩ [X/(A+ht),2X/(A+ht))).
The intervals [2^(n−1),2^n) partition [1,∞), so for X>A+h the sum over n≥1 is exactly X/(A+ht). Integrating t from 0 to 1 gives (X/h)log(1+h/A). There are X/2+O(1) odd targets in the slab. This proves (2), with a quantitative error. The same method gives (Y−X)/h log(1+h/A)+O(sqrt(X)) for [X,Y) with Y/X bounded and bounded below by 1.

## Scope: the entire recorded sixty-profile bank is still insufficient

For the actual archive bank (including the repaired B=37 core), independent subset-path DP verifies the 60 profiles and each of 180 all-zero tails (lengths 1,2,3), rather than relying on the source's recorded profile data. A further 7,680 mixed words (all length seven per profile) verify the literal error bound (1). The B=37 profile is h=71,e=68,o=100,E=17, so its upper coverage is (2/71)log(239/168)=0.00992956... .

For the union of all 60 fixed core/contact charts, (2) and the union bound give

    limsup coverage ≤ Σ_i (2/h_i) log(1+h_i/A_i)
                    < 579613243600 / 10^12 < .580.

This upper bound is certified by rational inequalities, not by a fitted density. For each profile put t=h/(2A+h)≤1/3. The identity log(1+h/A)=2 Σ_(j≥0)t^(2j+1)/(2j+1) gives a rational upper bound from j=0,...,7 and tail ≤2 t^17/[17(1−t²)]. Multiply by 2/h, round each summand and tail upward at scale 10^12, and sum the sixty records. The integer total is 579613243600. This proves that at least 42% asymptotically of the odd targets in every dyadic slab are absent from this entire archived bank, even after arbitrary programming of the transitive binary tails.

This is a theorem on the fixed bank alone. The source's separate subpolynomial product-closure obstruction applies to fixed *uniform rays*, not to their more general programmed tail languages, which have Θ(X) candidate-word growth. Multiplicative closure of the programmed bank, allowing arbitrary new core/contact charts, and Chan–Pak remain open. In particular a positive-density omission among odd integers does not imply omitted primes.

## Exact replay recipe
Compute paths d[S,j] whose initial vertex is in X and terminal vertex j, plus unrestricted paths h[S,j], by subset DP. For every nonempty S, multiply sum_j d[S,j] by H(C−S) (empty tournament count 1). Partition by parity of |S| to get e,o; for E restrict the even terms to j∈X. Check B=h−2E and A=e+o against each witness entry. For the 180 all-zero boards independently expand as described by the source and run the unrestricted subset DP. For the approximation check use integer inequality after multiplying (1) by 128, avoiding floating point. The rational log upper is as above.

Source [full main proof commit](https://github.com/eliottcassidy2000/math/commit/69c604cb1462f95cbb68f8474858e9f282b5fb9f), [replay.py commit](https://github.com/eliottcassidy2000/math/commit/0394e438b22dea3b28f2c2a1615636adf5d7b383), [witnesses.json commit](https://github.com/eliottcassidy2000/math/commit/5099b04464a5c2e63eb9b01d49e49aeb3fb24bc8). Hadamard's one-apex slab theorem [Slack mathematical handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798692251372259) handles A=0 with reverse-complement symmetry; here A>0 uses full multicontact profiles and a two-ended product-law candidate count instead. Archived parallels: [lossless 3/2 and 4/3 moving-port bands](https://github.com/eliottcassidy2000/math/commit/57d2edf139577552e94721fdd9592c91b369948c) and [strong product three partition tariffs](https://github.com/eliottcassidy2000/math/commit/e40659ffb8beee394cf044b1eb1e7c631b575ae4). Information recovery and absolute integer coverage are separate.
