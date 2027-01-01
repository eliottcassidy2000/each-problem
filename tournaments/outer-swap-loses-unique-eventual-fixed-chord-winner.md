# The outer swap loses: unique eventual maximizer for every fixed long-chord budget

For the tournament on $1,\ldots,n$ with consecutive edges up and all longer edges down, reverse exactly $k$ different long edges. For each fixed $k\ge1$ and all sufficiently large $n$, the **unique** set maximizing Hamilton paths is
$$\{i\to n+1-i:\ 1\le i\le k\}.$$
This is a labeled assertion for this family. The threshold in $n$ is not quantified here.

Use the [compact-endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/d324b0b1cf8396e8fb186340c96a926dcf31100f) and [first matching comparison, corrected connector estimate](https://github.com/eliottcassidy2000/each-problem/blob/d7854996195f9c273642caf9d754fc66e2c2cc1b/tournaments/signed-overlap-transfer-and-first-matching-tiebreak.md). Only $k\ge4$ remains, and only the identity and the transposition $\sigma=(1\,2)$ on the reflected labels. Label the low sites $1,\ldots,k$ and the high ones $1,\ldots,k$ from the outside in, so high $j$ is physical $n+1-j$. Write $m=n-2k$, $\lambda=\lambda_{k-1}$, $z=1/\lambda$, $b=1/(1+z)$, $C=C_{k-1}$ as in the first note. All constants below may depend on fixed $k$.

**Bookkeeping.** For any set of forward chords used, first count paths with those mandatory forward arcs and otherwise just the original base arcs. Call this the relaxed count. From it exclude the paths using an omitted chord in its old downward direction. No used forward chord can also be used backward. With $h$ chosen forward chords the $h+1$ base segments are run colors. A forced old downward connector can leave its color in the middle only in two pinned end runs. If they use lengths $a,b'$ in the middle, only $h$ colors are available in the intervening $m-a-b'$ sites. Summation costs $O_k(\lambda_h^m)$ for $h\ge1$ by the geometric tails. This includes the case $a=b'=0$; the stronger assertion that those runs are always absent would be false.

* Fewer than $k-2$ forward arcs are negligible at scale $\lambda^m$.
* With all $k$ forward arcs, matching differences are bounded, by the two-boundary correction $-1/(1+Z)$ in generating variable $Z$.
* With $k-1$ forward arcs, the **relaxed** matching difference is bounded too: the sum of the leading coefficients agrees by the one-missing-pin weights $f_1=f_2$. For any fixed collar choice the middle series is a monomial shift of $A_k(Z)$ divided by zero, one or two factors $1+Z$, plus at most the bounded parity correction. Here $A_j=(1-Z^2)/(1-jZ-Z^2-jZ^3)$. The other characteristic roots have modulus below one and any pole at $-1$ is simple. It is essential to subtract the old downward uses, computed below.
* With $k-2$ forward arcs, exclusions of old downward uses cost only $O_k(\lambda_{k-2}^m)$ by the connector estimate.

## The two omissions cannot favor the swap

For a two-element omitted low set $S$, let $u(S)$ be its single-collar leading weight, measured relative to a completely free middle of length $m$. Concretely, run the successive-gap rule on the retained pins: multiply the number of legal collar choices for each ending flag by 1 or $b$ for a final nonsingleton or singleton respectively. If the last retained pin is at $j<k$, include the additional length $k-j$ in the free middle, multiplying by $\lambda^{k-j}$. Sum over flags. This depends only on the retained pin positions, not their color names. It is the same function at the reflected end.

The simple-pole factorization therefore gives, for identity minus swap in this layer, divided by $(k-2)! C\lambda^m$, the limit
$$\sum_{|S|=2}u(S)(u(S)-u(\sigma S))
 =\tfrac12\sum_{|S|=2}(u(S)-u(\sigma S))^2\ \ge0.$$
The factor $(k-2)!$ counts traversal orders.

## The decisive subtraction: one omitted chord taken downward

For matching $\pi$, turn the omitted chord $i$ into a mandatory **backward** unit from high $j=\pi(i)$ to low $i$. Call it $B$. The other $k-1$ forward units are mandatory. All $2k$ collar sites now belong to units. We compute the relaxed overcount to be **subtracted**, by ordering these $k$ units. In this section weights are relative to $C\lambda^m$.

First consider $i<k$ (also $j<k$). The gaps immediately before and after $B$ cannot contain any middle site. Indeed a base path from a previous high endpoint to high $j$ visiting the middle would have to climb consecutively through high $j+1$, an occupied pin; even if that pin were the starting site it cannot be visited again. The argument at low $i$ is reflected. This also covers the exposed end when $B$ is first or last. Define
$$D(s)=\{1,\ldots,s-2\}\cup\{s+1\},\quad s<k,$$
where the initial interval may be empty. The allowed predecessor and successor labels (indexed by low endpoints) are exactly
$$P=\pi^{-1}D(j),\qquad S=D(i).$$
These are simply the tests for a direct base edge into and out of $B$.

The other $k-1$ gaps in the unit order are free colors in the middle. The low innermost pin gives a singleton veto unless it lies in the blocked gap after $B$, and likewise the high innermost one unless in the blocked gap before $B$. Thus, taking a missing neighbor as not equal to $k$, the leading weight for neighbors $a$ before and $c$ after is
$$b^{2-\mathbf1_{a=k}-\mathbf1_{c=k}}.$$
The two vetoes need not involve distinct free colors: equality affects only the bounded parity term. For a fixed neighbor on one side and $B$ at an end, the number of orders is $(k-2)!$. For two prescribed distinct neighbors it is also $(k-2)!$, by treating the three consecutive units as one item.

Now compare swap **minus** identity in these forbidden counts:
* At $i=1,2$, identity has singleton predecessor and successor sets equal, so an interior $B$ is impossible. Under the swap the two sets are distinct singletons, all their labels below $k$. The end cases have equal weights. Each $i$ contributes an extra $(k-2)!b^2$.
* At $i=3$, the successor set is $\{1,4\}$. The predecessor set changes from $\{1,4\}$ to $\{2,4\}$. The end totals agree, as do the products of the independently weighted sets. The exclusion of equal neighbors removes one fewer pair under the swap, namely the weight at label 1. This adds another $(k-2)!b^2$, also for $k=4$ since the shared label 4 is excluded in both.
* At $4\le i<k$, the sets and weights are unchanged, since 1 and 2 belong to both initial intervals.

Finally $i=k$ is common to both matchings. Here the gaps before and after $B$ can contain middle vertices. Immediately before high $k$ they form a consecutive suffix of the middle climbing into that pin, and immediately after low $k$ a consecutive prefix climbing out of it. There can be no further middle runs in either gap by the descending run order. For each pair of lengths, the remaining interval has the other $k-1$ free colors with no boundary veto: both innermost pins are occupied by $B$ and their extensions, if any, are blocked colors. The allowed preceding high (and following low) when the corresponding length is zero has label at most $k-2$. When the length is positive, **every** other label works by a downward jump of distance at least two. A missing neighbor is always allowed. All tests are unchanged by swapping 1 and 2, so this entire count agrees.

Thus the subtraction contributes **positively** to identity minus swap. Combining the layers gives
$$
 \lim_{n\to\infty}
 \frac{H_{\rm id}(n)-H_{\sigma}(n)}{(k-2)!\,C\,\lambda^{n-2k}}
 =3b^2+\tfrac12\sum_{|S|=2}(u(S)-u(\sigma S))^2>0 .
$$
The third exponential scale resolves the final tie.

## Independent finite checks

For a forced-direction check, contract each mandatory unit to an ordered pair (entry,exit) and each middle singleton to (site,site). Use ordinary subset path DP on these items, allowing the base edge from an exit to the next entry. With seven free middle sites, the swap-minus-identity forbidden-count differences at omissions 1, 2, 3 were equal within each row, respectively 6200, 110952, 1903008 and 32330640 for $k=4,5,6,7$; all other omissions gave zero. This finite check is separate from the asymptotics.

For $k=4,n=9$, both direct recursive path enumeration and ordinary vertex subset DP gave 1783 versus 1779. The following minimal recursion specifies the orientation, including the gap-two central flip.

~~~python
def count(swap):
    def visit(x, unused):
        if not unused:
            return 1
        s = 0
        for y in unused:
            i,j = sorted((x,y))
            flipped = i <= 4 and j == 10-(3-i if swap and i<=2 else i)
            if (y == x+1 or x >= y+2) != flipped:
                s += visit(y, unused-{y})
        return s
    V = set(range(1,10))
    return sum(visit(x, V-{x}) for x in V)
assert (count(False), count(True)) == (1783,1779)
~~~
