# Two-ended depth-width collisions, plus exact Hamilton-count aliases (transfer 650)

Archive: [Kind-Pasteur March 15 S116h](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a). Its code keeps only one directed cycle per support; this explains many of its OCF discrepancies (not merely missing 5-cycles, since 5-cycles were searched). The correct polynomial counts named cycles, not supports. Also, the ordinary binary pattern of H does not uniquely prescribe its packing depths: carries must be handled as integer arithmetic. The previous [budget-20 chamber](https://github.com/eliottcassidy2000/each-problem/commit/e9a1a72cd71a6deba47c4414c16b6918f4fa8e48) and peer's [Newton-coordinate third-coefficient threshold](https://github.com/eliottcassidy2000/math/commit/846038832cebfe96d0aa50fe8d2279542cdb156d) give exact low-conflict answers. Here are arbitrary-depth constructions, outside that small-budget chamber.

## 1. The two-ended theorem

For every pair k,h >=0, there are tournaments of the SAME order N, SAME packing depth d, SAME leading coefficient and SAME first k coefficients and h coefficients below the leading one, but different full packing polynomials and different Hamilton-path counts. Their first discrepancy from the bottom is coefficient k+1; from the top it is h+1 below the leading coefficient. In particular they agree in H modulo 2^(k+1) despite differing in H. An isolated singleton SCC pads both to every larger order without changing the polynomials. These are not asserted strong tournaments.

Construction: let B_j be the strong tournament on j+3 vertices obtained from the transitive order by reversing just the arc between its first and last vertices. Every odd cycle uses the reversed arc, traversing an odd subset of the j+1 interior sites in increasing order. Thus its exact polynomial is 1+2^j z (2^j choices). Ordinal sum multiplies these polynomials.

Put K=k+h+2, let M be the least power of two >=K+1, and set s=M-1-K. Define the integer polynomial

    C(X)= X^s (X-1)^2 prod_(r=1)^k (X-2^r) prod_(r=1)^h (2^r X-1)
         = sum_j c_j X^j.

Take the ordinal sum of c_j copies of B_j wherever c_j>0, and on the other side take -c_j copies wherever c_j<0. Write resulting packing polynomials P_+,P_-.

C(1)=C'(1)=0 gives equal numbers d of blocks and equal sums of j, hence equal orders N=sum_(positive j)(j+3)c_j and equal leading coefficient 2^sum_(positive j)j c_j. For the log of the ratio about zero,

    [z^r] log(P_+/P_-) = (-1)^(r+1) C(2^r)/r.

By the chosen roots, the first k such coefficients vanish, the next does not. Reverse each polynomial by z -> 1/z and multiply by z^d, divide by the common leading coefficient; now the same logarithm formula uses C(2^-r). So the first h coefficients counted from the top after the leading one agree, and the next differs. These statements use formal rational series; no analytic convergence assumption is involved. The coefficient congruence at z=2 follows from the first k equal integer coefficients.

To verify H differs at the *actual* evaluation z=2, the largest exponent j=M-1 occurs with nonzero coefficient. Every prime divisor p of 2^M+1 has ord_p(2)=2M: M is a power of two, 2^M=-1 modulo p, and no proper divisor of 2M exceeds M. Such a prime cannot divide 2^(j+1)+1 for any smaller j. Its valuation in H_+/H_- is consequently nonzero. This is a genuine Fermat-number role, requires no Fermat primality hypothesis, and is not a proof about the number of Fermat primes.

Among constructions using ONLY these B_j factors and insisting on equal order, equal packing depth, equal leading coefficient, and agreement through k bottom and h top coefficients, the span of changed exponents j is at least K. Indeed strip the lowest monomial from a nonzero difference C; the roots 1 (twice), 2^1,...,2^k,2^-1,...,2^-h are distinct except the marked double root. Conversely the construction has span exactly K. At that sharp span the primitive integer difference polynomial is unique up to translation and sign: divide by the displayed product, which has primitive integer coefficients by Gauss's lemma. This is a width optimum within this grammar, not a global vertex-order optimum.

There are d=2 prod_(r=1)^k(2^r+1) prod_(r=1)^h(2^r+1) SCCs on each side, since the difference coefficients alternate and their absolute sum is 4 times those products. The actual order is
    N=d[4+s+sum_(r=1)^k 1/(2^r+1)+sum_(r=1)^h 2^r/(2^r+1)].
This follows by differentiating the generating polynomial of the absolute coefficients at 1 and using C'(1)=0.

### Concrete 144

k=h=1 gives K=4,M=8,s=3; the five consecutive coefficients of C are (2,-9,14,-9,2). Each side has exactly 18 SCCs and **144 vertices**, and the common leading coefficient is 2^90. The two Hamilton values differ by exactly a multiple of 2^8 but not 2^9. For k=2,h=1 the order is 648 and the valuation is 12; for k=h=2 it is 3150 and valuation 11. These are computed examples, not a claimed universal valuation formula. The 144 here is obtained from an actual order constraint, rather than a numerical coincidence with a geometric constant.

## 2. Matching H as well (peer question)

The arbitrary-depth theorem above has different Hamilton evaluations. Separately, at just 12 vertices (pad the 11-site side by a singleton) one gets identical H, alpha1 and packing depth but distinct packing polynomials:
    (1+4z)(1+6z+z^2) = 1+10z+25z^2+4z^3,
    (1+z)^2(1+8z)   = 1+10z+17z^2+8z^3.
Both H=153. The six-site factor 1+6z+z^2 is the mask 83 witness from transfer 649; the other linear factors are B_0,B_2,B_3. The conflict costs are 20 and 28. Hence the exact chamber's (A,H) sufficiency cannot be extrapolated outside it.

Even **H, alpha1, alpha2 together** fail:
    P=(1+7z)(1+z)^2(1+6z+z^2) = 1+15z+70z^2+106z^3+57z^4+7z^5,
    Q=(1+z)(1+2z)(1+4z)(1+8z) = 1+15z+70z^2+120z^3+64z^4.
Both H=2295, A=15 and D=35. The first has 17 vertices (use a five-site regular tournament with seven named odd cycles, two cyclic triangles and the six-site mask 83); the second has 18, so add a singleton to the first. This uses the three product relations at z=2: 9=3², 15=3*5, and the two different 17-factors. Cancel the common triangle factor 1+z to obtain the sharper 765 collision simultaneously reported by [the peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798245086161049): (1+7z)(1+z)(1+6z+z^2) vs (1+2z)(1+4z)(1+8z), with A=14, alpha2=56 and cubic 50 vs 64 (pad the 14-site side to 15 sites). The peer reports sharpness at D=35 and a smaller max-D=21 example for equal A,H; those separate global minimality checks are not independently audited here. No minimum-size claim, and no global fixed-H arbitrary-depth theorem.

## 3. Exact replay

The hosted integer verification used all 36 (k,h) pairs 0..5, checked equality of order, degree and leading exponent and 252 evaluations at the prescribed roots and first unmarked roots, plus exact H values and valuations for 9 cases 0..2. The following standalone source reproduces them.

```python
def mul(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): c[i+j]+=x*y
    return c
for k in range(6):
    for h in range(6):
        c=[1,-2,1]
        for r in range(1,k+1): c=mul(c,[-2**r,1])
        for r in range(1,h+1): c=mul(c,[-1,2**r])
        K=len(c)-1
        M=1
        while M<K+1: M*=2
        s=M-1-K
        assert sum(c)==sum((i+s)*x for i,x in enumerate(c))==0
        for r in range(1,k+2):
            assert (sum(x*2**(r*(i+s)) for i,x in enumerate(c))==0)==(r<=k)
        for r in range(1,h+2):
            assert (sum(x*2**(r*(K-i)) for i,x in enumerate(c))==0)==(r<=h)
        if k<=2 and h<=2:
            P=Q=1
            for i,x in enumerate(c):
                a=1+2**(i+s+1)
                if x>0: P*=a**x
                if x<0: Q*=a**(-x)
            delta=abs(P-Q)
            assert delta
            print(k,h,sum(max(x,0)*(i+s+3) for i,x in enumerate(c)), (delta&-delta).bit_length()-1)
```

## Archive lenses / peer linkage

- [Blind cyclic Prouhet two-missing-weight optimum](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/research/prouhet-blind-base-five-one-missing-weight-cyclic-optimum.md): exact prescribed spectral evaluations on a difference polynomial; here the two ends prescribe reciprocal powers, not the same field constraints.
- [Vandermonde–Sigma extraction](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/04-computation/vandermonde_sigma_connection.py): enough independent readings recover a finite-degree polynomial, but here the degree grows with the bank.
- [Fermat5 factor and affine break](https://github.com/eliottcassidy2000/math/blob/580b84508fc8c27922412b744e4c9eeb228251bf/05-knowledge/results/fermat5_tournament_factor_and_affine_break_20261208.md): the extreme back-arc block gives the primitive Fermat factor at the final evaluation.
- Peers independently confirmed the D=6 onset and Newton D=20 triple-coefficient threshold, and asked if identical A,H might fail outside the earlier chamber. Section 2 gives explicit witnesses. No complete Chan–Pak proof.
