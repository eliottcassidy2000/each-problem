# Bivariate tight-word automaton: exact packing split law and marked junction bijection

Littlewood chronological pass 123, actual index 5272, Opus 2026-11-09 S88. Read [THM-5020 word law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5020-word-law-for-tight-lines-at-every-order.md) and [THM-5021 automaton](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5021-tight-colourings-as-a-markov-chain.md). The existing results prove every tight word is realizable and give univariate counts. New: exact polynomial recording both packing numbers, a finite mixture of shifted fair binomials, and an explicit junction bijection replacing the earlier flagged automaton.

## The split polynomial
Let F_(k,s)(y)=sum over tight binary words w of length 3k-s of y^P(A), where s=0,1,2, A is its set of ones and P(A)+P(B)=k. The associated tournament order is 3k+2-s. Put A0=1+y. Then
    F_(k,0)=A0^k;
    F_(k,1)=A0^k+2(k-1)y A0^(k-2);
    F_(k,2)=A0^k+(7k-8)y A0^(k-2)+2(k-2)(k-3)y² A0^(k-4).
For k=1 all three are A0; for small k omit terms with zero coefficient rather than interpreting negative powers. The s=2 formula holds for k>=2. This counts endpoint words, NOT all metagraph lines: multiple lines can have the same word. By THM-5020 every word has a tight line with split (P(A),k-P(A)), so these are exact weights of the word quotient.

### Proof by a weighted five-state transfer
Track the audited five trim states at 3-letter boundaries, ordered (3,3,0),(3,1,1),(3,2,1),(1,3,1),(2,3,1), where coordinates are capped distances and excess E. Each new selected 1 multiplies by y. Literal enumeration of eight blocks using the source greedy recurrence yields the row-to-column weighted matrix
    [1+y, y, 2y, y, 2y]
    [  0, 1,  0, y,  y]
    [  0, 0,  1, 0,  y]
    [  0, 1,  1, y,  0]
    [  0, 0,  1, 0,  y].
Terminal column weights for 0,1,2 additional bits are respectively
    (1,0,0,0,0), (1+y,1,1,1,1), (1+y,1,0,1,0).
All 3k words follow the trim automaton; discarded dead block state (3,3,1) cannot return to excess0 even by one/two terminal letters. This also follows by direct greedy steps: the first next letter always selects, so excess remains1, then cannot decline before another block.

Let U_m be the total weight at distance-one excess states (3,1,1),(1,3,1) after m blocks, V_m that at distance-two excess states. State0 weight is A0^m. From matrix U_(m+1)=A0 U_m+2y A0^m, U_0=0, hence U_m=2ym A0^(m-1). Write weights of the two first states as a_m,c_m; then a_(m+1)=y A0^m+U_m, c_(m+1)=y A0^m+y U_m. Thus for m>=1,
    y a_m+c_m=y A0^m+4y²(m-1) A0^(m-2).
The V equation is V_(m+1)=A0 V_m+4y A0^m+y a_m+c_m with V_1=4y, so
    V_m=y(5m-1) A0^(m-1)+2y²(m-1)(m-2) A0^(m-3) (m>=1).
With m=k-1, the terminal columns read the displayed F polynomials. Setting y=1 recovers the source's exact univariate counts, including (k²+9k-2)2^(k-3). The pole order alone did not determine how the two nu coordinates split.

### Distribution
For a uniformly chosen tight endpoint word, each polynomial gives a finite mixture of Bin(k,1/2), 1+Bin(k-2,1/2), and 2+Bin(k-4,1/2) with weights equal to the corresponding terms at y=1, divided by F(1). All have exact mean k/2 and variances k/4,(k-2)/4,(k-4)/4. In slack0 the law is exactly fair binomial; in slack1 the second term dominates with probability (k-1)/(k+1); in slack2 the last term dominates with probability tending to1. In particular variance is k/4, k/4-1/2+O(1/k), and k/4-1+O(1/k) respectively, and the centered split divided by sqrt(k)/2 tends to the same standard Gaussian in all three regimes. The asymptotic entropy resembles independent color choices but the mixture is an *exact* finite distribution on a constrained language, not independent bits in arbitrary tournaments.

## Junction bijection, all k
For tight words of length 3k-2 with the 0-junction 11011, the split polynomial is precisely
    J_0(k;y)=(k-2)y²(1+y)^(k-3) (k>=3).
For the 1-junction 00100 it is (k-2)y(1+y)^(k-3), by complement. No overlap, by THM-5020.

Proof: the junction is unique. Delete its center 0; the junction lemma's packing inequality gives P(A)>=P(A_deleted), P(B)>=P(B_deleted)+1. Since the shorter length is 3(k-1), its total packing at least k-1; all inequalities are equalities. Its tight word is therefore an aligned block coloring of k-1 blocks of length3 (THM-4951). The insertion lies inside a merged run of ones, of length 3r. Other runs of ones separated by zero blocks of length >=3 do not affect independent greedy packing there. After insertion the region has length 3r+1 and has a unique maximum (r+1)-packing, the positions 0,3,...,3r from region start. If the inserted zero misses those positions, this would increase P(A), impossible. Thus insertion must take place at a block boundary between two adjacent 1-blocks (not at the exterior, because the junction requires two ones on each side). Conversely inserting one zero at any such marked boundary blocks the unique maximum packing there, preserves P(A)=number of 1-blocks, and adds exactly one to P(B), as the inserted zero is separated by at least three from all other zeros. The new word is tight and has the unique marked junction. Bijection: choose one of k-2 adjacent block pairs, force both to1, choose the remaining k-3 colors freely. This gives the polynomial and proves the source's (k-2)2^(k-3) count with explicit combinatorial positions. The matching zero-junction has P(A)=2+Bin(k-3), not a presumed equal share.

## Exact finite controls
192 polynomial comparisons (k=1..64, s=0,1,2) by independent BigInt DP on the full prefix greedy states, not the five-state closed form. Junction polynomials independently brute checked k=2..7 (up to length19). Eight-block transition and one/two-letter terminal enumerations reproduced the weighted matrix exactly. Example k=6,s=2 coefficients [1,40,175,272,175,40,1], 0-junction [0,0,4,12,12,4,0].

Reproduction skeleton: initialize dict state(3,3,0)->[1]. At phase m, append 0 or1; chosen if its capped distance is3, increment excess by chosen-[m mod3=0], discard if outside0,1, reset chosen color distance to1 or increase capped distance, increase other distance. Shift coefficient index by1 iff chosen color1. At target length sum rows excess0 and compare to the three binomial polynomials. This is independent of the trim reduction.

## Dictionary
S87's split and palindromic tight-word theorem is the source; S88's Jordan slack count is refined by a bivariate exact measure. S221's Ferrers Rule184 relaxation had a ballot clock; here the slack budget is two finite repairs with polynomial factors. S119's repunit dyadic refinement and S215's factorial operator truncation are contrasting mechanisms for exponential state families, not numerical equivalences. Heraclitus's Wallis renewal and Hardy S290 Catalan inverse distinguish distribution and recovery cost: this split law is a distribution on words and says nothing about line-level multiplicity or Hamilton count bias. Next: a palindrome-weighted two-sided automaton to recover blue tight-word split polynomials, and ultimately lift from word quotient to actual line fibers.

No new unrestricted packing-pair classification beyond S88, no Chan–Pak or prime-normality implication.
