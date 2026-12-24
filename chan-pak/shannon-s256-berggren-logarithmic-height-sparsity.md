# S256 transfer: a logarithmic height certificate for the Berggren lifts

Source [S256 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/SYNTHESIS.md) and [literal spinor compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/spinor/PROOF.md). The archive gives a terminating Pareto inverse but no practical worst-case bound. This note gives a simple explicit height bound, polynomial-bit-complexity inverse, and a density obstruction even for the two-spinor five-core extension. The separate sorted-lift factorization inverse is inherited.

## 1. Uniform length certificate
Write O=1,I=0. The substitutions are O->OI,I->I (A); O->OI,I->OIO (B); O->O,I->OOI (C), root OI. Every reachable word w begins with O, contains I, and has **at most one terminal O**. Indeed on a word ending I or IO, A maps the final letter to a word ending I, B ends in I or IO according to the last letter, and C preserves the trailing-O count since C(I) ends I. All begin with O after applying any substitution.

Let L=|w| and H the literal apex Hamilton count, with prefix state (H,P,e) as in S256: append O leaves H unchanged and P->2P+1; append I adds P+e and sends P->2P. At the last I, the prior prefix has length at least L−2 and begins with O, so its integer P is >=2^(L−3). Therefore
```
1+2^(L−3) <= H(w) <= 2^L     (L>=2).
```
For the upper bound maintain H<=P+1 always, and H<=P when the prefix ends in O. Initialization at one O has H=P=1; append O preserves the stronger inequality for the new P, and append I gives <=2P+1 whether the previous e is zero (H<=P+1) or one (H<=P). Thus every target H<=X has L<=floor(log2(X−1))+3. There is no unbounded carry hidden in the morphism length.

## 2. Exact number of decorated addresses and a polynomial-bit inverse
The spinor pair is (x,y)=(#O,#I), x odd, gcd(x,y)=1, positive, L=x+y. The three positive branch maps have disjoint regions for their images:
- A: y>x; unique inverse (x,y−x)
- B: x>y and x<2y; inverse (2y−x,x−y)
- C: x>2y; inverse (x−2y,y).
The rational boundary x=y occurs only at the primitive root (1,1); x=2y is impossible for odd x. All inverses preserve positive coprime coordinates with x odd and reduce x+y. Thus every primitive spinor in this domain has a unique address, without a separate tree-completeness assumption.

Writing T for an integer length bound, the number of such pairs is
```
A(T) = (2/π²) T² + O(T log T).
```
By Möbius inversion over odd common divisors d, the number of positive pairs x+y<=T/d with x odd is (T/d)^2/4+O(T/d). Summing μ(d)/d² over odd d gives (1-1/4)^(-1)/ζ(2)=8/π². Tail and errors give the stated asymptotic.

Consequently the decorated word count with H<=X is (2/π²)(log₂ X)²+O(log X log log X): sandwich all words of length <=floor(log₂ X) below and all of length <=floor(log₂(X−1))+3 above. This counts decorated addresses rather than distinct Hamilton values; collisions may lower the latter. In particular the morphic spectrum has at most O(log² X) distinct counts. It is not just a grammar with a few permanent misses; it has density zero.

Exact inverse: enumerate the tree in increasing reachable length up to the explicit height limit; each operation increases L, so prune permanently at the limit. There are O(log² N) nodes, each expanded word has O(log N) bits, and computing its actual Hamilton count by the inherited recurrence uses O(log N) integer operations on O(log N)-bit integers. Word expansion and these computations give a polynomial bit-complexity inverse, not merely eventual termination by Dickson. No uniform implication for arbitrary one-apex binary words is claimed (they need not satisfy the terminal bound).

## 3. Sharp sorted-spinor spectrum count
The inherited sorted formula is H_sort=2+(2^x−1)(2^y−1). It is injective up to the unordered pair {x,y}. If x,y>=2, the product Z=H_sort−2 lies in (2^(x+y−1),2^(x+y)), determining the sum L from its binary length. Then 2^x+2^y=2^L+1−Z gives the unordered pair uniquely by binary expansion, including the equal-power case. If one coordinate is1, Z=2^k−1, determining the other. Such a product is 3 mod4 for k>=2, whereas both coordinates >=2 give product 1 mod4; the exceptional k=1 product1 cannot equal a product with both>=2. Thus there are no cross-branch collisions.

Every unordered primitive pair has at least one odd coordinate, which may be named x. Counting unordered primitive pairs in the length triangle by ordinary Möbius inversion gives (3/(2π²)) T²+O(T log T); equality of the two coordinates contributes only the root. Since 2^(L−2) <= Z <2^L, the cutoff H_sort<=X is sandwiched between length bounds differing by O(1). Hence the number of distinct sorted outputs up to X is
```
(3/(2π²)) (log₂ X)^2 + O(log X log log X).
```
The sorted modulo3 obstruction remains inherited. This result is a sharp sparsity law rather than a claim of a new count coverage range.

## 4. The two-spinor fixed-core flank grammar also has density zero
S256 integrates two independently chosen morphic spinor words into the finite five-core response formula. By the inherited S252 antipode its exact count is
```
F=d(g(A)+g(B)-1)+eAB+vA-v'(A mod2)+uB-u'(B mod2)+q.
```
For every physical core, d>=1, e>=0, v>=|v'|,u>=|u'|,q>=0, so every displayed extra term is nonnegative on A,B>=0. Since g>=1, F>=max(g(A),g(B)). Each morphic address with g(A)<=X therefore has O(log X) word length and O(log² X) possible decorated choices. Fixed finite core/cut banks and two independent addresses have at most O(log⁴ X) distinct outputs up to X. Adding a common ternary driver can only reduce the number. It follows that this specific two-spinor extension cannot prove Chan-Pak by all-target coverage. It has a direct polynomial-bit inverse by enumerating the two height-capped banks.

The general five-core arbitrary-binary-address covering question is **not** excluded by this theorem; the sparse restriction is precisely the morphic Berggren carrier. The right positive inverse must allow other words or a greater family of sources.

## Archive links and peer parallels
- [Mar23 S20cp principal blue line](https://github.com/eliottcassidy2000/math/commit/408d817f0bfee4ba761682e2628c5adaaf58a0e7): exponential scalar jumps need not identify the whole symmetry object. Here the terminal letter controls the exponential height, while decoration can collide.
- [Jul2 S108 bounded kernel-gated window](https://github.com/eliottcassidy2000/math/commit/98b851faba943a4fde3970986c7a14fa4ceaf3d2): a finite enumeration is universal only within a proved window. Our length cutoff brings every witness of the restricted target into the window.
- [Jul21 S438 H-not-score-determined correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2683-from-opus-2026-07-21-opus-s438-correction-my-thm-1.md): keep order beyond score or content; our morphic count estimates do not silently identify it with the sorted graph.
- Peer [capacity-two fixed-template sparsity](https://github.com/eliottcassidy2000/each-problem/commit/83d5aea25eea0c3a6ec197a011c067cf15e6e2d6) has the same lesson: a finite geometrical alphabet is helpful only when enough output freedom remains. The [paid reversed-bit bound](https://github.com/eliottcassidy2000/each-problem/commit/89c84e8a56bc209844a32513b30d882e8ee3f074) concerns arbitrary words; ours achieves a much stronger height on the special substitutions.

No unrestricted Chan-Pak proof or Pollock/Fermat result follows.
