# All-distance return cycle index and the parity switch at three defects

Source: [S243b](https://github.com/eliottcassidy2000/math/commit/c0d053e29c8a41500ea78b871ff6015055d89f33), actual `04-computation/case_b_proof_s243b.py`. The failed direct count had three omissions: after swapping a,b it keeps only one of the two outside-contact equations, though their composition requires tau^2-invariance; it counts every unordered-pair orbit as free even when the return reverses the orientation; and it counts both starts of the same cube edge. The corrected ordinary Case B is C_(n-2)/2, where C_k counts binary-colored tournaments up to isomorphism; see [S241](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4). This transfer goes beyond the repair by computing every physical return-distance level at once.

## Exact polynomial
For e=0,1, define W_n^e(r)=sum over ordinary tournament classes T of the number of physical r-element flip sets F such that T^F is isomorphic to c^e T, c converse. Set m=binom(n,2). This is a sum of physical marked sets, not stabilizer orbits and not a distance histogram of independent boards.

For permutation type lambda, construct the unordered-pair orbits (length L, orientation sign eta=±1 as in [S243](https://github.com/eliottcassidy2000/each-problem/commit/faceae856b3c2b677ce6511b1a2db94d09187c79)); let b be the number of orbits and z_lambda its centralizer denominator. Then the entire polynomial is
```
F_n^e(x) = sum_r W_n^e(r) x^r
         = sum_lambda 2^b/z_lambda *
             product_{(L,eta)} ((1+x)^L + eta*(-1)^(e*L)*(1-x)^L)/2.
```
Proof: prescribe a difference set of arc coordinates. Each orbit requires its discrepancy count to be even or odd according to its signed return. The factor in the product is exactly the corresponding even or odd subset enumerator. For each admissible difference set there are 2^b starting boards. Double-count triples (labeled T,F,g) with c^e gT=T^F: the transporter has |Aut T| witnesses whenever nonempty, so division by n! counts physical flip sets once per ordinary class. This also shows every coefficient is a nonnegative integer. Replacing F by its complement interchanges e, hence F_n^1(x)=x^m F_n^0(1/x). Both evaluate at x=1 to 2^m, because for each class every labeled copy corresponds to one flip set. r=0,1,2 recover the earlier exact formulas.

## Fixed-distance signed asymptotics beyond two defects
Set n=2h+delta where delta=0,1. Let B0=2^(h²+delta*h)/(2^h h!). For a fixed r, as h tends to infinity:
```
r=2j       (both parities): W^1(r) ~ B0 binom(h(h+delta-1),j).
r=2j+1     (even n):       W^1(r) ~ h B0 binom(h(h-1),j).
r=2j+3     (odd n):        W^1(r) ~ (2h/3) B0 binom(h²-1,j).
```
Here j≥0. The odd n distance-one case is exceptional (the one-defect signed carrier requires a longer site cycle; its exact finite sum was already given in [S242](https://github.com/eliottcassidy2000/each-problem/commit/a9eb50e5ff717663c3304c4e999094dd599bc00c)). At odd n the third defect opens a much larger carrier: three FIXED sites, and W^1(3)~(2h/3)B0, in contrast to the exponentially suppressed distance-one count. This cannot be read from the r≤2 tables alone.

Proof: in any permutation contributing to the rth coefficient, the number f of singleton sites satisfies binom(f,2)≤r, since converse forces a mismatch on every fixed pair. Thus f=O_r(1). Let p be the number of transpositions, s the total sites in cycles of length≥3, q=f+s. As in the two-defect proof b0-b=p*(s-sum gcd(2,l))+floor(q²/4)-b_rest. The second difference is ≥-O_r(1): within the remaining q sites there are ≤r fixed pair coordinates and all other pair orbits have length≥2. The first is ≥p*s/2. When s≤n/4 this loses Ω(ns) bits if s≥3; the denominator ratio is at most n^(s/2+O_r(1)) and there are at most 2^(s+O_r(1)) partitions. Each coefficient has weight ≤binom(m,r) polynomial in n. When s>n/4 there are O_r(1) fixed and at most s/2 length-two pair coordinates within the remaining q sites (from antipodal pairs of 4-cycles); all others have orbit length≥3. Hence b_rest≤binom(q,2)/3+O_r(q), and the loss is Ω(n²). All long-cycle types are exponentially negligible relative to B0 times any fixed power of h.

For the surviving site types, write f=2a+delta, p=h-a. Every pair of singleton sites is negative of length 1; each internal transposition arc is positive length 1; across or among the transpositions all pair orbits have length 2 and signed return positive. Put s_f=binom(f,2)=2a²+(2delta-1)a and d_a=a(a+delta-1). The exact polynomial contribution of that one type is
```
B0 * [2^d_a * 2^a (h)_a / (2a+delta)!] *
       x^s_f (1+x²)^(h(h+delta-1)-d_a).
```
Here (h)_a=h(h−1)...(h−a+1); the factor records the exact centralizer ratio and extra pair orbits. It contributes only when r-s_f is nonnegative even, with leading polynomial power h^(a+r-s_f)=h^(r-2a(a+delta-1)). For even r, a=0 always qualifies and dominates. For odd r with even n, a=1 has s_f=1 and d_a=0 and dominates, giving coefficient h B0 times the displayed binomial. For odd r≥3 with odd n, a=1 has s_f=3 and d_a=1 and dominates, giving 2h/3 times B0. All other allowed a have smaller powers. When n is odd and r=1 no all-short carrier qualifies, explaining that exceptional case. These statements are fixed-r asymptotics and do not assume a growing-radius cutoff or evaluate simple-graph parallel excess.

## Replay and exact low-degree table
BigInt polynomial multiplication for every type through n=13, all coefficients checked integral, complement and total-mass identities checked across full rows of degree m. Entries below are r=0..6 (or all available).
```text
n ordinary row ; signed row
3 2,2,2,2 ; 2,2,2,2
4 4,6,10,20,16,6,2 ; 2,6,16,20,10,6,4
5 12,16,48,104,192,264,200 ; 8,8,52,120,200,264,192
6 56,60,200,564,1384,2988,4696 ; 12,40,164,536,1564,3000,4724
7 456,328,984,3184,9872,23800,59552 ; 88,48,944,1880,8488,22280,59520
8 6880,3160,6384,27544,74864,204368,603616 ; 176,760,2928,12152,44992,152848,526304
9 191536,54928,68800,448176,837472,2497632,7091744 ; 2752,720,45728,40880,433168,893856,4308704
10 9733056,1722992,1313088,14546432,16579200,65352176,130838016 ; 8784,45184,192512,962240,2606928,11517760,35311104
11 903753248,97323552,45453920,892116256,620514624,3888438880,4875218816 ; 279968,27648,7037152,2627776,87122080,71953504,773020832
12 154108311168,9941203552,2837056576,100028863232,42718442112,463287241216,360266408448 ; 1492288,9038432,45764352,274881792,722332672,4131502592,8591840128
13 48542114686912,1849298084096,318686014464,20384075374848,5297461199616,102896962798848,49156206459008 ; 95458560,3361664,3438536192,649015168,60382643840,23365994624,695203894080
```
Executable exact replay:
```python
from math import factorial,comb,gcd
from collections import Counter
from fractions import Fraction
def parts(n,l=1):
    if not n: yield ()
    for k in range(l,n+1):
        for p in parts(n-k,k): yield (k,)+p
def orbit(p):
    O=[]
    for a in p:
        O += [(a,0)]*((a-1)//2)
        if a%2==0: O.append((a//2,1))
    for i,a in enumerate(p):
        for b in p[i+1:]:
            d=gcd(a,b); O += [(a*b//d,0)]*d
    return O
for n in range(3,14):
    m=n*(n-1)//2; den=factorial(n)
    F=[[0]*(m+1) for _ in (0,1)]
    for p in parts(n):
        z=1
        for a,t in Counter(p).items(): z*=a**t*factorial(t)
        O=orbit(p); mult=den//z*2**len(O)
        for e in (0,1):
            q=[1]
            for L,s in O:
                parity=s^(e*(L%2))
                out=[0]*(len(q)+L)
                for j in range(parity,L+1,2):
                    for i,a in enumerate(q): out[i+j]+=a*comb(L,j)
                q=out
            for i,a in enumerate(q): F[e][i]+=a*mult
    assert all(a%den==0 for row in F for a in row)
    F=[[a//den for a in row] for row in F]
    assert F[0]==F[1][::-1] and sum(F[0])==2**m
    print(n,F[0][:7],F[1][:7])
```

## Connections
[Signed binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [order-two and three accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). The [planted-path Krawtchouk distance histogram](https://github.com/eliottcassidy2000/each-problem/commit/80c16c8771ea296530221ab939b878e2fc067582) observes pairs of independently sampled tournaments; this is a different, orbit-conditioned physical return polynomial. One must not identify the coefficient distributions or weight by Hamilton count without a proof.
