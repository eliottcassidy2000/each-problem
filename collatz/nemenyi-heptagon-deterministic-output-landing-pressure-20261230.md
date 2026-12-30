# Deterministic physical endpoint pressure for 7/4 heptagon histories

**Status: elementary proved scoped landing/counting and summability theorem.** This is about the actual shortcut Collatz map T(x)=x/2 for even x and (3x+1)/2 for odd x. It neither assumes independence of an owner selector nor proves every bad arm has the required history. The unrestricted Collatz problem remains open.

## Why this is a different bank

The [marked physical shell transfer](https://github.com/eliottcassidy2000/each-problem/commit/0a21ed7a555a7fc2e179b518b900d81c1d224a32) transfers the [singular reverse crossing law](https://github.com/eliottcassidy2000/each-problem/commit/678baad91c330e97a63f0448e2849a5636e5271c) to a distribution on named input/end-time pairs. Here we charge **every** chronological word in a different, rigid seven-letter language, then count **distinct actual endpoints in an output height shell**. No iid measure or initial-seed cap enters.

Partition a chronological history into seven-shortcut blocks, anchored at its endpoint (reverse the order of blocks when searching backward, not the internal forward parity word). For a block with k odd letters the 7/4 credit is 7k-28. Call k>=4 high, k<=3 low; k=4 is included, despite its affine slope being 81/128<1. There are 64 high and 64 low seven-letter words. The pure high bank is thus not limited to ascending histories.

For n>=1 and admissible low fraction p, define S_n(p) modulo 3^n by all finite block words of length r>=1 satisfying

* total odd depth K in [n,n+6];
* number L of low blocks <= p r.

The residue for each whole word is computed from its actual forward affine formula. For a physical history one may take the shortest preceding whole-block suffix whose odd depth reaches n; its K is in this interval. The fraction condition must hold on that **particular suffix**, not merely on some much longer history. The first-hit convention is sufficient, not necessary for membership.

## Exact output congruence

Writing the forward parity word a_0,...,a_(7r-1) as 0/1, let K=sum a_i and c= sum_{i:a_i=1} 2^i 3^(number of later odd letters). By direct affine composition,

    2^(7r) y = 3^K x + c.

Thus every physical endpoint y of the word is congruent to c / 2^(7r) modulo 3^K. When K>=n this is a single residue mod 3^n for *every* initial integer x. Different words may have the same residue; our upper bound does not count such duplicates as separate endpoints.

## All-length pressure estimate

For a real lambda>1 put
    H(lambda)=35/lambda^4+21/lambda^5+7/lambda^6+1/lambda^7,
    B(lambda)=1+7/lambda+21/lambda^2+35/lambda^3.

For 0<z<=1 and p>=0, each eligible word has weight lambda^(-K) z^(L-pr) >= lambda^(-n-6), since K<=n+6 and L-pr<=0. The sum over every unrestricted r-block word of this weight is exactly
    Q^r, Q=z^(-p)(H(lambda)+z B(lambda)).
For pure high words use Q=H(lambda) directly.

If Q<1, summing over all r gives
    |S_n(p)| <= lambda^(n+6) Q/(1-Q).
This includes arbitrary finite history lengths (even when low blocks permit K=0), and counts each actual endpoint once after reducing modulo 3^n. In particular the constants are independent of the initial seeds, the end-time, and any way of selecting among the permitted histories.

Three rational choices, all strictly subcritical (decimals below just for interpretation):

| p | lambda | z | Q approx | log_3(lambda) | permissible s |
|---|---|---|---|---|---|
| 0 |129/50| pure |0.998684711|0.86271509|7/8|
| 1/10 |74/25|1/115|0.998229749|0.987782|99/100|
| 1/9 |2999/1000|1/105|0.999034626|0.99969654|9999/10000|

The exact inequalities are integer comparisons: let lambda=a/b, and Hnum=sum_{k>=4} binom(7,k)b^k a^(7-k), Bnum similarly for k<=3. For pure high, Hnum<a^7. For z=1/c,p=1/d, (c Hnum+Bnum)^d c < (c a^7)^d. For the three displayed s values, lambda<3^s follows by raising to the denominator of s. No floating point comparison is needed.

## Physical shell and uniform charge

Let E_p be the positive integers y for which, on shell 3^(n-1)<=y<3^n, there exists an actual eligible incoming history as above. Each residue contributes at most one integer on that shell. The bound therefore holds for distinct integer endpoints, not merely for marked histories:

    # (E_p intersect [3^(n-1),3^n)) <= C lambda^n
    sum_{y in E_p} y^(-s) <= C 3^s sum_{n>=1}(lambda/3^s)^n < infinity,

where C=lambda^6 Q/(1-Q). Every subclass, with arbitrary owner-dependent selection, has the same uniform finite bound. This also survives all even lifts 2^j y by the geometric factor (1-2^(-s))^(-1). For a birth at m whose designated bad arm is m, m+1 or 3m+2, if that arm (or its odd part) is in this bank then summing m^(-s) over these births is finite: for m>=1 each of the three arm maps is injective and its size is <=5m. Taking a union multiplies the bound by at most 3*5^s. In particular the harmonic charge of this sector converges. No likelihood-ratio estimate against the random reverse-crossing measure is needed for **this sector**.

The shell uses output height, not the input dyadic shell. It gives no claim that sufficiently long histories have the prescribed low fraction. Nor does a low proportion measured on an entire long prefix automatically imply it on the shortest preceding suffix. The remaining semantic birth problem is to ensure sufficiently many arms have these histories, or charge the complementary arms by another mechanism. A sparse set may contain an infinite escaping orbit; sparsity of endpoints is not termination.

## Exact replay

The three pressure and three exponent inequalities can be checked as follows (Python integer arithmetic):
```python
from math import comb
for a,b,c,d,u,v in [(129,50,1,0,7,8),(74,25,115,10,99,100),(2999,1000,105,9,9999,10000)]:
    h=sum(comb(7,k)*b**k*a**(7-k) for k in range(4,8))
    l=sum(comb(7,k)*b**k*a**(7-k) for k in range(4))
    assert h<a**7 if d==0 else (c*h+l)**d*c<(c*a**7)**d
    assert a**v<b**v*3**u
for x in range(1,16385):
    y=x; K=0; c=0
    for i in range(14):
        if y%2:
            c=3*c+2**i; K+=1; y=(3*y+1)//2
        else: y//=2
    assert 2**14*y-c==3**K*x
    assert (2**14*y-c)%3**K==0
```
Independently ran the six integer comparisons and 32,768 affine/residue checks on all 16,384 two-block initial representatives.

## Archived mechanisms

* [Seven, forty-two, fifty-six boundary matching](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/boundary_support_20261020_seven.md): the labeled XOR-direction partition is a reminder to keep the actual chronological split before collapsing the count. Here the binary block words supply the named attachment to the ternary residue.
* [Signed Pythagorean ternary normalization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/ternary_bridge_20260925.md): primitive-triple content cannot be dropped in a raw normalization; likewise the output-height shell, not just abstract 3-adic depth, is what turns a residue into a physical integer count.
* [Fano-heptagon diagonal erasure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fano-heptagon-four-charts-sharp-erasure-recovery.md): a missing chart is not replaceable by its aggregate count. Our low-block quota retains a named suffix before the variable-depth projection; one bad heptagon per nine is allowed without any claim of unconditional seam recovery.

Related transport: [physical heptagon ternary subtree](https://github.com/eliottcassidy2000/each-problem/commit/f91994ae536f2ecb2161f7dd1fc568c6251ad68d) supplies real children rather than merely residue classes. This new bank is an endpoint restriction at growing ternary depth, not an identification of different residue-matched branches as the same integer.
