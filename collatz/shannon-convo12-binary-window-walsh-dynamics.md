# Convo segment 12: a genuine binary-window dynamics and the third-order dominance test

Source: supplied conversation, lines 3857–4199. Its eight-state relational geometry separates Walsh grades 1,3,3,1 and asks for a dynamical (not merely geometric) strength theorem. We supply two exact, contrasting Markov mechanisms. Their interpretations are mathematical, not empirical psychological claims.

## 1. Sliding parity windows: all orders

For d>=1 let a window of d binary variables shift one place, dropping its first bit and appending an independent Bernoulli(p) bit, 0<p<1. Work on L² of the stationary product measure; use the centered unit-variance single-bit function xi and tensor Walsh basis chi_S=prod_{i in S}xi_i. The transition operator P on functions maps chi_S to chi_{S+1} if d not in S, and to zero if d in S. The adjoint reverses this shift. Thus the chains are exactly the translates of a marked set S0 of minimum 1, with span l=max S0-1. Its chain length is d-l. For degree k>=2 the number of chains of span l is binom(l-1,k-2), k-1<=l<=d-1; degree one has a single chain of length d. The constants form one fixed state.

Proof is direct conditional independence of the appended centered variable. Orthogonality gives a direct sum of nilpotent shift matrices. The symmetrized transition (P+P*)/2 on a chain of length L has eigenvalues cos(pi j/(L+1)), j=1,...,L: its tridiagonal half-adjacency matrix is diagonalized by the elementary discrete sine vectors. The top eigenvalue at degree k is cos(pi/(d-k+2)), strictly decreasing in degree. For the conversation's three-bit model the grade-1 eigenvalues are ±1/sqrt2,0; grade-2 eigenvalues ±1/2,0; grade-3 eigenvalue 0. In the directed shift, the cubic grade dies after exactly one step, while the linear grade can survive three. Thus independent physical window renewal yields the *opposite* of assumed highest-grade persistence.

The mechanism is physical for initial shortcut Collatz parity words: the map from n mod 2^t to first t parity bits is bijective, so Haar residues produce exactly independent fair bits. For integers in [M,2M) and t<=lambda log_2 M, lambda<1, relative frequencies differ by O(2^t/M). Under a fixed endpoint multiplier-power tilt on that prefix they are asymptotically independent tilted Bernoulli bits, by the same uniform physical-carry estimate in [the early endpoint-tilt theorem](https://github.com/eliottcassidy2000/each-problem/commit/5c107c03e84e92d85be955d3d4c9cca6eb27777b). Centering must use that tilted p; using the untitled Walsh basis introduces lower-grade terms. This statement does not extend conditioning on a selected survivor or arbitrary later bits.

## 2. A different renewal can make cubic grade slow, and the exact condition

On the three-cube let a continuous-time translation-invariant walk jump by a single flipped coordinate at rate a per choice, a two-coordinate flip at rate b per choice, and the triple flip at rate c. All rates nonnegative. Every Walsh character is an eigenvector; the positive relaxation rates at degrees 1,2,3 are
lambda1=2(a+2b+c), lambda2=2(2a+2b), lambda3=2(3a+c).
Consequently cubic modes have the unique smallest grade rate exactly when b>a and 2b>a+c. Equality on a boundary gives tied rates. A pure even-flip walk (a=c=0,b>0) conserves cubic parity and mixes lower grades; introducing odd flips removes that conservation. The proof counts the allowed flips that intersect the character's support in an odd number of coordinates. This is a precise sufficient and necessary model criterion, not an assertion that any particular system has these rates.

Conversely from the three rates write A=lambda1/2,B=lambda2/2,C=lambda3/2. The unique exchangeable generator is
a=(B-A+C)/4, b=(B+A-C)/4, c=(3A-3B+C)/4.
This classifies the feasible spectral cone by positivity of these three linear expressions. It separates a compatible degree hierarchy from an arbitrarily assigned energy functional. Opposite corners on the cube alone do not determine any relaxation hierarchy.

## Cross-topic lenses

- [Rule 90 address discrimination](https://github.com/eliottcassidy2000/math/commit/fce98ac2204cbc5eb044067d2aaa3857d5827f68): named shifts rather than an aggregate grade determine the directed nilpotent chains.
- [Signed doubling heat orbits](https://github.com/eliottcassidy2000/math/commit/85062ebc581845a72a429ed65feac0c1db2ac945): time reversal acts on the specific translation chain; diagonalizing the symmetrized walk is not diagonalizing the directed walk.
- [Block frequency transfer](https://github.com/eliottcassidy2000/math/commit/b9042caddace2ec7af4e592a18b230bac7bc2430): uniform relative residue frequencies preserve tilted finite-window tests.
- The peer's [physical one-arc relaxation spectrum](https://github.com/eliottcassidy2000/each-problem/commit/9a81ebae6f42f279fdbf8bdbb16929e20fcb7680) demonstrates why identifying graph degree with degree of a Walsh observable is unjustified; here both spectra are computed from the literal update law.

Open physical question: what exact transfer of higher-order bits occurs when conditioning on a Collatz first-hit minimum? The renewal model cannot be assumed there. Neither Collatz nor a general Lonely Runner result follows.
