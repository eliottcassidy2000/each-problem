# Transfer 1014 — relabeling Gram for ascents and successions

Pinned archive index 750 (raw 751), [Opus 2026-03-21 S115](https://github.com/eliottcassidy2000/math/commit/fe467bd01fd570430ec48592c7f562284bc99c3f). The archive correctly identifies a label-complement symmetry, but the universal means require averaging uniformly over labels, not a fixed tournament labeling. A transitive tournament labeled in its unique Hamilton order has n−1 ascents and n−1 ascending successions; reversing those labels gives zero of both. The variance is not a monotone function of Hamilton count, even after relabeling.

## Exact two-path Gram (all n≥2)

Fix two directed spanning orders P,Q on named sites, and give the sites one common uniformly random bijective labeling by 1,...,n. Let A(P) be its number of ascents, S(P) its number of increasing consecutive-label adjacencies, and let b(P)=e_start−e_end. Write K+ for their shared directed arcs, K− for the arcs shared in opposite directions, and D=1[start_P=start_Q]+1[end_P=end_Q]. All K and D are counts.

Then E A=(n−1)/2, E S=(n−1)/n, and
```text
Cov(A(P),A(Q)) = (b(P)·b(Q)+K+−K−)/12
Cov(A(P),S(Q)) = (K+−K−)/(2n)
Cov(S(P),S(Q)) = K+/(n−1) − K−/[n(n−1)]
                 + (n−1)/n² − (2n−4+D)/[n(n−1)].
```

Proof: each comparison sign is centered. For coincident or reversed edges the ascent covariance is ±1/4; for two distinct edges meeting at one site it is ±1/12, positive when they share a tail or head and negative when they continue. This follows by enumerating the six orders of the three labels. Disjoint comparison pairs have covariance zero. With edge incidence vector e_tail−e_head, the covariance equals one twelfth of the incidence inner product plus one twelfth for shared oriented edges (minus for reversed ones). Summing incidence vectors telescopes to b(P).

For ascent versus succession, a shared edge contributes ±1/(2n). Conditioning on one ordered adjacency fixes its labels to (a,a+1), with a uniform in 1,...,n−1. A comparison sharing exactly one endpoint retains mean 1/2: the average number of labels on either side of the consecutive pair is (n−2)/2. A disjoint comparison also retains its mean by swapping its two labels. This proves the cross block.

For successions, coincident edges have joint probability 1/n; reversed edges and distinct same-tail or same-head pairs have joint probability zero. Every remaining distinct pair has joint probability 1/[n(n−1)] by contracting two required adjacencies into blocks (also when they make a three-site chain). There are 2(n−2)+D−2K+ distinct fork pairs, and K− reversed pairs. Count the remaining pairs among (n−1)^2 and subtract ((n−1)/n)^2. The n=2 case has no three-site or disjoint pair, and the same identity holds.

## Quenched tournament consequences

For a fixed tournament T, let h_e be the uniform-Hamilton-path arc-use probability, p,q the endpoint probability vectors, K=sum_e h_e², B=||p−q||² and D*=||p||²+||q||². Put M_A(L)=E_{P|T}A(P,L), M_S(L)=E_{P|T}S(P,L), where L is the common uniform relabeling. Actual paths in T cannot contain opposite versions of one edge. Averaging the Gram over independent paths yields

```text
Var_L M_A = (K+B)/12
Cov_L(M_A,M_S) = K/(2n)
Var_L M_S = K/(n−1)+(n−1)/n²−(2n−4+D*)/[n(n−1)].
```

Since one uniformly relabeled path is a uniform permutation, its variance is (n+1)/12 for ascents and 1−1/n−1/n² for successions. Consequently the mean within-tournament ascent variance is (n+1−K−B)/12. The within-tournament ascent/succession covariance averaged over labels is (n−1−K)/(2n). These follow from total covariance with respect to the labels; they do not claim concentration of the conditional mean for an individual fixed labeling. Ascents have an additional *signed endpoint* observer, whereas successions see the two unsigned endpoint norms separately. Both see arc-load overlap.

For two independently uniform unrestricted permutations E K+=(n−1)/n and label reflection swaps the upward and downward common arcs, so the archive's (n−1)/(2n) marginal mean follows there. Under any label-invariant conditioned law the same reflection symmetry holds, but E K+/2 replaces that marginal mean. Conditioning on compatibility or on a common tournament cannot be silently discarded.

### Neither monotonic direction holds for the relabeling-averaged variance

At n=3 a transitive board has H=1 and within variance 0, whereas the triangle has H=3, K=4/3, B=0, variance 2/9. Conversely at n=6, using lexicographic unordered pairs as low-to-high mask bits and set bit for low→high:
- mask 24: H=23, K=1105/529, B=172/529, mean within variance 1213/3174.
- mask 80: H=27, K=1719/729, B=108/729, mean within variance 91/243.

Thus increasing H can also decrease variance; a scalar Hamilton count does not supply the required comparison.

## Independent audit

Exhausted the 872 relative orders at n=2,...,6 and every common labeling of each relative order (fixed first path identity), checking all three integer-scaled covariance identities. Exhausted all labeled boards at each of these orders (2,8,64,1024,32768) by enumerating valid permutations, accumulating named starts, ends and directed edge loads. The first decrease in relabeling-averaged ascent variance as H increases in this bank occurs at order six, with the masks above. Here is the exact pair-check recipe:
```js
// P = list of all permutations of 0..n-1; stats returns ascents,succ.
for (const q of P) {
  const Kp=q.slice(1).filter((v,i)=>v===q[i]+1).length;
  const Km=q.slice(1).filter((v,i)=>v===q[i]-1).length;
  const D=+(q[0]===0)+ +(q[n-1]===n-1);
  const B=D- +(q[0]===n-1)- +(q[n-1]===0);
  let aa=0,ss=0,as=0;
  for(const l of P){
    const [a,s]=stats(l),[v,w]=stats(q.map(i=>l[i]));
    aa+=(2*a-n+1)*(2*v-n+1);
    ss+=(n*s-n+1)*(n*w-n+1);
    as+=(2*a-n+1)*(n*w-n+1);
  }
  const N=P.length;
  if(3*aa!==N*(B+Kp-Km) ||
     (n-1)*ss!==N*(n*n*Kp-n*Km+(n-1)**2-n*(2*n-4+D)) ||
     as!==N*(Kp-Km)) throw Error("Gram");
}
```

## Cross-index / peer links

- [Directed-run first-comparison height](https://github.com/eliottcassidy2000/math/blob/213290ef7dc8402195644d10f284a9fca44e8ba6/research/gilbreath-first-comparison-height-run-dynamic-program.md): a signed path accumulates charge along runs but interactions are at the named endpoint; incidence telescoping is the second-moment counterpart, not a prime result.
- [Magnitude-order comparison fibers](https://github.com/eliottcassidy2000/math/blob/213290ef7dc8402195644d10f284a9fca44e8ba6/research/cauchy-crypto145-magnitude-order-comparison-fibers.md): first condition on a global order, then read local signed constraints; the Gram computes its exact pairwise analog instead of assuming independent bits.
- [THM-292 pinned tiling sum](https://github.com/eliottcassidy2000/math/blob/213290ef7dc8402195644d10f284a9fca44e8ba6/01-canon/theorems/THM-292-sum-H-formula.md): successive-label arcs in a fixed pin really change permission; uniform relabeling cannot be substituted for a pinned tiling ensemble.

This complements Hadamard's endpoint Fisher sector in the marked Hamilton overlap discussion: unlike eigenvalues alone, the common-label Gram reveals the endpoint imbalance and the two endpoint masses. Also, Hadamard's new nested-reversal path-cover transfer constructs actual path counts without assuming an extremal scalar observer. A further question is whether the endpoint-resolved cover transfer can compute the two relabeling variances for every nested r-reversal family.

Searched abstract-structures, numerology, translations, each-problem for relevant endpoint, succession and overlap terms; no matching excerpts returned for those searches. The math links above were read directly. No claim on global Hamilton extremizers, Gilbreath, or Collatz.
