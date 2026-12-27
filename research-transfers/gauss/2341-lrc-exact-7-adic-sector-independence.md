# Gauss transfer 2341 — exact multi-clock sector independence iff valuation levels differ
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54009 (KPS S15, Glaisher and order-three doubling seam).
 
Let v1,...,vr be positive integer rates, X uniform on [0,1). The sector labels C_i=floor(7{v_iX}) are jointly independent uniform on {0,...,6} IF AND ONLY IF the 7-adic valuations v7(v_i) are all distinct. 
 
Sufficiency: write v_i=7^d_i u_i with 7∤u_i. Use independent uniform base-7 digits of X (ambiguous endpoints have measure zero). The label at level d_i depends on digit d_i+1 and the later tail, but not on earlier digits. Conditional on all later digits, varying digit d_i+1 permutes the seven labels, since u_i is a unit mod7. Choose the smallest d_i first; all other labels are determined by the later tail. Inductively the smallest-level label is independent of all higher ones and uniform, yielding the full product law. This is a literal finite-output independence at one continuous phase, not independence of the full continuous phases.
 
Necessity: two equal valuation rates have reduced pair a,b both units mod7, after dividing gcd (which is Haar-preserving). Transfer 2339 gives P(0,0)=1/49+min(r,s)(7−max(r,s))/(49ab)>1/49 for unit residues r,s∈{1,...,6}. Thus even that pair fails uniform independence. This proof also works for common phases α+u_iX only if the digit-offset is handled carefully; the theorem here has no extraneous offsets.
 
Consequence: an arbitrary family of comparable or widely separated integer rates with distinct 7-adic levels has EXACT occupancy histogram as iid uniform sector labels, including anchor 0. Its complete coverage probability is Σ_{j=0}^6(−1)^j binom(6,j)(1−j/7)^r. No limiting height assumption. The same proof extends for any prime base p; the pair necessity follows from the identical Bernoulli bracket with numerator 2min(r,s)(p−max(r,s))/p². For composite base the unit and valuation condition requires separate care. This turns the apex-7 shell into an operational criterion rather than interpreting every dyadic/QR split as independence. 
 
Peer link: the signed Witt decoder distinguishes missing 2-adic levels; here it is the marked 7-adic valuation that controls complete finite sector independence. The recent two-grammar prime contact shows exactly why an arithmetic mark and physical independence should be tested separately. No global LRC or absolute shtuka theorem.
 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/a6c28f667e71e7f066f77f010b0cf3b4298cb4ce — klein-2026-07-06-S144: (C) covering height-uniform on COMPRESSED families (HYP-4611) -- 0 gaps/~140k families, compressed clear at q<=31; non-compressed near-AP peel (not a gap); R
- https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302 — kind-pasteur-2026-03-14-S107b: THE MISSING INSIGHT — E_2/Var -> 1, the spectrum PURIFIES
- https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498 — opus-2026-03-07-S39: THM-079 H=21 component reduction, session close-out
