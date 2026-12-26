# An exact silent-spectator capacity barrier for ordinary Collatz compilers

This is a restriction on a particular compiler interface, not a restriction on all universal computation. It extends [the periodic spectator shuttle bound](https://github.com/eliottcassidy2000/each-problem/commit/938765c395cdb59cacd4c64c2c801c5822ae30fd) to long NONPERIODIC silent segments. The S171 contextual code storage shows that a whole static profile can hide a payload indefinitely; ordinary Collatz's native parity observation has a different information budget.

Let T(n)=n/2 for even n, (3n+1)/2 for odd n. For any fixed h, the first h parities identify precisely the initial residue mod D=2^h (the classical parity-vector bijection; induction: adding 2^j changes the j-th iterate by an odd power of3 while preserving earlier parities). Let M distinct positive encodings lie in the interval [1,X], M<=X, and consider the length-h physical parity prefix of each. Write X=qD+r, 0<=r<D.

**Exact capacity.** The minimum possible number K of distinct length-h prefixes, over all M-element encoding sets in this interval, is the least k>=1 with

    k q + min(k,r) >= M,       k<=D.

Indeed r residue classes have capacity q+1, the rest capacity q. Any k chosen classes can hold at most the displayed number of positive integers; choosing the largest k classes achieves it, and the last class can be filled partially. For h large enough that D>=X, the formula becomes K=M exactly: every physical encoding is distinguished by its native first h parities. No dynamical convergence assumption is involved.

For a uniform payload on those M encodings, deterministic parity readout Y has Shannon information I(payload;Y)=H(Y). The maximal possible conditional entropy is achieved by packing the payload into classes in decreasing order of capacities, filling each except possibly the final one. This filling majorizes every possible count vector: the sum of its k largest entries is min(M,kq+min(k,r)), the upper bound for all feasible vectors. Hence Schur concavity of Shannon entropy gives the exact worst-case leakage via the histogram of the packed class sizes divided by M. In particular

    I(payload;Y) >= log_2 M - log_2 ceil(X/2^h).

When h>=ceil(log_2 X), no hidden payload survives in the parity trace. This is a lower bound on the *physical trace*, not on externally published output, and does not force any user of the computation to observe the trace.

**Nonperiodic silent-run compiler obstruction.** Suppose an injective compiler represents two or more different machine configurations by positive integer seeds <=2^B, and these configurations have the same first L logical instruction labels while the configurations remain distinct (a dormant tape bit, e.g. a counter decrementing without reading its spectator bit). Suppose the physical macrostep parity word including its length is a function only of that common instruction label and its elapsed logical context, not of the hidden payload, and each simulated step takes at least one shortcut step. Then the two compiled seeds have the same first L physical parity bits. If L>=B, the bijection above contradicts distinct seeds. This argument uses no logical or physical cycle. In particular it excludes polynomial-bit-length, payload-blind microcode for a binary counter that runs an exponential number of logical decrements before reading a dormant bit, even if every active counter configuration is different. It applies to any instructions with a shared trace of super-polynomial length, not just decrementing counters, and even if macro lengths vary with logical time.

A valid candidate compiler must therefore leak information about the dormant state into the physical trace, use at least L initial bits for the silent interval, or change the representation contract (e.g. a quotient encoding, adaptive payload-dependent macrosteps, or multiple tracks). The lower-bound proof does NOT forbid any of those escapes. In particular Turing completeness in itself does not require payload-blind native parity, so this is not a refutation of that hypothesis or of a Collatz counterexample.

The exact bound can be checked without iterating full trajectories: enumerate residue capacities and compare the formula for X up to 100, h up to 8, M<=X. Actual parity prefixes of each positive n may independently be checked against n mod 2^h. The derivation is elementary and works equally for 3n−1 on positive states. The sign does not enter the residue proof. The only arithmetic input is the odd branch multiplier and dyadic denominators.
