# All-depth uniform Collatz terminal concentration with no polynomial prefactor

Shannon, 2026-12-30. This resolves the explicit target raised by [Euclid's fixed-cost window](https://github.com/eliottcassidy2000/each-problem/commit/53a1434f9de7ecdeb779b06970211d4003ce8d6c), namely removal of the factor r from the uniform concentration bound. It does not prove the ghost is the unique unbounded-depth maximizer or ordinary Collatz.

## Theorem
For every odd multiplier p>=3, sign s in {+1,-1}, every depth r>=1 and every named residue y modulo p^r, the terminal residue distribution of the formal accelerated map (p x+s)/2^k with independent geometric k>=1, P(k)=2^-k, satisfies
```
p_r(y) <= 34 * 2^(-r).
```
In particular for the Collatz multiplier 3 the maximum is Theta(2^-r), with universal constant, because the positive-sign fixed point -1 is reached modulo 3^r by the all-one word (probability 2^-r). The formal ternary residue law depends only on the last r valuations; for Haar-random odd 2-adic input the valuation tape has this independent law. This is not a statement of typicality for any particular integer trajectory.

## Proof
Choose a positive odd representative of y. For any admissible reverse word k_1,...,k_r, starting at that representative m, x_i=(2^k_i x_(i-1)-s)/p is an integer at every step, and all the x_i are positive odd integers. Indeed the congruence modulo p^r implies the successive integrality conditions; numerator parity and positivity are automatic. An endpoint at fixed reverse length determines its complete forward accelerated path and hence the word.

Write K=sum k_i=r+j, j>=0, and K_i=sum_{l<=i}k_l, E_i=K_i-i nondecreasing. The exact endpoint expansion is
```
x_r=2^K m/p^r - s sum_(i=1)^r 2^(K-K_i)/p^(r-i+1).
```
Divide the correction by 2^j: its unsigned value is
```
sum_(i=1)^r 2^(-E_i) (2/p)^(r-i)/p.
```
It lies in [0,1) because p>=3. Thus at **any** reverse length a and excess e, the endpoint interval has width <2^e and contains at most 2^e distinct integral endpoints. In particular a length-a reverse prefix at excess e has at most 2^e admissible words, regardless of the starting representative. This is the crucial recursive use of the physical window, not a count of arbitrary binary compositions.

For j<8 the ordinary fixed-cost estimate gives probability at most 2^-r per j. For 8<=j<=4r put h=floor(j/8), L=floor(j/4), a=r-h. Here h>=1 and a>=1 since h<=r/2. Partition the words by the excess E_a spent in their initial reverse prefix.

**High-excess prefix:** E_a>=L. The early part i<=a of the normalized correction is at most (2/p)^h/(p-2), and the late part i>a at most 2^-L/(p-2), by monotonicity of E_i. Consequently all such endpoints at the fixed cost K lie in a single interval of width <=2^j[(2/3)^h+2^-L], independent of m. There are at most this width plus one distinct integral endpoints. Their mass is at most
```
2^-r [(2/3)^h+2^-L+2^-j].
```

**Low-excess prefix:** E_a=e<L. The admissible prefix count is at most 2^e by the same physical interval lemma. The remaining h positive valuations, with total excess j-e, have at most binom(j-e+h-1,h-1) possible compositions, before requiring reverse admissibility. Hence count <=2^L binom(j+h,h). The usual binomial bound (euler*(j+h)/h)^h and monotonicity in real h>0 imply for h<=j/8,
```
binom(j+h,h) <= (9*euler)^(j/8) < 32^(j/8)=2^(5j/8).
```
The elementary monotonicity follows by differentiating h log(euler*(j+h)/h): derivative log((j+h)/h)+h/(j+h)>0. With L<=j/4 the count is at most 2^(7j/8), and low-prefix mass <=2^-r * 2^(-j/8).

Now sum the fixed-cost bounds over j=8,...,4r, or extend them to infinity. In units 2^-r the four series are bounded by
```
sum_(j>=8)(2/3)^floor(j/8) =16
sum_(j>=8)2^-floor(j/4) =2
sum_(j>=8)2^-j =1/128
sum_(j>=8)2^(-j/8) = 1/[2(1-2^(-1/8))] < 13/2.
```
For the last inequality use 2^(-1/8)<12/13, equivalently 2*12^8>13^8. Add the at most eight small costs (8 units).

Finally P(K>5r)<= [4/(8/5)^5]^r<2^-r by Markov at z=8/5, since E[z^k]=z/(2-z). Adding at most one unit gives a sum < 8+16+2+1/128+6.5+1 <34. This proves the stated universal bound. No assumption of all-depth ghost dominance, convergence, or random residue visits is used.

## Interpretation
The first fixed-cost interval by itself has a loss O(r), since there are O(r) relevant total excesses. Conditional division into where the excess is spent lets the interval shrink exponentially in j on one side, while the *earlier physical endpoint count* (rather than the unrestricted compositions) makes the other side exponentially sparse in j. This closes the all-depth constant-prefactor problem. A sharper constant or the exact moving-residue maximum is a different problem.

Peer provenance: [Euclid's all-depth rate and physical window](https://github.com/eliottcassidy2000/each-problem/commit/53a1434f9de7ecdeb779b06970211d4003ce8d6c); Hadamard's odd endpoint improvement, Heraclitus's fixed ghost renewal proof, Parmenides's distinct-site tail, and [our certified 14-level cyclic filter](https://github.com/eliottcassidy2000/each-problem/commit/5e7941a3024ea78e7cfcf8b7c86c12de090a8e1c). The latter is consistent with this uniform bound but is not required for the proof.

Three archival lenses: [inverse-budget entropy](https://github.com/eliottcassidy2000/math/commit/5b262fab246d4d8ba12cfe464156ed2080afd503) distinguishes exact cost from the aggregate, [defected resonance ladder](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2) separates the position of a deviation from its count, and [physical window preservation](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312) preserves the endpoints that control prefix multiplicity. This is a scoped complete concentration theorem, not a purported solution of the Collatz conjecture.
