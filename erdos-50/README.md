# Erdős #50: no finite positive derivative

[Exact formal statement](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/50.lean). For the asymptotic distribution of φ(n)/n, exclude a finite positive derivative at every address. Almost-everywhere singularity does not suffice.

[Exact lacunary obstructions](https://github.com/eliottcassidy2000/math/blob/d29d2ad7f83a550906e587a2f16651c78b4ff212/05-knowledge/results/conjectures_io_totient_lacunary_kernels_20261129/README.md) provide dense families excluded by one-sided spikes. [Truncated finite-prime criterion](https://github.com/eliottcassidy2000/math/blob/d29d2ad7f83a550906e587a2f16651c78b4ff212/05-knowledge/results/erdos50_sharp_tail_cutoff_erdos_20261210.md) makes candidate derivatives a same-address finite-packet question. [Signed conditional panel](one-sided-divergence-below-kernels.md) records a separate pointwise necessary inequality. Next target: combine local spike and low-density tests at the same address so that all residual points are covered.

## Full exponent-range reverse tangent transfer

[Fixed-power converse](https://github.com/eliottcassidy2000/math/commit/a393a108957bc0300f7f53fb5e0c3e6993e6291c). A flat tangent for any nonmonotone prefix schedule Y(M)≥M^α with α>30/43 is enough to recover the full tangent. [Elementary rate-free proof and rare-pattern transfer](https://github.com/eliottcassidy2000/math/commit/2b2cab93fb33a8f3c52d425b9619192939b34515). Neither excludes a tangent with positive slope. The next proof target is to contradict the truncated tangent directly.

## Reverse local transfer: truncated prefixes already suffice

[Fixed-power converse](https://github.com/eliottcassidy2000/math/commit/a393a108957bc0300f7f53fb5e0c3e6993e6291c). At any α>30/43, a flat tangent for prefixes through Y(M)≥M^α determines the tangent of the full distribution; the schedule need not be monotone. In the analytic step, charge only the endpoints of a single clipped prime interval. The resulting signed inverse contracts the local slope error. The [elementary rate-free route](https://github.com/eliottcassidy2000/math/commit/2b2cab93fb33a8f3c52d425b9619192939b34515) also handles rare finite tail patterns. Neither excludes a positive finite slope; the next test is to contradict the truncated tangent directly.
