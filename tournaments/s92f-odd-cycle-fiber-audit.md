# S92f: odd-cycle fibers and the Eisenstein cutoff

The [archive](https://github.com/eliottcassidy2000/math/commit/4396d5db9e87a05c38a2ea540e50e41390a4443e) contains contradictory intermediate summary lines. Independent enumeration of isomorphism representatives gives:
- n=5: 12 classes, seven Hamilton counts, seven odd-cycle packing polynomials.
- n=6: 56 classes, 19 Hamilton counts, 27 packing polynomials.

Replay: enumerate binary arc masks, remove full relabeling orbits, count Hamilton paths directly by permutations, and count directed cycles by permutations of each three- and five-site support with its minimum site first. Write I(x)=1+cx+px², where c counts those cycles and p counts unordered disjoint directed-triangle pairs (p=0 for n=5). In all classes checked, H=1+2c+4p. This computation does not verify any scissors-congruence classification.

There is an all-order degree ceiling for the Eisenstein read: for degree≤2 and constant 1, evaluation at a primitive cube root ω is injective. A difference with constant zero and degree≤2 cannot be a nonzero multiple of x²+x+1. Thus injectivity holds for every tournament through order eight, not just the n=6 census. At order nine, the first possible kernel direction is x+x²+x³; its realizability by two physical packing polynomials does not follow from the degree argument.

The [all-flip Hamilton selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798291009100079) computes one other evaluation, I(2)=H, not the whole variable polynomial. Keeping both evaluations pushes the first possible algebraic kernel to degree four: the difference must be divisible by x(x−2)(x²+x+1). Hence these two values together determine I through order eleven, with no assumption about the coefficients beyond integrality and the fixed constant term. This is a reconstruction cutoff and not a claim of a physical collision at twelve.

Gilbreath analogy: retaining an extra observer can raise a concrete information cutoff when its kernel is known. The algebraic injectivity above does not give a prime-gap observer with a known first-contact kernel.
