# S247: robust phase-circle optimization and mixed-scale obstruction

Source: [S247 scale-circle gluing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session247_metagraph_weave_20261110/gluing/PROOF.md). The finite window inputs are inherited; this is a conditional arithmetic optimization of the vertical transport target.

Fix initial odd seed a=237 and choose odd a<b<c<3a. Suppose each named bank retains all odd counts in [3h_i(t),5h_i(t)) with h_i(t)=3^t a_i+e_i(t), odd, where |e_i(t)|<=delta 3^t and e_i(0)=0. The three sufficient worst-case inequalities are

    5a-3b>=8delta,  5b-3c>=8delta,  5c-9a>=14delta.

The first two use errors of size delta at the same scale; the wrap uses size 3delta for the next starting rail. They are also necessary for a guarantee against *all* such integer perturbations at arbitrarily late t, provided the phase order is retained: take the preceding error as negative and the next as positive, rounding to even integers. If the margin is strictly too small, the normalized uncovered gap stays positive at large t; an odd integer is missed.

With a fixed, maximizing the worst-case tolerated delta over real b,c gives delta<=22a/223: substitute the first two upper bounds into the third. For a=237 the bound is 23.381... . For odd seeds, the unique optimum is (237,333,493), delta=93/4=23.25: the three margins are 186,186,332. To see uniqueness and exclusion of any larger tolerance, delta>=93/4 forces b<=333, c<=(5b-186)/3, and c>=(9*237+14*(93/4))/5=491.7; thus c>=493, b>=333. These two integers attain the bound, with all phase orders strict even under the perturbation. The original seeds (237,343,495) give minimum normalized tolerance 19.5. Thus the new optimum raises the worst-case budget by 19.23%.

The original exact phase-bank input includes the new seeds, because all are odd in [237,1023]. If at every step actual bank continuation supplies h_i(t+1)=3h_i(t)+b_{i,t} with |b_{i,t}|<=46 (even integer), then |e_i(t)|<=23(3^t-1), and the three robust seams cover every odd target >=711. The even next larger budget 48 cannot guarantee gluing against arbitrary independent corrections, since asymptotic delta=24 exceeds even the real upper bound. This is an exact worst-case arithmetic threshold, not a theorem that any such physical transport exists.

Exhaustive control: enumerate all b,c odd with 237<b<c<711 (27,730 pairs), maximize min(7(1185-3b),7(5b-3c),4(5c-2133))/56. Unique optimum 1302/56 at 333,493.

## Incommensurate scale obstruction

There is a different failure when two collections of rails use multiplicatively independent growth factors p,q. For each collection take finitely many seeds with exact windows of fixed relative widths; assume its individual log-scale circle has a positive-length open gap. Then the union of the two collections has infinitely many multiplicative open gaps of a fixed positive relative width. Indeed log p/log q is irrational. Pick interior points of both gap arcs and a common positive radius epsilon contained in both, then choose arbitrarily large times x=x_0+j log p with x_0 inside the first gap and phase modulo log q within epsilon of the second point. The irrational rotation has dense tails (standard pigeonhole proof: arbitrarily small nonzero rotation increments generate an arbitrarily fine circle net). Each such x has a fixed-radius interval in both gaps. Exponentiation gives intervals containing arbitrarily many missing odd integers. Perturbations o(h) of the endpoints do not remove these interior gaps. This proves that a 3-rail and a 5-rail bank cannot merely wind at their own rates to fill both holes; each independent phase circle must be taken seriously. No assertion is made for arbitrary many dependent phase frequencies.

Historical links: THM-2176 Gordian continuation, S247 marked triangle-interface seam, S244 synchronized anchoring and exact target repair. This optimizes the numerical seam while leaving physical coverage of the banks completely explicit.
