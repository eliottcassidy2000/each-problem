# A sparse staggered comparison recovers the moved support at half-length

[Plasma L14088](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14088_full_entropy_for_changed_cycles/_proof.md) shows how much a comparison at *equal dates* can miss. Here is a one-step-staggered supplement. The changed objects are rules, not real Collatz counterexamples.

Write $T(x)=x/2$ for even x and $(3x+1)/2$ for odd x. Let $\pi$ be a permutation of the positive integers with $\pi(v)/v\to1$, and $F=\pi\circ T$. Assume that for every pair x,y at sufficiently large maximum and every integer $0\le j\le\frac12\log_2\max(x,y)-C$,
$$
 F^jx=F^jy\quad\Longleftrightarrow\quad T^jx=T^jy.
$$
Increase C to a nonnegative integer if needed. Put $A=2^{2C+6}$.

## The extra bits

For each integer $k\ge1$ and each positive w satisfying
$$
 w\ge A2^k,\qquad Tw<A2^{k+1},
$$
put $U=2^kw$. Read just
$$
 B(k,w)=[F^{k+1}(2U)=F^k U].
$$
For T this bit is always true. For all large k **the entire inverse fiber** $\{v:T^kv=w\}$ is fixed pointwise by $\pi$ when the bit passes, and every member is moved when the bit fails. These fibers partition a tail up to finitely many inputs. In particular eventual agreement on this extra bank is equivalent to finite support of $\pi$.

Indeed $T^kv/2^k$ is nonincreasing to zero by $T^kv+1\le(3/2)^k(v+1)$ and $Tx\le2x$. The last k with ratio at least A selects exactly one bank fiber for every sufficiently large v. All members satisfy $A(4/3)^k-1\le v\le U$. At a fixed k the w's are the evens in $[A2^k,4A2^k)$ and the odds there satisfying $3w+1<4A2^k$. Hence there are $(5/3)A2^k+O(1)$ tests at this k. Anchors in consecutive layers are in disjoint intervals $[A4^k,4A4^k)$, so the count through **anchor size** X is $\Theta_C(\sqrt X)$. This is not a sublinear query bound for reconstructing every v up to X; its assigned anchor can be much larger than v.

## Why one bit reads a whole fiber

For any v in that fiber, the equal-date premise on $(2v,2U)$ at $k+1$ gives $F^{k+1}(2v)=F^{k+1}(2U)$. By $F(2v)=\pi(v)$ and the premise on $(\pi(v),U)$ at k,
$$
 B(k,w)=1\quad\Longleftrightarrow\quad T^k\pi(v)=w.
$$
Both dates qualify since $U\ge A4^k$. By (4) of L14088, $2^k\mid\pi(v)-v$. The first k shortcut parities therefore agree, and the affine formula gives
$$T^k\pi(v)-w=3^{J_k(v)}(\pi(v)-v)/2^k.$$
This vanishes precisely at a fixed label. In particular a failed test moves each member by at least $2^k$ and the sign of the displacement is common across the fiber (apply equal-date agreement also to $\pi(v),\pi(U)$).

For completeness the divisibility argument only needs the equal-date premise at large sizes. For $j\le k$ set $w_j=T^jv$ and $U_j=2^jw_j$. The growth inequality gives $w_j+1\ge(2/3)^{k-j}(w+1)$, hence $w_j\ge A2^j-1$ and $(3/2)^j/w_j=o(1)$ uniformly. The premise on $(2a,2U_j)$ and $(\pi(a),\pi(U_j))$ identifies the full j-step inverse class of $w_j$ bijectively under $\pi$ with that of $T^j\pi(U_j)$. Their maxima are $U_j$ and $2^j T^j\pi(U_j)$ since doubling is always available and maximizes the predecessor. These maxima have ratio tending to one, as $\max_{a\le U_j}\pi(a)\sim U_j\sim\pi(U_j)$. Thus $T^j\pi(v)/T^jv\to1$ uniformly. The additive errors of the two j-letter words are at most $(3/2)^j$, negligible relative to $w_j$. Since $\pi(v)/v\to1$, the corresponding powers of three have ratio tending uniformly to one. They must agree for every j through k, hence all k parities agree, giving the divisibility.

## A size consequence

For any collection of whole large-k fibers the exact number of moved labels is the sum of the inverse-tree sizes over its failed anchors. For a truncation by label rather than anchor, replace each weight by the number of members below the cutoff. The number of corresponding changed even **inputs** is the same after doubling that cutoff. Counting failed anchors unweighted generally loses this multiplicity: at fixed k, $w$ divisible by 3 has only the doubling history, whereas $w\equiv2\bmod3$ has at least two histories.

Nothing here asserts that the ordinary map converges, or that finite changes of a map preserve global convergence. Nor does a sparse count of *comparisons* imply a sparse count of *moved inputs*.
