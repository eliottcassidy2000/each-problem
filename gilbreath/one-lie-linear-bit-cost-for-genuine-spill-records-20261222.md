# Exact XOR certificate cost for a binary-tail spill

## Scope

A specific genuine input has a binary spill interval of length n and weight exactly w. The certificate must distinguish that input from all parity completions with interval weight below w. The unknown raw gap parity coordinates in the interval's backward cone are unconstrained except for the fixed earlier prefix. A query returns one affine binary form in raw gap parity. We do not assume that these arbitrary parity completions arise from consecutive primes or that every completion can realize a bounded integer edge. Thus this is a lower bound in the stated free parity model, not a prime-only information bound.

For the two genuine record intervals, w=59 and w=67, from the [million-gap census](genuine-million-gap-pascal-tail-spill-census-20261222.md) and [four-million-gap extension](https://github.com/eliottcassidy2000/math/blob/aca402bf0fc127fb80f9c47e0b4cbb31e425be40/research/erdos-gilbreath-genuine-four-million-parity-tail-record-and-sliced-reed-muller-cooling.md). Both intervals end when their last required one has been consumed.

## Exact bounds

The right-edge Pascal matrix from successive backwards raw half-gap bits to successive depths is lower triangular with unit diagonal. On any contiguous interval, freeze earlier bits and vary just the matching raw coordinates; every interval word remains possible. All raw XOR readouts restrict to affine forms on this subspace. This includes raw indexed endpoint-color bits, which differ from half-gap bits by invertible binary integration after fixing an anchor.

With t noiseless queries, even chosen adaptively, freeze the sequence of queries along the true transcript. The linear syndrome of the true word is a sum of its columns. Linear elimination rewrites it as a sum of at most t columns, so there is a completion with weight ≤t and the same transcript (and therefore the same adaptive choices). If t<w, this falsifies the certificate. Reading w named interval ones attains w.

For a fixed bank tolerating one wrong answer on either truth class, restrict to removing nonempty subsets of the actual w-element support. These are all bad. Thus every nonzero word in the image of the supported variation must have response weight at least three; two radius-one answer balls otherwise overlap. The response restricted to that support is consequently a binary linear code of dimension w, length t, distance at least three. The sphere bound is 2^w(1+t)≤2^t. It is sharp using shortened Hamming parity checks applied to the w named ones: take the smallest r with w+r≤2^r−1, and a parity-check matrix with w+r distinct nonzero r-bit columns, including an identity block. Any negative input changes at least one named one, so the same distance guarantee holds even if it also changes previously zero positions.

The two exact fixed one-error costs are therefore 66 and 74. These are costs in bits, not counts of higher-level derivative, rank or slice receipts. Such receipts may use many parities or additional structural assumptions. This extends the older [small Pascal plateau code](https://github.com/eliottcassidy2000/math/blob/37efc0436f900e0cd65a18e0c191e5a46b4da527/research/erdos-gilbreath-hamming-bank-minimum-raw-incidence.md), but does not optimize the raw fan-in of a bit query.

[Slack discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1797931531921849).
