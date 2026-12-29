# S280: exact all-order content of full-cube arc-class weights

Source [S280](https://github.com/eliottcassidy2000/math/commit/8c345df9b5cb5d60407caed880ec27996daeb506) reports powers-of-two base weights at small n, with several normalization conventions. Fix the following one precisely: for ordinary tournament classes C,D let W_CD count pairs (labelled T in C, physical unordered pair e) such that T^e in D. Define w_CD=W_CD/M for M=binom(n,2), the directed transition weight at ONE specified physical pair, by relabelling symmetry. Count a loop once per physical flip, not twice as an unordered edge. The same definition with converse-merged classes is denoted w^+.

**The gcd of all nonzero OFF-DIAGONAL weights (and of all weights including loops) is exactly**
g_n=2^{1+v_2((n-2)!)}=2^{n-1-s_2(n-2)}, for n>=3, both ordinary and converse-merged. Here s_2 is binary digit sum. Thus the proposed unit 2^(n-2) is not a universally correct directed per-site normalization. If both directions are counted in a base weight the content doubles, so compare like conventions.

## Universal divisibility

For representative T, t_CD is the integer number of physical pairs taking it into D. Aut(T) has odd order: if its order were even, Cauchy's theorem would give an order-two permutation with a swapped vertex pair, contradicting the preservation of its orientation. So
w_CD = 2(n-2)! t_CD / |Aut(T)|.
This is an integer from the transitivity argument, and the denominator is odd. Every entry is divisible by g_n. Merging classes only sums such entries, hence preserves divisibility.

The exact smallest two-adic valuation is supplied by the transitive tournament: reverse its extreme pair to obtain a strong tournament. No other single flip of that transitive order gives a strong tournament, since a reversed arc in any proper interval leaves an exterior source or sink. The target is self-converse (reverse the entire order), as is the transitive class. Thus w = 2(n-2)! in both conventions. Its 2-adic valuation is exactly that of g_n.

## Remove all odd prime divisors by a two-site port

Fix odd prime p dividing (n-2)!, and put m=n-2 >=2. Let P be a Sylow p-subgroup of S_m. There is a tournament R on m named vertices admitting P as automorphisms: each orbit of unordered pairs admits a coherent orientation, because no odd-order permutation can swap the endpoints of a pair it stabilizes. Choose one orientation for each orbit and propagate. Consequently v_p(|Aut(R)|)=v_p(m!).

Form the cyclic join T of singleton a, singleton b, and R, with a->b->R->a. The arc a->b belongs to exactly m directed triangles; reversing it destroys all of them and creates none. Every other arc belongs to at most max(1,m-2)<m directed triangles, so no other arc reversal can reduce the directed-triangle count by m. Thus a->b is the unique arc carrying T to the class D of its reversal (and unique carrying it to the class of its converse). In particular D is distinct from C and its converse, because triangle count differs. Every automorphism must fix the distinguished arc as a set, and must therefore fix its ordered endpoints individually. Conversely every automorphism of R extends. Hence |Aut(T)|=|Aut(R)| and the one-site transition weight to D is exactly 2m!/|Aut(R)|, not divisible by p. If C and its converse are distinct, their merged source contributes twice that amount, since the converse reversal remains unique; if self-converse it contributes just once. Either way p is absent. This constructs an explicit gcd witness for every odd p; together with the transitive example and universal divisibility the theorem follows. For n=3 no odd prime needs removal.

## Exact checks and archival distinction

Exhaustive orbit and one-flip census through n=7:
[
  {
    "n": 3,
    "ordinary": {
      "all": 2,
      "off": 2,
      "examples": []
    },
    "merged": {
      "all": 2,
      "off": 2,
      "examples": []
    }
  },
  {
    "n": 4,
    "ordinary": {
      "all": 4,
      "off": 4,
      "examples": []
    },
    "merged": {
      "all": 4,
      "off": 4,
      "examples": []
    }
  },
  {
    "n": 5,
    "ordinary": {
      "all": 4,
      "off": 4,
      "examples": [
        {
          "i": 0,
          "j": 2,
          "w": 12
        },
        {
          "i": 0,
          "j": 4,
          "w": 12
        }
      ]
    },
    "merged": {
      "all": 4,
      "off": 4,
      "examples": [
        {
          "i": 0,
          "j": 8,
          "w": 12
        },
        {
          "i": 0,
          "j": 5,
          "w": 12
        }
      ]
    }
  },
  {
    "n": 6,
    "ordinary": {
      "all": 16,
      "off": 16,
      "examples": []
    },
    "merged": {
      "all": 16,
      "off": 16,
      "examples": []
    }
  },
  {
    "n": 7,
    "ordinary": {
      "all": 16,
      "off": 16,
      "examples": [
        {
          "i": 0,
          "j": 2,
          "w": 240
        },
        {
          "i": 0,
          "j": 4,
          "w": 240
        }
      ]
    },
    "merged": {
      "all": 16,
      "off": 16,
      "examples": [
        {
          "i": 0,
          "j": 32,
          "w": 240
        },
        {
          "i": 0,
          "j": 17,
          "w": 240
        }
      ]
    }
  }
]
The ordinary and converse-merged gcd sequence for n=3..7 is 2,4,4,16,16. At n=5 the directed ordinary per-site transition from transitive representative mask 0 to mask 2 has weight 12, not divisible by 8. The merged convention also has a 12-weight edge. At n=7 the corresponding counterexample is 240, not divisible by 32. These are not claims about the fixed-spine tiling quotient, where the uniform pair-site symmetry does not apply.

Three archive lenses: [Paley automorphism 21](https://github.com/eliottcassidy2000/math/commit/10f6b680a0096408274519c504a689d047642fd0) illustrates the odd denominator; [Burnside normalized wiggly weights](https://github.com/eliottcassidy2000/math/commit/faff7af20a4e5a28f61b73c7a715eac9a231e8e3) separates counts from normalized rational transitions; [self-loop and multiplicity split](https://github.com/eliottcassidy2000/math/commit/c27d027afc55e947201c5ef90c16dd09fd674b74) marks which entries are included in a gcd. The [peer many-anti-cycle balance law](https://github.com/eliottcassidy2000/each-problem/commit/eaa00d8286618363c64245ada5ebd41846e6830f) treats signs of actual permutation cycles rather than scalar orbit size. This theorem gives the universal integral edge-weight content, not individual weight completeness, the full Chan-Pak spectrum or Gilbreath.
