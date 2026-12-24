# S238: Fibonacci positive-word clock, exact height read and nonconstant dyadic phase

Archive pass 138/5413, index 5287. Inherit [S238 positive A,C semigroup](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session238_planar_chanpak_20261110/planar_actions/PROOF.md): after a sink, A(h,R)=(h,2R), C(h,R)=(h+xR/2,4R−2d), from fixed d and R=2d. Its binary clock marks C and has no adjacent ones, giving a faithful R decoder. Here we retain the other coordinate exactly and count the canonical positive histories by HEIGHT, with a provably nonconstant periodic leading factor. This is a restricted construction result, not spectrum completeness.

## 1. The exact second read of the golden clock

Let r=R/(2d), so r starts at1 and updates A:r->2r, C:r->4r−1. The increment of h on C is xd r_before. Give A weight1, C weight2. For total weight n, let m have a 1 at each suffix length j following a C, as in the archival decoder. It has no consecutive ones and highest bit at most n-2. Let v=rev_(n-1)(m) with leading zeros allowed (v=0 for empty or all-A words). Let Q be the pair-energy of S237, Q(v)=sum over pairs of 1 positions i<j of (2^(j-i-1)+[j=i+1]); reversal preserves it.

An occurrence of C at suffix length j contributes

    r_before=2^(n-j-2) - sum_{marked k>j} 2^(k-j-2).

The prefix had weight n-j-2, and an earlier C at suffix length k contributes a -1 to that prefix scaled by exactly 2^(k-j-2). Summing over the marks gives the new coupled read

    R_final=2d(2^n-m),
    h_final=h0+xd (v-Q(v)/2).

The second equality uses the absence of adjacent marked ones, so Q/2 is exactly the double sum. For x=2,d=1,h0=1 (true singleton/sink seed) this becomes h=1+2v-Q(v), the one-apex arithmetic read of S237 on its no-adjacent-ones subset. Thus the ordered positive history is recovered by R, but not always by h: v=4 and 5 both give h=9 with distinct marked clocks. Appending any trailing run of A preserves h. Discard this tautological infinite multiplicity by calling words canonical if empty or ending in C; then m has bit0 set for nonempty words, so v has length n-1. Canonical words biject exactly with all nonnegative integers v whose binary expansion has no adjacent ones. This is the binary constraint underlying Zeckendorf's Fibonacci numeration; the numeric value here remains in ordinary binary, not Fibonacci weights.

## 2. Exact asymptotic height mass

Let phi=(1+sqrt5)/2, alpha=log2(phi). Let Z(X) count canonical words on the singleton/sink binary seed for which h<=X, WITHOUT identifying equal h. Define two independent limiting random binary fractions U,V by the no-adjacent-one Markov chain with transition matrix

    P_00=1/phi, P_01=1/phi², P_10=1, P_11=0.

For U the first (most significant) bit is1. For V the first (least significant read from the reverse end) bit is random, 0 with probability1/phi and 1 with probability1/phi². Subsequent digits use P in both. Fractions are sums of the respective digits times 2^-i, starting i=1. Let G(t)=Pr(U(2−V)<=t).

**Theorem.** For X=2^L w, 1<=w<2, L integer -> infinity,

    Z(X)=phi^L/sqrt5 [phi+G(w)+phi G(w/2)] + O(phi^(3L/4)).

Equivalently Z(X)=X^alpha F(log2 X)+O(X^(3alpha/4)), where the continuous 1-periodic F is given on w∈[1,2) by

    F(log2 w)=[phi+G(w)+phi G(w/2)]/(sqrt5*w^alpha).

F is strictly positive and NONCONSTANT. In particular this is a genuine log-periodic Fibonacci height count (unlike the exact ordinary binary leading phase cancellation in S231). It is an asymptotic for canonical word representations, not distinct values.

### Proof of the limit and rate

Let v have exactly l bits and no adjacent ones. The number of these words is Fibonacci F_l (F_1=F_2=1). The binary adjacency matrix [[1,1],[1,0]] has eigenvalues phi and -1/phi, Perron vector (phi,1). Counting completions between prescribed top and bottom j-bit strings gives an entry of a power of this matrix; the Perron term factors into the product of the two boundary laws just described. For j<=l/2-1 the relative error on each allowed prefix pair is O(phi^(-2(l-2j))), uniformly, because all Perron vector entries are positive and the second eigenvalue ratio is -phi^-2. Thus its total variation error is the same order. This proves joint independence of the two finite-end cylinders in the limit, not independence of digits within either end. The boundary for V is proportional to the Perron vector (not its square): the opposite endpoint is free, while U begins with a prescribed1.

Let U_l=v/2^l, V_l=radical-inverse(v) with finite binary digits read from low end. S91's audited digit estimate (B3) for h=1+2v-Q(v) gives

    h/2^l = U_l (2−V_l)+O(l 2^-l).

Indeed h/(2v+1)=1−V_l/2+O(l/2^l). Truncating both boundaries to j digits perturbs the product by O(2^-j). Every allowed j-bit prefix for U has probability O(phi^-j) from the telescoping Perron transition law, so any dyadic interval of length 2^-j hits at most two such cells and has measure O(phi^-j). Thus the U-law is uniformly Hölder with exponent alpha; because V independent and factor 2−V bounded in [4/3,2], the CDF G is also globally Hölder alpha. Take j=floor(l/4). The probability that h/2^l<=t is G(t)+O(phi^-l/4) uniformly in t (finite small l absorbed into constant). Multiplying by F_l gives O(phi^(3l/4)) error.

