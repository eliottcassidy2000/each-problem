# Exact ternary factor law for critical W tournaments (Session230)

Source [S230 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/SYNTHESIS.md), §3: W_(2k+1) is the binary alternating apex-transitive prime tournament, H=(4^(k+1)+6k+5)/9. Put m=k+1 and F(m)=(4^m+6m-1)/9. New exact all-depth law:
**v_3(F(m))=v_3(m(2m-1)(2m-3))**, m>=1.
For the archived prime family m>=2; m=1 is the formal singleton extension. In the original indexing the three gates are k+1, 2k+1, 2k-1: the central tournament's order and its two adjacent odd scales appear literally in the valuation rather than merely numerologically.

## Proof

Use 4^m as the continuous 3-adic power on Z_3, via its convergent binomial series (4=1 mod3). The distinguished square root 4^(1/2) is -2, since it is 1 mod3; 4^(3/2)=-8. Thus F has exact 3-adic roots m=0,1/2,3/2. To show that these account for *all* valuations, split m modulo 3.

- m=1 mod3: expanding 4^m=(1+3)^m modulo 27 shows F(m)=m+binom(m,2) mod3, nonzero.
- m=3n: F(3n)/(9n) extends analytically (also at n=0), since
  F(3n)/(9n)=1+49(n-1)/2+sum_{j>=3} (63^j/81) (n-1)...(n-j+1)/j!.
  For j>=3 coefficient valuation is 2j-4-v_3(j!)>=1 and tends to infinity. Therefore this function is a linear function of slope 49/2 (a unit) plus a 3-divisible, integral-coefficient convergent series. The latter is 3-Lipschitz in the divisibility sense: its difference at x,y is divisible by 3(x-y). The whole function has difference valuation exactly v_3(x-y). Its root n=1/2 follows from m=3/2. Thus v_3(F(3n))=2+v_3(n)+v_3(n-1/2), precisely the valuation of 3n(6n-1)(6n-3).
- m=2+3n: F(2+3n)/3=1+38n+sum_{j>=2}(16*63^j/27) binom(n,j). Coefficient valuations 2j-3-v_3(j!)>=1. Same argument gives exact isometry of differences, with root n=-1/2 because m=1/2. Thus v_3(F(2+3n))=1+v_3(n+1/2), exactly the valuation of 2m-1; other factors units. QED.

These roots are simple at their respective refined charts; treating m=0 and 3/2 as a single mod3 root loses one digit.

## Exact limiting valuation law

For m uniform on consecutive integers tending to infinity, P(v>=1)=2/3, P(v>=2)=4/9 and P(v>=e)=7/3^e for e>=3. For e>=3 the m=2 class contributes 3^-e; m divisible3 gives two disjoint n-cylinders of depth e-2 and mass 2*3^(-(e-1)). Hence the mean valuation is exactly 3/2 (uniform tail error controlled by the three linear factors). At orders k+1=3n the two cylinders are centered at n=0 and 1/2; at k+1=2+3n only one, n=-1/2. The finite root residues of ±1/2 mod 3^j are (3^j±1)/2, so this all-depth sieve needs no numerical root search.

Independent exact integer replay m=1..10000, updating power 4^m by multiplication: all 10,000 agree. Frequencies for v=0..10: 3334,2222,1852,1729,576,191,64,21,7,3,1. This proves divisibility, not primality or first-creator status at arbitrary k.

Historical threads: S230 critical two-vertex lift, S223 signed Mersenne/Fermat repunit graph, S185 modular prime-power lifting. Fermat's contemporary conjugate clock gcd law identifies two exponent phases, while here the *half-exponent* roots are exact and share a residue at 3. The signed square-root choice is the critical prime-local feature, rather than the positive real square root.
