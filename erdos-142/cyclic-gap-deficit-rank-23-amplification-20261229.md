# Rank-23 deficit amplification for cyclic AP-free gaps

Let $A\subset\mathbb Z/N\mathbb Z$ be a cyclic three-term-progression-free set of $s\ge2$ sites and let $G$ be its largest circular gap. For every $j\ge1$ with $23^j<s$,
$$
 G-\frac Ns\ \ge\ \frac{23}{22}(1-23^{-j}).
$$
There are no hypotheses on the factorization of the (specified) modulus. More generally, the right side holds for the average deficit in each individual block of $23^j$ consecutive gaps. This estimates an absolute gap deviation, not a relative density correction.

Let the circular gaps be $g_i$ and write $a_i=G-g_i\ge0$. Equal totals in consecutive blocks of $d$ of the $a_i$ give equal totals of the actual gaps, hence a forbidden AP at the three successive block endpoints whenever $2d<s$. Write $b_\ell$ for the minimum total of a length-$\ell$ word of nonnegative integers with no pair of consecutive equal-total blocks of equal length. The same $b_\ell$ bounds every length-$\ell$ block of cyclic deficits if $\ell<s$.

If all blocks of length $m$ have deficit at least $B$, coarsen any run of $km$ gaps into $k$ chunks of length $m$ and subtract $B$ from each chunk total. This is a new word of nonnegative integers with no paired equal totals: equality would give equal totals for the corresponding longer blocks of original gaps. Therefore the run costs at least $kB+b_k$. This argument is also valid purely for finite words and gives $b_{km}\ge k b_m+b_k$. In particular $b_{23}=23$ gives $b_{23^j}\ge23(23^j-1)/22$. Finally every circular gap appears in exactly $23^j$ sliding runs. This yields the claimed global bound.

## Exact finite seed

The word 0,1,0,2,0,1,0,3,1,0,1,4,1,0,2,0,1,0,2,3,0,1,0 attains 23. Here is a self-contained replay ruling out total at most 22. Only newly finished pairs of blocks need to be checked. The pruning counts disjoint length-two pairs in the suffix: their entries must differ and are nonnegative integers, so each costs at least one.

~~~js
function search(n, B) {
  let calls = 0;
  const p = [0];
  function dfs(j, left) {
    calls++;
    if (j === n) return p.slice();
    if (left < Math.floor((n-j)/2)) return null;
    for (let v=0; v<=left; v++) {
      p.push(p[j]+v);
      let legal = true;
      for (let d=1; 2*d<=j+1; d++)
        if (p[j+1-2*d]+p[j+1] === 2*p[j+1-d]) {
          legal = false; break;
        }
      if (legal) {
        const witness = dfs(j+1,left-v);
        if (witness) return witness;
      }
      p.pop();
    }
    return null;
  }
  return {witness:dfs(0,B), calls};
}
const lo=search(23,22), hi=search(23,23);
if (lo.witness !== null || lo.calls !== 1536935 ||
    !hi.witness || hi.witness[23] !== 23) throw Error("replay failed");
~~~

## Connections and limit

- [Moat versus mean](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24818-L24822): here a mean of deficits controls one actual maximum gap, with no reverse assertion.
- [Octahedral cochain incidence](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49416-L49423): keeping named neighboring blocks matters in addition to a total.
- [Primitive-period route scheduler](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70603-L70612): motivates treating repeated scales as a recursion, rather than treating a finite exclusion as uniform asymptotic control.
- The [previous four-prime unit-pair bound](https://github.com/eliottcassidy2000/each-problem/commit/90fb7e8d6082d48614a5dd81bedf09e681d92764) concerns many directions on a cyclic maximum. The present gap estimate concerns any cyclic carrier in one fixed direction (apply an affine bijection before reading gaps for another unit). It does not synchronize their gap locations.

An unbounded family of $b_k/(k-1)$ would force arbitrarily large additive gap deviations on sufficiently large cyclic carriers. A single finite seed only gives a constant. This does not bound either signed mean for the actual interval maxima in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