Q(v)<=v (S91), so h>=v+1 and h<=2v+1. For X=2^L w all words of length<=L-1 satisfy the cap, and none of length>=L+2 do. Include v=0. The short contribution is 1+sum_{l=1}^{L-1}F_l=F_(L+1). The remaining lengths L,L+1 give F_L G(w)+F_(L+1)G(w/2), with the error above. Binet's formula proves the result. U lies in [1/2,2/3] and V in [0,2/3]; G(4/3)=1, G(2/3)=0 (no endpoint atom from Hölder continuity), G(1/2)=0. Periodic continuity at w=1,2 follows from G(2)=1 and phi+1=phi².

### A short rigorous nonconstant-phase certificate

If F were constant, comparing w=1 and w=4/3 would force

    G(1)=phi²/(4/3)^alpha−phi.

The right hand side is <0.544: phi in (1.6180,1.6181), alpha>2/3 since phi³>4, and (4/3)^(2/3)>1.2114 since 1.2114³<16/9. These rational bounds certify it.

On the other hand the following disjoint prefix events force U(2−V)<=1 (a missing tail is bounded by the infinite alternating bits). The displayed probabilities are exact products of the two boundary Markov probabilities:

    V begins 1, any U                         phi^-2
    V begins 01, U begins 1000                phi^-5
    V begins 0101, U begins 1001               phi^-8
    V begins 001, U begins 10000              phi^-7
    V begins 0001, U begins 100000            phi^-9
    V begins 00001, U begins 1000000          phi^-11.

For example U beginning1001 has U<=7/12 and V beginning0101 has V>=5/16, hence product <=(7/12)*(27/16)<1. The other prefix upper/lower bounds follow by the same geometric alternating tail, and the first event always works since U<=2/3. Only V0101 nests V01, but the U prefixes in those rows are mutually exclusive. The probability sum exceeds0.5459 even replacing phi by 1.6181 in all reciprocal powers. Contradiction. Thus phase nonconstancy is proved without relying on a numerical simulation of G.

## 3. Exact checks and scope

Literal A,C affine recursion for every word of total weight0..18, with no repeated word, compared h to the reversed clock's Q read at x=2,d=1; all 10,945 checks pass.

{
  "seen": 10945,
  "rows": [
    {
      "n": 0,
      "cnt": 1,
      "distinctH": 1
    },
    {
      "n": 1,
      "cnt": 1,
      "distinctH": 1
    },
    {
      "n": 2,
      "cnt": 2,
      "distinctH": 2
    },
    {
      "n": 3,
      "cnt": 3,
      "distinctH": 3
    },
    {
      "n": 4,
      "cnt": 5,
      "distinctH": 4
    },
    {
      "n": 5,
      "cnt": 8,
      "distinctH": 7
    },
    {
      "n": 6,
      "cnt": 13,
      "distinctH": 11
    },
    {
      "n": 7,
      "cnt": 21,
      "distinctH": 18
    },
    {
      "n": 8,
      "cnt": 34,
      "distinctH": 29
    },
    {
      "n": 9,
      "cnt": 55,
      "distinctH": 50
    },
    {
      "n": 10,
      "cnt": 89,
      "distinctH": 82
    },
    {
      "n": 11,
      "cnt": 144,
      "distinctH": 134
    },
    {
      "n": 12,
      "cnt": 233,
      "distinctH": 221
    },
    {
      "n": 13,
      "cnt": 377,
      "distinctH": 359
    },
    {
      "n": 14,
      "cnt": 610,
      "distinctH": 587
    },
    {
      "n": 15,
      "cnt": 987,
      "distinctH": 955
    },
    {
      "n": 16,
      "cnt": 1597,
      "distinctH": 1547
    },
    {
      "n": 17,
      "cnt": 2584,
      "distinctH": 2515
    },
    {
      "n": 18,
      "cnt": 4181,
      "distinctH": 4085
    }
  ]
}

The v=4,5 collision is an explicit hostile control against equating canonical word mass with scalar occupancy. A separate exploratory scan of all 17,711 noadj words v<2^20 finds 17,451 distinct h values; no asymptotic collision claim. The number of representations below X is Theta(X^alpha), hence this particular alphabet cannot itself give positive density of the full spectrum (even with trailing A allowed, which doesn't increase scalar support). A sharp theorem for the distinct values within it is still open.

## Dictionary

S238 affine planar cancellation, S237 pair energy, S231 dyadic phase cancellation, S221 Ferrers clock and Zeckendorf's no-adjacent-one grammar combine on one literal object: a Fibonacci reversible history, a binary height nonlinear read, and a genuinely nonconstant periodic counting phase. Compare Shannon's S74 golden Markov cut-lifetime bridge: the endpoint conditioning changes the boundary law, not the Perron eigenvalue. The result does not license formal inverse generators, a new global Hamilton spectrum, or a correspondence to every Zeckendorf digit value.
