# Rank three: two exact anchors and one forced coincidence

The [rank-four 1/13 theorem](https://github.com/eliottcassidy2000/each-problem/commit/dc7da5fc58e1025fab7e5d75da7aedd058fdbe03) extends to **all ranks at least three**. Use its notation, [smaller runner input](https://arxiv.org/abs/2604.23906v3) and [Blokhuis bound](https://research.tue.nl/p/en/research-outputs/on-the-size-of-a-blocking-set-in-pg2p). The new step is to choose the base phase **and** the coset of a two-dimensional translation group. An exact anchor costs one forbidden line rather than two; two different unanchored rows can also be forced to spend a common line.

Work in rank three. Call a row zero or a unit according to its reduction modulo 13, never according to its actual nonzero integer character. Let $z$ count zero rows. We can assume:

1. $z\ge1$ (otherwise use homogeneous avoidance);
2. every plane of the mod-13 dual contains at most six labels (otherwise freeze it);
3. every line contains at most three labels (otherwise freeze it and use the two-dimensional blocking argument).

We will freeze a line $V$ together with its zero rows and make all its phases safe. On the remaining affine plane of torsion translations $V^\perp$, it suffices to have at most **19 distinct** forbidden lines: adjoining infinity gives only 20, below 21. A full pencil through an affine point would require 14 directions, whereas each moving row supplies just one and there are at most 11 rows in the cases below. A pencil through infinity would require 13 parallels; there are at most $2(6-f(V))$ by condition 2.

A unit row $u$ outside $V$ is anchored if its base phase lies in $\frac1{13}\mathbb Z/\mathbb Z$. It then forbids just one affine line at clearance $1/13$, since the forbidden arc is open. Anchoring persists under every 13-torsion translation.

## Three frozen labels

If a line $V$ contains three labels, its outside rows span dimension three modulo 13 by condition 2. In fact $z\le2$, since some line contains a unit row as well. Choose an outside row $u$ not rationally parallel to any zero row. Such a choice exists: otherwise those outside rows would have rational rank at most two, hence mod-13 rank at most two.

On the connected kernel of $u$ each zero row is onto the circle. Thus there is a base point with $u$ zero in phase and all zero rows safe by Haar union bound ($2z/13<1$). A further 13-torsion translation can make the unit rows in $V$ safe: their common direction has thirteen choices with at most two forbidden per label. The zero rows are unchanged and $u$ stays anchored. The ten moving rows now cost at most $1+9\cdot2=19$ lines.

## Just two frozen labels

Otherwise $z=1$ and the twelve unit rows are projectively distinct. Write $b$ for the actual zero row. If every triple of units is independent modulo 13, use the three-moment argument in the rank-four proof, starting with $b$ safe. Else take a dependent triple $v,w,t$. Then
$$
t=\alpha w+\beta v\pmod {13},\qquad \alpha\beta\ne0.
$$
Freeze the line of $v$, containing exactly $v,b$. Among the other nine unit rows off the triple choose $u_1,u_2$ so that $b,u_1,u_2$ are independent **over the rationals**. Indeed the nine span dimension three modulo 13 by condition 2, thus also over the rationals. Surjectivity of this rank-three torus map permits phases $(1/2,0,0)$ on $b,u_1,u_2$. This anchors two moving rows and leaves $b$ safe.

For each unit row $a$, let $D_a$ be its forbidden set of scalar shifts in $\mathbb F_{13}$ from this base point. Choose a scalar $c\notin D_v$ and slice the torsion space by $v\cdot h=c$. The eleven moving rows cost at most 20 lines; if $w$ or $t$ is anchored the cost drops to at most 19 already. Otherwise $|D_w|=|D_t|=2$. Choose $c$ from
$$
\beta^{-1}(D_t-\alpha D_w)\setminus D_v.
$$
This set is nonempty: the difference of two two-element sets has at least three elements (a two-set is not invariant under any nonzero translation of the prime field), while $|D_v|\le2$. Now one forbidden value of $w\cdot h$ and one of $t\cdot h$ give the **same line** on the slice. Thus at most 19 distinct lines occur. The blocking argument completes the proof.

## One rank-two consequence

If $d=2$ and $z\ge3$, the same conclusion holds. Assume no line has seven labels. For $z\ge4$ simply freeze the zero rows as in the rank-four proof. For $z=3$ each direction holds at most three units, so the ten units use at least four directions. Choose one unit not rationally parallel to any zero row (rationally parallel units reduce to the same projective direction, and each zero row has only one rational direction). As above anchor that unit and simultaneously clear the zero rows; this costs at most 19 lines with no full pencil.

This leaves rank two with one or two zero reductions and no seven-label line, as well as rank one. The argument does not assert those cases fail; it gives no unrestricted thirteen-speed theorem.
