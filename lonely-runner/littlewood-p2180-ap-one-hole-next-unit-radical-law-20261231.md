# Single missing runner in an arithmetic progression: exact next-unit law and radical-sensitive correction

Archive [claudebox June 11 S6](https://github.com/eliottcassidy2000/math/commit/549a4ef140da2ce801bc511543c95d6122f0bedf), actual HYP-2436/2437 and reflection. It studied the freed clock in the nearly tight AP {1,...,n} with runner j omitted, including n=14,19 and prime-power shells. The following solves the entire one-hole family by a direct denominator argument and identifies a radical-sensitive excess term. It is not the unrestricted Lonely Runner conjecture.

For n≥3, 1≤j≤n, let S={1,...,n}\{j}, M(n,j)=max_{t∈R/Z} min_{v∈S}||vt||. Then
  M(n,j)=1/j                        if j>n/2,
  M(n,j)=2/Q, Q=min{q≥n+j+1:gcd(q,j)=1}    if j≤n/2.
The maximizing times are all reduced unit ticks a/j in the first case, and precisely ±j^{-1}/Q mod1 in the second.

**Proof.** If j>n/2, the time 1/j gives clearance at least 1/j since no surviving speed is divisible by j; speed 1 gives equality. Every difference among the j points 0,t,...,(j−1)t corresponds to a speed in S. Some circular gap between consecutive points is at most 1/j (duplicates give zero). Hence M≤1/j. At equality all circular gaps must be 1/j, so t is a reduced unit tick a/j; conversely all such ticks attain equality because they avoid every surviving speed.

Now j≤n/2. The clearance is continuous piecewise linear on [0,1], with nonzero slope wherever the minimum is taken by one linear branch. A maximum occurs at a breakpoint with reduced rational time a/q where q≤2n: either an individual tent vertex with denominator≤2v or an intersection of two affine branches with signed slopes v,w, denominator dividing a nonzero slope difference, at most v+w≤2n. A positive clearance is available by avoiding the finitely many zeros. Thus at a maximum q>n: if q≤n, speed q kills it unless q=j, when 2j survives and kills it.

The clearance there is m/q with integer m≥1. Suppose m≥3. Since gcd(a,q)=1, for residue r=1 or 2 the folded inverse residue v_r=min(a^{-1}r mod q,−a^{-1}r mod q) lies in [1,q/2]⊆[1,n]. Each must be omitted as its corresponding distance is r/q<m/q. But they are distinct (1≠±2 mod q since q>n≥3). Only j is omitted, contradiction. Hence m≤2.

If m=2, the folded inverse residue v_1 must equal j; thus aj≡±1 mod q and gcd(q,j)=1. The other representative q−j must exceed n or another surviving speed would have distance 1/q (q>n≥2j ensures it is not j). Therefore q≥n+j+1 and q≥Q. In the m=1 case clearance ≤1/(n+1). There is some coprime integer in the j consecutive possibilities n+j+1,...,n+2j (in particular the residue 1 mod j), so Q≤n+2j≤2n and 2/Q≥1/n>1/(n+1). Finally at q=Q and a≡j^{-1} mod Q, no surviving speed has residue 0 or ±1, since Q>n and Q−j>n. Speed 2j survives and gives distance 2/Q. Thus the bound 2/Q is attained; equality forces q=Q and a≡±j^{-1}. Every maximum is isolated because each linear branch has nonzero slope, and hence is among the breakpoint rationals just considered. QED.

Examples: n14,j7 gives Q=22, M=1/11, not 1/7. n19,j6 gives Q=29, M=2/29; the candidate denominators 26,27,28 are blocked by factors 2,3,2. For j=1 this yields M=2/(n+2). This exactly recovers the archived large-j freed-clock result and gives all the small-j exceptions.

## Exact radical sensitivity

For fixed j and n≥2j put w(n)=Q−(n+j+1). Let r=rad(j) (r=1 for j=1); coprimality with j sees only r. Thus w(n) is periodic in n modulo r. If g_i are the cyclic gaps between consecutive reduced residues mod r (sum g_i=r, with a single gap1 when r=1), then over one period of n
  Pr(w≥s) = (1/r)Σ_i max(g_i−s,0), s≥1 integer,
  E[w]=(1/(2r))Σ_i g_i(g_i−1),
  max w=max_i g_i−1.
Proof: in a gap of length g, the waiting times are exactly 0,g−1,g−2,...,1 on the g successive starting residues. Count and sum. This is a literal Jacobsthal-type gap register. The deterministic denominator n+j+1 depends on the value j, but its arithmetic waiting correction is radical-sensitive, not full-valuation-sensitive. Therefore the archive's broad proposed dichotomy “Goldbach radical, LRC full tower” must be scoped: at least this exact one-hole LRC arithmetic excess reads the radical, just like the local singular-series factors. No assertion for general runner banks.

**Replay.** Enumerate reduced rational candidates 1≤q≤2n, 0≤a≤q/2 (converse symmetry), compute min_v min(av mod q,q−av mod q)/q exactly by integer cross multiplication. All 755 cases 3≤n≤55, 1≤j≤floor(n/2) match the next-unit formula. The large-j result is elementary as above; n3..25 all j were additionally inspected. The proof was independently reviewed, including characterization of maximizing ticks. The denominator argument recovers a finite exact law without assuming an unrestricted LRC bound, a shell-transversal conjecture, or the Pisano/Goldbach framework.

Three archive connections: [LRC exact gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [LRC primitive failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md), [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The obstruction is the physical inverse residue that must be missing. This is exactly a finite conductor, and only one missing owner is allowed.

Transfer receipt pass2180 index1916/raw1917, reviewed proof https://github.com/eliottcassidy2000/proven-conjectures/commit/0fc19c4964b78c65f51429d22e52ef50599c9c5d. Atlas deferred.
