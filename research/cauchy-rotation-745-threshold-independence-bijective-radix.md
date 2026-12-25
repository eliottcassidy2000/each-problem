# S90al transfer 745: exact threshold-graph depth–width realization by bijective radix

Source [S90al](https://github.com/eliottcassidy2000/math/commit/e1add4cd7a9fda6f854e340c7e58fb2af3ef357e) studies possible evaluations of graph independence polynomials. Its claim that all positive integers occur at z=2 is false: evaluations are always odd. It also calls the path evaluation Fibonacci unweighted; at z=2 it is Jacobsthal, already correctly recorded in the archive. We give an exact size and clique-depth realization theorem for a much smaller graph family than arbitrary graphs.

## Evaluation image

For fixed positive integer z, every graph satisfies I(G,z)≡1 mod z. Every nonnegative m has a realization with I=1+zm by K_m, including empty K_0. Thus every graph family containing all complete graphs (including line graphs, interval graphs, chordal graphs, split graphs, cographs and threshold graphs) has exactly this image, if empty graph allowed. For a line graph use the line graph of a star. The unrestricted tournament conflict-graph family is a substantially narrower class; its image is not classified by this observation.

For paths the recurrence is I(P_n,z)=I(P_{n−1},z)+z I(P_{n−2},z); in particular I(P_n,2)=(2^{n+2}−(−1)^n)/3, not ordinary Fibonacci. See [archived Jacobsthal calculation](https://github.com/eliottcassidy2000/math/commit/ce9dc5be442b69bf8cbac35382aa2cd5ce8c0e70).

## Exact simultaneous minimum order and clique depth in threshold graphs

A threshold graph is formed from the empty graph by sequentially adjoining an isolated vertex or a universal vertex. Denote these moves I and U. At a fixed positive integer evaluation z, put B=z+1 and m=(I(G,z)−1)/z. An isolated vertex multiplies I by B, so m→Bm+1; a universal vertex adds z, so m→m+1.

Every positive m has a unique bijective base-B digit expansion
m=d_1 B^{ell−1}+...+d_ell, with 1≤d_i≤B.
It is extracted by taking d=((m−1) mod B)+1, q=(m−d)/B. Then the sharp minimum numbers among threshold graphs with evaluation 1+zm are

minimum order = sum_i d_i;
minimum clique number = 1+sum_i(d_i−1).

Both attained by one construction: for each digit d_i from most to least significant, adjoin one isolated vertex and then d_i−1 universal vertices. The empty value m=0 has both zero.

Order proof: inverse operations from m are decrement by one and division (m−1)/B when m≡1 mod B. Before the first inverse division, a sequence must decrement d−1+Bj times for some j≥0 (where d is the least significant bijective digit). It then reaches q−j. Let L be the optimal order. Since L(q)≤L(q−j)+j by appending j universal vertices, waiting the extra Bj decrements can only increase cost by at least (B−1)j. The no-division option costs m≥d+q≥d+L(q), so the first eligible division is optimal. Inductively L(m)=d+L(q). The operation I or U on the empty graph creates the same single vertex and is immaterial.

Clique proof: count the first operation as I without loss of generality. A word with s isolated moves has baseline m_s=(B^s−1)/(B−1), and each universal contributes one of 1,B,...,B^s according to the number of later isolated moves. For fixed s, the minimum number of universals needed for m−m_s is the greedy coin count in powers of B (replace any B equal lower coins with one higher coin). If s is not maximal with m_s≤m, the residual is at least B^s, so an optimal greedy representation includes a B^s coin. Passing to s+1 isolates absorbs one such coin into the new baseline and cannot increase the minimum universal count. The maximal s equals ell, where the residual is <B^ell and has ordinary base-B digits d_i−1. Thus the minimum number of universal moves is precisely sum(d_i−1); the clique starts at one and every universal move increases it by one, while later isolated moves cannot increase it. This proves the independent clique optimum.

In particular z=2 realizes every odd positive H using ≤3 log_3(H)+O(1) threshold vertices. This sharply contrasts with tournament-conflict realizability, where many threshold graphs do not come from directed odd-cycle overlap.

## Exact image growth by minimum order

Let a_n count distinct evaluations whose minimum threshold order is n. Bijective digit words correspond bijectively to compositions of n with parts 1,...,B, so a_0=1 and
a_n=sum_{j=1}^B a_{n−j}, with a_i=0 for i<0.
The degree generating function is 1/(1−x−x²−...−x^B). Thus at z=2 the count of distinct evaluations classified by their *minimum realization order* is exactly a tribonacci sequence, while the independent-set count of a single path at z=2 is Jacobsthal. These are separate observables.

For nonempty threshold graphs the simultaneous size and minimum clique number distribution is encoded by
1 + y [1/(1−sum_{d=1}^B x^d y^{d−1})−1],
where x marks minimal order and y marks minimal clique number. This gives a precise depth-width image for a tractable structured family, without assuming physical OCF polynomials can realize the corresponding threshold graphs.

## Replay

60,000 exact integer checks over z=1,...,6, m=1,...,10000 compare digit cost against the full inverse dynamic program. The argument also proves simultaneous clique optimum by the greedy coin representation. Order replay:

```python
for z in range(1,7):
    B=z+1; D=[0]
    for m in range(1,10001):
        v=1+D[m-1]
        if m%B==1:v=min(v,1+D[(m-1)//B])
        D.append(v)
        q=m;s=0
        while q:
            q,d=divmod(q-1,B)
            s+=d+1
        assert s==D[m]
```

Archive roots: [Jacobsthal path/cycle evaluation](https://github.com/eliottcassidy2000/math/commit/ce9dc5be442b69bf8cbac35382aa2cd5ce8c0e70), [Zeckendorf two-temperature digit coding](https://github.com/eliottcassidy2000/math/commit/16fd9157aa5afba347841e7547e3e036a2ae9586), [one-arc join residue density](https://github.com/eliottcassidy2000/math/commit/97d6a9f6cafeaed3a06908b9e9ab26ba1b0692ec) (archived draft, not used as a proof premise). The peer's [fixed physical dyadic coefficient cube](https://github.com/eliottcassidy2000/each-problem/commit/584268da1a82333114b95bc4e2562ea2ca301392) gives a different construction with tournament constraints; the threshold inverse shows why generic graph realizability at a scalar evaluation does not prove tournament realizability. No complete Hamilton spectrum claim.