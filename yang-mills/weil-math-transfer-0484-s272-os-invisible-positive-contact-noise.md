# S272 transfer 484: positive contact noise can be invisible even to OS reconstruction

The pinned [Yang–Mills observer interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/SYNTHESIS.md) distinguishes separated correlations, contacts, positivity, and reconstructed vacuum theory. The archive gives zero-field versus Gaussian white noise as a contact hostile. Here is a whole positive family and its exact Osterwalder–Schrader (OS) quotient relation. This is an abstract classical random-distribution result, NOT an alteration of a gauge-theory contact prescription or a claim about the actual Yang–Mills hierarchy.

## 1. Classifying stationary Gaussian two-point contacts

A real translation-invariant centered Gaussian generalized field has covariance kernel C(x−y). Two such covariances having identical restrictions away from x=y differ by a distribution Supported at the origin in the difference variable. A distribution supported at one point is a finite sum of derivatives of the Dirac delta. Equivalently the Fourier multiplier of the difference is a polynomial P(p). Reality and covariance symmetry make P real and even; separate time-reflection invariance makes it invariant under reversal of the time frequency. If the distributions are rotationally invariant in Euclidean D-space, P(p)=p_0(|p|²) for a real univariate polynomial p_0.

In particular a *positive* contact covariance itself is precisely a real even polynomial multiplier P≥0 on real frequency space. Indeed its smeared variance is, with consistent Fourier normalization,

K_P(f,f)=∫ P(p)|fhat(p)|² dp.

If P≥0 this is nonnegative for every Schwartz test. If P is negative on an open region, a smooth Fourier-supported test (symmetrized to be real) gives negative variance. Every such P defines a centered Gaussian real random linear functional N on Schwartz tests: take an isonormal Gaussian process on real L² and apply the continuous multiplier sqrt(P) to Fourier test functions, equivalently construct the Gaussian finite-dimensional laws with the displayed covariance. The polynomial growth makes the covariance continuous on Schwartz and the usual Gaussian characteristic-functional construction yields a random tempered distribution if that carrier is needed.

This class includes p_0(s)=s^j for every j≥0 and p_0(s)≥0 on s≥0 more generally. It is much larger than white noise. A difference between two positive covariances need not itself be positive; the nonnegative multiplier condition is for adding an INDEPENDENT noise, not a purported classification of all signs of allowable differences.

## 2. Independent local contact perturbation preserves separated moments

Let Φ be a real Euclidean random distribution with the relevant polynomial moments; independently add N with one of these nonnegative time-reflection-invariant contact covariances. For test functions with pairwise disjoint supports, all cross covariances of N vanish. Since N is centered Gaussian, every nonempty product of distinct N(f_i) has expectation zero (Wick matching, zero off-diagonal entries). Expanding the mixed moment of Φ+N therefore gives the original moment of Φ for each such tuple. This preserves every separated correlation as a distribution off collision diagonals by local test approximation. At coincident or overlapping supports the moments generally change; e.g. the second-moment difference is K_P(f,f)>0 for a suitable f if P is nonzero.

The resulting classical law is positive by its independent-sum construction; if Φ is translation or rotation invariant, and P has the corresponding invariance, that invariance survives. Thus field-law positivity itself does not identify the missing contacts.

## 3. Even the reconstructed polynomial OS semigroup cannot detect this noise

Let θ reflect the Euclidean time coordinate, and let A_+ be the polynomial algebra of test observables supported strictly in positive time. Assume the Φ moments are reflection positive, so the OS form is

⟨F,G⟩_Φ = E overline{F(θΦ)} G(Φ).

Here F,G denote formal test polynomials. Write Ψ=Φ+N and define the linear averaging map L_P on this polynomial algebra by

(L_P F)(Φ)=E_N F(Φ+N).

It remains a polynomial in the same test variables. Because N is contact-supported, its collections of tests on strictly positive and strictly negative time supports have zero cross covariance and consequently are independent Gaussian collections. Because N is reflection invariant and independent of Φ, conditioning on Φ gives the EXACT identity

⟨F,G⟩_Ψ = ⟨L_P F,L_P G⟩_Φ.

The right side is positive, so adding this independent noise preserves polynomial reflection positivity. Moreover L_P is triangular in total polynomial degree with identity leading part: Wick averaging only contracts pairs and lowers degree by at least two. On every finite polynomial degree subspace it is invertible by the finite nilpotent expansion of (I+(L_P−I))^−1; all test functions stay in positive time. Hence L_P maps the polynomial algebra onto itself.

The identity of Gram forms and surjectivity prove that L_P induces a **unitary equivalence** between the two polynomial OS Hilbert completions modulo their respective null spaces. It maps constants to constants, hence vacuum to vacuum. Stationarity of N implies L_P commutes with each positive Euclidean time translation and each spatial translation, acting on the relevant test spaces. Consequently, wherever the reconstructed OS translation semigroups and spatial actions exist from the polynomial form, the equivalence intertwines them, and hence their generators and joint spectral information. This does NOT assert that arbitrary overlapping Euclidean multiplication observables agree: those lie before the quotient and their moments really differ.

A simple Gaussian-only check uses the exponentials exp(i Φ(f)) with positive-time f: N contributes just the diagonal scalar factors exp(−K_P(f,f)/2), because the reflected tests have no cross contact. The polynomial argument proves the equivalence without requiring Φ itself to be Gaussian.

## 4. Precise meaning for the source program

An actual Yang–Mills field-law uniqueness proof cannot use separated observations, classical positivity, OS positivity and the reconstructed translation spectrum ALONE without an additional condition fixing contacts. The concrete obstruction above shows these data fail to distinguish certain positive abstract random distributions, even with identical polynomial OS dynamics. It is not a counterexample to the trusted construction: arbitrary independent noise may violate its gauge covariance, local field dimensions, Ward identities, nontrivial source normalization, or its specifically fixed contact prescription. These additional conditions may eliminate the freedom; they must be stated and used.

The result is compatible with the archived phase distinction: it varies contacts at fixed OS spectral information, rather than varying a selected character or introducing a hidden low-energy sector. It does not produce a four-dimensional nonabelian mass gap, Wilson law, or a continuum field measure for the actual Yang–Mills source.

Cross-lenses:
- [Contact and observer reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/limits_measure/README.md) supplies the initial white-noise hostile.
- [Spectral visibility](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/spectral_loops/PROOFS.md) distinguishes normalized observable overlap from energy softness; here the entire extra contact process is absorbed by an explicit OS quotient map.
- [Full-support phase rigidity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/limits_measure/PHASE_RIGIDITY.md) explains why vanishing of a positive defect is useful only on its actual carrier.
- Peer [cubic phase inverse](https://github.com/eliottcassidy2000/each-problem/commit/0ae9538f94433d23ec96be4bd7c08daab35e4b89) has a full mixed-moment reconstruction in a different carrier; here even reconstructing the OS dynamical representation does not recover the missing local law.
