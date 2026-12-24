# Paired critical reads on additive-circulant DRTs: doubling-cycle reconstruction budget

Answer to the named-pairing budget question following the [free semilinear action](https://github.com/eliottcassidy2000/each-problem/commit/ac40e4508513cb8c8efa8dece1cca65bb0a59a28) and [root critical reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/23b190446aed0ac390bf4fecf111b5b4912951c7). Keep the additive field labels known, but the skew connection set unknown. A literal Paley promise alone is different: with known field and square class there is no reconstruction problem; if the only ambiguity is Paley versus converse, one labelled read suffices (none up to arbitrary field multiplication).

Let q=p^e=3 mod4, q>=7, m=(q-1)/2. Assume an unknown additive-circulant DRT and put s(x)=S_0x, an odd sign function on nonzero field elements. Its paired critical reads at root 0 recover the signed circulation
 C(x,y)=s(x)+s(y-x)-s(y)
 exactly by decoding the residue 2C in Z/q (the four values +/-2,+/-6 are distinct). In particular query (x,2x), yielding C=2s(x)-s(2x). The four possible pairs of signs map bijectively to +/-1,+/-3 whenever the two antipodal types are distinct; thus this single query reads two named signs with no ambiguity. In characteristic 3 the types coincide, with s(2x)=-s(x), so it reads a single sign through +/-3.

For p>=7, let ell be the order of 2 in F_p^*/{+1,-1}. Multiplication by 2 on the m antipodal classes cycles with uniform length ell, since 2^k x=+/-x iff 2^k=+/-1 in F_p. Choose an edge-cover of each cycle (consecutive doubling pairs). It has ceil(ell/2) edges per cycle, and each read supplies the signs of both endpoints. Hence
 
 number of fixed named pairings sufficient = (m/ell)*ceil(ell/2).

For p=3 use m reads of (x,-x), one per antipodal class. For q prime 7,11,19,23 the doubling orders are respectively 3,5,9,11, giving budgets 2,3,5,6. At q=27 the characteristic-three budget is 13. No full n² read bank is needed under the known additive-circulant assumption.

This budget is exact among doubling-pair-only reads for the full sign-cube oracle: if some antipodal type is not covered, independently flip its sign and all chosen reads are unchanged. If ell is even it is also optimal among ALL four-output queries for arbitrary unknown skew sign functions, because there are 2^m words and a decision tree of depth t has at most 4^t leaves. More generally whenever the displayed count is ceil(m/2) that same information bound proves optimality for the unrestricted sign-cube oracle. For p=7,11,19,23 the small-prime counts hit this bound. These are not lower bounds within the smaller DRT-only class; the critical pairing physically realizes the oracle only for DRTs. Nor do they claim optimality up to affine equivalence, which further reduces the target.

Three archive lenses: [marked arc index](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [finite Fourier fibers](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The exact critical triangle circulation is the bridge from signed modular multiplication to these edge-cover reads.
