# Five-lane Sierpiński prime-witness compiler: exact joint window and Proth/GCD certificates

2027-01-02. The [PrimeGrid project](https://www.primegrid.com/forum_thread.php?id=13913&menu=top) confirms the unresolved five multipliers 21181,22699,24737,55459,67607. 78557 has the known Selfridge cover; to establish it as least requires actual prime witnesses for the five. This note gives a new exact **multi-lane prime test**, not a proof of existence of a witness or a measured speedup.

## 1. No algebraic progression factorization

The five k have factorizations
21181=59·359, 22699 prime, 24737=29·853, 55459=31·1789, 67607 prime. Each has an odd prime to exponent exactly one (verified by trial division). For EVERY r>=0 and positive L, the polynomial k·2^r X^L+1 is irreducible over Q: its reciprocal X^L+k·2^r is Eisenstein at that odd prime. In particular no polynomial factorization in X=2^m can prove compositeness throughout a prescribed arithmetic progression n=r+Lm in any of the five lanes. This rules out the standard Izotov-style progression identities for these squarefree multipliers; it does not rule out covering systems or all other compositeness mechanisms.

## 2. Shortest simultaneous live offset window

Use the actual [34-prime signed period bank](https://github.com/eliottcassidy2000/each-problem/commit/5a1e7ecce611bee1b00e0633c183cffafb5d9681) from previous work. Replayed every one of 2160 physical exponent residues across all five multipliers. After reducing their exact support periods we get the known masks:
- 21181: mod120 {20,44,68,92}
- 22699: mod360 {118,190,262,334}
- 24737: mod120 {7,31,103}
- 55459: mod180 {46,58,94,118,130,154,166}
- 67607: mod360 {27,131,171,251}.

**New result:** the minimum span of any interval of exponent indices containing an eligible point from EACH lane is 22. Up to the common period360 the unique optimum starts at n=118. The named offsets, in the order of these five multipliers, are (22,0,9,0,13). Thus for every base n=118+360j the five actual candidate terms
 N_i=k_i·2^(n+d_i)+1
all avoid this 34-prime bank. This is exact and includes endpoints. Proof/replay: for each start s mod2160, find for each lane its first live site at/after s, allowing wrap; take the maximum of the five distances and minimize over s. The six minimizers mod2160 are 118,478,838,1198,1558,1918, and all have the displayed offsets. Simultaneous *same n* fails already by mod3; this is a minimal common-clock window allowing separate exponents. A larger practical sieve would require recomputing the stencil; no claim these offsets survive PrimeGrid's much larger sieve.

## 3. One common modular squaring chain certifies primes at all five different exponents

Let L be any common odd multiple of the five odd k (take their product K=44592714853532113897339, 76 bits). Put M=product N_i in a given batch (using lcm instead also works). Starting at R=3^L mod M, perform n−1 squarings modulo M, then up to 22 further squarings. At checkpoint d_i read
 G_i=gcd(R_(d_i)+1,N_i), where R_d=3^(L·2^(n+d−1)) mod M.
This is a single shared modular chain with different named checkpoint positions. It can be applied to any finite exponent bank, not just the shortest stencil.

**Exact theorem:** for n_i=n+d_i with 2^n_i>k_i and the parity surviving mod3, G_i=N_i iff N_i is prime. Moreover G_i is either 1, N_i, or a genuine prime factor q≡1 mod 2^n_i of N_i, with cofactor <k_i. In particular after removing all factors ≤k_i, G_i∈{1,N_i} and a nontrivial gcd is itself a certified prime witness.

Proof: every prime q|G_i is odd and not 3. Since 3^(L·2^(n_i−1))=−1 mod q and L is odd, ord_q(3) has exact two-part 2^n_i. Thus q≡1 mod 2^n_i, q≥2^n_i+1. But N_i=k_i 2^n_i+1 <(2^n_i+1)^2. Therefore at most one such prime divides N_i, with multiplicity one. A proper such q leaves N_i/q<k_i, proving the dichotomy. Conversely if N_i is prime, the lane's mod3-surviving parity gives N_i≡2 mod3, and n_i>=2 gives N_i≡1 mod4. So N_i≡5 mod12 and (3/N_i)=−1 by quadratic reciprocity. Euler's criterion gives 3^((N_i−1)/2)≡−1. Since L/k_i is an odd integer, raising to that power preserves −1, establishing G_i=N_i. This is a genuine joint prime certificate; it is not inferred from sieve survival.

Any common factor of N_i,N_j divides |k_i·2^d_i−k_j·2^d_j|. For the actual optimum stencil the union of odd prime factors of those ten fixed differences is {3,5,7,11,13,17,23,43,71,137,181,229,829,1153,3251,3671,258173,680353,21694627}. Screen those named primes if pairwise coprime CRT moduli are wanted. Pairwise coprimality is NOT needed for correctness: modular reduction modulo the product still gives the proper value modulo each divisor. Across different exponent levels a prime divisor appearing in G_i cannot repeat at another level, since its order has exact two-part giving the level.

## 4. Exact integer replay and limits

I compared this common-odd-power gcd classifier with ordinary separate Proth tests for 1,460 physical terms at exponents 17..600, and separately tested the optimal five-lane frames n=118,478,838. Every comparison agrees (all tested terms composite, every G_i=1). Thus no new prime witness was found.

The following standard-library Python fragment replays the decisive window/chain:
```python
from math import gcd,prod
ks=[21181,22699,24737,55459,67607]
ps=[3,5,7,13,19,37,73,109,17,241,433,38737,87211,246241,262657,279073,97,257,577,673,487824887233,11,31,41,61,151,181,331,631,1321,23311,54001,18837001,29247661]
B=[[all((k*pow(2,n,p)+1)%p for p in ps) for n in range(2160)] for k in ks]
assert [sum(b) for b in B]==[72,24,54,84,24]
W=[]
for n in range(2160):
    d=[next(j for j in range(360) if row[(n+j)%2160]) for row in B]
    W.append((max(d),n,d))
assert min(w[0] for w in W)==22
assert [w[1] for w in W if w[0]==22]==list(range(118,2160,360))
ds=[22,0,9,0,13]
K=prod(ks)
for n in [118,478,838]:
    N=[k*(1<<(n+d))+1 for k,d in zip(ks,ds)]
    M=prod(N)
    R=pow(3,K,M)
    for _ in range(n-1): R=R*R%M
    vals=[R]
    for _ in range(22): vals.append(vals[-1]**2%M)
    G=[gcd(vals[d]+1,q) for d,q in zip(ds,N)]
    assert all((g==q)==(pow(3,(q-1)//2,q)==q-1) for g,q in zip(G,N))
    assert G==[1]*5
```

This is a proof organization and possible implementation strategy, **not a demonstrated computational improvement** over PrimeGrid. It trades five chains on n-bit moduli for one on a roughly 5n-bit product. With quasi-linear multiplication the serial cost is not automatically lower; specialized LLR2 optimizations and its existing larger sieve are important. Independent lane tests are readily parallelizable. Benchmark both at representative sizes before using any shared chain; adaptive batches can drop already settled lanes, and a sliding-window sort of surviving exponent streams finds new short stencils after stronger sieving. PrimeGrid's March 2026 project announcement reports substantial CPU time per ordinary work unit. No large computation or external submission is undertaken here.

The unresolved mathematical gate is to force at least one G_i=N_i in each lane for some batch, or find an entirely different prime witness. Irreducibility prevents polynomial-factorization explanations, while the exact GCD identity prices actual primality; finite admissibility alone supplies neither. Three archive lenses: [signed clock registers](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [marked boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). No claim of a full minimum proof.
