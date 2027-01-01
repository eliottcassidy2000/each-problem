# Actual GLN CAT inequalities: finite-ray error and cube rigidity

Read full modules at constantterm/gln pin 9924a353b78b2920c20fdf585ae0e302d6206451:
- AbcConjecture/Foundations/HadamardValuedLattices/CatInequalities/Busemann.lean (34130488ba68f837d00428d227ffc3d2ae0489a2), finite quotient concavity from squared CAT inequality, limit concavity.
- AbcConjecture/Foundations/HadamardValuedLattices/CatInequalities/Enflo.lean (96926ebcdde67840c97553ef84bf97354f514125), exact cube face recursions and four-point induction.
- AbcConjecture/Foundations/Preliminaries/HadamardSpaces/Busemann.lean, read full actual supporting definitions and lemmas: adjusted quotient antitonicity, limit bound, difference Lipschitz and scaling. It is counted separately only if not already in ledger. No Lean replay.

## Sharp finite-ray error

Use the source sign: ray gamma of speed c>0 from o; B(x)=lim_{t->infinity} Q_t(x), with Q_t=(c²t²-d(x,gamma(t))²)/(2t). Its actual antitone lemma gives B(x)<=Q_t(x)+d(x,o)²/(2t). There is a matching universal other side Q_t<=B(x) for all t>0. Indeed d(x,gamma(t))-ct is nonincreasing by the triangle inequality, bounded below by -d(x,o), with limit -B(x)/c (factor the quotient and use d/t->c). Hence d(x,gamma(t))>=ct-B(x)/c. If this is nonnegative, square it to obtain Q_t<=B(x)-B(x)²/(2c²t). Otherwise B(x)>c²t and Q_t<=c²t/2<B(x). Thus universally

0 <= B(x)-Q_t(x) <= d(x,o)²/(2t).

On a marked radius-R ball the approximation error is <=R²/(2t) without an unspecified convergence modulus. The upper error is sharp on Euclidean space, since expanding the square gives Q_t=B-r²/(2t) identically. For ct>=B/c the lower error B²/(2c²t) is sharp on the real line with x on the ray (and on a metric tree after the branch point). The source's finite quotient is also strongly geodesically concave with correction theta(1-theta)d(x,y)²/(2t) by dividing the CAT inequality, which disappears at the limit. This is a scalar metric transport, not a convergence claim about Collatz.

## Exact nonnegative Enflo defect and stability

Let a,b,c,d be four cyclically ordered points. If m is the midpoint of a,c and n midpoint of b,d, two applications of squared CAT convexity at m give
sum of four side squares >= 2d(m,b)²+2d(m,d)²+d(a,c)².
The CAT inequality at n then makes the four-point deficit >=4d(m,n)². This is stronger than merely nonnegative, and needs no flatness assumption.

For a cube map x:{0,1}^q->X let D=cubeEdge-cubeDiag with the actual source summation over each vertex and every coordinate. Its exact two-face recursions show that for any chosen splitting coordinate i,
D = D(face 0)+D(face 1)+sum_s Q_s
where Q_s is the four-point deficit of (x_0s,x_1s,x_1~s,x_0~s). In particular D controls 4 sum_s d(M_0s,M_1s)², where M_u is midpoint of x_u,x_~u. At D=0 all antipodal midpoints are identical, since each splitting coordinate can be used and the cube graph is connected. Every 2-face deficit also vanishes: fix the two desired face directions as the last two splits, and all terms in the decomposition are nonnegative. This is a necessary exact marked rigidity condition; common antipodal midpoint by itself does not imply equality (four distinct equally long rays in a metric tree show failure).

For Hilbert targets the whole defect has a particularly sharp Fourier read. Use normalized Walsh coefficients hat{x}(S), with orthogonality in mean over cube vertices. Then
D/2^q=4 sum_S (|S|-1_{|S| odd}) ||hat{x}(S)||².
Each |S|>=2 coefficient is at least 8, with equality at degrees 2 and 3. Thus squared mean distance to the affine degree-at-most-one projection is <=D/(8·2^q), sharply; equality for a pure degree-two or degree-three character. This is a quantitative linear observer theorem, not a claim that arbitrary CAT(0) targets have Walsh coordinates or that Hamilton path counts obey this stability bound.
