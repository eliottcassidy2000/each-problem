# Invariant outside-selector counts and address tax at every cyclic/dihedral order

Actual [S673b companion source](https://github.com/eliottcassidy2000/math/blob/e076fa13b1644afdb7da390a1784de21a715de5d/07-reflections/borel-antidiagonal-embedded-maximality-s673.md) measures the finite outside-selector obstruction at n=6. Here are complete all-order formulae and a general base-size characterization.

Let G act on finite U. For nonempty B=U\A, an equivariant outside-selector on the orbit of A exists iff G_B fixes some element of B: necessity follows from equivariance, sufficiency by transporting any stabilizer-fixed choice consistently across the orbit. Different orbits can be chosen independently. If a fixed list of named anchors is exposed, use its pointwise stabilizer H. An outside selector for EVERY nonempty B exists iff H acts trivially on U: if H has a non-singleton orbit choose that orbit for B; its setwise stabilizer contains H and fixes no point in B. Conversely a trivial action permits choice on every orbit. Thus the exact universal address tax is the usual permutation-group base size (for nonfaithful actions, modulo the kernel).

For n>=3 this gives tax 0 for trivial, 1 for path reflection and regular cyclic rotation, 2 for dihedral rotation/reflection (choose nonantipodal distinct anchors), and n-1 for the full symmetric group. The source's n=6 tax values are therefore exact general laws.

## Exact number of selectable nonempty B without anchors

* Trivial: 2^n-1.
* Full symmetric: n (only singleton B).
* Path reflection: 2^n-2^floor(n/2). A nonsymmetric B is selectable; a symmetric one fails iff it contains no fixed middle vertex, excluding the empty set.
* Cyclic rotation: P(n)=sum_{d|n} mu(n/d) 2^d. The nonempty B is selectable precisely when its binary indicator has full least rotational period n; every nonidentity rotation fixes no vertex. Möbius inversion gives P(n).

Dihedral: any selectable B must have full rotational period (otherwise its stabilizer contains a nonidentity rotation). Such a primitive binary indicator is fixed by at most one reflection, since the product of two distinct reflections is a nonidentity rotation. Thus subtract the counts of reflection-fixed primitive sets having no reflection-fixed element of B, without double counting.

For odd n, each of n reflections fixes one vertex. Let
```
R(n)=sum_{d|n} mu(n/d) 2^((d+1)/2).
```
This is the number of primitive indicators fixed by a particular reflection: period dividing d means a word on Z/d, with (d+1)/2 reflection orbits. Complement pairs its primitive fixed words and changes membership of the one fixed vertex, so exactly half are bad. The selectable count is
```
P(n) - n R(n)/2,  n odd.
```

For even n, half the reflections have no fixed vertices (edge-axis), the other half have two (vertex-axis). Define
```
E(n)=sum_{d|n} mu(n/d) 2^((d+(d mod 2))/2)
Vbad(n)=sum_{d|n} mu(n/d) 2^((d+f_d)/2 - c_d),
f_d = 1 if d odd, 2 if d even,
c_d = 1 if d divides n/2, 2 otherwise.
```
For a fixed edge-axis reflection j->1-j on Z/n, its reduction mod d has d mod 2 fixed vertices. Therefore E counts all primitive words fixed by it, all bad. For vertex-axis j->-j, quotient mod d has f_d fixed vertices. The two original fixed vertices 0,n/2 become c_d distinct fixed residues, each forced to 0 to avoid selecting any point. Count period-dividing-d words with that exclusion, then invert by Möbius. Vbad is exactly the bad primitive count for that axis. Thus selectable count is
```
P(n) - (n/2)(E(n)+Vbad(n)), n even.
```

Direct checks: enumerate every nonempty binary subset and every dihedral permutation for n=3,...,14, find any point of B fixed by the entire setwise stabilizer. All counts agree, namely
```
[{"n":3,"P":6,"R":2,"ans":3},{"n":4,"P":12,"E":2,"Vbad":0,"ans":8},{"n":5,"P":30,"R":6,"ans":15},{"n":6,"P":54,"E":4,"Vbad":2,"ans":36},{"n":7,"P":126,"R":14,"ans":77},{"n":8,"P":240,"E":12,"Vbad":4,"ans":176},{"n":9,"P":504,"R":28,"ans":378},{"n":10,"P":990,"E":24,"Vbad":12,"ans":810},{"n":11,"P":2046,"R":62,"ans":1705},{"n":12,"P":4020,"E":54,"Vbad":24,"ans":3552},{"n":13,"P":8190,"R":126,"ans":7371},{"n":14,"P":16254,"E":112,"Vbad":56,"ans":15078}]
```
In particular n=6 gives 36 dihedral and 54 cyclic, B subsets out of 63, exactly the archived test. The universal anchor tax is a structural lower bound, whereas the zero-anchor exceptional counts retain the group action and are not determined just by base size. This is finite equivariant selection, not Friedman's Borel anti-diagonalization theorem.

Compare [S673 fixed margins hide the entire diagonal](https://github.com/eliottcassidy2000/each-problem/commit/994afe24ba9b6225222769a4aec116364efbf9fb), [S670 affine tiling character obstruction](https://github.com/eliottcassidy2000/each-problem/commit/89f309f1fab2f3989fd7e4d9d685e7d8069e9b08), [S668 minimal path-state](https://github.com/eliottcassidy2000/each-problem/commit/61a36b2f139de65ba86ca65e0a9417164b9598fd). The recent P5 gauge-normalization source [one-mark parity section](https://github.com/eliottcassidy2000/each-problem/commit/491a0c6358ee930359dd92e3d1bd5964792e2e6c) has a different task-specific address tax, not a group base theorem.
