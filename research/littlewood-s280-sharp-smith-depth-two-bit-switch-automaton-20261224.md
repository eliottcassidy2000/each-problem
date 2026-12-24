# Exact dyadic carry automaton for minimum Smith depth under arbitrary active-block switching (S280)

Source: [S280 common dyadic exterior lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session280_arbitrary_switching_20261112/wildcard/PROOF.md), Theorem4. The archive proved every k-block active product has ambient Smith factors (1,2^r,2^(ell−r)), r≥k−1, and repeated100 attains the lower bound. We classify EXACTLY every word attaining it, including arbitrary triangle separators, derive its closed word census, and give a finite modulo automaton for every fixed excess precision. This is independent of real/Pisot contraction and does not infer physical target coverage.

## 1. Normalized lattice and the two-bit state

Active word w starts1 ends0, length n≥2. Inherited carrier

    M=[[h,b,−1],[a,t,0],[1,0,0]], t=2^n, a=P+1, b=Q+1,

h,a,b odd. Exterior coordinates E=∧²M (A∧W,A∧d,W∧d):

    E=[[ht−ab,a,t],[-b,1,0],[-t,0,0]].

The archive's L0 has basis columns U=[[1,0,0],[1,2,0],[0,0,2]]. Direct multiplication gives two integral matrices

    B_w=U^(-1)E_w,
    D_w=U^(-1)E_w U/2
        =[[(ht+a(1−b))/2, a, t],
          [((1−b)(1−a)−ht)/4, (1−a)/2, −t/2],
          [−t/4,0,0]].

For chronological w1,...,wk this gives

    E_k ... E_1 = 2^(k−1) U D_k ... D_2 B_1.

The common ambient gcd of entries of the product M is odd and determinant dyadic, hence first Smith factor1 (as S280). Its second factor is the gcd of all exterior entries. Thus attaining r=k−1 is equivalent to the matrix U D_k ... D_2 B_1 having an odd entry.

Put A=w_(n−1), the penultimate bit, B=1−w_2, the complement of the second bit, so A=(a−1)/2 mod2, B=(b−1)/2 mod2. Use distinct notation B_w for the matrix above, B for this bit.

Modulo2 the initial B_w has rank one, rows (1,1,0),(A,A,0),(0,0,0). The subsequent D_w has top-left two-by-two block

    n≥3: [[B,1],[AB,A]] = (1,A)^t (B,1),
    n=2 (triangle10): [[1,1],[0,1]].

Its top-right entries are zero mod2. The last row may be nonzero for the triangle, but never influences the first two coordinates at later steps. The map U mod2 keeps just the FIRST coordinate of a column (twice, then0).

**Complete sharpness decoder.** Initialize (x,y)=(1,A_1) from the first word. For each subsequent letter apply

    n≥3: c=B_j x XOR y, then (x,y)=(c,A_j c).
    n=2: (x,y)=(x XOR y,y).

Then r=k−1 iff the final x=1. This is an exact four-state Boolean automaton; x=y=0 is dead. No assumption that any individual real spectrum is Pisot. It is a physical relation between the last two bits of the previous block, the first two of the next, and a triangle separator clock.

## 2. Sharp local seam law, separated-triangle tunnel and exact census

When no triangle blocks occur (except optionally the very first), a live state is always (1,A_previous). The next nontriangle lives exactly when B_next XOR A_previous=1, i.e.

    previous penultimate bit = next second bit.

Thus with all n_i≥3, arbitrary fixed widths, there are exactly

    2^[Σ_i(n_i−2)−(k−1)]

words attaining the minimum. The first word supplies its n1−2 free middle bits; each subsequent fixes one named middle bit. Even at n=3 where second equals penultimate, the same formula is exact (all its middle bits must agree). In particular among all choices of 100 and110 at length k, exactly the two constant schedules attain r=k−1. Every other schedule forces at least one more binary carry level. This extends the archive's exhibited repeated100 example to a complete equality classification, not a claim that higher Smith exponents count changes linearly.

For a run of triangle separators the shear toggles x by y each step. A live state10 remains10; states11 and01 alternate; dead remains dead. A following nontriangle with incoming01 automatically lives, whereas incoming10/11 uses the stated seam test. For the all-triangle schedule the first state11 then alternates. Therefore, using ell=2k and the archived upper bound floor(ell/2)=k, the EXACT Smith factors are

    k odd : (1,2^(k−1),2^(k+1));
    k even: (1,2^k,2^k).

This is an exact sharp parity contrast to repeated100 factors (1,2^(k−1),2^(2k+1)).

Now take alphabet of all active words of lengths2,...,L, L≥3. Let C=2^(L−3)−1 (number of words of length≥4 per ordered pair (A,B)), total alphabet3+4C. In live-state order (10,11,01), initial counts v=(1+2C,2+2C,0)^t. The transition from previous to next is exactly

    T=[[2+C, C, 1+2C],
       [C, 1+C, 2+2C],
       [0, 1, 0]].

Explanation: triangle shear; the two length3 words have pairs (A,B)=(0,1),(1,0); each of the four pairs occurs C times in lengths≥4. Count words at minimum r by (1,1,0) T^(k−1) v. Characteristic polynomial

    X³−(3+2C)X²+C X+(4+5C).

