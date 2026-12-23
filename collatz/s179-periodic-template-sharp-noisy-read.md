# S179 — sharp finite noisy read horizon for the periodic Collatz template atlas

**Proved.** The result separates every rational periodic template center of bounded total valuation cost and gives a sharp error/erasure budget for a *consecutive shortcut-parity prefix*. It does not establish that any positive trajectory is eventually periodic or that a template selector is a common decreasing rank.

Source: [S179 periodic mismatch parser and local rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/collatz/RESULT.md); [authenticated affine compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/algorithms/RESEARCH.md). Prior [Shannon periodic-observer mismatch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/shannon-crypto-notes-015-periodic-observer-exact-mismatch.md) already establishes sharp distance over full least-common-multiple periods. The new assertion is a sharp prefix law *linear in the period ceiling*, not the CRT full-period law.

## Exact code and theorem

Fix B≥2. Encode each primitive marked valuation word w=(a_0,...,a_(L−1)), a_i≥1, with cost A=sum a_i≤B, by its shortcut parity word

    P(w)=1 0^(a_0−1) 1 0^(a_1−1) ... 1 0^(a_(L−1)−1).

The repeated parity word starts with 1, has least period A, and is in bijection with primitive binary words of length ≤B starting with 1. If a smaller binary period existed, the number and cyclic arrangement of ones in it would give a smaller valuation-word period; the converse is immediate.

Let T(n)=n/2 on even and (3n+1)/2 on odd 2-adic integers. For a fixed word, its affine map is (3^L n+C)/2^A, C positive odd. Its unique rational center is c=C/(2^A−3^L), an odd 2-adic integer. The same authenticated residue criterion from S179 works over the 2-adic integers, so the entire repeated parity word is the actual parity itinerary of c. Distinct centers correspond to distinct infinite tapes: if two 2-adic inputs have equal parity, their difference after one step is their old difference times an odd unit divided by two. Thus if x≠y have v2(x−y)=h, they agree for exactly h consecutive parity bits and differ at the next one.

**Theorem.** Let d_B(K) be the minimum Hamming distance between length-K prefixes of distinct marked template tapes.
- Zero-error identification is possible exactly when K≥2B−2. Equivalently, reduction of the template centers modulo 2^(2B−2) is injective, and one less raw dyadic precision bit cannot always distinguish them.
- For every k≥2, d_B(K)≥k if and only if K≥kB. Hence d_B(K)=floor(K/B) for K≥2B, and d_B(K)=1 for 2B−2≤K<2B.
- For e wrong parity bits and s erased parity bits at known positions, unique center identification is guaranteed exactly at K=2B−2 when 2e+s=0; otherwise at K=(2e+s+1)B. Longer prefixes are also sufficient. This is a consecutive, nonadaptive read budget and concerns errors in the **parity tape**, not errors in raw binary digits of n.

## Proof: two and three q-blocks suffice

Take different periodic binary tapes f,g of least periods p≤q≤B. We may start at any tick, not only zero. If p=q then each q-block has at least one disagreement, so the noisy claim follows directly. Suppose p<q. We first show that f,g cannot agree on 2q consecutive ticks and, more sharply, cannot agree on p+q−1 ticks.

