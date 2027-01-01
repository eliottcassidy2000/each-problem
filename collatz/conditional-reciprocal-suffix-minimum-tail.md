# Conditional reciprocal minimum tail from physical landing atoms

This extends [Hadamard's atomic logarithmic moment argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798844942093239), which in turn uses the reported Principia v2 rows625–629. The proof below is conditional on the exact same landing-floor hypothesis, not a verification of the Principia export.

Suppose a hypothetical escaping shortcut orbit has successive distinct suffix-minimum odd states b_i increasing without bound, b_(i+1)+1 <= (3/2)(b_i+1). Suppose for every b_i the first-odd-landing cell E_i in the orbit component has lower natural density at least c/b_i, c>0 uniform, and that M(n)=minimum odd state equals b_i on E_i. Thus E_i are pairwise disjoint. For real X>b_0 let i=min{j:b_j>=X}. For any finite J,
liminf_(N->infty) N^-1 |{n<=N in the component: M(n)>=X}| >= c sum_(j=0)^J 1/b_(i+j).
Since b_(i+j)+1 <= (3/2)^j(b_i+1), the RHS is >= c/(b_i+1) sum_(j=0)^J (2/3)^j. Taking the supremum over finite J gives >=3c/(b_i+1). Because b_(i-1)<X, b_i+1 < (3/2)(X+1), so the tail is >=2c/(X+1). In fact the sharper marked bound 3c/(b_i+1) holds at every atom threshold. No exchange of limits in N and X occurs.

Consequently even a *subsequence* global upper-tail estimate (X_j+1) limsup_N N^-1 |{n<=N:M(n)>=X_j}| ->0 for any X_j->infty excludes escaping components under the stated uniform landing floor. No full truncated moment upper bound is required. A bound with constant strictly less than 2c on an unbounded sequence also suffices. This is independent of the separate possible existence of nontrivial finite cycles.

More generally for a growth ratio R>1, replace 2c by c/(R-1), and the exact marked bound is c R/[(R-1)(b_i+1)]. The reciprocal minimum-tail obstruction comes from summing geometric lower weights along actual ordered atoms. It cannot be obtained merely from their formal residue classes; neither the uniform physical landing floor nor the global inverse-height tail bound is proved here.

Distinct comparison: [sparse carry entropy](https://github.com/eliottcassidy2000/each-problem/commit/60dcb911efdbd9947f445a5ae5b98b0cb4d8312e) supplies positive modular mass in changing CRT source classes, not the c/b_i landing mass. That precise distinction remains the missing physical bridge.
