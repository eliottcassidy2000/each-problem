# Transitive spectators unlock two of the last one-apex holes

The [one-moved-port bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798223811098679) left ten heights below 1,000,001. The [two-moved-port continuation](https://app.slack.com/archives/C0CR5PHT4LR/p1798223856580129) fills four; direct joined-board computations independently verified all four. The [strong-shore cutoff and small-founder repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798223886831619) excludes 55,67,83,173 when both shores must themselves be strong one-apex boards or singletons.

Now allow **arbitrary** shores admitting a transitive vertex deletion, still requiring the final joined board to be strong. Exactly 55 and 173 reappear from that four-element list; **67 and 83 remain absent in this whole grammar**, not just in some bounded bank or the strong-shore subgrammar. All four are of course attained with other small founders. The exclusions are for the interface, not for general tournaments.

## Both new constructions

Use one singleton shore, and the converse of a right marked shore. The height is H+U−E. The right marked shore is a strong one-apex core followed by one transitive sink. Such a sink doubles U and sets E=0 at the old mark without changing H. With tape bit 1 when the apex beats that chain site, all indices zero-based along the chain:
```
55 : core tape 1010,   port 1; (H,U,E)=(9,46,0) after the sink.
173: core tape 101100, port 3; (H,U,E)=(37,136,0) after the sink.
```
The marks belong to the source SCC before reversing the shore, hence to its sink SCC after reversing. Both glued boards are strong. Literal full-subset DP gives the asserted heights from their outgoing row masks:
```
55 : [122,32,3,38,14,20,62]
173: [494,128,2,134,143,30,62,100,254]
```

## Why an exhaustive finite grammar test is valid

Write a one-apex shore as an ordered sum: transitive source prefix, nontrivial strong one-apex core, transitive sink suffix. This follows by stripping initial zero bits and final one bits from the tape: what remains either starts with 1 and ends with 0 (and is strong), or the entire board is transitive. A marked left shore must have its mark in a source SCC: all visits from the other shore enter only at that mark, and a second excursion cannot reach any left SCC unreachable from it. Similarly a right mark must be in a sink SCC, hence in a source SCC before taking the converse. These conditions suffice provided the join has at least three vertices: all remaining cross arcs are forward, and the sole backwards arc joins the required ends. Thus source-SCC marks alone suffice in the enumeration.

The new height is H₁H₂+U₁U₂−E₁E₂≥U₁U₂, because E≤H. Also U≥H by cutting a Hamilton path immediately before its marked vertex. For target ≤173 one need therefore retain only H,U≤173 (each factor is positive). For a strong tape of length t, put the final chain site in the pre-apex path and the first in the post-apex path; every assignment of the t−2 other chain sites gives a different Hamilton path. Hence H≥2^(t−2); t≥10 cannot appear here.

An explicit complete enumeration needs only the following triples, keeping U≤173:
1. Transitive shore, mark first: (1,2^r,1[r=0]) for r≥0.
2. No prefix, mark c in strong core, with trailing chain r≥0: (H,2^r U_c, E_c if r=0 else 0). Every suffix site can go into either ordered path after its old portion.
3. Nonempty prefix, mark its first site: (H,2^r P₂,0), where P₂ is the ordered two-cover count of the core allowing both empty parts individually, and r is the number of other prefix/suffix sites in total. Such sites distribute freely between the two paths. The old mark is not last, so E=0.

Replay: enumerate t=2,…,9 and all binary tapes starting with 1 and ending with 0. For each subset S compute H(S), directed paths E_c(S) ending c and S_c(S) starting c via ordinary endpoint subset DP; H(empty)=1. Use P₂=Σ_S H(S)H(core minus S) and U_c=Σ_(S contains c) S_c(S)H(core minus S). Insert triples (1)–(3) into a set. It has 635 entries, including the singleton. Take unordered pairs (allow repeats), truncating when the product U₁U₂ exceeds 173: there are 1,560 pairs. Among {7,21,55,67,83,173}, exactly 55 and 173 occur. Removing the source-SCC restriction cannot help the absent heights either in this range (692 triples and 2,047 pairs, same intersection), although that larger enumeration also includes nonstrong joins. This explains why merely raising the tape-size ceiling will not repair 67 and 83 in this grammar.

Archive comparisons: [source-padding monotonicity](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) concerns H only (not the broad historical moat claim); [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) suggest keeping the missing contact literal; [the doubled-apex gap](https://github.com/eliottcassidy2000/math/commit/ce868904d8c8a02098f23b94acfc49aba80fc4f4) suggests testing two narrow boundary choices rather than simply extending the same chart. No unrestricted height characterization follows.
