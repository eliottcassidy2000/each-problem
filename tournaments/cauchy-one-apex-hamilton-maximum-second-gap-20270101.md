# Exact parity split at the top of the one-apex Hamilton spectrum

Source: [kind-pasteur:2026-06-14:S5](https://github.com/eliottcassidy2000/math/commit/a1a27d0b4890a851f48727cae879446af8957871) separates the vacuum unit (odd Hamilton count) from genuine realizability obstructions. Here is an all-order top gap in a literal restricted family rather than a numerical congruence. This also sharpens the earlier [one-flip halo](https://github.com/eliottcassidy2000/each-problem/commit/f9f7b8c523306ef8f4a4ed5699f11671f6aacc82).

Take a fixed marked apex x and a transitive tournament v1→…→vm. Record a word w in O,I where O means x beats the site and I means it beats x. Let H(w) count directed Hamilton paths.

**Exact formula.**
H(w)=1+Σ_(i<j; w_i=O,w_j=I) (2^(j−i−1)+[j=i+1]).

Proof: a Hamilton path consists of an increasing subsequence before x and its increasing complement after x. If both nonempty, let j be the last site before x (I) and i the first after x (O). For i<j the intermediate sites are free, giving 2^(j−i−1). For i>j a path is possible only if i=j+1, giving one path per IO contact. Paths with an empty side contribute [w_1=O]+[w_m=I], and the latter two flags together with the number of IO contacts equal 1 plus the number of OI contacts.

**Strict sorting.** Replace an adjacent IO by OI. The exponential sum gains 1, plus contributions from every earlier O and later I. If an earlier O is immediately adjacent it contributes 1; similarly for a later I immediately adjacent. The OI-contact sum gains 1 from the central contact and loses exactly one for each of these two immediate neighbors that exists. Thus the total gain is at least 2, strictly. At fixed O,I populations a,b, the unique maximum is O^a I^b, with H_max(a,b)=2^m−2^a−2^b+3 for a,b≥1. For a,b≥2 the unique next word is O^(a−1) I O I^(b−1): any nonmaximum word can be sorted by consecutive strict improvements until one IO swap away from the maximum, and that predecessor is unique. Its deficit is 2^(a−1)+2^(b−1)−2. The formula follows by summing the exponential gains on the earlier and later banks, giving 2^(a−1)+2^(b−1)−1, and subtracting 1 for the lost OI contact.

**Global top two values within the marked one-apex family.** For m≥4 put k=floor(m/2), l=ceil(m/2). The maximum is M=2^m−2^k−2^l+3. If m=2k its next distinct value is M−2^(k−1), attained by the sorted quotas (k−1,k+1) and their converse, with the additional balanced predecessor for k=2. If m=2k+1 it is M−(3·2^(k−1)−2), attained by the penultimate word at each balanced quota. Proof: nearest unbalanced sorted quotas lose 2^(k−1) when even, 3·2^(k−1) when odd. More unbalanced quotas lose more by strict convexity. Compare the balanced predecessor deficit 2^k−2 or 3·2^(k−1)−2 respectively. All-O and all-I words have H=1 and are irrelevant for m≥4. Thus even spine order pays for changing the population, odd spine order pays for a single contact defect. The apex remains marked; statements are about words, not counts of unlabeled isomorphism classes, and not general Hamilton extrema.

Verification: exhaustive enumeration over all 524,272 words for m=4,…,18 checked the top two values and their multiplicities; independent Held–Karp direct path enumeration for all 2,046 words of m=1,…,10 checked the exact formula. The following compact replay reproduces the top shell without requiring a graph library:
```python
for m in range(4,19):
    best = {}
    for w in range(1<<m):
        H = 1+sum(2**(j-i-1)+(j==i+1)
                  for i in range(m) if w>>i&1
                  for j in range(i+1,m) if not (w>>j&1))
        best[H]=best.get(H,0)+1
    k=m//2
    M=2**m-2**k-2**(m-k)+3
    G=3*2**(k-1)-2 if m%2 else 2**(k-1)
    assert sorted(best)[-2:]==[M-G,M]
    assert best[M]==1+m%2
    assert best[M-G]==(3 if m==4 else 2)
```

This is an actual odd/even defect mechanism in a finite tournament family. It does not infer unrestricted forbidden Hamilton values or Chan–Pak from the rank of a count.
