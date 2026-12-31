# Exact two-defect ledger and the subquadratic correction from converse merging

Source: [S243](https://github.com/eliottcassidy2000/math/commit/0928b696d85d9fb1c3e0022fbb41482d34261213). The first-order almost-regular conclusion is correct, but the finite error estimate and random-regular/expander interpretations are not. This extends the [ordinary twin correction](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4) and [signed one-defect ledger](https://github.com/eliottcassidy2000/each-problem/commit/a9eb50e5ff717663c3304c4e999094dd599bc00c), and independently supplies a finite, physical near-converse bound.

## Exact two-flip transporter sum
Let K_n^epsilon be the sum over ordinary tournament classes T of the number of distinct unordered two-element sets F of physical arc coordinates for which T^F is isomorphic to c^epsilon T, epsilon=0 or1. This is neither a count of pairs of distinct darts modulo stabilizers nor a count of simple parallel edges.

For a permutation type lambda, record every unordered-pair orbit's length L_i and ordinary return sign eta_i. Within a cycle of size l there are floor((l-1)/2) orbits (l,+), with also (l/2,-) if l even. Across cycles a,b there are gcd(a,b) copies of (lcm(a,b),+). Write b for the number of these orbits and z_lambda for the usual centralizer denominator. Replace each ordinary sign by eta_i*(-1)^(epsilon L_i), and let N be the multiset of lengths of negative-return orbits. Then
```
K_n^epsilon = sum_lambda 2^b/z_lambda * W2(lambda,epsilon)
W2 = sum_i binom(L_i,2)   if N is empty
   = L_1*L_2              if N has exactly two lengths L_1,L_2
   = 0                    otherwise.
```
Proof: the signed orbit recursion prescribing two discrepancy positions is consistent iff the number in each orbit has parity equal to its negative-return bit. With zero negative orbits choose both discrepancies within the same positive orbit; with two negative orbits choose one in each; otherwise impossible. Every consistent pair of sites allows 2^b starting boards. Count labeled triples (T,F,g) with c^epsilon gT=T^F. The transporter cardinality is |Aut T| if nonempty; dividing by n! exactly leaves one occurrence for every physical F per ordinary class. This is the extension of the one-discrepancy proof, not an assumption that the two discrepant marks themselves represent different dart orbits.

Let B be the number of self-converse ordinary classes and J the physical signed one-defect sum. The number of ordinary classes whose converse lies within graph distance≤2 is at most B+J+K^1 (every exceptional class contributes at least one). The exact ledger:
```text
n K^0 K^1
3 2 2
4 10 16
5 48 52
6 200 164
7 984 944
8 6384 2928
9 68800 45728
10 1313088 192512
11 45453920 7037152
12 2837056576 45764352
13 318686014464 3438536192
14 64764426902144 36858653632
15 23984595286968192 5473525688576
16 16303476531214341632 100229396574720
n B J K^1 (sum is upper bound)
3 2 2 2 6
4 2 6 16 24
5 8 8 52 68
6 12 40 164 216
7 88 48 944 1080
8 176 760 2928 3864
9 2752 720 45728 49200
10 8784 45184 192512 246480
11 279968 27648 7037152 7344768
12 1492288 9038432 45764352 56295072
13 95458560 3361664 3438536192 3537356416
14 872687552 6126538880 36858653632 43857880064
```

## Sharper asymptotic bound on this actual bank
Let n=2h or 2h+1. Write B0=2^floor(n²/4)/(2^h h!). The all-transposition site type (with one singleton if odd) contributes B0 to B. For its pair orbits, all signed returns are positive, and the count of length-2 orbits is h(h-1) for even n and h² for odd n. Thus its K^1 contribution is exactly that factor times B0. All other types with at most 2 negative-return orbits are negligible relative to B0 times any fixed positive power of n, except the type obtained by replacing one transposition by two singleton sites at even n. That type has one negative orbit and contributes only to J (with weight h B0). The resulting asymptotic laws:
```
B ~ B0,
K^1 ~ h(h-1) B0 (even), h^2 B0 (odd),
J ~ h B0 (even), J = o(B0) (odd).
```
Proof of negligible types: a signed permutation admitting ≤2 discrepancies has at most two singleton sites, since each fixed pair among the singletons is inconsistent. Let p denote the number of transpositions, f≤2 the singleton count, s the number of sites on cycles of length≥3, q=f+s; n=2p+q. For the remaining q sites write b_rest for the internal pair-orbit count. Then
```
b = p² + p*(f+sum_{l>=3} gcd(2,l)) + b_rest.
b0-b = p*(q-f-sum gcd(2,l)) + floor(q²/4)-b_rest.
```
There are no 2-cycles on those q sites, at most one fixed pair, and all other pair orbits have length≥2, so b_rest≤floor(q²/4) (q=0,1 direct, otherwise use (binom(q,2)+1)/2). First term is ≥p*s/2. If s≤n/4 and s≥3, then p≥3n/8-1, so b0-b≥(3n/16-1/2)s. The centralizer ratio against the all-pairs type is at most 2^(h-p) h^(h-p) ≤ n^(s/2+2) for n sufficiently large; at most 2^(s+2) residual partitions. Their total relative weight is exponentially small, also after O(n^4) discrepancy choices. If s>n/4, among the q internal pairs only the antipodal pair coordinates on 4-cycles have orbit length two, at most s/2 such coordinates; at most one fixed pair and all the rest orbit length≥3. So b_rest≤binom(q,2)/3+O(q), and b0-b≥q²/12-O(q)=Ω(n²). The denominator ratio and number of partitions are exp(O(n log n)), negligible. Finally s=0 and f≤2 gives exactly the baseline and the even two-singleton exception already described. This proves the three laws.

## Consequence for simple graph average degrees
Let V,E be ordinary simple counts and Vc,Ec be converse merged counts. The involution c on ordinary vertices is locally bijective on simple neighbors whenever the distance from T to cT exceeds 2: no fixed vertex, no edge to its own converse, and no pair of neighbors merged. Every failure affects at most m=binom(n,2) incidences. The number of exceptional classes is bounded by B+J+K^1. Also Vc=(V+B)/2 exactly. Hence
```
|2Ec/(m Vc)-2E/(m V)| = O((B+J+K^1)/V)
                    = O(n² B0/V)
                    = 2^(-n²/4 + (n/2)log2 n + O(n)).
```
The last expression is an upper bound, not a matching lower expansion. This prices the exceptional bank by exact physical marks rather than using a full arbitrary n! penalty twice. It independently extends the [ordinary second degree-deficit transfer](https://github.com/eliottcassidy2000/each-problem/commit/e29ceda5c0a4daceeac3a9b0505cb3b34063bbcf) and [converse transfer](https://github.com/eliottcassidy2000/each-problem/commit/d2b3b88f175ad081fd45c1cbd7a86765c70262a2). Their audited ordinary two-carrier parallel asymptotic implies the coefficient 7/2 persists at the second exponential scale. The exact two-flip bank here does not identify that parallel excess, which requires excluding same dart orbits and loop targets.

## Archive numerical correction
By S241, E <= U-R = (D-R)/2 (since at least the R reversible loops are removed). Thus D/2 overestimates E in relative units of D/2 by at least R/D. At n=12, R/D=9,937,755,904/10,169,189,235,712 >.0009, i.e. >0.09%, contradicting the archive's alleged <0.002% error, without needing a simple graph census. The limit E~D/2 is correct. Degree tends to m, not the local structure of a random regular graph: at a vertex of signed displacement >4 every pair of arc coordinates produces an induced four-cycle, while the expected number at a uniform vertex in a random m-regular graph with exponentially many vertices tends to zero. The [square-completion proof](https://github.com/eliottcassidy2000/each-problem/commit/8ef02ec4b24a78020ed554a404e11382e2cbb8c0) and [balanced cut theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/edadb6fd7414f074bea3f27dd97c5f49f3d17e89) explicitly refute a random-like constant normalized expansion inference.

## Replay
```python
from math import factorial, gcd
from collections import Counter
from fractions import Fraction
def parts(n,l=1):
    if not n: yield ()
    for k in range(l,n+1):
        for p in parts(n-k,k): yield (k,)+p
def orbits(p):
    out=[]
    for a in p:
        out += [(a,0)]*((a-1)//2)
        if a%2==0: out.append((a//2,1))
    for i,a in enumerate(p):
        for b in p[i+1:]:
            d=gcd(a,b); out += [(a*b//d,0)]*d
    return out
for n in range(3,17):
    K=[Fraction(0),Fraction(0)]
    for p in parts(n):
        z=1
        for a,m in Counter(p).items(): z*=a**m*factorial(m)
        O=orbits(p); b=len(O)
        for e in (0,1):
            neg=[L for L,s in O if s^(e*(L%2))]
            w=sum(L*(L-1)//2 for L,s in O) if not neg else neg[0]*neg[1] if len(neg)==2 else 0
            K[e]+=Fraction(w*2**b,z)
    assert all(x.denominator==1 for x in K)
    print(n,*K)
```

Archive lenses: [complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4), [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [order-two/three accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). The two-defect sign-return count keeps the actual orbit pair rather than treating near-converse or parallel edits as independent.
