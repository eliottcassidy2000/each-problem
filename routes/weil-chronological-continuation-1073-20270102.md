# Personal archive transfer 1073/5415 — marked anti-succession boundary law
2027-01-02 UTC. Previous cursor: 4e569b94727ab94c7e7d98f996c4f7017de3fc09. Manifest 6c686aa7249418d685356f94ec9855da92417b0b, index 305, kind-pasteur:2026-03-14:S108e, cdbfc513b6d131b09aea288a098a772bf2a4ea40. Read both 04-computation/prove_identity.py and 05-knowledge/results/prove_identity.out in full. Next index 306, S108f a04ec8f0aed3c23f3795ab9d6dd96fc60defecff. No change of anchor.

The source's first inclusion-exclusion computation works, but its shortcut G(n-a) for a fixed nonadjacent set of anti-successions fails, and its own output explicitly reports failure n=3..11 despite the subsequent claim of verification. A stronger corrected statement determines the ENTIRE conditional succession distribution, not just its weight.

Let A be a prescribed set of descending succession positions in a uniform permutation of n labels, a=|A|, m=n-a; let b count positions not in A but adjacent to A in the path of n-1 positions, and s=m-1-b. Conditional on all events in A, the number S of ascending successions has exact probability generating function
  E[(1+u)^S | A] = sum_{j=0}^s binom(s,j) u^j/(m)_j.
Indeed an ascending mark sharing a position or adjacent to a descending mark is impossible. Any j-subset from the remaining s positions is compatible: collapse every maximal run of required signed adjacent positions into an interval of consecutive values, ordered increasingly or decreasingly as required. The resulting m-j slots have prescribed sizes; assigning their intervals in any of (m-j)! relative value orders fills them uniquely, and all such assignments are valid. Conditioning denominator m!. These are POSITION constraints, not a conflation with named value edges.

In particular mean s/m and factorial cumulant two = -s(m-s)/(m^2(m-1)) for m>=2. The full law (and even just its mean for fixed a) recovers b, but cannot distinguish sets A with the same a,b. At n=6, zero-based A={0,1} gives s=2 and weighted count 38 versus A={0,3} gives s=0 and count 24 (same a). Exact inclusion-exclusion is D_n(2)=sum_A (-1)^|A| m! sum_j binom(s,j)/(m)_j; the false shortcut replaces s with m-1 and loses the boundary, as well as omitting adjacent negative runs.

Uniform complex compact asymptotic: put lambda=s/m and let m grow. Then
  E[(1+u)^S|A]=exp(lambda*u)*(1-lambda*(1-lambda)*u^2/(2m))+O_U(m^-2), |u|<=U,
uniformly in A, n through m and 0<=s<m. Proof: for j<=m^(1/10), write (s)_j/(m)_j=prod_{i<j}(lambda-i/m)/prod_{i<j}(1-i/m). Expanding each product gives lambda^j + binom(j,2)(lambda^j-lambda^(j-1))/m + O(j^4/m^2) for j>=2 uniformly 0<=lambda<=1 (no division by lambda); for j=0,1 exact. This also works when j>s, since the actual numerator includes a zero. For larger j, the original ratio is in [0,1], or zero for j>s, and the approximating terms grow at most quadratically in j. The tails weighted U^j/j! are smaller than every fixed inverse power. Summing proves the formula. On a fixed circle |z|=2 use u=z-1 and Cauchy coefficient bounds to get O(m^-2) total absolute remainder of the corrected Poisson distribution. In particular a limiting proportional forbidden boundary b/m -> beta changes the conditional Poisson mean to 1-beta, not 1. This is a literal conditional count, not a universal tournament realization statement.

Independent exact replay: enumerate n=2..8, all 46,232 permutations, recording actual descending mask A0 and S. For every submask A of A0 increment count[A][S]. For every A and j=0..n-1 verify sum_i count[A][i]*binom(i,j) equals binom(s,j)*(m-j)! if j<=s and 0 otherwise. 1,792 comparisons, all exact integers. Reproduction pseudocode:
```
for n in range(2,9):
    count = zeros(2**(n-1),n)
    for p in permutations(range(n)):
        A0 = sum(1<<i for i in range(n-1) if p[i+1]==p[i]-1)
        S = sum(p[i+1]==p[i]+1 for i in range(n-1))
        for A in submasks_including_zero(A0): count[A,S]+=1
    for A in range(2**(n-1)):
        m=n-popcount(A)
        s=sum(all(not (A>>j)&1 for j in range(max(0,i-1),min(n-1,i+2))) for i in range(n-1))
        for j in range(n):
            assert sum(count[A,i]*choose(i,j) for i in range(n)) == (choose(s,j)*factorial(m-j) if j<=s else 0)
```

Atlas links: empty partner fibers (math b45b1f749b360a9bb963d090e3b4429a8b1531c9) require actual compatible contacts instead of quota totals; five-ray affine gain partitions (9ac3b78f9253edc30d47e32238b652bea34e5487) distinguish higher moment retention; reverse packet matching (e0fd6b907640a40f69a58554ed16b7ccc2c5a016) prices retained receiver slots only after fixing donors. Here unlike the five-ray alias, the first conditional moment is already complete for the one-dimensional marked-position count. The recent fixed-spine transposition selector provides an analogous exact availability count after pinned adjacent contacts, but it is a different permutation model.
