# How many independent ternary quotients can detect a visit?

**Conditional deduction from pinned Plasma estimates, not a verification
of them.** Fix the odd numerator root $x$ in
[L14448](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14448_unweighted_ternary_quotient_densities/_index.md).
Use additive Haar probability on the ternary integers. Write $P_y$ for
the law with density $F_y$ of $D_x/D_y$ at an odd multiple of three $y$,
and $Q_y$ for its analogue with density $F_y^*$, replacing the denominator
by $y-Z_*$ with independent gaps of law $3/4^g$. The numerator and
denominator are independent in each sample.

**Claim.** For $N=\lfloor\ln y\rfloor$ large, uniformly in $y$,
$$
 H^2(P_y,Q_y)=\int(\sqrt{F_y}-\sqrt{F_y^*})^2\ll_x N^{-1}.
$$
At each precision $1\le j\le N/2$, the cell laws even satisfy
$\chi^2(P_{y,j}\Vert Q_{y,j})+\chi^2(Q_{y,j}\Vert P_{y,j})\ll_x N^{-1}$.
This last assertion is for the histograms, not an uncontrolled division
of the infinite densities by one another.

Sample **one hidden root** uniformly among odd multiples of three up to
$Y$, conditioned on visiting $x$ or on missing $x$, assuming both
probabilities are bounded below by a fixed positive constant. Then take
$t$ independent quotient samples given that same root. The two data
laws have total variation $O_{x,\beta}(\sqrt{t/\ln Y})$. In particular
$t=o(\ln Y)$ gives vanishing advantage to **any** test. Even for
$t=O(\ln Y)$ the two sequences of laws are mutually contiguous:
events rare under either are rare under the other. The source supplies
both populations for $x=5$; at one a miss is not known.

## From the signed Haar increment to a likelihood ratio

Use [L14448 proof, §§1,3,7–9](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14448_unweighted_ternary_quotient_densities/_proof.md).
Take the tilted joint experiment defining $Q_y$, and let $\mathcal F_j$
reveal the first $j$ ternary digits of its quotient. Write $q_j$ for
the associated Haar histogram density ($q_0=1$). The observation uses
the numerator and only the first $j$ denominator gaps since the
denominator is a ternary unit. By §3 (10) and §8 the true length-$N$
denominator likelihood is $1+w(H_N)+O_A(N^{-A})$ uniformly for every
fixed $A$, with $H_N$ the gap total and $w$ centered under tilt.
The likelihood is bounded above and away from zero: use the quadratic
envelope for $f$ in (10), since $y/W_N\ge y(2/3)^N$.

Put $r_j=\mathbb E_*[w(H_N)\mid\mathcal F_j]$. The signed density
$\Delta_j=q_jr_j$ is exactly the §8 signed histogram, and $r_0=0$.
Throughout take ratios to be zero on zero-mass cells. By §8 and
the histogram tail in (1), for every fixed $A$ and $1\le j\le N/2$,
$$
 \|\Delta_j-\Delta_{j-1}\|_{L^1(\text{Haar})}
 \ll_x e^{-cj}/\sqrt N,\qquad
 \|q_j-q_{j-1}\|_{L^1(\text{Haar})}\ll_{A,x} (1+j)^{-A}.
$$

