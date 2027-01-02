# Three moving runners: the optimal right-gap exponent is four

Let $M(v)=\max_t\min_i\|v_i t\|$ for three distinct positive integral speeds. There is an absolute $c>0$ such that for every reduced rational $x=p/Q<M(v)$
$$M(v)-x\ge cQ^{-4}.$$
No smaller power works, **even when the lower endpoint is itself a three-runner value**. The lower estimate is the three-coordinate case of the short-relation argument; the new sharpness mechanism replaces the [unit left flank](https://github.com/eliottcassidy2000/each-problem/commit/015e20eb112400596dbf34f72d3b14e25112bc82) by two large nearly equal slopes.

## Exact family

Set $m\ge1$, $Q=2m+1$, $x=m/Q$, and
$$a=m+1,\quad b=m+2,\quad s=a+b,\quad j=ma+1,\quad w=s j.$$
Then
$$M(a,b,w)=\frac{a j}{w+a}=x+\frac1{Q(w+a)}.$$
The right gap is asymptotic to $4Q^{-4}$. For the lower endpoint use speeds $1,2m,Q+1$: on $[0,1/2]$ either $t\le x$ or $2mt$ lies between $m-x$ and $m$, and all three clearances equal $x$ at $x$.

Indeed if clearance is at least $x$, the phases of $at$ and $bt$ both lie in $[x,1-x]$ modulo one. Their difference forces $0\le t\le1/Q$ after reflection. Here $bt\le1$. At $t_0=1/s$ the first two tents meet at height $a/s$ and $wt_0$ is integral. At distance $d=|t-t_0|$, clearance is at most
$$\min(a/s-a d,wd),$$
using $at$ on the left and $1-bt$ on the right. The maximum of this bound is attained at $t=j/(w+a)$ on the left: $at=aj/(w+a)$, $wt=j-at$, and $at\le bt\le1-at$. Finally $aQ-ms=1$ and $j-ma=1$ prove the determinant identity.

## Uniform estimate, elementary in three dimensions

Assume the speed vector $v$ primitive; write $V=|v|_2$. The integer relations perpendicular to $v$ form a rank-two lattice with area $V$: extend a basis by an integral column having dot product one with $v$, and take the determinant. Choose a shortest nonzero relation $u$ of length $h$, extend to a basis $u,z$, and subtract a multiple of $u$ to leave parallel component of length at most $h/2$. The perpendicular component of $z$ has length $V/h\ge\sqrt3 h/2$ by minimality.

On the torus set $K=\{t:u\cdot t=0\bmod1\}$. The actual speed circle is obtained by also imposing $z\cdot t=0\bmod1$, by the same unimodular basis argument. The maximum $M_K$ on $K$ is $1/2$ if $\sum u_i$ is even, else $1/2-1/(2\|u\|_1)$: move the cube center in the coordinate sign directions just enough to reach an integer. From any point in $K$ round the second equation by motion orthogonal to $u$ of length at most $h/(2V)$. By Lipschitz continuity,
$$M_K-M(v)\le h/(2V),\qquad 1/2-M(v)\le 2/h.$$

If $M(v)-x\ge1/(4Q)$ we are done. Otherwise $1/2-x\ge1/(2Q)$ forces $h\le 8Q$. Now $M_K-x\ge1/(2\sqrt3 Qh)$ by its denominator. Either at least half remains in $M(v)-x$, or $V\le2\sqrt3 Qh^2\ll Q^3$. In the latter case a maximizing tent peak has denominator at most $2V$ (opposite slopes meet, or a single tent peaks), so the clearance does too. Rational separation gives the result.

**Checks.** Direct rational evaluation of the three phases and determinant for $m=1,\ldots,100$, plus an exhaustive scan of all candidate times with denominators $v_i+v_j$ allowing $i=j$ through $m=28$. No assertion on the sharp constant or on higher-dimensional optimality.
