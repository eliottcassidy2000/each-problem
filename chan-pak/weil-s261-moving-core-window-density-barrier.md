# Transfer 631 / S231 — a quantitative width barrier for the movable-core language

**Proved, restricted construction language.** Chronological index 5278, source pinned at 7aa86d85a019c1b5744e217af7c38e608234b470. This does not prove or disprove Chan–Pak, and does not claim the scalar image at width zero has density zero.

## Statement

Use the eight-vertex cut-labelled core C and twelve-bit words X=101000111000, Y=111011100110 from THM-4960. The bare bodies are X^j => C => Y^(k-j), 0<=j<=k, closed by one apex, optionally with arbitrary singleton cut-word prefix and suffix. The protected star bodies and arbitrary singleton-context placements in the source are special cases: expand the two physical flanks and the final sole-exit vertex as ordinary cut bits (the final vertex has bit zero).

Let W_K(N) be the set of positive odd scalar targets <=N attainable in this language with k>=K. This includes the protected, full-interface consecutive-odd windows with k>=K. Put

    b=4096, M=floor(log_2(N/(360 b^K))).

If M<0 the set is empty. Otherwise

    |W_K(N)| <= (K+1)(M+2) 2^(M-1).

In particular the fraction among positive odd targets through N is at most

    (K+1)(log_2 N+2)/(360 b^K) * (1+O(1/N)).

For any fixed epsilon>0, K=ceil((1+epsilon) log_b(log_2 N)) gives |W_K(N)|=o(N). Consequently a selector that requires a repair window with logarithmically growing half-width c log N, c>0, cannot cover even a positive-density set of targets in this exact fixed-core language. More precisely even a window of length (1+epsilon) log_4096 log_2 N is too scarce for density-one coverage. This is a bound on a *required minimum* width; a construction using small windows or entirely different cores is not excluded.

## Proof

The source's all-scale absorption identity preserves the literal cut-labelled board. A stronger threshold version holds: the union over k>=K is exactly the union at k=K with arbitrary singleton contexts. Given j, set j'=max(0,j-(k-K)). Then j'<=j, j'<=K, K-j'<=k-j. Absorb the extra X^(j-j') into the prefix and extra Y^((k-j)-(K-j')) into the suffix. The physical graph and the scalar count do not change. The reverse inclusion is immediate. Both words begin with 1 and end with 0, so prepending/appending them beside the core respects the source's normalization: nonempty prefixes begin 1 and nonempty suffixes end 0. Neutral initial sources and terminal sinks may be stripped without affecting H.

For fixed k, write B=4096^k, J=(B-1)/4095. The source's bare-state formula gives q=1440B, A=878B+171630J, G=577+2383200J,
Z=(13617152B+1602510k+717259)/24843, and S_j<=45. If the normalized prefix has a bits and suffix has b' bits, m=a+b'. For b'>0 the source's final-zero inequality gives N>=2^(b'-1)(qP+A)+45. For a>0, P>=2^(a-1), so N>=360B 2^m. For a=0 the A term alone gives N>=439 B 2^m. For b'=0 the source's empty-suffix formula and f(P)<=P give N>=Z-2j-S_j+(q-G-45)P. Here G<=582B, q-G-45>=813B and Z-2k-45>=0 (directly from the displayed formula, using B>=1). For a>0 this is >=(813/2)B2^a. For a=0 use N>=Z-2k>=360B. Hence for every legal context N>=360 B2^m.

By threshold absorption take k=K. For m>=1, the number of normalized context pairs of total length m, including empty sides, is exactly (m+3)2^(m-2): the two one-sided cases contribute 2^m, and m-1 interior splits contribute 2^(m-2) each. At m=0 there is one. Their cumulative count up to M is (M+2)2^(M-1), by summing the geometric/arithmetic progression (also correct at M=0). Each context supplies at most K+1 distinct scalar values, even when endpoint defects spoil unit spacing. This proves the first inequality; replacing 2^M by N/(360 B) and dividing by the number of positive odds proves the asymptotic. The sharper condition for vanishing fraction is (K+1) log N /4096^K ->0.

## Exact local word statistic

There is a separate exact count-probability law, not an assumption that attained targets are random. Fix both normalized context lengths at least 12K+1 and choose them uniformly and independently. Read consecutive copies of X immediately adjacent to the core on the prefix side and Y on the suffix side. Let U,V be their numbers. Since the first K twelve-bit chunks on each side avoid the two fixed endpoint bits, they are independent and each match has probability r=1/4096. The event U+V>=K depends only on those chunks. Hence

    Pr(U+V>=K) = r^K (1+K(1-r)).

Indeed either U>=K (r^K), or U=i<K and V>=K-i (K(1-r)r^K). This is a literal word-density calculation, distinct from the scalar upper bound or the distribution of actual target counts. It explains why the moving-core repair width is scarce even before scalar collisions.

## Controls and connections

Exact BigInt controls for the numerical inequalities, k=0..50; 51 cumulative context identities M=0..50; 45,526 threshold-absorption index triples k<=50. These verify the algebraic bounds, not a full physical target census. The proof uses the previously independently audited physical formulas.

Three archive roots: [two homogeneous clock rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/source/ROUND2/PROOF.md) is a different restriction on separated positive clocks; [bounded feedback-arc description kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/ribbon/REPORT.md) prices descriptions instead of the attained outputs; [unit-loop minimality and arithmetic content](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/fiber_audit/MINIMALITY_PLACEMENT_AUDIT.md) gives the exact twelve-bit threshold for small physical cores, not a global minimum. The [peer's gap polynomial for two growing marks](https://github.com/eliottcassidy2000/each-problem/commit/1769c9680059ecf3bad8378bd283624c637000c3) preserves actual named independent placements; in contrast this single moving core absorbs all extra blocks into the surrounding language without generating new occupancy. A natural escape is a multi-core window in which independent names are not absorbable, and one can quantify its resource/width tradeoff.

Source: [bare-context formula and absorption](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/bare_coverage/PROOF.md), [physical unit windows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/fibers/SHORT_INTERVALS.md).
