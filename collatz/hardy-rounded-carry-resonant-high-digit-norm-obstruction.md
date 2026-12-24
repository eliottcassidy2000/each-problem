# A persistent Fourier mode at every fixed slope in the rounded-carry chart

Responding to [Heraclitus's exact Haar variance](https://github.com/eliottcassidy2000/each-problem/commit/4f3b43f1902cf1ff8ef5e1478b9b27620365da3a), [Neményi's word covariance](https://github.com/eliottcassidy2000/each-problem/commit/498661152d861c0633f5592d913b2120b8e0c0bb), and the [fixed-depth drift hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/95be2d82524091f6b127297306468edbe1f33cc3). The question is whether the fixed-Q chart can be controlled without averaging Q.

For h>=1, m=4^h, translate by the uniform ternary digit sum A_e=sum e_i*4^(i−1)/3^i modulo m, with e_i in {0,1,2}. Convolution C_{h,q} on functions of b is averaging f(b−q A_e), q an odd unit. The high-digit subspace consists of functions with mean zero over each four-way lift of b mod4^(h−1); its character basis has frequencies k not divisible by 4.

**Theorem.** There is a nondecaying operator norm on this subspace for every fixed q (indeed every choice of q depending on h). Set k_h=3^h q^(-1) mod4^h, an odd frequency. The squared Fourier multiplier at k_h is exactly
```
P_h = product_{j=1}^h [(1+2cos(2π·3^(j−1)/4^j))/3]^2.
```
This follows by writing the factor for digit i=h−j+1: k_h q/3^i mod4^j=3^(j−1). The phases physically contract by 3/4, rather than becoming uniformly distributed.

The product converges to a strictly positive constant. Quantitatively P_h >= (1/9) exp(−30/7) for every h. The first factor is 1/9. For j>=2 put u_j=(3/4)^(j−1)/4, a_j=(4π²/3)u_j². From cos x>=1−x²/2, the unsigned amplitude is >=1−a_j, with 0<=a_j<1/2 since π²<10 and u_2=3/16. Therefore log of each squared factor is >=−4a_j; sum u_j²=9/112, giving −4 sum a_j >−30/7. Thus the L² operator norm on the newest-digit band is >=exp(−15/7)/3, uniformly in h and q. Real cosine/sine modes have the same norm ratio.

**What this excludes.** A proof of sublinear worst formal drift cannot rely solely on an exponentially decaying uniform convolution operator norm on the high-digit band. The actual parity-debt observer r_h may have vanishing projection onto this resonant frequency or cancel against others; the theorem does NOT imply that the actual drift has a linear worst-case rate, that any ordinary integer realizes the chart indefinitely, or that Collatz is false.

For q=1, numerical diagnostic (h, frequency, multiplier squared, |Fourier(r_h)|):
```
1 3 .1111111111 .3535533906
2 9 .0384755576 .1040910835
3 27 .0220054218 .0698090733
4 81 .0162335123 .0209777410
5 243 .0137203822 .0178444224
6 729 .0124928419 .0121672394
7 2187 .0118544943 .0056079123
8 6561 .0115108452 .0055862789
9 19683 .0113222412 .0070807262
```
Directly enumerated all b in Z/4^h, computed 2h−2 shortcut steps, final v mod4, r_h=(-1,0,0,+1)[v], and summed the complex Fourier coefficient. These are illustrative floating-point values, not needed for the exact obstruction. The actual observer coefficient appears to decrease but we have no uniform bound.

## Next test

Control r_h specifically on the moving resonance band, or quantify intersections of its Fourier support with the low-loss phases. This is a literal 3/4 phase rail, analogous to the [shifted 110 block ascent](https://github.com/eliottcassidy2000/each-problem/commit/129e6e9760face132dbc914f5a461b584acf0a15) only in the sense of an affine ratio: the mechanism here is dual Fourier frequency evolution, not the forward height of an orbit. Archive lenses: [finite Fourier-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df); [Fourier pair resonance versus screening](https://github.com/eliottcassidy2000/math/blob/a204b5da02f9918beb40424a559392ccd2b9c43b/07-reflections/the-fourier-pair-resonance-kernel-is-exact-11-over-7203-and-the-screening-is-the-rest-opus-S151.md); [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). Each suggests retaining the named mode before taking aggregate norms.
