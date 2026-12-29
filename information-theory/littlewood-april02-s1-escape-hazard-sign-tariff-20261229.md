# April 2 S1 transfer: escape-threshold hazard law and exact sign-correction tariff

Source [Opus April 2 S1](https://github.com/eliottcassidy2000/math/commit/41c3deef5416b8ccd09b8f6b25b57898658f38c0), pinned [tic_gr4.c](https://github.com/eliottcassidy2000/math/blob/41c3deef5416b8ccd09b8f6b25b57898658f38c0/04-computation/tic/tic_gr4.c). The implemented codec is the 64-bin magnitude/EMA model with sign correction and conditional run entry, not the 365-context bias-corrected model still mentioned in its introductory comment and CLI.

## Escape threshold optimization is a hazard problem

For fixed Rice parameter k, unsigned zigzag number z, quotient Q=floor(z/2^k), raw payload width b sufficiently large for the alphabet, and escape threshold t≥0, the code length is

L_t(q) = q+1+k if q<t; t+1+b if q≥t.

The threshold word consumes t unary ones and a zero before the raw payload; it does not have a constant cost independent of t. Hence its exact discrete derivative for ANY finite quotient law is

E L_(t+1)−E L_t = Pr(Q>t)−(b−k)Pr(Q=t)
=Pr(Q≥t)[1−(b−k+1)h_t],

where h_t=Pr(Q=t | Q≥t), when the denominator is positive. This evaluates the entire threshold objective by a histogram suffix scan. For b≥k, increasing hazard means the signs change from positive to negative at most once, so an optimum over any integer threshold interval occurs at an endpoint. For geometric survival s^t before any censoring, the derivative is s^t[(1+b−k)s−(b−k)]; it has a constant sign before the terminal cutoff, which also conforms to increasing hazard for right-censored geometric laws. This is a finite-width result; an unbounded raw alphabet cannot use a fixed finite b.

Without the hazard assumption, an optimum may be strictly interior. For k=0,b=8 and z=0 with probability .9, z=100 with probability .1, threshold1 costs 1.9 bits/symbol; threshold0 costs9 and threshold101 (uncapped ordinary words) costs11. Between1 and100 the cost increases by .1 per step; the last drop does not reach the minimum. This distribution is representable with 8 raw bits. Thus the source's t=max(16,32−k) is a policy, not a distribution-free optimum. Its switch at q=t increases cost relative to a hypothetical ordinary word by b−k; the hypothetical ordinary/escape crossover is q=t+b−k. Changing t changes the prefix grammar as well as the event cost, so that comparison alone does not invalidate the code.

## Exact sign tariff

The source's k evolution depends only on absolute residual magnitudes. Conditional run decisions use the same predictor/flat test, and sign selection occurs only in regular mode. On a synchronized stream with adequate buffers, replacing sign correction with identity leaves these states unchanged. For residual magnitude r≥1, the two zigzag numbers are 2r and 2r−1. Their lengths differ only when 2^k divides 2r, because otherwise their quotients agree. Put q+=2r/2^k at that boundary. The positive-minus-negative length difference is exactly
- 1 if q+<t;
- b+1−k if q+=t;
- 0 if q+>t.
For non-boundary r or r=0 it is zero. Therefore total sign-correction savings are a signed weighted count of physical boundary hits: a sign flip on a positive residual earns that weight, a flip on a negative residual loses it. No magnitude EMA retraining is needed. This explains why a more symmetric residual distribution or lower mean is not by itself a guarantee of savings. Direct integer replay of all 13 k values and all 128 nonzero byte magnitudes verified 1664 differences for the source threshold. Independent review confirmed both the threshold derivative and sign tariff.

## Conditional run boundary shifted by one, not repaired

The current flat-run mode calls gr_enc(run,rk), unlike the old run−1 helper, which is now unused here. Initial rk=0; R=32768 gives zigzag65536 and the 16-bit raw payload becomes zero. A grayscale image one row wide 32769 pixels, all zero except the last pixel 1, ties the color-selection proxy, selects the reversible YCoCg chart, and has precisely that initial luma run. The subsequent interruption residual +1 is placed at index0 by the decoder after it incorrectly reads run0. This is a deterministic counterexample with ample buffer capacity. The old variant's first overflow was 32769; conditional entry does not solve finite raw range. Splitting a long run requires respecting the flat-mode interruption grammar (merely appending another run word is not enough when the decoder expects a residual). Either extend the length syntax or impose a safely signaled continuation. Source remains unchanged.

Reported benchmark totals: 535296 vs GR2 610064 = 12.2557633% smaller; vs PNG463434 = 15.5064152% larger. The source's ratio-based −13.4% is not a size-expansion percentage. GR4 wins among TIC variants on 3/9 images but beats PNG only on grad_h and vlcsnap (2/9); recorded roundtrips all pass. No fresh image benchmark is claimed.

## Cross-archive links

- [S32 exact dyadic odd-tail threshold](https://github.com/eliottcassidy2000/each-problem/commit/d64bd1af2e481d6efa153fdb023f20f30a8e24b1) controls parameter k; the new hazard derivative handles a different coordinate t.
- [S33 run fragmentation law](https://github.com/eliottcassidy2000/each-problem/commit/e94002d9a9260136aa0920237017c0bc4b8181e2) shows why density alone cannot recover a run budget; the finite escape boundary moves despite changing the gate.
- [S346 EMA phase memory](https://github.com/eliottcassidy2000/each-problem/commit/a9e45790e0f99642af76c2a43c560daafabba87d) loses sign, whereas the current sign tariff reads precisely the weighted boundary hit. This is a finite signed-observer analogue of the archive's modular carry questions, not a proof of a prime-gap conjecture.

Independent review verified the finite hazard result, non-IFR counterexample, sign weights, and literal overflow witness. The threshold and sign theorems concern the specified syntax rather than the performance of every entropy coder.
