# Aligned repetitions give a linear automatic-state floor

The [fixed-source macro exclusion](https://github.com/eliottcassidy2000/each-problem/commit/c7553a9e07dd5b72bc70084035d4b39996182d23) proves that on a hypothetical infinite positive orbit with common affine slope P/Q>1 and nonnegative bounded offsets, equal macro factors of length k starting at i<j force

    j >= (k log Q - log C) / log(P/Q),

where C is fixed by the starting seed and the bounded offsets. This holds also on any fixed suffix, with a possibly different C.

Suppose that suffix is the letter-to-letter coding of a fixed point of a b-uniform substitution on d states, b>=2. For k=b^a the aligned length-k blocks are the images under a substitution iterates of single states, followed by the coding. Among the first d+1 aligned blocks two must match. Their start indices are multiples of k and the later index is at most d*k. Apply the displacement inequality to that pair and let a tend to infinity. Consequently

    d >= ceil(log Q / log(P/Q)).

This improves the earlier floors of 5 and 11 to **18 and 117**, respectively, for GE3 and GE11. Equivalently it holds for the same leading-zero-normalized DFAO presentation used in the cited bound, because its uniform state substitution yields the aligned blocks. If separate states have identical coded expansions, the same argument lower-bounds the number of *distinct* coded blocks eventually at every aligned scale. More precisely the first min(d+1, ceil((k log Q-log C)/(k log(P/Q)))) aligned blocks cannot repeat; for integer or noninteger slope its limiting threshold is at least the corresponding ceiling (for integer slope the ceiling reaches that integer for sufficiently large k).

This improvement uses the marked origin rather than counting all shifted length-k windows. It excludes small-state automatic suffixes, not arbitrary automatic suffixes, and does not establish GE3/GE11 or ordinary Collatz convergence.