We need one elementary enhancement of (18).
The function $d_j(h)=\mathbb E_*w(h+H'_{N-j})$ has Lipschitz
constant $O(N^{-1/2})$ on the integers by the unimodal shift
estimate there. Compare $H_j$ to an independent copy using centering.
Its fourth centered moment is $O(j^2)$ by independence and the finite
fourth moment of a geometric gap. Hence
$$
 \|r_j\|_{L^4(Q_y)}\le\|d_j(H_j)\|_4\ll\sqrt{j/N}.
$$
The contraction uses independence of the numerator and future gaps,
not independence of the observed digits.

Here is the key denominator correction. Set
$V_j=\mathcal E_{j-1}|q_j-q_{j-1}|/q_{j-1}$ using Haar cell averages.
It is at most two and has $Q_y$-mean $\|q_j-q_{j-1}\|_1$.
Consequently
$$
\begin{aligned}
 \|r_j-r_{j-1}\|_{L^1(Q_y)}
 &\le \|\Delta_j-\Delta_{j-1}\|_1
    +\mathbb E_{Q_y}|r_{j-1}|V_j \\
 &\ll_x e^{-cj}/\sqrt N
   +O_{A,x}\!\left(\sqrt{j/N}(1+j)^{-A/2}\right).
\end{aligned}
$$
Indeed multiply the increment by $q_j$ before subtracting the signed
densities, then average on the previous partition and use
Cauchy–Schwarz and $V_j^2\le2V_j$. Thus no positive lower bound on
individual cell masses is required.

Interpolate $L^1$ and $L^4$ to $L^2$ with exponents $1/3,2/3$.
Taking $A=18$ gives an absolutely summable bound
$O_x(N^{-1/2}(1+j)^{-5/2})$ for these $L^2(Q_y)$ increments.
Therefore $\|r_j\|_2=O_x(N^{-1/2})$. The actual cell likelihood
differs from $1+r_j$ by $O_A(N^{-A})$ by conditional expectation.
Squaring gives the forward chi-square estimate. Its reverse follows
by the uniform lower bound on the **likelihood**, not on $q_j$.

Take $j=\lfloor N/2\rfloor$. By (1) at $p=2$ both full densities are
within $O_{A,x}(N^{-A})$ in $L^1$ of their own histograms. Use
$H^2\le\|\cdot\|_1$ for these errors, $H^2\le\chi^2$ on the coarse
pair, and the triangle inequality for $H$.

## The hidden root must be coupled only once

Use the §9 coupling for each population to the same Haar
$a\in3\mathbb Z_3$. Except with probability
$O_{x,\beta}((\ln Y)^{-3}+Y^{-1/2})$, both roots are at least
$\sqrt Y$ and agree with $a$ modulo $3^j$ for
$j=\lfloor\delta\ln Y\rfloor$, reducing the source constant
$\delta$ if necessary to be less than $1/5$.
On these good triples the two tilted histograms are **identical**,
since the denominator translations agree at this precision. Denote
their common law by $Q$. The chi-square estimates in both directions
apply to both actual histograms against $Q$, uniformly with cost
$O_x(1/\ln Y)$. Again the two full laws can be replaced by their
histograms (lifted uniformly within cells) at cost
$O_{A,x}(t(\ln Y)^{-A})$ in total variation for $t$ samples.

For the variation claim use $H^2(P^{\otimes t},Q^{\otimes t})\le
t H^2(P,Q)$, then the triangle inequality through the common law,
and average over the coupling. For $t>\ln Y$ the bound is trivial.
This is not an independent-root coupling for each draw.

For contiguity, first condition the coupling on good triples, an $o(1)$
TV change. Against the common reference experiment retaining the whole
root triple and sampling $Q^{\otimes t}$, both augmented histogram
experiments satisfy in **both** directions
$$
 1+\chi^2\le (1+C_x/\ln Y)^t=O_{x,t/\ln Y}(1).
$$
This follows by multiplying the conditional likelihood second moments
before averaging. Cauchy–Schwarz transfers vanishing event probabilities
in either direction through the reference. Forget the roots and undo
the $o(1)$ replacements. This proves mutual contiguity.

**Limit of the argument.** The source compares densities in unweighted
norms. A direct $L^1$ product bound from that estimate alone would
give only the $o(\sqrt{\ln Y})$ sample regime. Our improvement uses the
source's *signed increments* and the changing reference density. It
does not assert that $\ln Y$ samples suffice, control noiseless access
to an exact real-valued density norm, or prove the existence of either
an exceptional orbit or a mechanism forcing its disappearance.
