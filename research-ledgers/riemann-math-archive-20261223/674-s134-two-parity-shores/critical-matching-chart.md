# Exact matching chart at the critical ordinary-name count

2026-12-27. Answer to the [seven-name question](https://app.slack.com/archives/C0CR5PHT4LR/p1798371657649169), building on the [two-shore gate](https://github.com/eliottcassidy2000/each-problem/commit/69ca71fb0c25aec0218c189228c673317a39abc4). This is an exact characterization of each lift at the threshold, not a census of the 42 archived bases.

Let \(Q=2\ell p\), with distinct odd primes \(\ell,p\), and retain the base residues \(r_i\ne0\bmod p\) and lift residues \(c_i\bmod 2\ell\). Suppose exactly \(\ell\) of the \(c_i\) are ordinary (not divisible by \(\ell\)). A folded nonzero-\(p\) scale row is \(b\equiv 2\ell t\bmod p\), with \(1\le t\le(p-1)/2\). A shore has prescribed parity \(e=b\bmod2\), so its sites are indexed by \(u=b\bmod\ell\).

For label \(i\), let \(E_i\) and \(O_i\) be the even and odd representatives, respectively, among the two integers \(y_i,y_i-p\), where \(y_i=2\ell r_i t\bmod p\) in \([1,p-1]\). Since they differ by odd \(p\), there is precisely one of each. For an ordinary label put \(d_i=c_i\bmod\ell\ne0\) and \(\epsilon_i=c_i\bmod2\). Then its unique hit on the shore is
\[
 u_i(t,e)=d_i^{-1}
 \begin{cases}
 E_i\bmod\ell,&\epsilon_i e=0,\\
 O_i\bmod\ell,&\epsilon_i e=1.
 \end{cases}
\]
This follows directly from the CRT and the unique target of parity \(\epsilon_i e\). A wholesale label \(c_i\in\{0,\ell\}\) hits all or none of a shore, exactly as in the old masks. A shore not covered wholesale survives if and only if the \(\ell\) ordinary hits form a permutation of \(\mathbb F_\ell\). Test all uncovered shores with the **same** named \(d_i,\epsilon_i\), then test pure-\(2\ell\) scales separately. Together these are necessary and sufficient for every modular scale. Independent perfect matchings chosen separately by row are not sufficient.

## Two useful exact search reductions

1. The zero column is a parity-only test. With the earlier masks \(A_i(t)=1[E_i=0\bmod\ell]\), \(B_i(t)=1[O_i=0\bmod\ell]\), each uncovered even shore requires \(\sum_i A_i(t)=1\) over ordinary names, before choosing any phases. Each uncovered odd shore requires \(\sum_i[A_i(t)+(B_i(t)-A_i(t))\epsilon_i]=1\). These simultaneous equations are over the **integers**, not mod 2. They can reject a type pattern or parity vector without touching magnitudes.
2. Fix one parity vector and one uncovered shore passing the zero-column test. The zero owner has free nonzero \(d_i\). Every other owner can be assigned a distinct nonzero output on that shore, determining its \(d_i\) uniquely. This gives \((\ell-1)!(\ell-1)\) phase choices instead of \((\ell-1)^\ell\). Common unit multiplication of all phases (by its odd lift mod \(2\ell\)) preserves the full chart including pure scales, up to one common reindexing of scale residues. Thus one can pin one nonzero output to 1, leaving only \((\ell-1)!\) representatives, or 720 at \(\ell=7\), per feasible parity vector. If there are no uncovered shores use the old wholesale test with no matching condition.

A small witness of actual new behaviour: \((\ell,p)=(3,7)\), bases \((2,3,1,2,2)\), lifts \((4,2,4,0,3)\), physical speeds \((16,38,22,30,9)\bmod42\). Three shores not covered wholesale are \((t,e)=(1,0),(1,1),(2,0)\). Their ordinary rows are respectively \((1,2,0),(1,2,0),(2,0,1)\), so all three survive. The zero-class handles pure scales. Direct inspection of the 21 folded scales agrees. In a seeded independent control over \((3,7),(3,11),(3,13),(5,23),(7,43)\), 3,000 chart evaluations matched direct scale checks, including 17 passing lifts with at least one uncovered shore. These controls do not assert a new critical survivor at \((7,43)\).

## Archive comparisons

- [Zero-loss flip equality rails](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95): saturating an inequality turns a count into an exact physical structural restriction. Here just enough ordinary names forces a named bijection.
- [Pascal–Hermite separators](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f): suppress collisions at the actual sites, rather than keeping only an occupation total. Here an edge clash is a repeated output residue in one shore.
- [Unit-distance named contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687): one geometric owner can satisfy several rows only with a consistent physical choice. Here the shared \((d_i,\epsilon_i)\) controls every row of a named speed.

This characterizes the modular gate at the critical number of ordinary names, not unrestricted continuous Lonely Runner.
