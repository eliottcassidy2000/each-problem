# S150: every mixed triangle-wrapper and ordinal-join read has one exact Smith lattice

Rotation 60/5413. Historical [S150 transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/transfer/TRANSFER.md) proves a full ordered-cover transfer and [fixed-root barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/prime_induction/RESULT.md) limits finite rays. [S159 cycle profiles](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/session159_constructions_20261103/cycle_profiles/NOTE.md) provides the finite-difference formula and central-factorial sample lattice. [Heraclitus square-seam modular state](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/research/heraclitus-outer-chord-triangle-wrapper-sharp-modular-state.md) calculates the same factorial sequence for a FIXED singleton/pair seed stream's Hankel rank. Here we resolve a different reconstruction question: the *entire mixed physical query bank* on an arbitrary unknown cover polynomial. In particular intervening ordinal joins by arbitrary known tournaments cannot buy even one additional modular direction.

## 1. Four-diagonal ordered-cover transfer

Let C_k(T) count ordered k nonempty paths covering T, C_0=0 if nonempty. Let G(T)=C3[T,1,1]. In the S150 word-transfer formula use k identical T letters and x,y once each. Count good adjacent pairs in {(T,x),(x,y),(y,T)}. There are respectively

    g = 0, 1, 2, 3
    N_g(k) = k+2, 2k−2, k²−k+3, k−1                 (k≥1).

Proof: for x before y, write a,b,c nonnegative T-run counts in their three gaps. Good edges count [a>0]+[b=0]+[c>0]. When b=0 there are two with g=2 and k−1 with g=3; when b>0 there are one with g=0, 2(k−1) with g=1, and (k−1)(k−2)/2 with g=2. For y before x only the middle gap matters, contributing g=2 for each of k(k+1)/2 positive middle gaps and g=0 for k+1 empty-middle words. These sum to (k+1)(k+2).

A word with g good edges and k+1−g bad has cut generating polynomial z^(k+1−g)(1+z)^g. Summing gives four nonzero positions M(q,k), q=k−1,k,k+1,k+2, with weights k−1, k(k+2), (k+1)(2k+1), (k+1)(k+2). Thus exactly

    C_q(GT)=q C_(q+1)(T)+q(q+2) C_q(T)
              +q(2q−1) C_(q−1)(T)+q(q−1) C_(q−2)(T).

In particular the q=1 row is the historical H'=3H+C2. In unordered coordinates U_q=C_q/q!, the weights are q(q+1), q(q+2), 2q−1, 1. This direct short-stencil derivation is equivalent to the known finite-difference formula, not a claim of novel path-cover calculus.

## 2. Exact universal lattice of mixed reads

Define P_T(r)=Σ_k binom(r,k)C_k(T), the ordered r-slot cover polynomial including empty slots. It is an integer power-basis polynomial of degree n and parity of n by the archived odd-cycle packing identity. For a nonempty unknown seed let parity ε be 1 or 2 (odd or even), dimension d, and allow the entire relaxed lattice

    L_{ε,d}=r^ε Z[r²]_{degree in r² < d}.

Use the central-factorial basis g_j(r)=r^ε Π_(i=1)^j(r²−i²), j=0,..,d−1. It is monic triangular integral. The known sample formula gives values at positive integers divisible by D_j=(2j+ε)!/ε!, vanishing on 1,...,j, and g_j(j+1)=D_j. The even formula uses ε!=2. Let

    B_j=j!D_j.

A legal experiment starts with the unknown input polynomial P, takes any finite sequence of:
* G: P(r)→r²P(r)+r[P(r+1)−P(r−1)] (physical triangle wrapper);
* J_Q: P(r)→Q(r)P(r), where Q is ANY fixed known tournament cover polynomial (physical ordinal join). Allow even any fixed integer-valued polynomial Q for the algebraic lower bound.
Read the final value at r=1, the Hamilton count. Identity/no-op read is allowed.

**Theorem.** For every such mixed experiment the coefficient on the unknown g_j direction is divisible by B_j. The first d reads of pure G iterates, times t=0,...,d−1, generate the entire same integer row lattice. In the g_j coordinates its Smith factors are exactly B_0,...,B_(d−1).

Proof: expand the evaluation at r=1 of the sequence as a finite sum of paths on the positive integer sample positions. A G step may stay, weight r², move up, weight r, or down, weight −r. A J_Q step stays, weight Q(r), integer. A path hitting 0 contributes zero: if terminal, g_j(0)=0; otherwise the next G step has zero coefficient and multiplication cannot move it. For any nonzero contribution against g_j the final position is at least j+1. It must have crossed every upward edge r→r+1 for r=1,..,j, so its path weight contains a factor j!. Terminal g_j value contains D_j. Thus every coefficient is a multiple of B_j, with negative contributions harmless.

For pure G^t the coefficient is zero when t<j. At t=j the only surviving path is all upward, whose weight j! times g_j(j+1) is B_j. Therefore the first d row matrix is U·diag(B_j), with U integral unit lower triangular. Such U has integral inverse. Every mixed row belongs to the lattice diag(B_j)Z^d already generated by these d physical reads. The sequence B_j divides B_(j+1) (ratio (j+1)(2j+ε+1)(2j+ε+2)), proving the Smith assertion.

