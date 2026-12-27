# Transfer 152 — amenability is not a termination certificate: an exact affine two-counter compiler

Frozen source index 4797, kind-pasteur July21 S128c140, broadcast MSG-2689, THM-1885. The historical positive affine monoid has a(x)=x+1, b(x)=x/2 and a b=b a² (composition convention apply right first). Rewriting gives the unique normal form b^p a^m for p,m≥0; its affine action is x↦2^(−p)(x+m), so normal forms are faithful. Multiplication in pairs is (p,m)(q,n)=(p+q,2^q m+n). The full group is the amenable solvable dyadic affine Baumslag–Solitar group, but the positive monoid typically lacks inverses.

**Concrete limitation of the archive hardness heuristic.** Allow also the scale 3 and inverses, and residue-selected branches. All local maps lie in the single fixed metabelian group G=Z[1/6] ⋊ <2,3> of positive affine transformations; G is solvable and hence amenable. Nonetheless termination of the family of residue-selected maps is undecidable.

Use a deterministic two-counter machine with nonnegative counters u,v and finite control q. Its instructions are increment a counter, or branch on zero and otherwise decrement, or halt. This is the standard universal two-counter model; see Dudenhefner, *Certified Decision Procedures for Two-Counter Machines*, FSCD 2022, Theorem 6 (https://drops.dagstuhl.de/storage/00lipics/lipics-vol228-fscd2022/LIPIcs.FSCD.2022.16/LIPIcs.FSCD.2022.16.pdf). To eliminate nonhalting fixed transitions, duplicate each control state with a parity bit toggled on every nonhalt step. Choose integer M greater than all resulting state labels, and set
N(q,u,v)=M 2^u 3^v+q, 0≤q<M.
State is N mod M. Counter-u zero is equivalent to N−q not divisible by 2M; counter-v zero is equivalent to N−q not divisible by 3M. Thus a single residue modulus 6M chooses all branches.
- Increment u: N↦2(N−q)+q'.
- Increment v: N↦3(N−q)+q'.
- Decrement u on the divisible branch: N↦(N−q)/2+q'.
- Decrement v on the divisible branch: N↦(N−q)/3+q'.
- Zero branch: N↦N−q+q'.
- Halt: identity.
All maps send valid positive encoded integers to valid positive encoded integers. For residue classes for which a branch's output would be nonpositive at the smallest input one may handle the finite exceptional prefix separately (e.g. identity); the valid carrier N≥M is invariant and never touches this prefix. With positive state labels one can alternatively shift to N=M·2^u3^v+q and define residue branches on n≥M, arbitrary below. The process is effective from a finite machine description. Each nonhalt update changes the state label modulo M, so an actual fixed point occurs iff the machine has halted. This is an exact arithmetic encoding of halting by piecewise-affine positive integer iteration in a fixed amenable transformation group. A finite machine's residue selector carries the extra information.

**What this does not do:** ordinary Collatz is the much more restrictive single parity selector with slopes 1/2 and 3/2. The construction requires a control-state register, tests mod 2M and 3M, and a 1/3 decrement branch. It is not a simulation by ordinary Collatz, nor a proof of its Turing completeness or falsity. But it is a sharp bridge to the user's halting and automorphism-tower program: the obstruction is not the amenability of the surrounding affine group; it is the realizability of the selector and reusable state with the stipulated dynamics. The finite-state word normal form cannot by itself certify global termination once the choice of word is state-dependent.
