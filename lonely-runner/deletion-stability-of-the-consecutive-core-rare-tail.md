# Deleting up to a typical arc load from a consecutive slow core

Use the [consecutive-core tail theorem, especially (1)](https://github.com/eliottcassidy2000/each-problem/blob/25f680760734c045b40a9eb27811378ed377504f/lonely-runner/consecutive-core-farey-gumbel-mixture-and-rare-upper-tail.md) with $c_k=q\log k/k\to\infty$. Delete an arbitrary prescribed set of at most $(1-\epsilon)c_k$ of the $q$ consecutive slow speeds, for any fixed $0<\epsilon<1$. The same rare upper-tail formula holds **unchanged**, uniformly over those deletions. In particular these can be far more than $k$ sites. In the ideal model with independent fast points the deletions can even be a measurable function of the slow clock, chosen before seeing any fast point.

This extension uses a different approximation scale from the Farey order in the original proof.

## A short rational or no possible gap

Set $x=(\log k+y)/k$, $C=qx$, with $y$ in a fixed compact set. Eventually the deletion count $h$ is at most $(1-\epsilon/2)C$. Fix small $\delta>0$ and large $K$ so $(1-\delta)(1-3/K)>1-\epsilon/2$. Write $D=\lfloor\delta q\rfloor$. Choose a reduced approximation $a/u$ with $1\le u\le D$, $|t-a/u|\le1/(uD)$ modulo one by Dirichlet's pigeonhole argument.

Each complete consecutive block of $u$ labels has phases within $1/D$ of a rotated $u$-grid, using the start of that block as origin. So **every** open arc of length $x$ has at least $ux-3$ hits per full block (trim $1/D$ at each end and lose at most one further grid point). If $u\ge K/x$, the full blocks contribute at least
$$
 \lfloor q/u\rfloor(ux-3)\ge C(1-\delta)(1-3/K)>h.
$$
Thus even after deletion no gap exceeds $x$. All possible exceedances are supported on the union of the short rational neighborhoods $u<K/x$, of measure at most $\sum_{u<K/x}2u/(uD)=O_\epsilon(1/C)$.

## Short rational neighborhoods: deleting along chains

For such an approximation, group the labels by index modulo $u$. Each group is a chain with circular step of absolute size $\eta=|ut-a|\le1/D<x$. Every chain contains at least $\lfloor q/u\rfloor\ge C/(2K)$ labels for large $k$.

Recall that the empty-start length $a_x$ is one minus the measure of the union of arcs of length $x$ ending at the slow points. In one chain these arcs cover a single lifted interval before projection. If $h_j$ points of the chain are deleted and one or more remain, the loss is at most $h_j\eta$. Indeed at either end each deletion costs at most $\eta$, and a run of $m$ interior deletions opens at most $((m+1)\eta-x)_+\le m\eta$. Projection to the circle cannot increase the lost measure. If the whole chain disappears, add at most $x$ to this estimate. At most $2Kh/C$ chains can disappear. Summing the losses, even before taking account of overlaps between chains, gives
$$
 0\le a_x^{\rm deleted}-a_x^{\rm full}
 \le h/D+2Khx/C=O_\epsilon(x).
$$

Apply (1) of the linked proof to both cores inside this union. Since $1-\exp(-e^{-y}a)$ has bounded derivative in $a$, their ideal exceedance probabilities differ by at most
$$
 O_\epsilon((x+1/\log k)/C)
$$
for fixed $y$. Outside the union both vanish. Multiplying by $c_k$ proves the claim. For a fixed deletion set the digit coupling still moves every retained point by at most $q/N$, so the sandwich at $y\pm 2kq/N$ transfers the result whenever $kq/N\to0$.

## Why the quantifier on deletion matters

In the independent model allowing **slow-clock dependent** choices, the coefficient 1 cannot be increased uniformly over all growth rates. Fix $h=\lfloor(1+\epsilon)c_k\rfloor$, $q=k^3$. At every slow time some arc of length $x+1/k$ contains at most $q(x+1/k)\le h$ points by averaging its starting position. Delete those points (choose the first qualifying arc in a fixed enumeration of rational starts, ignoring endpoint ties). With probability $(1-x-1/k)^k\sim e^{-y-1}/k$ this arc also avoids the independent fast points. The scaled tail then diverges. This example does not show sharpness for a single fixed deleted label set, nor does it settle the exact boundary $h\sim c_k$.
