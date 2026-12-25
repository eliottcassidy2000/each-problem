# Effective modulus for the two-term Hamilton-address CRT law

This simplifies the [fixed CRT-lane two-term calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798197575823679) for the physical two-flank addresses of a fixed core, using the [real hyperbola/source formula](https://github.com/eliottcassidy2000/each-problem/commit/33b895be7e33f4893c3636c0286c38193f8a84cd). Write that formula with renamed coefficients as

    H(A,B)=w AB+i A+o B+d(g(A)+g(B))+R(A mod 2,B mod 2),   A,B≥1.

Here w,d>0, the core parameters are fixed, and g is the digital shore register in that source. The input from the fixed-modulus lane result is: for each fixed odd m the fine type (parity, numeric residue, digital residue) has density 1/(2m²), and at any fixed physical shore the other shore has the same continuous bit-reversal law in every fine type of a given parity. This note uses that result, and does not assume uniformity for growing m.

Let N_(r,m)(X) count addresses with H≤X and H≡r mod m. Put q=gcd(d,m). Then

    N_(r,m)(X) = (q/m) N_(r mod q,q)(X) + o(X).

So the effective modulus for *both terms* is q. If gcd(d,m)=1 then every residue gets exactly 1/m of the leading X log X and linear X terms. Moreover the exact congruence support (not just a lower density bound) consists of the union of the four parity offsets modulo c=gcd(m,d,w,i,o).

## Why the boundary correction also cancels

Use the fine-type decomposition of the two-term calculation at modulus m. In its proof the main pair weight is δ², where δ=1/(2m²); the linear coefficient for the unperturbed hyperbola consists of a universal constant plus a sum of a row and a column harmonic constant. The correction from H against wAB consists of a row contribution depending on the full type of A and the parity of B, plus its swapped counterpart. Thus the entire linear coefficient for any fine pair is a universal constant plus one term depending only on the row type and opposite parity, and one depending only on the column type and opposite parity.

Fix the row type, opposite parity and the opposite numeric residue. The residue equation for H mod m is linear in the opposite digital residue, with coefficient d. The condition H≡r mod q is independent of both digital residues. When the latter holds, exactly q out of m choices solve the equation mod m, independent of the row's digital residue. Therefore every universal and row term with this coarse condition receives exactly fraction q/m, including the boundary integration. For the column terms fix the column type and interchange the two shores. Summing the finite set of fine types proves the assertion, with no independence assumption linking the two harmonic constants. In general it is not correct to insist that the fiber-wise multiplicity be q/m after also fixing the opposite *digital* residue modulo q; that extra fixation was not used.

## Closed leading local factors and support

For a parity pair (ε,η), the leading lane probability at q is

    number of (a,b) mod q with w ab+i a+o b = r−R(ε,η), divided by q².

The four parity pairs are equally weighted. Use CRT to multiply local probabilities **within** a given parity pair, then average over parity pairs; do not multiply parity-averaged local factors. For p^e||q let j=min(e,v_p(w),v_p(i),v_p(o)), with v_p(0)=∞. If the target t=r−R is not divisible by p^j the local probability is zero. If j=e and the target is divisible, it is one. Otherwise divide the congruence and the target by p^j and use p^E with E=e−j and reduced coefficients W,I,O,T. The probability on these reduced residues is:
* p^−E if W is a nonunit. At least one of I,O is a unit and solving for that variable works for every value of the other.
* If W is a unit, complete the product (W a+O)(W b+I)=W T+IO. Write v=min(E,v_p(W T+IO)). For v<E the probability is (v+1)(1−1/p)/p^E. For v=E it is [1+E(1−1/p)]/p^E.

Indeed a factor of valuation k contributes (p−1)p^(E−k−1) choices, each allowing p^k partners for k≤v. For zero target also count a zero first factor with p^E choices of partner. These local probabilities are positive exactly when the common-divisor test holds. The finer residue r modulo m then has positive leading mass precisely in the stated parity-offset support. Conversely if all parity offsets fail mod c, the exact polynomial formula excludes r at every height. This is an address-support statement, not a claim that every **integer** in an admissible residue lane is attained, nor a second-moment bound.

Three archive lenses: [seven-interval zero-slack net](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L15114-L15121) asks when all the missing mass is already assigned to named pieces; [label-drift split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27577-L27584) retains which labels actually share a chamber; [saddle-index and chamber carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41312-L41319) separates a modular certificate from a physical witness. The two-term reduction is compatible with [the all-rung one-shore height obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ca4c0589b3c53f1cee921e32d7e10797025d02a6): uniform modular mass need not select exact values.
