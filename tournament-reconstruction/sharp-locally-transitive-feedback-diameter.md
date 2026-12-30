# Sharp distance to transitivity in the switching-transitive stratum

For locally transitive (equivalently switching-transitive) tournaments on n≥2 vertices, the largest minimum feedback-arc count is
- n=2m+1: m(m+1)/2;
- n=2m with m odd: (m²−1)/2;
- n=2m with m even: m²/2−1.

In a fixed labelled transitive gauge the numbers of extremizing binary sign words are respectively 2, 4 and 2^(m/2+2). These are counts of physical words, not unlabelled tournament counts.

Use [Rajkumar, Veerathu and Mir, Theorem 7](https://arxiv.org/pdf/2110.05188), the round-cut theorem underlying the [group's sign-word transport discussion](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e). In a sign word b, the round order reads the zero positions in index order then the one positions in index order. Its feedback count C(b) is the number of 01 pairs in index order. The antiperiodic rotation R moves the first bit to the last and complements it; its 2n iterates traverse every round cut, allowing repetition. For example put original positions at increasing angles in one semicircle, and opposite signs at their antipodes; successive gauge rotations cross each original direction and its antipode in that order. Hence the exact feedback distance is min_j C(R^j b). At weight k, C(b)+C(R^n b)=k(n−k), since R^n complements all bits. A leading 0 changes (k,C) to (k+1,C+n−1−2k); a leading 1 changes it to (k−1,C).

## Odd order

The complement sum gives the upper bound m(m+1)/2. If the minimum attains it, every weight must be m or m+1, so leading bits alternate. Conversely these two alternating words have constant C by the updates, with value given by the complement sum.

## Even order

The complement bound gives floor(m²/2). If m is even this cannot be attained: equality would force k=m at every gauge, but each rotation changes weight by one. Denote the asserted bound by K. At any word attaining K, k(2m−k)≥2K forces |k−m|≤1. The gauges of weight m therefore occur at exactly one parity of rotation indices. Between successive such gauges there is a two-step excursion to m+1 or m−1. Call their cost changes η=−1 and +1 respectively. The intermediate cost equals one of the endpoint costs, so the minimum is attained on an m-weight gauge. In one full sweep of original indices, each excursion uses a physical 01 or 10 pair; the next m excursions have their signs negated by R^n. Conversely any length-m excursion string extended antiperiodically produces exactly one physical word for each of the two choices of middle parity. To see this directly start at a middle gauge and expand − as 01 and + as 10; its weight is m, and the opposite parity just rotates this gauge back one step.

In middle gauges the costs are paired with complements about m²/2. The even-order distance therefore reaches K exactly when the range of the excursion walk is at most one for odd m, or at most two for even m. Range one forces the two alternating excursion strings, compatible exactly with antiperiodic extension for odd m. The two middle parities give four words.

For even m a range-two walk stays on three consecutive levels. Every other visit is to the middle level (with the offset determined by parity). Thus steps can be paired into opposite signs on one of the two offsets. Conversely such pairing gives range at most two. The two offsets cannot both hold, because that would make the excursion word alternating, which cannot extend antiperiodically with even m. For each offset there are 2^(m/2) assignments: the m indices modulo the antiperiod pair admit m/2 independent pairs, including the pair straddling the phase boundary if present (then the imposed minus on the extended word is retained). Multiplying by two offsets and two choices of middle parity gives 2^(m/2+2). These words attain the claimed bound.

Independent exhaustive scans of all binary words through n=15 reproduce the three maxima and exact counts. The distance is to the transitive class only and not the diameter between arbitrary locally transitive tournaments or the full metagraph.
