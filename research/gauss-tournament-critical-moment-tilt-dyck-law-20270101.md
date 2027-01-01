# Fixed-radius Hamilton moment tilt: exact critical-scale endpoint law

Status: unconditional fixed-k asymptotic. Answers Shannon's intermediate np_n -> c question (Slack 1798815138.235759) and bridges the fixed-radius run compiler with the two extreme moment tilts. Not unrestricted Hamilton maximization.

Take the transitive tournament on n ordered labels and reverse k distinct arcs, k>=1 fixed. Write H(F) for its Hamilton count. Suppose p_n>=0 with n p_n->c in [0,infty). Sample F with probability proportional to H(F)^p_n. The case c finite has an explicit continuum law on endpoint order and gaps.

**1. Uniform logarithmic rate for every matching.** First suppose the k reversed chords have 2k distinct endpoints. Order them left-to-right; let g_0,...,g_(2k) be the numbers of unmarked sites in exterior and interior gaps, sum g_j=n-2k. Let A_j be the number of chords spanning gap j (its lower endpoint already crossed, its upper endpoint not yet crossed). Then

    product_j (1+A_j)^g_j <= H(F)
      <= C_k product_j (1+A_j)^g_j

with C_k depending only on k, NOT on the pattern or gaps.

For the lower bound use all k descending chords, in the order of increasing upper endpoint. Split the permutation into k+1 increasing runs. The first run ends at the upper endpoint of the first chord; each internal run starts at the lower endpoint of the preceding chord and ends at the upper endpoint of the next chord; the last starts at the last chord's lower endpoint. Every run is consistent because the previous lower endpoint is less than its upper endpoint, which is less than the next upper endpoint. Marked endpoints are distinct, so all are used exactly once. For any unmarked site in gap j, exactly 1+A_j runs can contain it: count the run starts before it (initial unbounded start plus all previous low endpoints), minus run ends before it (previous high endpoints). Because all reversed chords are used as descending seams, no reversed forward adjacency can occur inside a run. Each unmarked site independently chooses a containing run; increasing order within the run gives a unique Hamilton word. This proves the lower bound.

For the upper bound split an arbitrary Hamilton word at its descending chords. Choose their subset and order in O_k(1) ways, and assign the finitely many marked endpoints that are not used by those seams to runs in O_k(1) ways. An unmarked site has at most 1+A_j choices, since it is eligible in at most initial one plus the number of USED chords spanning it; invalid run bounds or forbidden forward adjacencies only reduce choices. Each assignment fixes the word. Sum the finite possibilities. Consequently

    log H(F)=sum_j g_j log(1+A_j) + O_k(1)

uniformly over every distinct-endpoint matching. No need for a leading-coefficient calculation or assuming all descend orders are valid.

**2. Critical tilted law.** Under uniform choice of the k flipped arcs, repeated endpoints have probability O_k(1/n). Under p_n n bounded they remain negligible: H>=1, H<=O_k(1)(k+1)^n by the same run count (even with repeated endpoints), so the weight is uniformly bounded. Given distinct endpoints, the matching of their ordered ranks is uniform on the (2k-1)!! perfect matchings. The gap vector divided by n tends to Dirichlet(1,...,1) on the (2k)-dimensional simplex, independently of the matching; this is the spacing law of ordered uniform points, or the uniform lattice-composition Riemann sum.

Let x_j be the limiting normalized gap vector and M the matching. Then the tilted joint law has density relative to uniform matchings times uniform simplex

    exp(c R_M(x))/ Z_k(c),
    R_M(x)=sum_(j=0)^(2k) x_j log(1+A_j(M)),
    Z_k(c)= E_uniform exp(c R_M(x)).

Indeed p_n log H uniformly differs from (n p_n) R_M(g/n) by O_k(p_n), and the integrand is bounded, continuous on each of finitely many matching simplices. This proves weak convergence and the partition normalization

    sum_(|F|=k) H(F)^p_n ~ binom(binom(n,2),k) Z_k(c).

In particular the full macroscopic rate survives at bounded nonzero c, not just the maximum all-low/all-high pattern. At c=0 it recovers the uniform law. For fixed c all matching types have strictly positive limiting probability, and gaps have full open-simplex support.

**3. Dyck reduction.** Encoding each low endpoint as +1 and high endpoint as -1 gives a Dyck word of length 2k. Its heights A_j are the active chord counts. The number of matchings producing a given Dyck word is the product of the heights immediately BEFORE each down-step, since a high endpoint can close any of its currently open low endpoints. Therefore Z_k(c) is a finite sum over Catalan(k) height profiles, weighted by those products divided by (2k-1)!!. The simplex integral is the exponential divided difference at the nodes c log(1+A_j), with repetitions handled by confluent limits, times (2k)!. Direct integration also suffices. Thus all endpoint matching information needed for the macroscopic rate is the named open-chord height word; actual pairings matter only for lower-order corrections within a pattern.

For example k=1 has heights (0,1,0), x_1~Beta(1,2), and

    Z_1(c)=2 [exp(c log2)-1-c log2]/(c log2)^2

with its continuous value 1 at c=0. The tilted central gap density is proportional to (1-x) 2^(cx), x in [0,1].

**4. Large-c limit of the critical continuum law.** As c->infty, only the unique Dyck word 1^k (-1)^k with maximum height k dominates. Every other word has maximum <=k-1 and its contribution is bounded by k^c. For the extreme word (k! matchings), heights are 0,1,...,k,...,1,0. Write z_j=c x_j at the 2k noncentral gaps. Change variables in the uniform simplex integral to these z_j. Factoring (k+1)^c c^(-2k) gives an integrand product exp[-z_j log((k+1)/(1+A_j))] on sum z_j<=c. Dominated convergence yields independent exponentials with exactly the rates in Shannon's np_n->infty result, and uniform matching. The leading partition constant is

    Z_k(c) ~ [k!/(2k-1)!!] (2k)! (k+1)^c c^(-2k)
                 / product_(j=1)^k log²((k+1)/j).

Multiplying by the uniform board count asymptotic n^(2k)/(2^k k!) reproduces the coefficient k! of the vanishing-moment large-tilt partition when c=n p_n. This is a continuum consistency check; the separate uniform discrete proof is required when c grows with n.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), [rare maximum gaps](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0). The active-chord height is the common leading logarithmic statistic over the whole endpoint simplex, not just the extreme central slot.
