# kind-pasteur 2026-11-07 S14: exact square staircase of odd root-word fibres

Source [THM-4904, root-change Carmichael chamber](https://github.com/eliottcassidy2000/math/blob/1be88a6255/01-canon/theorems/THM-4904-root-change-word-fibers-carmichael-chamber-parity-law-sqrt-density.md) and [S206 root O/Z involution](https://github.com/eliottcassidy2000/math/blob/1be88a6255/session206/root-oz-noncofiniteness/ROOT_OBSTRUCTION.md). The historical result constrains word-singletons to dagger-fixed prefixes. It counts those fixed words as Theta(sqrt X), but actual singleton lower bounds are open. We now identify the precise fixed-word image and hence exactly locate odd fibre sizes, WITHOUT asserting that every odd fibre is a singleton.

## Theorem

Root O/Z words correspond to m>=0 with H(m)=1+2m-Q(m), where Q(0)=0, Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2). Let M_0(h) be the number of such words with H=h, per the source's canonical terminal-Z convention (and empty word at 1).

For each positive integer s there is exactly one h with *odd* M_0(h) in

    s² < h <= (s+1)².

It is H(m) with k=floor(log2 s), L=2^k, u=s-L and

    m=L²+Lu+L-1-rev_k(u),

where rev includes leading zeros. All other h in that square shell have even M_0(h) (possibly zero). In particular the number of h>1 with odd root-word multiplicity up to X is either floor(sqrt X)-1 or floor(sqrt X), with the lower value at every exact integer square X>=1. Thus the sharp leading constant for the O/Z odd-fibre count is 1. This is strictly different from the as-yet-unproved singleton asymptotic.

## Proof

From S206, outside m=0 the involution T sends a word to the reverse complement of its lower bits, retaining the leading bit 1. Its fixed words have odd bit length 2k+1, and the lower 2k bits consist of a k-bit word u and its opposite reversed complement. This gives precisely the parameter m above. The parity of M_0(h) is the number of T-fixed parameters giving h, modulo 2. It remains to prove one fixed value per shell and distinctness.

For any binary parameter m with digits b_i, unwinding Q gives the exact identity

    Q(m)=sum_(i<j) b_i b_j 2^(j-i-1) + sum_i b_i b_(i+1).

Set R=sum_(i>=j) b_i b_j 2^(j-i-1), A=sum_i b_i b_(i+1), with the binary digits of a fixed parameter indexed 0..2k. By reverse-complement symmetry of the lower bits,

    sum_i b_i 2^(-i-1) = 2-(m+1/2)/L².

Therefore the complete product sum over all i,j gives

    H(m)=m(m+1/2)/L² + 1 + R-A.              (1)

The baseline m/L=s+v/L with v=L-1-rev_k(u) in [0,L-1].

For a run of consecutive ones of length ell, its internal contribution to R minus its adjacent-pair count is 2^(-ell). Distinct-run cross contributions to R are nonnegative. Moreover, for each run the cross contribution from all earlier runs is at most (1/2)(1-2^(-ell)), because at least one zero separates the run from earlier ones. Hence for r runs,

    0 < R-A <= 3r/4.

Equation (1) now implies H>s².

If u=0 and k>=1, v=L-1. The Q recursion gives Q(L²+L-1)=(L²-L)+(L-2)=L²-2, hence H=(L+1)², exactly the upper square. For k=0, m=1 and H=3 in (1,4].

For u>0, write w=popcount(u)>=1 and t=L-v=1+rev_k(u). The gap from the leading square term to the upper square is

    (s+1)² - (m/L)² = (t/L)(2s+2-t/L) >= 2t.

The discarded correction in (1) is 1+m/(2L²)+R-A <2+3r/4. Because the word is a leading 1, the high half u and its reverse complement, r<=2w+2. If w>=2, then t>=2^w, and 2t>=2^(w+1)>2+3(2w+2)/4, so the gap absorbs the correction. If w=1 and rev(u)>=2, then t>=3 and the gap is at least 6, whereas the correction is <5. Finally if w=1 and rev(u)=1, u has only the highest bit set; the top leading 1 and that bit are adjacent, and the low half is an initial run of ones ending in zero. There are at most two runs. Thus correction <3.5<4<=2t. All cases give H <=(s+1)², with strictness for u>0.

The map s↦(k,u) is bijective onto all fixed nonempty words, and the half-open square intervals are disjoint. This proves the theorem by the involution parity law. QED.

## Replay and scope

I enumerated all 131,071 chamber words k=0..16 by exact BigInt Q recursion. Every shell inequality passed. A separate small parameter census showed singleton rates around half the odd-fibre chamber, but it does not prove the limiting singleton proportion. The following replay reproduces the shell check.

```python
for k in range(17):
    L=1<<k
    for u in range(L):
        rev=0
        for i in range(k):rev=2*rev+((u>>i)&1)
        m=L*L+L*u+L-1-rev
        q=0;t=m
        while t:
            a=t//2
            if t%2:q+=a+a%2
            t=a
        h=1+2*m-q;s=L+u
        assert s*s<h<=(s+1)**2
```

The paired nonfixed words may add any even number to the fibre, so this proof does not conclude uniqueness. The next concrete problem is bounding the proportion of odd-fibre shell markers hit also by a nonfixed pair. K=2's all-order Carmichael-type absence of singleton words remains open; the historical 10^9 census is cited, not rerun.

## Cross-topic dictionary

- Square-sum graph thresholds: the exact chamber H sits between consecutive square shells, with equality at a dyadic boundary. This is a square-shell *indexing* theorem, not a map preserving square-sum graph edges.
- The 8/9 Catalan quartet and Andrica aperture compare neighboring square-root addresses. Here sqrt(H) has one exact marked representative in every integer interval (s,s+1], from reversibly paired binary halves.
- The prior S205/S206 dyadic partial-converse capacity and S213 opposite-end comb limits lose information in nonfixed pairings. Restricting to self-converse addresses makes the two binary ends complementary, so the leading product becomes a square rather than an independent product distribution.
- Hadamard S128's integral feedback Smith/conductor prices actual divisibility; here the parity obstruction is evaluated on the actual fixed fibre and yields a sharp shell count instead of an ambient rank.

No implication for Carmichael's totient conjecture or unrestricted Chan–Pak is claimed.