If the first p+q−1 ticks agree, then f(i)=f(i+q) for i=0,...,p−2 because g is q-periodic. The permutation i→i+q mod p has disjoint cycles; all its edges except possibly the last have equal endpoint labels. In a cycle the missing equality is forced by the others. Hence f is q-periodic and the common first q ticks identify f=g. This elementary argument is the p+q−1 form of classical [Fine–Wilf periodicity](https://doi.org/10.1090/S0002-9939-1965-0174934-9); the proof above avoids needing its sharper gcd threshold. Since p≤B−1, p+q−1≤2B−2. Same-period distinct tapes differ by the first q≤B ticks.

For robust distance, divide a consecutive interval into q-blocks. The q-block of g is a constant reference word, while adjacent f-blocks are two p-periodic words on q positions. Two such adjacent blocks cannot differ in exactly one position: their first p bits are cyclic rotations of the same word, so have the same number of ones; a single difference there is impossible. No difference in the first p implies no difference anywhere in the q-block.

If two consecutive q-blocks have at most one total mismatch against g, one equals g; the other either also equals g (ruled out by the previous agreement theorem), or differs from the exact block at exactly one position (also impossible). Thus any 2q-window pays at least two mismatches.

For three consecutive q-blocks, suppose total mismatch count ≤2. At least one block is exact; by the previous argument, adjacent costs cannot sum to ≤1. The only possible triple is (0,2,0). Its first and third f-blocks agree, so 2q is a period of f, since q≥p. Least-period divisibility gives p|2q. If p|q then all f-blocks agree and f=g. Otherwise p is even and q≡p/2 mod p; because q>p, q≥3p/2. The disagreement indicator between f and its shift by q is then p/2-periodic and nonzero (least period p forbids complete equality). Therefore the middle block has at least three mismatches, contradiction.

Every integer k≥2 is a sum of twos and threes. Partition kq ticks into these blocks to obtain at least k mismatches. In any kB ticks there are at least kq ticks, so the same lower bound holds. This is much shorter than the common multiple pq/gcd(p,q) for neighboring large periods.

## Sharpness, covering radii, and exact counts

For B≥3 take the two marked primitive words of lengths B and B−1:
    
    u=1^(B−2)01,   v=1^(B−2)0.

Each has precisely one zero and is primitive. Their first zero is aligned, then their second zero occurs at different times; the first disagreement lies at zero-indexed tick 2B−3. For B=2 the pair 10,1 attains the same formula. Thus K=2B−2 is necessary without faults.

For k≥2 take all-one tape (least period 1), versus word 1^(B−1)0 repeated (least period B). The kth disagreement is at tick kB−1. Hence the threshold kB is sharp. Standard unique decoding of a Hamming code with e errors and s erasures requires d>2e+s: erase up to s disagreements, then partition the remaining disagreement positions into two sets of size at most e to produce a common possible corrupted observation. Conversely two possible decodings would differ in at most 2e+s positions. This proves the exact budget.

The atlas of bounded cost is neither empty nor sparse at coarse input precision. Every odd residue modulo 2^B has a unique shortcut parity prefix of length B starting with 1; repeat that block and take its primitive root to obtain a matching center. This uses the inherited affine compiler (one compatible residue for each finite word). The guarantee cannot be raised to B+1: the prefix 10^B cannot begin a periodic tape of period at most B because its first 1 must repeat. The number of distinct marked centers is
     
    M(B) = (1/2) sum_{a=1}^B sum_{d|a} mu(d) 2^(a/d).

Indeed Mobius inversion counts least-period-a binary words, and bitwise complement pairs the ones whose initial bit is 1 with those whose initial bit is 0. The atlas therefore has about 2^B centers, yet at most 2B−2 bits of dyadic precision are needed for exact naming. No claim is made that positive integer orbits are these centers, that they remain near them, or that long matching prefixes are descending.

## Reproduction

Direct exact integer controls evaluated every pair of primitive marked parity words with period ceiling B=2,...,10 (637,650 comparisons counting shared pairs across ceilings). The rational cross-multiplied center difference gave precisely the first parity mismatch for every pair. First through sixth mismatch thresholds were (2B−2,2B,3B,4B,5B,6B) at every tested ceiling. At B=10 there are 983 centers. The following independent standard Python reproduces the finite control.

```python
from itertools import combinations,product
def primitive(w):
    return not any(len(w)%d==0 and w==w[:d]*(len(w)//d)
                   for d in range(1,len(w)))
def center(w):
    A,C,D=1,0,1
    for b in w:
        a=3 if b else 1
        C=a*C+b*D; A*=a; D*=2
    return C,D-A
def v2(a):
    assert a
    a=abs(a)
    return (a&-a).bit_length()-1
W=[]; checks=0
for B in range(1,11):
    W += [(w,center(w)) for tail in product((0,1),repeat=B-1)
          if primitive(w:=(1,)+tail)]
    if B==1:continue
    worst=[0]*6
    for (u,(c,d)),(v,(a,b)) in combinations(W,2):
        hits=0; j=0
        while hits<6:
            if u[j%len(u)]!=v[j%len(v)]:
                if hits==0:assert v2(c*b-a*d)==j
                worst[hits]=max(worst[hits],j+1);hits+=1
            j+=1
        checks+=1
    assert worst==[2*B-2]+[k*B for k in range(2,7)]
assert checks==637650 and len(W)==983
```

## Archive bridges

- [Primitive Fourier chart separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/periodic_chart_separation_20261004.md): a common repeated first-descent clock permits a single Fourier character to recover a missing final letter. Here there is no common first-descent deadline; the exact prefix theorem supplies a different guard.
- [Shannon CRT periodic-observer exact mismatch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/shannon-crypto-notes-015-periodic-observer-exact-mismatch.md): full-period least-period marks yield a stronger distance than declared-period pooling; here overlap of two and three local blocks yields a prefix guarantee.
- [Hardy periodic Rule30 two-probe alias atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hardy_rule30_periodic_tape_two_probe_alias_atlas_20261211.md): marked positions matter, not just the number of samples. Our formula applies to consecutive ticks; arbitrary probe designs and CA tapes are distinct problems.
- Peer [S118 exact local surplus](https://github.com/eliottcassidy2000/each-problem/commit/0dd191240fc7b0a0253a4f448163dac4dcb7235a) separates actual named fanouts from aggregate counts; the analogous local surcharge here is two and three consecutive blocks, not a one-tick inequality. The numerical echo of 2 and 3 is a proof operation (every integer ≥2 is generated by them), not a claim about Moore curves.

Support-repository lookups for periodic template (abstract-structures), Fine Wilf (translations), 14 (numerology) returned no matching directly relevant record in this pass. This settles finite template identification; source coverage and guarded cross-template common-rank descent remain open.