For alphabet through3, C=0, polynomial=(X−2)²(X+1), exact count

    (8/9+k/6)2^k − (8/9)(−1)^k, k≥1.

The minimum-depth proportion among 3^k words tends to zero like k(2/3)^k. For L≥4 the live matrix is primitive, and its Perron rate λ_L is strictly smaller than the alphabet size3+4C. Indeed the two live states10,11 lose positive numbers of branches, and state01 reaches them with positive probability; a two-step survival bound is uniformly below one, giving exponential loss of minimum-depth schedules. Thus the extra dyadic rank debt is not a negligible exceptional event in a rich switched language, despite the existence of minimum-attaining words at every length.

The statement is about the ambient lattice index of a named physical program, not the Smith invariants after restricting to parity sublattices or actual rooted packets.

## 3. Fixed excess is also a regular language, beyond the first Boolean layer

For any fixed j≥0, compute D_w and B_w modulo 2^(j+1) (the formulas require only finitely precise h,a,b,t), and maintain the matrix state V=D_k...D_2 B_1 modulo that power. On each new letter left multiply V by its D_w. For j=0 the previous two-bit reduction is much smaller; for j>0 the raw matrix state suffices. Read U V:
- if some entry has valuation exactly j and all entries have valuation≥j, then r=k−1+j;
- if all vanish modulo2^(j+1), then r≥k+j;
- otherwise the exact smaller valuation is known.

Thus for a fixed finite active alphabet, each exact-excess class j and each bounded-excess cumulative class has a finite automaton with at most 2^(9(j+1)) matrix states plus initialization. Counting programs by number of blocks or total vertex addition has rational generating function from its finite adjacency matrix. This is NOT a uniform fixed number of states for unrestricted excess, nor a count of tournament isomorphism classes. It refines the common lattice by the actual evolving carry rather than conflating equal endpoint parity with the entire Smith register.

## 4. Exact physical-matrix controls

Independently multiply the full integer M_w matrices, calculate all nine 2×2 minors, and take minimum v2 of nonzero minors (the true ambient second Smith exponent). Compare to the two-bit test on every word in these finite universes:

```json
[
  {
    "L": 2,
    "letters": 1,
    "counts": [
      1,
      0,
      1,
      0,
      1,
      0
    ]
  },
  {
    "L": 3,
    "letters": 3,
    "counts": [
      3,
      4,
      12,
      24,
      56,
      120
    ]
  },
  {
    "L": 4,
    "letters": 7,
    "counts": [
      7,
      24,
      113,
      478,
      2061,
      8810
    ]
  },
  {
    "L": 5,
    "letters": 15,
    "counts": [
      15,
      112,
      963,
      8046
    ]
  },
  {
    "L": 6,
    "letters": 31,
    "counts": [
      31,
      480,
      7943
    ]
  }
]
```

Total 223377 exact word comparisons. The count vector agrees with the live-state transfer for every recorded universe. Length-two row is the all-triangle parity formula. This tests literal inherited matrices, not a numerical spectral heuristic. Matrices may have sparse/deep carry at different positions even if the first equality test fails; the transfer does not claim a simple formula for every excess.

## 5. Retrieval bridges and limits

- [S280](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S280.md): common L0 contraction and minimum Smith depth. This result characterizes all equality programs, plus exact finite excess observers.
- [S279 arithmetic Pisot switching](https://github.com/eliottcassidy2000/each-problem/commit/4647286f0a5ad31073502efad07913427a25e55b): known-word absolute cone contraction concerns real uncertainty. The two-bit gate is valid even in the non-Pisot hostile words.
- [S276 common-growth ternary strata](https://github.com/eliottcassidy2000/each-problem/commit/19dea278af80a2c6cd7598a96f6e0ebe53c692f9): the same kind of kept boundary low digits distinguish equal additive transport vs actual bit allocations.
- [S268 Rule90 full chronicle](https://github.com/eliottcassidy2000/each-problem/commit/038b8f425311253956ea48443882d4cbce036620) yields a complementary Boolean mask kernel; here the small shear is exact but higher integral carry levels need more.
- Noether's [sparse single-block recovery](https://github.com/eliottcassidy2000/each-problem/commit/266749817a4787955383d9fcd7454101759cc06c) prices absolute scalar decode by actual radix length. This result instead prices the inevitable loss of integer area under arbitrary physical programs.
- Shannon [alternate S193 cyclic return](https://github.com/eliottcassidy2000/each-problem/commit/0af30bb5914fdfceffbe0a5ba94f806fc5be71f6) and Weil's [LFSR Walsh depth](https://github.com/eliottcassidy2000/each-problem/commit/6df3a1236ffd1a130796168633e3684a399f4ab8) retain exact named finite states before pooling. Here a two-bit gate is sharp for one depth; higher precision lifts to a matrix state.

Open: derive limiting distribution of the excess r−(k−1) for broad switched banks, and examine whether compatible high-excess words enlarge physical target fibers rather than merely consume radix divisibility. This does not give a scalar target selector, a class-count formula, or a proof of Chan–Pak.