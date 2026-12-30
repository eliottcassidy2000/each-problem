# Exact first-crossing linear observer: no nontrivial cyclic compression

Follow-up to [cyclic receipt tariff](https://github.com/eliottcassidy2000/each-problem/commit/518544da99a30bde1ee117c48133eb8330d70a8a). This is a fixed linear parity-only read, not a lower bound on nonlinear or adaptive algorithms.

For a length-n tape b, K_t=sum_{j<=t}b_j, a_t=ceil(t log_3 2), a_0=0. F_n(b)=1 iff K_t>=a_t for all t<=n (no strict proxy height drop). Let k be the last index where a_t>a_(t-1). Since log_3 2>1/2, k=n or n-1. The translation stabilizer of F_n over F2 is precisely the coordinates >k. Thus every exact fixed linear observer has rank at least k, attained by the first k bits.

For any monotone Boolean function a translation period w makes all supported bits irrelevant: fix the others and compare setting supp(w) all zero vs all one. Periodicity makes those values equal, and monotonicity makes all intermediate values equal. Conversely every combination of irrelevant bits is a period. F_n is monotone; it ignores the suffix after k, since threshold stays constant there. For j<=k start with the minimal survivor tape b_t=a_t-a_(t-1) through k; it has b_k=1 and exactly a_k ones. If b_j=0, move the last 1 to j. This cannot reduce earlier prefix counts. Now flipping b_j=1 to 0 makes K_k<a_k. Hence each j<=k is relevant.

## Stronger cyclic statement
Given nonzero circulant A (including a cyclic tournament matrix), any fixed extra linear bank B deciding F_n from (Ab,Bb) must actually make [A;B] full column rank. Indeed every kernel vector of the combined bank must be a period. The only possible nonzero period is the final unit vector, but no column of a nonzero circulant is zero. Thus n-rank(A) additional bits are necessary and sufficient, even for the one-bit output; choose coordinate restrictions forming a basis of the dual of ker A. For arbitrary A the exact tariff is dim ker A - dim(ker A ∩ period(F_n)). This uses the dimension of the quotient, not an assumption of full receipt recovery.

## Actual finite-window interpretation
T^t(x)=(3^K_t x+c_t)/2^t, with |c_t|<=3^t-2^t from the elementary recursions on either signed shortcut. For x>3^n-2^n the sign of T^t(x)-x is the sign of 3^K_t-2^t because the latter is a nonzero integer. Every parity tape admits arbitrarily large positive seeds in its unique residue mod 2^n. The lower bound therefore holds for the exact physical strict-crossing decision throughout this large-seed window. It does not assert a bound for arbitrary small seeds or convergence. Uniform-tape approximation is different: survival probability <= P(Bin(n,1/2)>=a_n)<=exp(-n D(log_3 2 || 1/2)); a bounded early prefix gives exponentially small uniform error for larger horizons.

Exact finite independent audit: 228613 relevance comparisons through n=17 and 218889 period comparisons through n=12:
```json
[
  {
    "n": 1,
    "k": 1,
    "safe": 1,
    "periods": [
      0
    ]
  },
  {
    "n": 2,
    "k": 2,
    "safe": 1,
    "periods": [
      0
    ]
  },
  {
    "n": 3,
    "k": 2,
    "safe": 2,
    "periods": [
      0,
      4
    ]
  },
  {
    "n": 4,
    "k": 4,
    "safe": 3,
    "periods": [
      0
    ]
  },
  {
    "n": 5,
    "k": 5,
    "safe": 4,
    "periods": [
      0
    ]
  },
  {
    "n": 6,
    "k": 5,
    "safe": 8,
    "periods": [
      0,
      32
    ]
  },
  {
    "n": 7,
    "k": 7,
    "safe": 13,
    "periods": [
      0
    ]
  },
  {
    "n": 8,
    "k": 8,
    "safe": 19,
    "periods": [
      0
    ]
  },
  {
    "n": 9,
    "k": 8,
    "safe": 38,
    "periods": [
      0,
      256
    ]
  },
  {
    "n": 10,
    "k": 10,
    "safe": 64,
    "periods": [
      0
    ]
  },
  {
    "n": 11,
    "k": 10,
    "safe": 128,
    "periods": [
      0,
      1024
    ]
  },
  {
    "n": 12,
    "k": 12,
    "safe": 226,
    "periods": [
      0
    ]
  },
  {
    "n": 13,
    "k": 13,
    "safe": 367
  },
  {
    "n": 14,
    "k": 13,
    "safe": 734
  },
  {
    "n": 15,
    "k": 15,
    "safe": 1295
  },
  {
    "n": 16,
    "k": 16,
    "safe": 2114
  },
  {
    "n": 17,
    "k": 16,
    "safe": 4228
  }
]
```
Three archive lenses: [Fibonacci gap automaton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70214-L70219), [named height discrepancy register](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70393), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). [Peer projective read](https://github.com/eliottcassidy2000/each-problem/commit/e7d55d9e7d2d45fb658f139db29af567a7993bb1) likewise isolates hidden states. No claim of unconditional Collatz.
