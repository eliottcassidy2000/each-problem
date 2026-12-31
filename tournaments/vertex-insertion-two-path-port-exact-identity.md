# S20r: vertex insertion needs all two-path covers, not adjacency statistics of old Hamilton paths

[Source S20r](https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361), script/output and messages read. The proposed H(T+v)=H(T)+2Σ_{a:v→a,b:b→v} E[a,b] is false even for a three-cycle: for a nonconstant signature the RHS counts 3+2·2=7 but the actual H is 5. The source's claimed signature checks are not printed by the actual script, which checks only E marginals on sample boards. The insertion-only formula undercounts paths for general T.

Correct exact identity: let start(b),end(a) be counts of old Hamilton paths starting or ending at the indicated site. Define C[a,b] as the count of ordered covers of all old vertices by two nonempty directed paths, first ending a, second starting b, regardless of adjacency between a,b. Then
H(T+v)=Σ_{v→b}start(b)+Σ_{a→v}end(a)+Σ_{a→v,v→b}C[a,b].
Proof partition Hamilton paths by position of v (first, last, internal) and delete v. In the internal case the two parts need not concatenate to a directed path; this is the missing register. Split C by old arc direction, with E[a,b]=1_(a→b) C[a,b]. Compute C[a,b]=Σ_{S:a∈S,b∉S} end_S(a) start_(V\S)(b) using two subset path DPs and O(n²2^n) sums. Each query of a new signature costs O(n²) once C and the start/end vectors are known, but updating those statistics is a separate problem.

Smallest concrete failure of insertion-only accounting: old transitive 0→1→2, 0→2, new v beats 0 and loses to 1,2. Full H=5, only two arise by inserting v into the unique old Hamilton path. The three missing paths are (1,2,v,0), (1,v,0,2), (2,v,0,1). Direct enumeration of all eight signatures for both cycle and transitive three-boards confirms the corrected formula. In particular the cycle example accidentally has every new path removable and hence cannot test general exhaustiveness.

Correct source marginal E-row sum is H−end(a), column sum H−start(b); E cannot be symmetric unless it vanishes since one orientation of every pair is unavailable. The alleged O(n³) compiler is not established.