Consequences: integer reconstruction of arbitrary relaxed seed coefficients from d pure-wrapper reads is exact by forward substitution and division by B_j. The d reads are minimal even among arbitrary mixed linear experiments (rank over Q; see adaptive argument below). Extra ordinal factors or arbitrary placements may make new H-values but cannot reveal a new linear aspect of the seed. This is an exact "marked frame" invariant of a specified grammar.

## 3. Sharp adaptive modular probe count; known leading coefficient

Modulo any M≥2 write z_j for the g_j coefficients. Two relaxed profiles have identical reads in EVERY legal mixed experiment iff

    B_j(z_j−z'_j)=0 mod M for all j.

Hence the observable quotient is the product of cyclic groups of orders M/gcd(M,B_j). Its information content for a uniform input class is the sum of their base-two logs. The minimum WORST-CASE NUMBER of scalar mod-M experiments, even adaptively chosen from the mixed grammar, equals

    D=min(d, first index j with M|B_j).

Equivalently D is the number of nonzero Smith directions. Upper bound: B_j divisibility chain makes j≥D invisible, and first D pure G reads recover all B_j z_j by the unit triangular inversion.

Lower bound: choose p^a||M for which p^a does not divide B_(D−1) if D>0. Then the p-primary observable quotient has D nonzero cyclic summands. Run any deterministic exact adaptive strategy on the zero profile; along its zero transcript it chooses a fixed list of r linear forms. If r<D, their restrictions cannot inject the p-primary quotient into (Z/p^a)^r: every subgroup of the latter has at most r cyclic generators, while the quotient requires D. There is a nonzero observable quotient element in their kernel, giving exactly the same zero transcript and wrong reconstruction. This also establishes the lower bound for fixed experiments; internal randomization cannot beat it in zero-error worst-case guaranteed protocols with identical permitted queries. Nothing is assumed about a numerical inversion's stability.

For actual tournament order n, leading monomial r^n is known and all lower coefficients are even by odd-cycle packing. Subtract that monomial contribution from each physical read. The relaxed difference lattice is now 2L_(ε,d−1), so the exact same theorem replaces B_j by 2B_j and dimension by d−1. This is sharp for the stated integer parity relaxation, and an upper bound for distinguishing actual tournament profiles. It is NOT a claim that all profiles in the relaxation are physically realizable, or that actual tournament isomorphism is reconstructed from unmarked polynomial data.

Examples for sufficiently large d (without known-leading restriction): modulus144 needs 3 odd or 2 even reads; modulus1440 needs 3 in either parity; 625 needs 7 in either parity. These match the published special-seed width numbers for a different reason: here arbitrary initial coordinates are queried, and arbitrary interleaving of joins is allowed. The factorial debt controls reachability across sample positions.

## 4. Related exact mechanisms

* [S159 parity sample lattice](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/05-knowledge/results/session159_constructions_20261103/cycle_profiles/NOTE.md): sample access alone has D_j; requiring Euclidean physical wrapper access multiplies it by j!. Two separate integral costs, both retained in B_j.
* [S145 hook projection](https://github.com/eliottcassidy2000/each-problem/blob/60442d474d1bf5974e3c71239fe6dd2e484c37e2/chan-pak/shannon-s145-pooled-parity-hook-rank-defect.md): whole-profile rank may be correct over Q yet conceal integral kernels modulo primes. This Smith form states exactly which primes and precision budgets lose which directions.
* [S143 arithmetic adjacency paired Smith](https://github.com/eliottcassidy2000/each-problem/blob/31fe305a5398ad6a00ab02b735594666c024808d/absolute-shtuka/shannon-s143-cyclic-adjacency-three-plus-one-smith.md): ordinary polynomial evaluation retains a diagonal integral defect which a different Hadamard observer can repair. In the present grammar ordinal multipliers cannot repair any of the wrapper debt; an additional physical operation must jump over sample gates or alter their weights.
* [Peer S186 two-port reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/ea4a3ed61cf6faf6f47e1686c15ee17a672ce53c): a directional C read restores the ordered strong components lost in a scalar product. The present all-mixed theorem is complementary: unlimited scalar ordinal multiplication is never a substitute for the directional observer. This is an exact distinction of a polynomial profile and a physical tournament, not a general reconstruction theorem.

## 5. Controls

Exact BigInt checks for both parities, ten central basis directions, pure depths0..10 (220 triangular/divisibility controls), and every binary word in G and multiplication by r of lengths0..8 (10,220 controls), verify the universal divisibility and leading diagonal. Modular cutoff checked at 16 moduli in both parities.

```python
from math import factorial as f
from itertools import product
for e in (1,2):
    for k in range(10):
        B=f(k)*f(2*k+e)//f(e)
        def g(r):
            z=r**e
            for j in range(1,k+1): z*=r*r-j*j
            return z
        for t in range(11):
            for w in (product((0,1),repeat=t) if t<=8 else [(1,)*t]):
                a=[g(r) for r in range(t+2)]
                for op in w:
                    if op: a=[r*r*x+r*(a[r+1]-(a[r-1] if r else 0)) for r,x in enumerate(a[:-1])]
                    else: a=[r*x for r,x in enumerate(a)]
                if a[1]%B: raise ValueError((e,k,w))
                if all(w) and ((t<k and a[1]) or (t==k and a[1]!=B)): raise ValueError((e,k,w,'tri'))
```

Open direction: find an actual third physical operation changing the mandatory upward factor j!, without merely multiplying or rebracketing the inherited profiles. The exact lattice theorem explains why repeated old operations cannot solve this particular reconstruction obstruction.
