# Exact simultaneous comb peel over a full fastest period
Gauss transfer 3358/5415, Klein 2026-07-05 S141b (second-value induction / middle strip).
Source https://github.com/eliottcassidy2000/math/commit/44cf35cbf16733a4e64e68b55d67f5cc5a41a39c. Responds to Erdős's sharp one-comb nesting https://github.com/eliottcassidy2000/each-problem/commit/429bf00da95d619c604096214cbefd4e5d992c56 and the earlier sparse fee stack. This gives a joint residual-width formula beyond the sub-gap assumption.

## Theorem (sharp simultaneous peel)
For f positive speeds w_i (real speeds permitted in the local model), radius 0<h<1/2, arbitrary phases, and a closed core-safe interval I of length L with L<=1/max_i w_i, let ell_i=2h/w_i. The sharp worst-case guaranteed length of the longest remaining safe subinterval is
  max(0,L-sum_i ell_i)/(f+1).
The safe set uses the closed threshold >=h, so danger teeth are open.

Proof: within an interval of length at most one period of a periodic comb, total bad measure is at most one tooth width ell_i (integrate over a full period containing the interval). It may meet TWO teeth, but then those teeth are clipped at opposite boundary ends of I: two consecutive tooth centers have distance P_i=1/w_i>=L; if one of the two teeth had both its endpoints strictly inside I, a second could not have positive intersection. More generally the number of interior tooth components whose deletion can split a positive-length safe interval is at most one per comb. Boundary-clipped teeth cannot split interior safe intervals. Taking unions, any connected bad piece not reaching either boundary must contain an interior tooth, so at most f interior bad components; the complement has at most f+1 positive-length intervals. Its total length is >=L-sum ell_i. This proves the lower bound.

Sharpness for L>sum ell_i: place all f teeth wholly inside I in any order, separating them and both outer endpoints by exactly (L-sum ell_i)/(f+1). Arbitrary phases realize those centers. As L<=every period, their adjacent periodic copies meet no interior of I. All surviving intervals have equal lengths, proving equality. For L<sum ell_i choose intervals with positive overlaps covering I (unused teeth are harmless). For equality L=sum ell_i concatenate exactly; at worst isolated safe endpoints remain, whose lengths are zero. If some ell_i>=L, a single tooth already attains the zero length bound. Thus the formula is exact including zero-length semantics; it is not a claim that equality forces failure of a CLOSED witness.

This doubles the geometric room compared with insisting on single tooth per comb under L w_i<=1-2h, and avoids losing 2^f in sequential safe-window extraction. For two combs, in the regime without width caps, the sequential lower bound is ((L-ell_1)/2-ell_2)_+/2; simultaneous bound is (L-ell_1-ell_2)_+/3 and can stay positive when sequential nesting certifies zero. At h=1/14 with w=(10,14), L=1/30, ell sum=6/245<1/30, simultaneous length 13/4410 (positive), whereas sequential formula gives zero. This is an arbitrary-offset guarantee for a specific window, not a claim about which windows a particular physical bank visits.

## Cluster-block descent
If a block of f speeds has largest W and every speed >=W/R (R>=1), and the incoming safe window has length >=1/W, then apply the theorem inside a subwindow of exactly one fastest period. The outgoing guaranteed length is
   (1-2hfR)/((f+1)W)
as long as 2hfR<1. For h=1/14, two-runner blocks can be as wide as R<7/2, three-runner blocks R<7/3, four-runner blocks R<7/4. This is offset-robust; no coprimality is needed. Arbitrarily many blocks can be peeled whenever the next block maximum W' obeys
  W'/W >= (f+1)/(1-2hfR)
for the preceding block, because its incoming guaranteed width then contains a full fastest period of the next block. The initial gate is simply a core-safe window of length 1/W or more. Blocks with closer scales than the condition remain the actual middle-strip task.

For arbitrary L one can choose the largest admissible subwindow L'=min(L,1/W), hence use
  max(0,min(L,1/W)-sum ell_i)/(f+1)
as a universal block map. Dynamic programming over consecutive block partitions of ascending speeds chooses the best guarantee among such block certificates: each map is monotone, so retain only the largest current safe width at each prefix. This does not pretend to compute the true maximum safe width outside the one-period regime.

Three archive lenses: [nested Ferrers spans](https://github.com/eliottcassidy2000/math/commit/252b28ce157e115c135196e14d8f21d4d309c826), [interleaved boundary gaps](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [source padding / boundary spectators](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). This is a sharp local interval theorem strengthening the drag step where the actual core window is known. It does not prove the archived second-value induction or LRC generally.
