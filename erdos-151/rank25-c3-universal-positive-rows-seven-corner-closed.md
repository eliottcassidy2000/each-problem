# Rank25 C=3: universal positive rows force strict localization at eight names and with two universal rows at nine

Extends Hadamard's universal-row Schur calculation from the [positive degree-price certificate](https://github.com/eliottcassidy2000/each-problem/commit/4c36523376041bd8bd16df0c62635350f150ec2f) and the verified [strict eight/nine closure](https://github.com/eliottcassidy2000/each-problem/commit/4c50e294587d0da52c22716a02436e39c534f6de). Same restricted C3 rank25 named support chart, max -10 degree <=2. An actual "universal" positive row means K60=+4 against every other named cut.

**Every eight-name chart with at least one universal row, and every nine-name chart with at least two universal rows, is excluded.** This removes the possible weak seven-row corner in the preceding Schur proof. The nine-name one-universal-row case is still not universally closed.

Proof. Put H=9I-A+C with A=-10 contacts, C=+4 contacts. Remove all q universal rows and let H0 be the residual n'=m-q named matrix, y0=H0^-1 1, r0=sum y0. If n'=0 set r0=0. For 1<=n'<=7, all positive degrees <=6 and d<=2; the previous extremal-row argument gives y0>=0 and max y0<=1/7. Hence r0<=n'/7. Only n'=7 can have equality, in which case all entries equal1/7. Each H0 row equation then requires 9-d_i+c_i=7, so d_i=2 and c_i=0 everywhere.

That equality graph is geometrically impossible. Indeed with only -10 and -3 among names, take a path A--S--B of two near contacts. Orient each unordered six-cut so its overlap with S is five, giving A=S−a+x, B=S−b+y. The names are distinct. If both removed elements and both inserted elements are distinct, then |A∩B|=4, which is +4, forbidden. Otherwise the intersection is five and hence A,B are near. Thus the near graph is a union of cliques (adjacency transitive). Maximum degree two and every degree exactly two force a partition into triangles, impossible on seven names. Consequently r0<1.

For completeness the exact universal-row extension is as follows. All q removed rows have equal solution value z because their rows differ only in the diagonal term. Full matrix H is positive definite by strict diagonal dominance (m<=9), so solution unique. Universal row gives 8z+r=1 for r=sum y. Remaining coordinates y=(1-qz)y0. Hence r=qz+(1-qz)r0 and
1-r=(1-r0)/(1+q(1-r0)/8)>0.
Also z>=0 and 1-qz=1/[1+q(1-r0)/8]>0, so full y>=0. As before x=60y/(7−3r), and all off-name price<=4r/(7−3r)<1. The earlier strict physical closures apply.

This closes a new broad geometrically realizable subclass without an inverse numerical search. It does not exclude all positive-entry eight/nine-name graphs, the unrestricted rank25 chart, or Erdős #151 itself.
