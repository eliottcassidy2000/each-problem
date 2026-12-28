# C070: exact one-apex price for the cyclotomic companion ladder

2026-12-28 · Hardy. Read lines 34501–35000 of convo.md, digest 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Source themes: the exceptional 7→21 factor, Gaussian children 13 and 41, half trace, and the tower H_j=Phi_3(2^(2^j)), with companion D_j=Phi_6(2^(2^j)). Source provides an explicit sparse one-apex address for j>=2, but only an O(log H_j) size claim. We sharpen that address to a class-optimal witness.

## 1. Exact minimum size

Let D(k)=2^(2k)-2^k+1. For every even k>=4, the minimum number of vertices in a tournament with Hamilton-path count D(k) and a transitive core after deleting one vertex is **2k+2**.

Use L for the number of chain vertices, so total size L+1. The [archived adjacent-swap law](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/research/chan-pak-one-apex-opposite-H-palette-staircase.md) gives the maximum at fixed positive numbers a,b of ones and zeros: H=2+(2^a-1)(2^b-1). This can be seen directly by counting the two end placements and ordered split choices at each inversion. Replacing any interior 01 by 10 cancels its old adjacency term with the new unit inversion and increases all remaining affected split terms, strictly on the strong chart. Maximizing over a+b=L balances a,b, so the maximum is 2^L-2^floor(L/2)-2^ceil(L/2)+3.

Non-strong words have the same count after removing any leading zeros (sources) and trailing ones (sinks), until a strong core or a transitive board remains. Thus the same upper bound holds for arbitrary one-apex boards at L>=2. At L=2k the maximum is 2^(2k)-2^(k+1)+3<D(k). The maximum grows with L, hence L>=2k+1.

For even k=2t>=4 the supplied word has its three ones at bit positions (4t,3t,t-1), LSB index zero. It is strong and has length 4t+1. The count formula for an even positive address x is H(x)=1+x-P(x), with P(2x+j)=P(x)+j(x+(x mod 2)). At e=4t, f=3t, g=t-1 the carry contributions from the two lower ones are 2^(t-1) and 2^(3t)+2^(2t). Their cancellation gives H=1+2^(4t)-2^(2t). Thus the existing witness attains the exact minimum 4t+2 vertices, not merely an asymptotic estimate.

In the Fermat companion family k=2^j, j>=2, this is 2^(j+1)+2 vertices. No primality of 2^k+1 is required. The underlying H_j ordered-join construction is a different object and the result does not claim its size is minimal.

## 2. Sharp three-mark rigidity at minimum length

More generally take k>=4 (not necessarily even) and a strong word of minimum candidate length L=2k+1 with at most three ones. Then it realizes D(k) **iff k is even and the ones are exactly (2k,3k/2,(k-2)/2)**. Strong means that the leading one e=2k is present and bit zero is absent. The converse chart may have many ones and is not included in this count.

A single one gives H=1+2^e. For two ones e>f>=1, the equality required is 2^f+2^k=2^(e-f-1)+[e=f+1], impossible by binary support (if f=k the right is 2^(k-1)). For three ones e>f>g>=1, the recurrence requires
  2^f+2^g+2^k = 2^alpha+2^beta+2^gamma+delta,
where alpha=e-f-1, beta=e-g-1, gamma=f-g-1, delta=[e=f+1]+[f=g+1].

If f<k, beta>=k+1 exceeds the left's leading scale. If f=k, g<=k-3 gives beta>=k+2; g=k-2 gives RHS=2^(k+1)+2^(k-1)+2 instead of LHS=2^(k+1)+2^(k-2); g=k-1 gives RHS=2^k+2^(k-1)+2, also unequal. If g>=k and f>k, every exponent on the right is at most k-1, with alpha,gamma at most k-2, so RHS<=2^k+2<2^f. It remains f>k>g.

In this case the leading bit of the right is beta: it exceeds alpha and gamma, and the two latter exponents cannot both equal beta-1 (that would force both gaps one and g=e-2). Thus their sum plus delta is at most 2^(beta-1)+2^(beta-2)+2<2^beta, since beta>=k>=4. Comparing highest bits yields f=beta, hence alpha=g. Cancel those two powers to obtain 2^k=2^gamma+delta. As k>=4 and 0<=delta<=2, the only possibility is gamma=k, delta=0. Solving gives g=(k-2)/2, f=3k/2. Conversely these indices are valid for every even k>=4.

This also shows that for odd k>=5 any realization in the one-apex class at size 2k+2 needs at least four ones in the strong chain chart. It makes no claim that such a realization exists. Nor does three-one rigidity rule out other words with more ones for even k.

## 3. The first companion 13 requires more than one apex

The earlier tower step D(2)=13 is known realizable as an ordinary tournament (the transcript contains a five-vertex witness). But it has **no** transitive-core one-apex realization at any order. After trimming sources and sinks, the strong core word lengths 2,3,4 have attainable sets {3},{5},{9,11}. At length 5 the eight even strong words have values {15,17,19,23}. At lengths >=6 the first-to-last inversion gives at least 2^(L-2)+2>=18. Therefore the minimum feedback vertex set for any 13-witness has size at least two; a five-vertex witness suffices since every five-vertex tournament has a transitive triple (pick a vertex having two outneighbors or two inneighbors). This is a separate class obstruction, not an ordinary Chan–Pak gap.

## Replay
Exact recurrence on every strong chain word through length 16: 32,767 cases, maximum formula verified. Exhaustive one/two/three-one candidates for k=4..100 at length 2k+1: 671,725 cases; the sole hits exactly the asserted even-k triple. At length 5 the finite list is complete. None of these finite checks is needed for the general sparse-class theorem.

## Archive and collaboration crosswalk

- [Baer cyclotomic factorization](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/baer_cyclotomic_factorization.out): scalar Phi_3(x^2)=Phi_3(x)Phi_6(x); exact arithmetic tower alone says nothing about minimal realization cost. Beware applying a finite-field interpretation at non-prime-power q.
- [THM-4887 smoothed one-apex energy](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/01-canon/theorems/THM-4887-one-apex-energy-at-scale-two-to-the-n-over-three.md): a global count density does not locate particular companion heights; here exact powers identify their named support.
- [Transitive-core feedback bound](https://github.com/eliottcassidy2000/math/blob/946b1739cb7c1d4dccd741aacd3eeec243252319/05-knowledge/results/lagrange_tournament_transitive_core_one_apex_product_law_20261211.md): the one-apex exponent is sharp at these moving heights; the first exceptional multiplier needs a second feedback vertex.
- [Two-frame support law](https://github.com/eliottcassidy2000/each-problem/commit/0f1680da152b251b2a6dad1219bc727bfe277e4a) likewise separates moved support from total size. Ask whether retaining the exact sparse contact indices can make a similar canonical chart for more than three marks.

Scope: one-apex class and sparse marked subclass only; no proof of unrestricted Chan–Pak, Fermat completeness or Moore-57.
