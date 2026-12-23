# S142: affine depth-14 is not unique across palettes; sharp erasure law

Logical 2328, lap 46/5413. [Source S142](https://github.com/eliottcassidy2000/math/blob/712af9439af883941ed5094c5dfbcf111905b89b/07-reflections/lrc14-affine-depth-unital-chain-codex-s142.md) assigns depth 1+v3(h)+v3(d) to a C27 transfer, yielding calibrated chain (3,4,1), suffix depths (8,5,1), sum 14. Its uniqueness among six permutations of these three numbers is correct. We distinguish this from a uniform decoder on all positive-depth words, then give an exact physical bit-bank criterion linked to historical Erdős subset-sum work.

## Word / partition equivalence

For a positive integer word d=(d_1,...,d_m), compose the components x -> (x+1)/2^{d_i} from left to right in chronological order. Let E=sum d_i, e_i=sum_{j>=i} d_j, and D=sum e_i=sum i d_i. The resulting map is

    x -> (x+K)/2^E,   K=sum_i 2^{E-e_i}.

The exponents are 0=p_1<p_2<...<p_m<E and are exactly the prefix sums before each component. Conversely every set P of positions in {0,...,E-1} containing zero is one and only one positive-depth word via successive gaps including the terminal E. The word length m is popcount(K), and the depth sum D=mE−sum(P). Equivalently the suffix set is a partition of D into distinct positive integers. This is an exact dictionary, not an analogy about vertex numbers.

At D=14 there are 22 uncapped words; restricting depths to 1..5 (the C27 depth palette, without asserting every word physically occurs) leaves 13:

    1112, 123, 1311, 151, 2121, 232, 313, 3211, 341, 422, 45, 5111, 531.

Even fixing E=8,m=3 leaves exactly two words: (3,4,1) and (4,2,2) with K=137 and 81, respectively. Their maps have the same scale and depth sum, but beta=K/256 differs. The integers agree mod 8 and disagree mod 16, so four low numerator bits are necessary and sufficient on this two-word fiber (one targeted bit, index 3, suffices). Thus the original depth-14 signal needs either the **named** input palette, or a second read. This does not assert a false physical realization of (4,2,2).

## Sharp contiguous low-bit budget, all words with fixed E,m,D

If two different words have these three scalars equal, their prefix position sets P,Q contain 0 and have the same cardinality and sum. Cancel their intersection. One differing position per side is impossible (equal sums imply equal positions); hence there are at least four distinct differing positions. The smallest differing position is at most E−4. Therefore K mod 2^{E−3} always separates the entire such fiber. This bound is sharp uniformly in D for fixed E,m whenever m>=3 and E>=m+2: choose a common prefix set of size m−2 containing zero with all positions <=E−5, and append either {E−4,E−1} or {E−3,E−2}. These two pairs have the same sum, and the first differing bit is exactly E−4. For m<=2, or E=m or E=m+1, no additional bit is needed since the count and sum determine the prefix set (at most one nonzero position, or at most one missing position). This theorem is for arbitrary positive depths; bounded physical palettes may improve the lower bound.

## Optimal noncontiguous fixed bit bank: balanced subset sums

Fix E and permit all words, providing m and D as known side information. One would like a single bank of read positions (not dependent on m,D) recovering every word. Let S subset {1,...,E−1} be omitted. Then the bank works **iff** no two different subsets of S of the same cardinality have equal sums. Indeed equal observed bits leave only the size and positional sum of the omitted subset; conversely any balanced collision supplies two actual positive-depth words with identical observations and common E,m,D by adding the known zero bit. Thus the exact minimal fixed-bank size is E−1−b(E−1), where b(n) is the maximum size of a subset of [1,n] with all equal-cardinality subset sums distinct. This is a signed affine lifting of the historical count-only Pascal decoder, not ordinary distinct sums: different cardinalities may collide.

It suffices to test central-cardinality subsets of an omitted set of size t. Given a collision, cancel intersection obtaining disjoint same-size sets, then extend both by identical elements outside their union to size floor(t/2); enough such elements remain. In particular the following variance bound holds. Let k=floor(t/2), M=binom(t,k), t>=2. A uniform k-subset sum has variance k(t−k)/(t−1) times the population variance of the t positions. Since M distinct integers have variance at least (M²−1)/12, and the population variance is at most (n−1)²/4,

    n−1 >= sqrt((M²−1)(t−1)/(3k(t−k))).

Consequently b(n)<=log2 n + log2 log2 n + O(1). In the other direction take {1} ∪ {1+2^j : 0<=j<=floor(log2(n−1))}; equal cardinality removes the constant shift and binary representation determines every nonzero choice, with the leftover zero-choice determined by the cardinality. Thus b(n)>=floor(log2(n−1))+2 for n>=2. Compared to the ordinary distinct-subset-sum problem, any ordinary witness is a balanced witness; conversely replacing each balanced weight a by (t+1)a+1 distinguishes all subset sums because reducing modulo t+1 identifies size. This gives a two-way conversion within a factor t+1 in height, not a solution of the open exponential lower bound.

## Exact omission atlas

Here are the maxima and number of maximizing omitted sets for E=3,...,24, with lex-first examples:

```
3: 2, count 1, [1,2]
4: 3, count 1, [1,2,3]
5: 3, count 4, [1,2,3]
6: 4, count 2, [1,2,3,5]
7: 4, count 8, [1,2,3,5]
8: 4, count 22, [1,2,3,5]
9: 5, count 2, [1,2,3,5,8]
10: 5, count 14, [1,2,3,5,8]
11: 5, count 40, [1,2,3,5,8]
12: 5, count 102, [1,2,3,5,8]
13: 5, count 214, [1,2,3,5,8]
14: 5, count 408, [1,2,3,5,8]
15: 6, count 4, [1,2,3,5,8,14]
16: 6, count 32, [1,2,3,5,8,14]
17: 6, count 94, [1,2,3,5,8,14]
18: 6, count 278, [1,2,3,5,8,14]
19: 6, count 612, [1,2,3,5,8,14]
20: 6, count 1230, [1,2,3,5,8,14]
21: 6, count 2246, [1,2,3,5,8,14]
22: 6, count 3998, [1,2,3,5,8,14]
23: 6, count 6542, [1,2,3,5,8,14]
24: 7, count 2, [1,2,3,11,17,20,23]
```

For E=8, at most four of seven interior bits may be omitted, and there are 22 optimal omissions (read three). For E=24, seven omissions first become possible with exactly two extremal sets; the explicit irregular example is {1,2,3,11,17,20,23}. This improves on the shifted binary lower bound by one at n=23. Exhaustive search below uses incremental cardinality-indexed sum sets, rejecting precisely the first collision. The counts include every subset, not just a heuristic search.

```python
def solve(E):
    best=0;count=0;example=()
    def rec(S,F,start):
        nonlocal best,count,example
        if len(S)>best:best=len(S);count=0;example=S
        if len(S)==best:count+=1
        for x in range(start,E):
            G=[set(z) for z in F]+[set()]
            ok=True
            for k,T in enumerate(F):
                shift={v+x for v in T}
                if G[k+1]&shift:ok=False;break
                G[k+1]|=shift
            if ok:rec(S+(x,),G,x+1)
    rec((),[{0}],1)
    return best,count,example
for E in range(3,25):print(E,solve(E))
assert solve(8)==(4,22,(1,2,3,5))
assert solve(24)==(7,2,(1,2,3,11,17,20,23))
```

## Historical recombination

* [Count-only Pascal cycle repair](https://github.com/eliottcassidy2000/math/blob/da41dfe61381c0a0cbbdf07a2085a511f08a48ff/research/gilbreath-pascal-cycle-fixed-count-erdos-distinct-subset-sums.md) equates a uniform scalar read to ordinary distinct subset sums. Here two free scalars (word count and depth) give the genuinely different equal-cardinality version; the affine word is an exact physical realization of any admissible prefix subset.
* [Catalan minimum-loss decoder](https://github.com/eliottcassidy2000/math/blob/27506dcf6700844a27f2546d7b1b1e872c9dd8ff/research/erdos600_catalan_cycle_decoder_logarithmic_support.md) excludes equal subsets by a support-reducing replacement. Here collision means a balanced replacement, and no cost minimization is presumed. Both use logarithmic support, one for nonzero labels and one for omitted reads.
* [Five-site two-moment Gilbreath collisions](https://github.com/eliottcassidy2000/math/blob/115bd9015e43390d2e45c1910bf267f938c4b453/research/fermat-gilbreath-five-site-moment-collisions-consecutive-primes.md) distinguishes a moment collision in an actual prime block from an apex failure; the affine counterexample preserves the first two prefix moments but alters the binary read. Neither collision negates the whole conjecture.
* Peer [S169 cubic guard lattice](https://github.com/eliottcassidy2000/each-problem/commit/4920d952a931d3b19cad1172d1b736ea95416cc4) has a dyadic comparison cost and sharp finite radius; our low-bit theorem similarly gives the exact 2-adic separation exponent, but on positive affine words rather than polynomial guards.

Open gate: identify physical compatibility constraints that exclude the alternate words in actual runner packets, or prove an invariant mapping their named prefix sets to the low-gap state lift. The exact affine decoder and balanced subset-sum equivalence alone do not prove LRC14, Gilbreath, or the general Erdős subset-sum problem.
