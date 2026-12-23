# S306: exact parity-frequency spectrum inside the slope survivor

[Pinned slope-survivor language](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session306_relative_isolators_20261113/COLLATZ_LANGUAGE.md).

Put p=log₃2. Among 2-adic integers whose ordinary plus shortcut parity counts satisfy S_j≥pj at every prefix, the fiber with limiting odd-step frequency q has Hausdorff dimension h₂(q) for each p≤q≤1, and is empty below p. This answers the frequency-conditioned question, rather than only maximizing over the entire survivor set.

**Upper bound.** For any tolerance ε>0, all sufficiently long prefixes of a specified point have relative weight in [q−ε,q+ε]. At depth n the number of those prefixes is at most (n+1)2^(n max h₂(u)) over the interval. Use the parity-cylinder isometry and let ε decrease to zero.

**Lower bound.** At level m, use words with exactly ceil(qm) ones, retaining the words whose partial sums stay above the straight segment of that slope. Rotating a balanced-mass word at a minimum of its deviation gives one good word per rotation orbit, so at least binom(m,ceil(qm))/m choices survive. Concatenate independent uniform choices with lengths m=1,2,3,…; every partial prefix stays above p because each block does. The limiting frequency is q: after t complete blocks the rounding error is at most t, while total length is t(t+1)/2; an unfinished block has only O(t) letters. A cylinder ending after t complete blocks has mass at most the reciprocal product of their alphabet sizes. Stirling gives log₂ of that product = h₂(q)t(t+1)/2+o(t²), while the unfinished block is negligible. For every exponent below h₂(q), this yields a uniform cylinder mass bound and hence the lower dimension bound. For q=1 the all-ones word supplies the nonempty zero-dimensional endpoint.

As in S306, this is a statement about the affine prefix slope on a 2-adic coding space. Positive ordinary integer orbits are not supplied by concatenating the blocks; neither does a slope below one alone certify height descent at a particular small integer.
