# Plasma predecessor local limit: effective separated slow-run observation law

Read pinned [predecessor_local_limit.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/predecessor_local_limit.tex) continuously L1–350, 351–700, 701–1050, 1051–1365; fetch 1451+ empty, last text remark. Source blob bc85d3ea90a8980b796d642b277437e6265cf646. Read class local limit, guard, peak/prefix count conditions, adjacent count union, separated Fourier observations/T3, late acceptance cover, rounded-count trial, cell resampling projection, grid class change, guarded and restored binary moduli. The source's full general separated-runs argument uses S-adic frequency separation and gives no effective threshold. Here we isolate an effective geometric subrange independent of modulus prime factors, including single late-run trials.

## Explicit finite observation bounds

Let v be uniform among integers 0,...,M−1. For i=1,...,k observe label of circle coordinate a_i v+c_i mod1 in a finite partition into at most B_i intervals, with arbitrary endpoints (tied endpoints assigned consistently). Take a_1≥...≥a_k>0; compare with independent Haar circle coordinates read by the same partitions. Write TV for total variation. Then

    TV <= min(1,
          Σ_i B_i(a_i+2/M)
         +Σ_i 1/(M a_i)
         +Σ_{i<j} B_j (a_j+2/M)/a_i ).

Absolute harmless constants can be inserted for endpoints; the displayed factors 2 suffice by counting inclusive endpoints (if isolated singleton cells are used count their endpoints separately). The estimate has no subspace-theorem invocation and is valid for arbitrary real slopes.

Proof: couple v=floor(s) with s uniform [0,M). An observation at i changes only if [v,s] meets a boundary of the corresponding linear winding. Each boundary lifted periodically appears at most M a_i+2 times. Therefore error probability ≤ Σ B_i(a_i+2/M). For continuous s, freeze all slower labels j>i; their joint partition of [0,M) has no more than 1+Σ_{j>i} B_j(M a_j+2) intervals. On each such interval of length L, the winding under coordinate i has distribution within min(1,1/(L a_i)) TV of Haar: full turns contribute exactly uniform, only one partial-turn remainder is unpaid. Weighted by interval length/M, replacement of i by an independent Haar label costs at most number of intervals/(M a_i). Successively replace i fastest first; previously replaced independent coordinates no longer condition the slower law. Sum costs. This controls actual categorical observations, including partitions that depend on the full word: simply partition the circle into the respective word/fraction subintervals.

Specialize to the source's run of length l_i, fractional cuts at most R_i inside each word. Let L_i=2^l_i, f_i=q A(t_i,ι_{t_i}) be the increment in unrounded site, a_i=f_i/L_i; B_i≤L_i R_i. Bound is now

    TV <= C Σ_i (R_i f_i + L_i R_i/M + L_i/(M f_i))
          + C Σ_{i<j} (L_i R_j f_j/f_i + L_i L_j R_j/(M f_i)).

In particular exponential accuracy follows whenever every term has fixed exponential slack. This holds for late source bins when f_i is exponentially small, M f_i much larger than L_i, and runs are separated enough that f_j/f_i << 1/(L_i R_j). For the paper's qA(t,i)≈q2^(-gamma t+o(K)), sufficient gap is gamma(t_j−t_i)>l_i+log_2 R_j+δK, alongside the individual conditions. These are stronger geometry restrictions than the full T3 theorem; no claim about arbitrary separated runs.

At one run (k=1), no separation condition:
    TV <= C (R f + L R/M + L/(M f)).
For the actual source late bins near t_* with M≈2^(9K/16), f=2^(-K/2+o(K)), l≤K/1000, R=2^o(K), all terms decay exponentially effectively; same for the smaller fine bins with the appropriate positive margin. This proves explicit single-run comparisons for ANY odd q in these late ranges, rather than only q supported on fixed prime sets. The early and many-run intermediate windows still require a different tool.

## Complementary exact fast-step period bound for one run

For f=A/2^t with odd A, the full modulo L=2^l orbit has period P=2^(t+l). On that period the unrounded site points are equally spaced 1/2^t apart in [0,L), up to translate. For each partition interval the frequency differs from length/L by at most 1/P. Thus a second entirely effective bound is

    TV <= min(1, P/M + LR/(2P)).

For only word reads, full periods are EXACTLY uniform (each unit interval contains 2^t grid points), so last term is zero. This covers early large increments when enough bits remain. Touching cells can be computed by the literal odd-numerator bijection in the source from the same circle observation; no new independence is assumed. The initial run at time zero is the t=0 case and has source-specific fixed zero fraction.

This gives two complementary elementary clocks: actual circle traversals when f small, dyadic exact period when f large. The remaining middle regime and full local limit on all large odd q are OPEN; replacing T3 in one subrange does not provide an effective threshold for the entire source theorem.

## Historical bridges

The ordered affine slope panels and signed 1/8 modular wedge preserve physical carry before forgetting it; [S20bk first Smith defect law](https://github.com/eliottcassidy2000/each-problem/commit/fef4dc5067672d338aa0b7269bb863b6ace75fa0) splits independent quotient sectors only after a verified decomposition; [Euclid's union-aware forest](https://github.com/eliottcassidy2000/each-problem/commit/7fac14a0bd7a4f6628e3ae3e2ccdffba11b669e4) counts literal boundary overlap; [Lagrange's wrong-bit valuation shells](https://github.com/eliottcassidy2000/math/blob/c010520358c9604143dc02fd54d2052bff2355b0/research/lagrange-rational-word-values-sign-and-first-wrong-valuation.md) split off concrete congruence cells before counting. Here graphically a slow fiber can pay explicit boundary cuts to free a fast word, with no hidden density assumption.
