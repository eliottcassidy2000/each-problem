# Constant negative multiplicity in signed K(q,q,q)

Follow-up to [Hadamard's unique negative Latin cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798752162552349). Write edge signs as q-by-q matrices X,Y,Z on successive shores. Suppose that every edge belongs to exactly m negative triangles. Put r=q-2m. Then
YZ=r X^t, ZX=r Y^t, XY=r Z^t.
For r nonzero, XYY^t=r Z^tY^t=r^2 X. Likewise YXX relations cyclically; XX^t=Z^tZ follows by multiplying the identities. In particular XX^t has all nonzero eigenvalues r^2 (use X^t X=YY^t from the cyclic identities and XYY^t=r^2X). Its trace is q^2, so every edge matrix has rank q^2/r^2. Necessarily r divides q and |r|>=sqrt(q). If r=0, the three pairwise cyclic products vanish; range containment gives rank X+rank Y<=q and cyclic variants.

For odd q, much more sharply only m=0 or q is possible. Work over F2 with exponents of the edge signs A(a,b), B(b,c), C(c,a). The triangle indicator F=A+B+C. Summing over c gives m=A(a,b)+row(B)(b)+col(C)(a) mod2 since q is odd. Therefore A is a row-plus-column matrix; cycling shows B and C are too. Consequently F=f(a)+g(b)+h(c)+constant. Summing each line of F forces f,g,h all constant. Hence no nontrivial constant negative multiplicity at q=5, regardless of allowing more than one negative per edge.

At q=6 the rank restriction rules out m=1,2,4,5: r=±4 does not divide 6, and r=±2 would require rank 9. The sole nontrivial option m=3 is achievable: choose X=u v^t, Y=w s^t, Z=t h^t, with all pairs v,w; s,t; h,u orthogonal sign vectors. At even q choose one vector of each pair all ones and the other balanced, so all cyclic products vanish. This works for every even q; for q=6 it realizes exactly 3 negatives per edge. The resulting triangle signs are a product of one balanced sign from each shore. It is a sign witness, not necessarily a D4-style Euclidean Gram configuration.

At q=4, unique negative per edge agrees with rank 4, while at q=8 a twofold blowup of the q=4 law gives m=2, r=4, rank 4. More generally any equal blowup preserves the normalized negative multiplicity and the matrix rank.
