# S265: certified cycle-index truncation, with three explicit nonidentity shells

Archive transfer 1312, chronological index 1048. [Pinned S265](https://github.com/eliottcassidy2000/math/commit/1d024bb957710d92ee12c4b986ab78afc41e5e18) gives a speed engine using odd partitions and empirical identity dominance. Exact V_n computation is correct; an approximate master-edge formula remains approximate. This transfer supplies an explicit error certificate for V_n, not that formula.

Let N=binom(n,2), V_n the number of unlabeled tournaments. Then as n→∞
```
n! V_n / 2^N =
1 + 2 binom(n,3) 2^(-2n+4)
  + 24 binom(n,5) 2^(-4n+12)
  + 40 binom(n,6) 2^(-4n+14)
  + O(n^7 2^(-14n/3)).
```
For fixed integer b≥3, the omitted normalized Burnside weight after retaining all supports <b is nonnegative and at most
```
R_b(n) ≤ Σ_(s=b)^n n^s 2^[-s(2n-s-1)/3].
```
In particular it is O_b(n^b 2^(-2bn/3)). These are absolute normalized errors; relative errors of the truncated positive sum are no larger.

## Proof

Every permutation containing an even cycle fixes no tournament: the halfway power reverses an antipodal pair. For odd cycle lengths l_i the number of pair orbits is Σ_i(l_i−1)/2+Σ_{i<j}gcd(l_i,l_j), with no sign reversal. Fix count is 2^orbits. A permutation moving s sites has all unordered pairs touching those sites in orbits of length ≥3: lengths odd, and an orbit of length one would require two fixed vertices or an actual swap. Thus deficit ≥(2/3)(N−binom(n−s,2))=s(2n−s−1)/3. There are at most n^s permutations with support s. This proves the finite sum. For s≤n/2 the ratio between successive summands is n 2^[-(2n−2s−2)/3] ≤ n2^[-(n−2)/3], hence the low half is bounded by a geometric series of first term n^b 2^[-b(2n−b−1)/3] for sufficiently large n. The high half is at most n^(n+1)2^[-n(n−1)/6], exponentially smaller. This yields the asymptotic bound.

Support 3 means one 3-cycle, multiplicity 2 binom(n,3), loss 2(n−3)+2=2n−4. Supports 1,2,4 are impossible. Support 5 means one 5-cycle, multiplicity 24 binom(n,5), loss 4(n−5)+8=4n−12. Support 6 means two 3-cycles, multiplicity 40 binom(n,6), loss 4(n−6)+4+6=4n−14. Applying b=7 proves the stated expansion.

## Exact replay

Odd partitions and BigInt, with independent closed-shell sum check. Pseudocode:
```
total=0; short=0
for odd partition L of n:
    z=product over lengths a of a^(mult(a))*mult(a)!
    q=sum((a-1)/2 for a in L)+sum(gcd(a,b) for unordered distinct cycle occurrences)
    term=(n!/z)*2^q
    total+=term
    if n-mult(1)<=6: short+=term
assert total mod n! == 0
assert short == 2^N + three displayed support terms (omit s>n)
```
Computed exact results:
```json
[{"n":5,"cnt":3,"V":"12","tail":0},{"n":7,"cnt":5,"V":"456","tail":0.00274658203125},{"n":9,"cnt":8,"V":"191536","tail":0.00018957257270812988},{"n":10,"cnt":10,"V":"9733056","tail":0.00002545909956097603},{"n":11,"cnt":12,"V":"903753248","tail":0.0000020172021777398186},{"n":15,"cnt":27,"V":"31021002160355166848","tail":1.0444999422041257e-11},{"n":20,"cnt":64,"V":"645022068557873570931850526424042500096","tail":3.08991410890948e-19},{"n":30,"cnt":296,"V":"334493774260141796028606267674709437232608940215918926763659414050175507824571200950884097540096000","tail":2.2642700242439563e-35},{"n":50,"cnt":3658,"V":"18996334831713632411474577006236471641541836655076071576812389618726770007568256674117763406499904656118507200178560110821023466608873904455425696482070096778094878929660913666378608972920617911174855467425281513498391999800181323362375354207355488730927747317479653572915278014559169658331645189344460800","tail":null}]
```
The identity fraction at n=11 is 0.9987209782245394, below 99.9%, so that specific archived rounding is optimistic. At n=50 there are just 3658 odd partitions; no truncation necessary to compute V50 exactly with arbitrary integers, independent of timing hardware. The finite rigorous sum replaces empirical identity dominance for arbitrarily large n.

Three links: [signed permutation displacement](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [cycle index near-full metagraph](https://github.com/eliottcassidy2000/math/commit/34f52b19c823a784420e3fb0afc058fdce4de650), [coprime triple shell](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/hadamard-a000568-third-normalized-bit-coprime-triples.md). The peer's [spectral centroid](https://github.com/eliottcassidy2000/each-problem/commit/23de445f443d49b68821818a055190d0917e814e) involves transpositions in a different signed observable; here transpositions vanish completely and genuine order-three supports control the first correction.