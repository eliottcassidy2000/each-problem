# Collatz: fifth-full checkpoints outside a finite prime bank have zero density on nonrepeating orbits

2026-12-28. A theorem-dependent reduction, using [Hotta Proposition 4.2](https://hexagonmath.org/pdf/2612.02559v1#page=7), the weighted cyclic-height bound; it is not a new proof of that imported height theorem or of ordinary Collatz. It strengthens [Shannon's finite-prime-alphabet gate](https://github.com/eliottcassidy2000/each-problem/commit/42c1898ec3e2c667c1e2839b113c275d8203a152), [Gauss's full-number adjacent-pair exclusion](https://github.com/eliottcassidy2000/each-problem/commit/8d5a8599404f07b9a850da728734f214485c7cb2) and [Hadamard's growing-gap smooth checkpoint gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798477000854249). The key new effect is a signed common-divisor *bonus*, allowing arbitrary prime support at valuation at least five.

## 1. Weighted common-divisor bonus for raw endpoint pairs

Let B,C be distinct positive integers with max(B,C)/min(B,C)<=9, P=BC, A=|C−B|, d=gcd(B,C). Let W(P)=sum_{p|P} E_m log p, m=v_p(P), with E_0=0, E_1,...,E_10=(.736,.472,.400,.328,.270,.230,.199,.173,.154,.138) and E_m=.138 for m>10.

Apply the imported inequality to B/d,C/d:
    .069 log(P/d²) < W(P/d²)+(2/3)log(A/d)+20.
For every m>=2, E_(m−2)−E_m<=.336 (the maximum is at m=3). Telescoping over divisibility by d² therefore gives W(P/d²)<=W(P)+.336 log d. Consequently
    .069 log P + (2/3−.138−.336) log d
       < W(P)+(2/3)log A+20.                         (1)
The coefficient is 289/1500=0.192666..., strictly positive. Discarding common prime powers cannot create a free supply of low multiplicity. This bound is exact as a deduction from the stated weighted height theorem, not an empirical slope.

Define R_4(P)=product of primes with 1<=v_p(P)<=4. For m>=5, .069m−E_m>=.015m. For m=1,...,4, the amount by which this bound fails is respectively .682,.364,.238,.112. Keeping the strongest uniform coefficient gives
    .015 log P +(289/1500)log d
        < .682 log R_4(P)+(2/3)log A+20.            (2)
The four individual coefficients can also be retained instead of .682. This is the four-exponent escape law, now valid with a raw common divisor and nonunit displacement.

## 2. Arbitrarily separated checkpoints

Let odd x,y be g>=1 accelerated Collatz steps apart, with E total halvings and affine carry A>0:
    C=2^E y=3^g x+A=B+A.
Write E_i for the accumulated halvings after i odd steps. Since each remaining transition has at least one halving,
    A=sum_{i=0}^{g−1}3^(g−1−i)2^E_i
      <=2^(E−g)(3^g−2^g),
    A/C < (3/2)^g/y.

Fix a finite prime bank S. Call an odd integer *S-exceptional fifth-full* if every prime outside S dividing it occurs to exponent at least 5; primes in S can occur to any exponent, and primes outside S can be arbitrarily numerous and large. Suppose both x and y are such checkpoints. For P=BC=3^g*2^E*xy, any low-multiplicity prime belongs to S union {2,3}. Let R be the product of distinct primes in that bank.

If y>2(3/2)^g then A/C<1/2 and C/B<2, so (2) applies. Also A<2x(9/2)^g/y and P>3^(2g)x². Substitute and solve for log y, retaining the gcd bonus if desired:
    log y < .955 log x + [log(9/2)−.045 log3]g
                +1.023 log R+log2+30
                −(289/1000)log d.
If y<=2(3/2)^g, then log y <=log2+g log(3/2), which is already below the right side of the following coarser inequality after omitting the bonus. Hence **every pair** of such checkpoints, at any gap and relative height, satisfies
    log y <= (191/200)log x+(3/2)g+31+(1023/1000)log R.       (3)
No growing-window hypothesis, no comparable-height assumption, and no independence of prime factors is needed. The coefficient of log x is <1. In particular fixed-gap pairs at high x force a power drop rather than only excluding comparable-height reentry.

## 3. Zero-density theorem and exact equivalent formulation

Let u_i be a nonrepeating positive odd trajectory, and let i_1<...<i_L<=m be *all* S-exceptional fifth-full checkpoints in its first m+1 sites. Write K=31+1.023 log R. Apply (3) to consecutive marked checkpoints, then sum:
    .045 sum_{j=1}^{L−1} log u_(i_j)
       <= log u_(i_1)−log u_(i_L)+(3/2)(i_L−i_1)+K(L−1)
       <= log u_0+(3/2)m+Km.
The final inequality holds since each odd transition grows by at most a factor 2. Distinct integers <=sqrt(m) account for at most sqrt(m) checkpoints; every other checkpoint except the last contributes at least (1/2)log m. Thus, for m>=2,
    L <= 1+sqrt(m)+[log u_0+(3/2+K)m]/(.0225 log m).         (4)

In particular L=O_S,u0(m/log m). For a variable bank S_m this same proof is uniform in its product; if log R_m=o(log m) then L=o(m). The primorial estimate theta(t)=O(t) permits S_m to include all primes <=t_m for any t_m=o(log m). Thus at almost every odd site of a hypothetical nonrepeating Collatz trajectory there is a prime >t_m occurring to exponent <=4. This strengthens a half-density adjacent-edge covering statement, at a smaller threshold.

A deterministic trajectory either repeats a site (hence is eventually periodic) or is nonrepeating. Conversely an eventually periodic trajectory has finite total support. We obtain the exact equivalence, relative to the published height inequality:

> A positive odd Collatz trajectory is eventually periodic if and only if there exists a finite set S of primes for which its S-exceptional fifth-full sites have positive upper natural density.

It would even suffice to prove that some such S has more than O_S,u0(m/log m) checkpoints at infinitely many m, with the implied constant exceeding (4). Full Collatz is equivalent to this recurrence condition for every positive odd seed together with exclusion of every nontrivial positive cycle. These two assertions remain open. The new recurrence condition does not require the whole orbit, or even a single checkpoint, to have bounded prime support; only its low valuation support is restricted on a positive-density subfamily.

## 4. Archive connections

* [Oracle's speed-dipole flow debt](https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010): there is a literal telescoping debt payment here, not an independence estimate; the gap length pays the positive log-height increments.
* [Simultaneous-blocking trade-off failure](https://github.com/eliottcassidy2000/math/commit/b831d325f6315c77e4765cffcee6385cea25b484): the growth and prime support cannot simply be presumed correlated. The theorem supplies an actual quantitative joint constraint.
* [Marked deck derivative side channel](https://github.com/eliottcassidy2000/math/commit/3ec691d9263be3c7b9d8a69859ae36a8addfe2f2): retaining the exponent tags reveals an event invisible to the coarse radical or whole support.

The [four-exponent factorial escape law](https://github.com/eliottcassidy2000/each-problem/commit/359bbf63daab93a0256b71931775ad914bcd863d) is the immediate source for the transition at exponent 5. The next obstruction is to prove positive-density recurrence of these marked high-multiplicity checkpoints for canonical integer trajectories, or establish a direct structural implication from a stronger arithmetic conjecture. A merely distributional hypothesis on random integers is not enough.
