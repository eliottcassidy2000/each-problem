# The four-class score contrast is optimal on five sites, with constant \(1/3\)

This audits the [four-class contrast](https://app.slack.com/archives/C0CR5PHT4LR/p1798249712306069) and strengthens the [score-orthogonal Walsh lower bound](https://github.com/eliottcassidy2000/each-problem/commit/65cdc7aa202b69526f5f5f100908bfa80339febe). For the uniform independent labeled tournament, use \(Z=H/(n!/2^{n-1})-1\) and \(D\) the full named score vector. Then
\[
 \mathbf E[(Z-\mathbf E[Z\mid D])^2]\ge
 \frac{80\binom n5}{(n)_4^2}\sim\frac{2}{3n^3},
 \qquad \liminf_n n^2(1-\mathrm{OCR})\ge\frac13.
\]
The constant is optimal **within the family of five-site contrasts individually orthogonal to named scores and to every proper induced-subboard observation**. This is not a matching upper bound for the full score residual.

On five sites use lex forward masks. The invariant contrast \(g\) takes the values \(+1,-1,-1,+3\) on classes \(8,10,12,40\), respectively. Let \(f\) take \(+1,-3\) on classes 41 and 40. The relevant rows, with the four-deck ordered by lex masks \(0,2,4,5\), are
\[
\begin{array}{c|c|c|c|c}
\text{mask}&\text{labeled size}&H&\text{scores sorted}&\text{deck}\\
8&120&9&11233&(2,0,3,0)\\
10&120&9&11233&(1,1,2,1)\\
12&120&11&12223&(1,0,4,0)\\
40&40&15&12223&(0,1,3,1)\\
41&120&13&12223&(0,1,3,1)
\end{array}
\]
Canonical lex masks of the seven other classes are \(0,2,4,5,9,11,76\); their scores occur only on their own classes. These rows follow by enumerating the 1024 labeled orientations, minimizing the lex mask over the 120 relabelings, counting Hamilton permutations, and taking each literal vertex deletion. Thus invariant score-orthogonal weights \(a,b,c,d,e\) are constrained by \(a+b=0,\ 3c+d+3e=0\). The four-deck rows then give the single further constraint \(a+c=0\). This is a two-dimensional space spanned by \(g,f\). For invariant functions, zero mean on the sorted score fibers implies zero on the named score fibers by relabeling; likewise zero mean on the aggregated four-deck implies zero conditional mean on each named four-card.

Direct weighted products give
\[
 \mathbf E g^2=45/64,\quad \mathbf E(g f)=-45/128,\qquad
 \mathbf E(Hg)=15/32,\quad \mathbf E(Hf)=-15/64.
\]
Hence \(H\)'s projection on the two-dimensional subspace is exactly \((2/3)g\). Allowing a non-invariant contrast cannot improve the optimum: symmetrization preserves the constraints and covariance with \(H\), and does not increase the norm.

**Normalization and extension.** At order five, \(\mu_5=120/16=15/2\), so the covariance with normalized centered \(H\) is \((15/32)/(15/2)=1/16\). Degree two is determined by scores. Nonzero terms of degree four supported on at most four vertices cannot occur in the normalized Hamilton Walsh expansion (the even-path-forest description). There are no terms of degree six or higher on five sites. Every remaining coefficient scales from order five to order \(n\) by \((5)_4/(n)_4=120/(n)_4\). Thus \(\mathbf E[Zg_U]=(15/2)/(n)_4\) for a copy on any five-set \(U\), and its squared covariance divided by its norm squared is \(80/(n)_4^2\). This checks the numerical prefactor directly.

Distinct five-sets intersect in at most four names: conditioning on the common induced board gives zero conditional means and independent remaining internal arcs, so their contrasts are orthogonal. The conditioning on global scores causes no issue because the outside arcs are independent of each local contrast and, together with its internal named scores, determine the global scores. Bessel and \(\operatorname{Var} Z\sim 2/n\) give the stated result.
