# S91h: odds composition is not binomial pooling

The [FormalRank code](https://github.com/eliottcassidy2000/math/commit/976210d2c9a433a49a494f59291ad67765a502fb) adds atanh((w−l)/(w+l)) for each input call. When both counts are positive this term is ½ln(w/l). Multiplying odds from separately modeled likelihood ratios can be valid; multiplying empirical win/loss ratios from repeated batches is not the same as pooling counts for a common pair parameter.

Literal ranking counterexample with two items: add batches (100 wins,90 losses) and (1 win,2 losses) for A against B. Summed odds are (100/90)(1/2)=5/9<1, while pooled odds (101/92)>1. Thus the dataset yields opposite rankings depending on batching; no clipped endpoint is used. With a single pair and both outcomes observed, the Bradley–Terry maximum likelihood comparison uses exactly the pooled odds, hence cannot agree with both presentations.

An exact condition for raw pair log-odds to define a global potential is zero sum around every cycle of the comparison graph: choose a root and integrate along paths, using cycle sums to check path independence. On a complete graph triangles suffice by subdividing any cycle with chords from one vertex. In general the spanning-tree fundamental cycles suffice. Summing a score per item is a different operation unless the chosen sampling model and graph permit that shortcut.

The [mirror compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798288135278099) succeeds precisely because it conditions on the literal boundary histories before combining them; it does not validate independent pooling here. No inference about empirical calibration or Gilbreath follows.
