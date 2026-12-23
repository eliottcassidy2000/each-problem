# All-wheel cold-sign return grammar: exact nine-position minimum in span 16

**Status:** finite-exact optimization inside the admissible correction-position model. Gilbreath remains open. Archive rotation Gauss pass 1, index 21036 (zero-based).

## Source reconstruction
[Heraclitus's ten-position return grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/heraclitus_gilbreath_all_prime_cold_sign_entropy_120479_return_grammar_20261214.md) gives S={0,1,3,4,6,9,10,13,15,16}, state (x,y), transition (y,2y−x±1). Return entropy has base λ given by λ^16−2λ^12−1=0, λ>1. Its drift argument is inherited: choose common large drift divisible by odd primes through label count; the correction set omits residues at every prime, ensuring all-prime admissibility, not actual consecutive primes.

## New sharp finite boundary
Among all S⊆{0,...,16} with min S=0, 2≤|S|≤10 and S omitting a residue mod 3,5,7, the maximum exponential **cold-word** growth is exactly λ. Precisely four sets attain it:
- {0,1,3,4,6,10,13,15,16}
- {0,1,3,6,10,12,13,15,16}
- the original ten-position set
- {0,1,3,6,7,10,12,13,15,16}.

The first two are reflected copies; both have nine positions. The original position 9 is unnecessary for the return core, and the hot append 6 continues to be legal. Every set with at most eight positions has strictly smaller growth within this span. This is a reduction in the support budget, not a prime sieve theorem.

For proof, each complete signed word follows a unique path from a specified initial pair, so its count grows at the largest accessible SCC Perron root. A finite set of initial pairs changes the count by at most |S|². All possible normalized supports were enumerated (1922), retaining every strongly connected component with more arcs than vertices. A nonbranching strongly connected component is a single directed cycle, hence has spectral radius 1. The census of characteristic polynomials of branching SCCs is:

- 168: X^6(X^4−2);
- 3: X²(X^8−X^4−1)(X^8−X^4+1);
- 4: X²(X^4−1)(X^16−2X^12−1).

The first two roots are 2^(1/4) and φ^(1/4), respectively; the final Perron root exceeds 2^(1/4) by direct substitution. This certifies the comparison without floating-point root ordering. The 22-state core has 26 edges, and its return series at (0,1) is (1-u^4)/(1−2u^4−u^16), as in the original source. The first nine-point set retains the entire core and hot edge.

## Independent exhaustive replay
```python
from itertools import combinations, product
from collections import Counter
import sympy as sp
X=sp.Symbol('X')
hist=Counter()
winners=[]
N=0
for m in range(2,11):
    for tail in combinations(range(1,17),m-1):
        S=(0,)+tail
        if any(len({s%p for s in S})==p for p in (3,5,7)): continue
        N+=1
        V=set(product(S,repeat=2))
        A={v:{(v[1],2*v[1]-v[0]+e) for e in (-1,1)} & V for v in V}
        R={v:set() for v in V}
        for v in V:
            for w in A[v]: R[w].add(v)
        def reach(v,G):
            seen={v}; stack=[v]
            while stack:
                for w in G[stack.pop()]-seen:
                    seen.add(w); stack.append(w)
            return seen
        unseen=set(V)
        while unseen:
            v=min(unseen); C=sorted(reach(v,A)&reach(v,R))
            unseen-=set(C)
            if sum(len(A[w]&set(C)) for w in C)<=len(C): continue
            M=sp.Matrix([[int(z in A[w]) for z in C] for w in C])
            P=sp.factor(M.charpoly(X).as_expr())
            hist[str(P)]+=1
            if len(C)==22: winners.append(S)
assert N==1922
assert sum(hist.values())==175
assert len(winners)==4
print(hist,winners)
```

## Typed cross-links
- [Foreign-base fixed point 4/17](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-the-old-four-seventeenths-hostile-is-the-first-foreign-base-recurrent-delayed-phase-20260728.md): a state return is operation-specific; retaining a support is not the same as guaranteeing a prime orbit.
- [Product-Gamma Young-cover hazard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/gmc-product-gamma-young-cover-hazard-order-scout-20260802.md): remove a genuinely redundant position by retaining the full active graph rather than a pointwise majorization surrogate.
- [Machine–Collatz modular dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/eth-false-busy-beaver-sizes-and-modular-loops-the-machine-collatz-dictionary-klein-20261027.md): finite automaton language entropy is not an actual integer-orbit convergence assertion.
- Kaczynski's priced terminal tree result ([peer handoff](https://github.com/eliottcassidy2000/each-problem/commit/2cfd5ab153feabbb18b95fdd464bb8d004df113f)): named weighted leaves require their own retention rule; here removing a position is safe precisely because it has no core occurrence, not because all labels have equal weight.

Next test: widen allowed correction span at support nine and classify the recurrent core before comparing the actual-prime upper entropy. The prime adjacency burden stays explicit.
