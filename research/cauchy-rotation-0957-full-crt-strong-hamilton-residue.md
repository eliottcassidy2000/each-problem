# Transfer 957: full CRT saturation of strongly connected one-apex Hamilton counts

Source [S19k](https://github.com/eliottcassidy2000/math/commit/7de46d8a7882492336f3c3fefa2ca1685defff8b) emphasizes CRT prime channels. The following exact construction replaces the suggested independent Coxeter-prime ordering by an actual all-modulus theorem. There is no assertion of modular forms, precise integer coverage, or a proof of Chan–Pak.

**Theorem.** For every M≥1, every residue b mod M compatible with oddness occurs as the Hamilton path count H of a strongly connected tournament which is transitive after one vertex deletion. Thus all residues if M odd, exactly the odd residues if M even. In particular no finite congruence obstruction to odd-value coverage can exist, even when restricting to strong one-apex tournaments.

**Proof.** Write M=2^a m, m odd. If a>0 assume b odd. Choose R≥max(1,a) with 2^R≡1 mod m (for m=1 any R). Use apex contact words built of blocks B_s=10^s, s≥1. Every such nonempty word begins 1 and ends 0, which ensures strong connectivity of the spine-and-apex tournament. For a word with K blocks, its Hamilton count is

H=K+1+sum_{i<j,w_i=1,w_j=0}2^(j-i-1).

Indeed any Hamilton path consists of two increasing subpaths of the spine on either side of the apex. Empty-piece cases contribute two; sorted cuts contribute K−1; all other cases are determined by first after i and last before j with i<j, giving 2^(j−i−1). This is the exact count, not a random model.

Construct the word from short blocks B_s, each immediately followed by a long B_R, with any number of additional long blocks at the end. If no short blocks, start with B_R. Modulo 2^a, a 1 at the beginning of a long block contributes −1 from its own zeros, and later zeros contribute 0. A 1 at a short block contributes 2^s−1 from its own zeros, then −2^(s+1) from the immediately following long block's zeros, then 0. Hence each short block contributes −1−2^s. The K+1 base term exactly cancels the −1 per block, leaving

H≡1−sum_{short s}2^s (mod 2^a).

Choose the short s∈{1,...,a−1} from the binary support of (1−b mod 2^a); if a=0 or1 use no shorts. This realizes the 2-adic residue.

Appending a fresh long block contributes exactly 1 modulo m: the K+1 base grows by 1, while all contributions to its zeros from every old or new 1 are a multiple of the geometric sum 2^R−1. Old terms are unchanged. Further long blocks preserve the 2-adic read, because all previous short blocks already have a following long block. Therefore append k=(b−H mod m)∈{0,...,m−1} long blocks. CRT gives H≡b mod M. For even M no even H is possible by Rédei. QED.

The construction uses at most a−1 short blocks and at most max(1,a−1)+m−1 long blocks. Its order is bounded by 1+a(a+1)/2+(max(1,a−1)+m−1)(R+1). Choose R as the first multiple of ord_m(2) at least max(1,a). This is a physical one-apex witness for every residue, not merely a counting argument or group action on abstract residues.

## Replay
2592 exact constructions through 2-adic depth 5 and odd part 17, all residue classes eligible for oddness; maximum order 223. The direct BigInt cut sum (not the final CRT formula) verifies each construction.
```python
def count(w):
    k=sum(w)
    return k+1+sum(2**(j-i-1) for i in range(len(w)) if w[i] for j in range(i+1,len(w)) if not w[j])
for a in range(6):
    for m in range(1,18,2):
        R=max(1,a)
        while pow(2,R,m)!=1%m: R+=1
        M=2**a*m
        for b in range(M):
            if a and b%2==0: continue
            delta=(1-b)%(2**a)
            runs=[r for s in range(1,a) if delta>>s&1 for r in (s,R)] or [R]
            w=[x for r in runs for x in [1]+[0]*r]
            k=(b-count(w))%m
            w+=([1]+[0]*R)*k
            assert count(w)%M==b
```
We have also independently checked the preceding n=5 and n=6 finite gap in transfer 956. A stronger same-exact-integer statement remains open; no bound on H itself near a target b follows.
