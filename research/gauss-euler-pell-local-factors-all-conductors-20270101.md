# Pell prime chains: exact unconditioned local factors from multiplier order

Status: unconditional finite-field count for the prime forms used in Lagrange's fixed-h segment asymptotic (commit 100026f67d7f2d27d30a4395dddd54fbe880dea8). Does not itself prove a prime pattern, uniform growing-h asymptotic, or Euler prime exit. Complements Nemenyi's fixed-N inert primitive formulas.

Let q>=5 be a prime. On (a,p,t) in F_q^3 use the actual Pell transfer S(a,p,t)=(2t-a,t,p+2a-2t). Its invariant J=a+p+t is retained. Over F_{q²} if necessary, lambda=-2-sqrt(3) has norm one in the inert case and lies in F_q^* in the split case. Let m=ord(lambda), and K=min(h+1,m). Then the exact number of starting triples for which h consecutive edge forms have all h+1 prime-site coordinates nonzero is

    B_q(h)=q³-1-K(q²-1)+binom(K,2)(q-1).

Thus the usual singular-series local factor for the h+1 owner forms, with unconditioned residues at any odd q>=5, is B_q(h)/[q³(1-1/q)^(h+1)]. The formula works even at nonprimitive multipliers: only their actual order matters. The fixed parity/congruence conditions at 2 must be accounted for separately.

Proof. Center by c=J/3, write x=A-P,y=P, and use the eigen-coordinates z=x+sqrt(3)y, w=x-sqrt(3)y. S acts with eigenvalues lambda,lambda^-1 (possibly interchanged by choice of conjugate). The prime-site coordinate at step i has the form

    p_i = c + (lambda^i z-lambda^(-i)w)/(2sqrt(3)).

Over the extension field, the normal vectors of the forbidden hyperplanes are therefore equivalent, by a common invertible linear transformation, to (1,lambda^i,lambda^(-i)). Two are proportional precisely when i agrees modulo m. Any THREE distinct normals are independent: multiply each row by its nonzero lambda^i and rearrange columns to get the ordinary three-point Vandermonde matrix (1,z_i,z_i²). Independence over the extension implies independence over the ground field for the original F_q-linear forms.

Accordingly there are K distinct forbidden planes, each with q²-1 nonzero vectors, each pair meeting in a line of q-1 nonzero vectors, and no nonzero triple intersection. The forbidden union is counted by exact pair inclusion-exclusion on nonzero vectors; the origin is always forbidden. Subtract from q³ to obtain the formula.

At q=3, the prime site sequence has period three since p_(i+3)=p_i. The three forms p_0,p_1,p_2=p_0+2a-2p_1 are independent over F_3. Thus B_3(h)=3^(3-K) 2^K with K=min(h+1,3). At q=2 all p_i have the same residue, so B_2 for the owner forms alone is 4 (before imposing the actual N=3 mod8 and odd-root conditions). These are direct finite linear counts, not a substitution of the q=3 repeated eigenvalue into the preceding formula.

For a fixed h most primes have m>h: if lambda^d=1 mod q for some 1<=d<=h, then q divides the nonzero rational integer Norm(lambda^d-1). Thus outside a finite computable exceptional bank K=h+1, and the local factors have expansion 1+O_h(q^-2), giving the usual convergent product. The actual order-based factor includes every exceptional odd prime rather than treating repeated hyperplanes as independent.

**If the root labels a_i are also required prime.** Their centered eigen-normal rows are (1,-(1+lambda)lambda^i,-(1+lambda^-1)lambda^(-i)). The two families of normal points in the affine dual plane lie on the separate conics XY=1 and XY=-2 after the same common scaling; they are disjoint for q>=5. Each line meets each conic in at most two points, so at most four distinct normals are collinear. Let T be the total number of distinct normals from the two families, and let n_r count affine dual lines containing exactly r of those points, r=2,3,4. The exact count avoiding all owner and root hyperplanes is then

    q³-1-T(q²-1)+(q-1)(n_2+2 n_3+3 n_4).

Indeed any nonzero primal vector lying on several forbidden planes corresponds to a dual line, and r duplicate counts require r-1 corrections. Equivalently the last bracket is binom(T,2)-n_3-3 n_4. This is an exact finite algorithm using only the named multiplier orbit and two conics, not pairwise-independent approximation. The factor can be computed using pair-generated lines and exact equality in the field; a separate closed formula for the mixed line counts is left open.

Archive lenses: [shared Pell conic](https://github.com/eliottcassidy2000/math/commit/67261cf11037f9fd20da767ceb590b399cbd948f), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [crossed CRT masks](https://github.com/eliottcassidy2000/math/commit/2304e93ba5c855c90909514783450a1ae24f28d0). The two eigenmodes plus the conserved constant make a literal projective conic of forbidden prime forms, explaining why the pair correction is exact for the single family.
