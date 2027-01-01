# Joint Haar scalar character: exact second local-CLT tariff and rank crossover

Source: actual [constantterm/gln Challenge.lean 25261–25460](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L25261-L25460). Joint.Distribution states logarithmic class-function means and a prime-sum/fixed-dimension clause; Sums.joint supplies the family image/subdirect property under its hypotheses. These are source premises; the adjacent unitaryIsGroup declaration visibly has a sorry. No kernel replay or unconditional prime equidistribution is asserted. This extends Nemenyi's [quotient Fourier local-CLT observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798804063296969).

Let K=T^d, Λ⊂Z^d be a nonzero annihilator, rank r, W=span_R Λ, h=d−r, and H=Ann Λ. Choose a weight X uniformly with multiplicities in a finite faithful symmetric multiset containing 0 (e.g. weights of trivial⊕V_i⊕V_i^* over coordinates). Let Σ=E XXᵀ; positive definite. For S_k=sum of k independent Xs, the normalized scalar mixed-character moment excess is exactly
Δ_k=P(S_k∈Λ)−P(S_k=0).
Use Π the orthogonal projection onto W^⊥, Y=ΠX and C=E YYᵀ positive definite on that h-dimensional space. Then define
A_H=1/[covol_W(Λ)(2π)^(h/2)√det C],
B_H=[E(Yᵀ C^(-1)Y)^2−h(h+2)]/8.
For h=0 empty determinant=1 and B_H=0. Analogously A_K=1/[(2π)^(d/2)√detΣ], B_K=[E(XᵀΣ^(-1)X)^2−d(d+2)]/8.

**Theorem.**
Δ_k=A_H k^(-h/2)(1+B_H/k+O(k^(-2))) − A_K k^(-d/2)(1+B_K/k+O(k^(-2))).

Proof: Fourier on the dual of Z^d/Λ gives P(S_k∈Λ)=∫_H φ(θ)^k dHaar, with φ(θ)=E exp(2πiθ·X). Symmetry makes φ real, and 0 in the faithful weight support forces |φ|=1 only at identity (if the average of unit phases has magnitude1 they all coincide with the zero weight phase). Compactness gives exponential suppression away from identity, including other torsion components. Locally Haar on H has density 1/covol_W(Λ) in orthonormal coordinates: the identity torus has period lattice W^⊥∩Z^d of determinant covol(sat Λ) and normalized component mass 1/[sat Λ:Λ]. Then in coordinates θ=z/(2π√k) the finite-support Taylor series gives
k log φ = −zᵀCz/2 + [E(z·Y)^4−3(zᵀCz)^2]/(24k)+O(||z||^6/k²).
Integrate first on a slowly growing ball (e.g. ||z||≤k^(1/20)), expanding the exponential once; the remainder is O(k^-2) after integration against the dominating Gaussian and its polynomial moments. Between that ball and the fixed small identity neighborhood the uniform quadratic upper bound gives an exponentially small rescaled tail. Integrating the quartic correction against Z~N(0,C^(-1)) yields
E_Z E_Y(Z·Y)^4=3E_Y(YᵀC^(-1)Y)^2, and E_Z(ZᵀCZ)^2=h(h+2).
This proves A_H,B_H; h=0 is just finite Fourier exponential convergence. On K do the same with no annihilator. Subtract exactly.

In particular rank 1 has a universal negative *relative k^(-1/2)* origin subtraction before the Edgeworth term. Rank 2 combines the geometric quartic tariff with subtraction at the same order, B_H−A_K/A_H. Rank≥3 has the quartic coefficient B_H as its first possible integer-power relative correction. Thus the origin subtraction must not be absorbed into a generic O(1/k) in rank1, nor omitted at rank2. These coefficients still do not name the whole relation lattice.

Archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The named quotient and its torsion enter the exact leading volume, whereas the fourth cumulant sees the actual projected weight distribution. This is an abstract compact torus theorem, conditional on GLn's stated Haar premise for prime data.
## Named collision at the first two asymptotic tariffs, distinguished at sixth cumulant

Take d=3 and uniform weight steps {0,±e₁,±e₂,±e₃}. Consider annihilator lattices Λ_a=ker(a·)∩Z³ and Λ_b=ker(b·)∩Z³, with primitive positive normals a=(4,9,13), b=(1,11,12). Both H=Ann Λ are subdirect one-dimensional tori, all coordinates nonzero. Their exact power registers are
Σ a_i²=Σ b_i²=266; Σa_i⁴=Σb_i⁴=35378; Σa_i⁶=5362346, Σb_i⁶=4757546.

The quotient is the ordinary integer walk of steps {0,±a_i} or {0,±b_i}, each with multiplicity1. Both variance σ²=76, fourth raw moment 10108; the sixth raw moment gap is exactly 172800. Therefore these different named lattices agree on covolume, variance, and first normalized Edgeworth coefficient. In the one-dimensional Fourier expansion, the second relative coefficient is
C₂=−κ₆/(48σ⁶)+35κ₄²/(384σ⁸),
where σ² denotes variance and κ_{2j} cumulants. This follows by integrating the sixth log-characteristic term and square of the fourth term, using Gaussian sixth/eighth moments 15 and105. Since σ² and κ₄ tie while Δκ₆=Δμ₆, their k^-2 relative coefficient differs by −172800/(48·76³)=−225/27436. The ambient root-return contribution to the excess is exactly the same, not merely asymptotically. Thus
Δ_k(a)−Δ_k(b) ~ −225/[27436√(152π)] k^(−5/2).
Both subgroups agree on the two leading tariff coefficients and differ strictly at the next order.

Independent BigInt convolution of the seven steps through degree32 confirms the two exact scalar moment sequences also agree at every k≤11; the first difference is k=12, return counts 358198369 vs 358198393 (gap−24); at k=13 counts 2320794087 vs 2320794711 (gap−624). Recurrence: C_(k+1)(t)=C_k(t)+Σ_i[C_k(t−a_i)+C_k(t+a_i)] and start C₀(0)=1; use b for the second bank. Denominator is 7^k and the equal ambient count cancels. All computations integral. This is a particularly low-dimensional instance of matching quartic scalar observers while retaining distinct higher signed return data.
