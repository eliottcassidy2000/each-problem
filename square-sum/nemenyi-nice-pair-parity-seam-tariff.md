# Square-sum pair numeration: exact non-nice parity seam tariff

Archive opus Oct31 S69, [weak-B threshold and base-49 numeration](https://github.com/eliottcassidy2000/math/blob/a3cac9ae22056e8c667ed1a8e74e9aa456e59520/05-knowledge/results/ninja_pairs_square_sum_number_system_20261031.md). Its Gerbicz/session124 construction uses parity-compatible Hamilton paths on [1,m] and [1,m+1], scaled into alternating signed offset blocks. We quantify exactly what fails if the two paths are not nice. This is a coverage theorem on literal labels; successful splicing of block endpoints remains a separate requirement.

## General odd-square radix

Let R=2h+1 be an odd perfect square. Let P and Q be square-sum Hamilton paths on [1,m] and [1,m+1]. Define their positional signs sigma_P(v), sigma_Q(v)∈{−1,1}, alternating along each path, with the indexing convention fixed. At offset c∈[-h,h] lift each vertex to Rv+c sigma(v). Consecutive internal edges have unchanged scaled square sums, because their signs cancel and R is square.

We construct a candidate label multiset for N=Rm+h+d, 0≤d≤R−1: take a Q block precisely when its new vertex m+1 lies at most N; otherwise take a P block. Write C for the selected Q offsets. Its cardinality is d, because the possible new labels are Rm+h+1,...,Rm+3h+1, each exactly once as c varies. C is an end interval of d offsets in [-h,h] (left or right depending on sigma_Q(m+1)). No independent arbitrary choice of C is compatible with this exact target interval.

Let t=# {v≤m: sigma_P(v)≠sigma_Q(v)}.

**Theorem:** the candidate misses exactly t min(d,R−d) integers in [h+1,N] and duplicates exactly that many (each twice); there are no other multiplicity defects. The fixed initial labels 1,...,h are outside this block model. For a nice pair t=0 the lifted blocks cover [h+1,N] exactly. For a nonnice pair every interior residue d in 1,...,R−1 has a strictly positive defect.

Proof: the R labels associated with a single old vertex v lie in its private interval [Rv−h,Rv+h], disjoint from every other vertex interval. For agreeing signs its offsets are sigma_P(v)([-h,h]\C) and sigma_P(v)C, a partition. For differing signs the two sets instead combine as ([-h,h]\C) and −C, after a common sign relabeling. Missing offsets are C\(−C); duplicated offsets are (−C)\C. Their common size is d−|C∩(−C)|=min(d,R−d), since C is an end interval. Each m+1 label is selected correctly by construction, with no collision with earlier intervals. Summing proves the theorem.

For an arbitrary subset C rather than an end interval the exact defect is t|C\(−C)|; symmetric choices can hide mismatch, but most such choices give the wrong tail labels. This explains why mere block count fails to certify a genuine consecutive-order lift.

## Exact aggregate and optimal single-label repair toll

Across all R digit outputs, sum_d min(d,R−d)=h(h+1)=(R²−1)/4. The largest single-digit defect is h t. At R=49, h=24: total 600t missing labels across the 49 sibling outputs, average 600t/49, maximum 24t. At R=25 the corresponding numbers are 156t and 12t.

The number of substitutions of one label in the candidate multiset needed to obtain the required consecutive interval is exactly t min(d,R−d), since each substitution can repair at most one missing label and one duplicate. Arbitrarily replacing that many duplicates by missing labels attains it as a *multiset* repair. It does not certify that square-sum path edges survive those substitutions. In fact the original proof's parity requirement is precisely what avoids needing any such repairs before endpoint gluing.

There is also a sharp orientation tradeoff. If the permitted endpoint normalizations allow reversing the common sign convention of one input path, the mismatch count is t or m−t; the best literal coverage possible under those two choices therefore has toll min(t,m−t) min(d,R−d). A literal reversal only flips positional parity when the reversed path has even length; no free sign flip is asserted under fixed orientation endpoints.

## Reproduction

For an exhaustive label-only replay, take artificial sign maps (the proof does not need these to be actual square-sum paths), run every digit and all sign disagreements, and build the multiset directly. Separately use actual square-sum paths to test edge preservation. The theorem uses neither numerical sampling nor an assumption that arbitrary parity masks are realizable.

Three archive connections: S119 adjacent exponent pairs alter exactly one named intermediate prefix and leave total weight fixed; S117 fixed affine parity code needs distinct actual query labels; S109 nearest coherent Pisano lift has a minority-binomial edit tariff. This square-sum result is the literal multiplicity analogue: the reflected block offset must be matched before any root/endpoint proof can be trusted. The archive's sharp weak-B start at 42, terminal hole 39, and base-49 constructions are credited; no new threshold or global path existence result is claimed.
