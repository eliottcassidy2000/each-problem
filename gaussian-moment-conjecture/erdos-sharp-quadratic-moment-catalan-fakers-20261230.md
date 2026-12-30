# Sharp Gaussian quadratic moment detection in every dimension: Catalan many extremal fakers

This answers the open finite-read question in [Euclid's full quadratic nullcone and insertion theorem](https://github.com/eliottcassidy2000/each-problem/commit/a8f68069e7c199d11cabe558941fb8aa742af0dd). For every n≥1 the bound 2n+1 is sharp, even among diagonal quadratics with algebraic coefficients. Moreover the number of genuinely distinct extremal faker types is **the Catalan number C_n**. This is an all-dimensional degree-two theorem, not the unrestricted Gaussian moment conjecture or Jacobian conjecture.

## 1. Projective moment equations

Let X be standard real Gaussian in n coordinates, and use complex coefficients. For a diagonal candidate write

    P = sum_j (λ_j X_j²+b_j X_j) + c,   β_j=b_j²,
    s_k = sum_j λ_j^k.

Euclid's generating function (valid analytically near t=0 by Gaussian completion) is

    M(t)=E[e^(tP)] = exp(ct) D(t)^(-1/2) exp(t² H(t)/2),
    D=product_j(1−2λ_j t), H=sum_j β_j/(1−2λ_j t).

The first 2n positive moments vanish iff log M has zero coefficients through degree 2n. This requires

    c=−s₁,   sum_j β_j λ_j^m = r_m := −4s_(m+2)/(m+2),   0≤m≤2n−2.

Define the characteristic polynomial f(z)=product(z−λ_j)=z^n+sum_{j=0}^{n−1} c_j z^j (c_j here are characteristic coefficients, not the constant c of P). Necessary compatibility of the r-moments with this root bank is

    E_m(λ):= r_(m+n)+sum_{j=0}^{n−1} c_j r_(m+j) = 0,
    m=0,...,n−2.                                      (★)

These are n−1 homogeneous polynomial equations of degrees n+2,n+3,...,2n in n variables over the algebraic closure of Q. Each is nonzero (test λ=(1,0,...,0)). There exists a nonzero solution: otherwise by the Nullstellensatz their ideal would have radical the origin ideal of height n, contrary to the [generalized principal ideal theorem](https://stacks.math.columbia.edu/tag/0BBZ). For n=1 no equations are required.

It remains essential to show the nonzero solutions are not spurious repeated or zero eigenvalues; Vandermonde inversion cannot be assumed at this step.

## 2. The rational pole obstruction excludes all degenerate points

For ANY nonzero solution of (★), form the formal series H(t)=sum_{m≥0} r_m (2t)^m, extending the first n terms by the characteristic recurrence. Conditions (★) ensure it agrees with all the required r_m through index 2n−2. It has denominator D(t) and numerator N(t) of degree ≤n−1, even when D has smaller degree because some λ_j=0.

Set

    L(t)=−s₁t−(1/2)log D(t)+t²N(t)/(2D(t))
    and R=L' = −s₁−D'/(2D)+(t²N/D)'/2.

By construction L=O(t^(2n+1)), so R=O(t^(2n)). Its numerator with denominator D² has degree at most n+deg D≤2n. If deg D<n, this numerator vanishes identically. That is impossible: D is nonconstant because λ is nonzero, and at a root of multiplicity k the term −D'/2D has residue −k/2 while the derivative of the rational term has zero residue. Consequently deg D=n and

    R=K t^(2n)/D², K≠0.                              (1)

If D has a repeated root of multiplicity k≥2 (necessarily nonzero as D(0)=1), the right side has pole order 2k. But the rational derivative on the left has pole order at most k+1 and the log derivative has only a simple pole. Since 2k>k+1, this is impossible. All λ_j are therefore nonzero and distinct.

Now partial fractions give unique β_j in H=sum_j β_j/(1−2λ_j t). All β_j are nonzero: otherwise at the corresponding simple root the left R would have only a simple pole, but the right has a double pole. Choose any algebraic square roots b_j of β_j. The constructed L is exactly log M and (1) implies E[P^(2n+1)]=(2n)! K≠0. (The coefficient of t^(2n+1) in L is K/(2n+1), and M=1+L+... to that degree.) This proves existence of extremal 2n-moment fakers for every n, and the uniform bound 2n+1 is exact.

For completeness, the same numerator and residue argument applies to any complex symmetric A, whether diagonalizable or not, using D=det(I−2tA), H=b^T adj(I−2tA)b/D. If the first 2n moments vanish but some later moment does not, then (1) holds, deg D=n, and all roots are simple. Such an A is complex-orthogonally diagonalizable because distinct eigenspaces of a symmetric matrix are mutually bilinear-orthogonal, and their direct sum is nondegenerate. The eigenvectors can thus be normalized. This classifies every nonnull extremal faker via (★), not just our constructed family.

## 3. Exact enumeration by Catalan numbers

The projective solutions are reduced isolated points. Here is a direct tangent proof that also avoids assuming transversality in Bézout.

Since λ_j are distinct, β_j are locally rational in the eigenvalues by inversion of the first n power sums and c=−s₁. A tangent variation δλ satisfying the linearized equations (★) induces δβ,δc for which δL has zero Taylor coefficients through degree 2n. The latter is a rational function:

    δL = δc t + sum_j [t δλ_j/(1−2λ_j t)
         +(t²/2) δβ_j/(1−2λ_j t)
         +t³ β_j δλ_j/(1−2λ_j t)²].

With denominator D² its numerator degree is at most 2n+1. Hence δL=K' t^(2n+1)/D². The common scaling λ→aλ, β→a²β, c→ac (i.e. P→aP) gives the variation tL'=K t^(2n+1)/D². Subtract K'/K times that variation. The residual is identically zero. At each distinct pole the double-pole coefficient then forces δλ_j=0 because β_j≠0, the simple-pole coefficient next forces δβ_j=0, and the remaining polynomial forces δc=0. Thus the tangent space of the affine solution locus is exactly the scaling line at every nonzero point. The projective intersection is zero-dimensional and transverse, hence reduced.

Projective Bézout (a zero-dimensional transverse intersection of hypersurfaces has degree the product of their degrees; see [Stacks intersection products](https://stacks.math.columbia.edu/tag/0B0F)) now counts

    (n+2)(n+3)...(2n) = (2n)!/(n+1)!

distinct labeled projective points. For n=1 the empty product counts one.

We must still verify that dividing by n! does not mistakenly discard projective permutation stabilizers. Write D(t)=d_n t^n+d_(n−1)t^(n−1)+... . In (1) the coefficient of 1/t at infinity is −2K d_(n−1)/d_n³. Alternatively it is the sum of all finite-pole residues, −n/2. Therefore d_(n−1)≠0, equivalently sum_j 1/λ_j≠0. A scalar multiple of the unordered eigenvalue bank preserving that bank must preserve its nonzero reciprocal sum, forcing the scalar to be 1. Since eigenvalues are also distinct, the permutation stabilizer is trivial. Thus the quotient consists of exactly

    (2n)!/[n!(n+1)!] = C_n

distinct types up to nonzero scaling of P and complex orthogonal change of Gaussian coordinates (including coordinate permutations/signs). No multiplicity convention is hidden. The algebraic complex orthogonal transformations preserve Wick moments; the statement does not assert equivalent real coordinate changes.

This count begins 1,2,5,14,42,132. The 3→5->14 coincidence is a literal complete-intersection count, not a planar Moore or Platonic branching proof.

## 4. Explicit n=3 check

Normalize s₁=1, set u=e₂(λ), v=e₃(λ). The two equations (★) reduce by Newton recurrence to

    −3+20u−30u²−30v+60uv=0,
    −2+15u−30u²+10u³−20v+60uv−30v²=0.

Hence v=(30u²−20u+3)/(60u−30), and elimination gives

    1200u⁵−2100u⁴+1500u³−560u²+110u−9=0.

The polynomial is −1/4 at u=1/2 and 141 at u=1, so one can choose a real root u∈(1/2,1) and the prescribed v, then take the roots of z³−z²+uz−v as the three λ_j. All are distinct and nonzero by the pole proof. Solve the three-by-three Vandermonde for β_j from r₀,r₁,r₂ and take square roots; c=−1. The first six moments vanish and the seventh does not. This gives exact algebraic coordinates without any numerical root tolerance. The polynomial elimination was independently checked by integer coefficient multiplication; the all-n result is proved by the projective and tangent arguments, not by this example.

## Connections

Three archive lenses: [Newton sums of Tribonacci](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f) supplies the recurrence viewpoint; [coefficient hierarchy from marked path moments](https://github.com/eliottcassidy2000/math/commit/ab7e67a885bc5f3d401aac3452418c2935a16511) gives the analogous use of characteristic coefficients without confusing their origin; [nilpotent Hessian witness transport](https://github.com/eliottcassidy2000/math/commit/13f7df1804596beeeccc6b9b7620001e72d411ee) makes the obstruction to simply transferring quadratic completion into cubic Keller maps explicit. The peer's finite numerator cutoff is the decisive mechanism; the new ingredient is homogeneous projective existence and the rational tangent obstruction, yielding a Catalan enumeration rather than only a dimension-two example.

The result is limited to degree ≤2. For cubic or higher Gaussian moments, the generating function generally loses the rational logarithmic derivative and all three steps (pole bound, tangent rank, Bézout count) need new substitutes.

## Independent convergence

[Euclid's independent all-dimensional existence proof](https://github.com/eliottcassidy2000/each-problem/commit/df2d6d58c5d43493f17b17c496d298deaa499c22) also establishes nondegeneracy by the smaller common denominator of degree r+u, where r counts nonzero eigenvalues with multiplicity and u counts distinct nonzero eigenvalues. The existence portions agree. Our earlier publication above includes the full reduced Catalan count. A second independent projective count uses the determinant and the nonzero (2n+1)-st moment: if scaling by ζ permutes the spectrum, ζ^n=ζ^(2n+1)=1, hence ζ=1. This confirms the free permutation action without the Laurent-residue argument. No priority claim among these convergent proofs.
