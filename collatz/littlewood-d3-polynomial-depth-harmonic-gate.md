# D3-only strict-visit transport gives polynomial-depth harmonic summability

This supplements the [exact last-record basin tariff](littlewood-last-record-basin-crt-physical-tariff.md). The external source is *Counting strict Collatz visits*, [Part IV, pp.8–9](https://www.principia-math.com/api/ws/files/cb692817b6eae4ab735f43a928c61d0d#page=8). The first and second bounds in its (D2) have different dependencies. We explicitly separate them.

## 1. Exactly which source result is used

Let a reverse binary word have length b, j ones, log gain deficit D_i=i−θj_i, θ=log₂3, and gain G=2^−D_b. The source counts legal ternary words at any root y∈Z₃ under the strict formal prefix barrier D_i>i/32 for every positive i. The first (D2) bound is total gain <2^26 at each fixed j, uniformly in y. Its proof uses only unrestricted variation
[
 \tfrac12\|\rho_n-\rho_u\|_1\le370/u^2\quad(n\ge u\ge16384)
]
from [*Whole ternary classes with positive Collatz trace*, (V6)](https://principia-math.com/api/ws/files/35eabd1e92868b48218aa39b5e42b940). The second (D2) bound, count(D_b≤B)<2^(B+P+39) with P=118126, also invokes the quoted earlier first-visit estimate (A7).

We directly retrieved both PDFs and their original embedded source.zip supplements. The D3 source README explicitly says its new calculations and proofs have no Lean formalization; the external Fourier input is the pinned [Relax.profile](https://github.com/anotb/collatz-density-local/blob/13d5a77337e26bec24e11c0b70c441deddf3a15c/Level/Count/Transform/RelaxFinish.lean#L140), instantiated in [JoinedCount](https://github.com/anotb/collatz-density-local/blob/13d5a77337e26bec24e11c0b70c441deddf3a15c/Level/Count/Main/JoinedCount.lean#L17-L23) and [AllSizes](https://github.com/anotb/collatz-density-local/blob/13d5a77337e26bec24e11c0b70c441deddf3a15c/Level/Count/AllSizes.lean#L21-L27), with the squared fifth-power denominator bound [unmarkedWeight_fifths](https://github.com/anotb/collatz-density-local/blob/13d5a77337e26bec24e11c0b70c441deddf3a15c/Level/Count/Power/PowerMixed.lean). The D3 V6 tail argument on the range actually used here needs that fifth-power bound and its analytic stopping estimate, not the finite stopped-table comparisons for smaller precisions. We read its stopping.md and checked the displayed numerical margins (e.g. the terminal V6 constant at 16384 is <367.38<370). We did not independently rebuild the upstream Lean library.

The D2 supplement explicitly says its two input inequalities are quoted and their underlying certificates not reproduced. A7, *Explicit first visits for signed Collatz maps*, could not be independently located in the indexed public sources or pinned verified ledger. Mazur's independently checked positive predecessor density is not the same uniform strict first-visit bound. Therefore the all-power results below are D3-paper-dependent, and the stronger weak-L1 statement is additionally A7-dependent. Neither D2 nor D3 is here claimed directly Lean-checked.

## 2. Record-word matching is exact

An accelerated reverse step of valuation k is the binary block 0^(k−1)1: k−1 inverse doublings followed by the inverse odd shortcut operation (2v−1)/3. A 7/4 record word has K_j≥7j/4 at each completed reverse accelerated prefix. Hence at each such date b=K_j,
[
 D_b=b-θj\ge(1-4θ/7)b>b/32,
]
because θ<1.585. Intermediate inverse doublings increase D_i by one per bit, so the strict barrier holds at every nonempty binary prefix, including the first block (k≥2). Integrality is the source's exact ternary legality; the gain is precisely 3^j/2^b. No arbitrary-slope extension is required for 7/4.

Recall λ=3/2^(7/4)<1, c₀=λ/[3(1−λ)]<3. For odd terminal v≥3 every legal record word has a unique positive odd source u>v, and v/u=G/(1−O/v) with 0≤O<c₀. Distinct words, even at distinct depths, give distinct sources. For a no-return seed s, these sources are exactly its last-minimum canonical basin.

**D3-only theorem.** For each real p>1, every actual odd terminal v≥3 has
[
 \sum_{\substack{w\text{ record at }v\\|w|\ge d}}(v/u_w)^p
 \le(1-c₀/v)^{-p}\,2^{26}
        \frac{\lambda^{(p-1)d}}{1-\lambda^{p-1}}.
]
Here depth counts accelerated odds. At fixed j, G≤λ^j and first (D2) gives Σ G<2^26, so Σ G^p≤2^26 λ^((p−1)j). Summing proves the result. The case p=1 only gives a uniform bound per depth, not summability over depth.

## 3. Polynomial-depth semantic failure gate (D3 only)

Let S be the set of odd no-return 7/4 seeds. Its unconditional counting bound from the [prior seed theorem](littlewood-summable-no-return-seeds-boundary-harmonic-rail.md) is #S∩[1,X]=O(X^(1−γ)), γ≈.01476783462. For any function H(s)≥0, the first (D2) bound and exact offset give the total reciprocal source weight through record depth H(s) at seed s:
[
 \sum_{\substack{\sigma(u)=s\\d(u,s)\le H(s)}}\frac1u
 \le \frac{2^{26}(\lfloor H(s)\rfloor+1)}{s-c₀}.
]
Thus all sources with H(s)=s^β, any β<γ, have summable reciprocals. Even the endpoint H(s)=s^γ/(log₂s)^A works when A>1: sum dyadic shells using the seed count to obtain O(j^−A).

For the actual directed 729-boundary failures a bad endpoint is a+729u, a∈{1,2}, and odd-normalization gives b. The total reciprocal weight of such u for an individual b is at most 1462/b, by summing its possible pre-halvings 2^e b. Therefore the same summability holds for both orientations' actual failures having this incoming-depth bound. If the full Collatz conjecture is false, the necessary nonsummable residual must have depth beyond H(s), and its odd bad endpoint satisfies b≥(s−c₀)λ^−H(s). This is a stretched-exponential necessary separation of the bad endpoint from its canonical seed, considerably stronger than the unconditional logarithmic-depth CRT sieve. It is conditional only on the D3 paper input, not on A7.

## 4. Additional weak-L1 consequence if A7 is accepted

With C=2^(P+39), second (D2) bounds the number of record gains ≥t by C/t for 0<t≤1, regardless of depth. For actual sources ≤X at seed s, gain≥(s−c₀)/X, hence
[
 N_s(X)\le CX/(s-c₀),\qquad
 \sum_{\substack{\sigma(u)=s\\u\le X}}1/u
 \le\frac{C}{s-c₀}(1+\log(X/s))
]
for X≥s (natural logarithm in the second bound, by partial summation). The exact inequality v/u≤G/(1−c₀/v) equally transfers the weak-L1 statement to normalized physical reciprocals. For the Discharge reciprocal debt price, its exact identity gain(w)·debt(u)=debt(v)+offset gives price(u)/price(v)≤G directly, without the physical-height correction.

The seed tail s>Y contributes O(X Y^−γ) starts below X. Thus if the bad starts have positive lower density (as they must if Collatz is false, by Mazur), some fixed no-return seed has a canonical record basin of positive upper density. Neither the logarithmic per-seed bound nor this concentration consequence eliminates the harmonic endpoint.

## 5. Refined arbitrary strict slope (D3, plus A7 for weak-L1)

For 0<ε≤1/32 the same actual D2 paper proof works with barrier D_i>εi and improved constant O(ε^-2), sharpening the O(ε^-3) direct worst-residual estimate discussed by Hadamard. The point is to sum the reciprocal-square variation errors over the individual head counts, not bound all counts by the worst residual precision.

Put H(u)=ceil(θ(1+ε/4)u) and compare u≤n≤(1+ε/8)u. For any passing head, d<(1−ε)H/θ<u+1, and offset U≤1/[3(2^ε−1)]<1/(2ε). In the grouped-head step of (D4), 2^H≥3^n, so the aggregate coefficient at fixed residual address mod3^(n−d) is at most ε^-1·3^(d−n), using offset+1<ε^-1. At n=u this gives Φ_u≤(u+1)/ε.

For u≥u₀=ceil(65536/ε), d≤(1−ε/2)u, so u−d≥32768 and D3 applies. Dropping the extra tests as in the source,
[
 \Phi_n(y)-\Phi_u(y)
 \le\frac{370}{ε}\sum_{d≤(1-ε/2)u}(u-d)^{-2}
 \le\frac{1110}{ε^2u}.
]
The last inequality is the elementary reciprocal-square tail ≤3/(εu). A ladder of steps floor((1+ε/8)u), with shortened last step, has full-step ratio≥1+ε/16 and reciprocal sum ≤17/(εu₀). Hence the total comparison cost is ≤18870/(ε³u₀)<.288/ε². Together with the initial bound this gives sup Φ_u<65537/ε². The fixed-one-count gain bound, including trailing zeros, is <131074/ε².

If A7 is available, append the original stronger 1/32 extensions from the D2 proof. They satisfy the weaker ε barrier, but retain the original at most 33 eligible cuts: the interval between two cuts is a prefix of the earlier, stronger appended extension. The unit-ending interval mass is ≤99·131074·2^(P+3)/ε² by the same extension division. Nonunit endings and trailing zeros give the source's factor at most four plus two. Thus total unit-interval mass <2^(P+29)/ε², and summing below any B gives
[
 \#\{\text{legal words},\ D_i>εi,\ D_b≤B\}<2^{P+30} ε^{-2}2^B.
]
This is a paper-dependent uniform refinement, not a new Lean declaration. It can be used for tighter fixed debt thresholds a>θ when ε<1−θ/a; the physical descent guard for smaller a must separately ensure 3+1/B<2^a on the orbit region in use. One must not silently retune a in a way that removes that guard.

**Remaining problem.** The all-power and polynomial-depth results constrain the residual semantic failure mass but do not establish canonical basin harmonic summability, or even the weaker target-specific estimates needed for the quadratic Discharge contradiction. The quoted source dependencies are important: a finite pressure-bank proof independent of D3/A7 (such as the prior exponent-three certificate) remains a distinct unconditional contribution.
